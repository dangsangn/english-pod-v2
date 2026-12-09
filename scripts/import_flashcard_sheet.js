/** Import a reviewed ImageGen contact sheet as individual 256 px WebP images. */
import fs from 'node:fs';
import path from 'node:path';
import { tmpdir } from 'node:os';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { findFlashcardIllustration } from '../src/lib/flashcardIllustrations.ts';
import { vocabKey } from '../src/lib/vocabulary.ts';

const [source, planFile] = process.argv.slice(2);
if (!source || !planFile) {
    console.error('Usage: node scripts/import_flashcard_sheet.js image.png plan.json');
    process.exit(1);
}

// The plan contains a square grid (4×4 by default), an optional prompt, and one
// row-major entry per cell. Each entry has file, alt and senses: [[word, definition]].
// Use null for an unusable cell, or aliases to link senses to an existing image.
const { grid = 4, prompt, cells, aliases = [], checkGrid = false, cropBounds } = JSON.parse(fs.readFileSync(planFile, 'utf8'));
if (!Number.isInteger(grid) || grid < 1 || !Array.isArray(cells) || cells.length !== grid ** 2) {
    throw new Error('The plan must contain one entry per grid cell');
}

const root = fileURLToPath(new URL('../', import.meta.url));
// Rendering can be distributed, but publication must observe the latest catalogue.
const lockName = createHash('sha256').update(root).digest('hex').slice(0, 12);
acquireCatalogueLock(path.join(tmpdir(), `englishpod-flashcards-${lockName}.lock`));
const output = path.join(root, 'public/flashcards');
const catalogue = path.join(root, 'src/lib/flashcardIllustrations.ts');
const catalogueText = fs.readFileSync(catalogue, 'utf8');
const anchor = ']\n\nconst bySense';
if (!catalogueText.includes(anchor)) throw new Error('Illustration catalogue has changed');

const known = new Set();
for (const folder of ['vocab', 'core']) {
    const directory = path.join(root, 'public', folder);
    for (const file of fs.readdirSync(directory).filter((name) => name.endsWith('.json'))) {
        for (const { word, def = '' } of JSON.parse(fs.readFileSync(path.join(directory, file)))) {
            known.add(vocabKey(word, def));
        }
    }
}

const newFiles = new Set();
const newSenses = new Set();
const check = (cell, alias) => {
    const { file, alt, senses } = cell;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(file) || !alt?.trim() || !senses?.length) {
        throw new Error(`Invalid illustration entry: ${JSON.stringify(cell)}`);
    }
    const exists = fs.existsSync(path.join(output, `${file}.webp`));
    if (alias ? !exists : exists || newFiles.has(file)) throw new Error(`Unexpected file: ${file}.webp`);
    if (!alias) newFiles.add(file);
    for (const [word, definition] of senses) {
        const key = vocabKey(word, definition);
        if (!known.has(key) || newSenses.has(key) || findFlashcardIllustration(word, definition)) {
            throw new Error(`Unknown or already illustrated sense: ${word} (${definition})`);
        }
        newSenses.add(key);
    }
};
for (const cell of cells.filter(Boolean)) check(cell, false);
for (const alias of aliases) check(alias, true);

const dimensions = execFileSync('magick', ['identify', '-format', '%w %h', source], { encoding: 'utf8' });
const [width, height] = dimensions.split(' ').map(Number);
const ideal = (size) => Array.from({ length: grid + 1 }, (_, index) => Math.floor(size * index / grid));
const bounds = cropBounds ?? (checkGrid ? detectGrid(source, width, height, grid) : [ideal(width), ideal(height)]);
if (bounds.length !== 2 || !bounds.every((axis, i) => axis.length === grid + 1 && axis[0] === 0 &&
    axis.at(-1) === [width, height][i] && axis.every((edge, j) => Number.isInteger(edge) &&
    (j === 0 || edge - axis[j - 1] >= 64)))) {
    throw new Error('Invalid crop boundaries');
}

const staging = fs.mkdtempSync(path.join(output, '.import-'));
try {
    for (const [index, cell] of cells.entries()) {
        if (!cell) continue;
        const column = index % grid;
        const row = Math.floor(index / grid);
        const [xs, ys] = bounds;
        const inset = Math.ceil(Math.min(width, height) / grid * 0.025);
        const cellWidth = xs[column + 1] - xs[column] - 2 * inset;
        const cellHeight = ys[row + 1] - ys[row] - 2 * inset;
        if (Math.min(cellWidth, cellHeight) < 64) throw new Error('The source grid is too small');
        const geometry = `${cellWidth}x${cellHeight}+${xs[column] + inset}+${ys[row] + inset}`;
        execFileSync('magick', [source, '-crop', geometry, '+repage', '-resize', '256x256',
            '-background', '#fff6e7', '-gravity', 'center', '-extent', '256x256', '-strip',
            '-quality', '73', path.join(staging, `${cell.file}.webp`)]);
    }
    for (const file of newFiles) fs.renameSync(path.join(staging, `${file}.webp`), path.join(output, `${file}.webp`));
    const entries = [...cells.filter(Boolean), ...aliases]
        .map((entry) => `${JSON.stringify(entry, null, 2).replace(/^/gm, '  ')},`).join('\n');
    fs.writeFileSync(catalogue, catalogueText.replace(anchor, () => `${entries}\n${anchor}`));
    if (prompt) fs.appendFileSync(path.join(root, 'scripts/data/flashcard-image-prompts.txt'), `\n${prompt}\n`);
} finally {
    fs.rmSync(staging, { recursive: true, force: true });
}

console.log(`Imported ${newFiles.size} WebP files for ${newSenses.size} senses.`);

function acquireCatalogueLock(lockFile) {
    const wait = new Int32Array(new SharedArrayBuffer(4));
    const deadline = Date.now() + 30_000;
    while (Date.now() < deadline) {
        let fd;
        try {
            fd = fs.openSync(lockFile, 'wx');
        } catch (error) {
            if (error.code !== 'EEXIST') throw error;
            Atomics.wait(wait, 0, 0, 120);
            continue;
        }
        fs.closeSync(fd);
        process.once('exit', () => fs.unlinkSync(lockFile));
        return;
    }
    throw new Error('Timed out waiting for the flashcard catalogue writer');
}

/** Locate the uninterrupted light gutters or dark rules on an unreviewed sheet. */
function detectGrid(source, width, height, grid) {
    const size = 720;
    const pixels = execFileSync('magick', [source, '-resize', `${size}x${size}!`, '-alpha', 'off',
        '-depth', '8', 'rgb:-'], { maxBuffer: size * size * 4 });
    return [width, height].map((dimension, axis) => {
        const edges = [0];
        for (let i = 1; i < grid; i++) {
            const nominal = Math.round(size * i / grid);
            const radius = Math.round(size / grid * 0.34);
            let best = { count: 0, position: nominal };
            for (let position = nominal - radius; position <= nominal + radius; position++) {
                let light = 0;
                let dark = 0;
                for (let j = 4; j < size - 4; j++) {
                    const offset = (axis === 0 ? j * size + position : position * size + j) * 3;
                    const red = pixels[offset];
                    const green = pixels[offset + 1];
                    const blue = pixels[offset + 2];
                    if (red > 225 && green > 214 && blue > 187 && red - blue < 47) light++;
                    if (red < 55 && green < 55 && blue < 55) dark++;
                }
                const count = Math.max(light, dark);
                if (count > best.count || (count === best.count &&
                    Math.abs(position - nominal) < Math.abs(best.position - nominal))) {
                    best = { count, position };
                }
            }
            if (best.count < 0.86 * (size - 8)) {
                throw new Error(`No reliable gutter at ${axis === 0 ? 'column' : 'row'} boundary ${i}`);
            }
            edges.push(Math.round(dimension * best.position / size));
        }
        edges.push(dimension);
        const expected = dimension / grid;
        if (edges.slice(1).some((edge, i) => edge - edges[i] < 0.6 * expected || edge - edges[i] > 1.4 * expected)) {
            throw new Error(`Inconsistent ${axis === 0 ? 'column widths' : 'row heights'} in the image grid`);
        }
        return edges;
    });
}
