/**
 * Check image coverage across the published podcast and Top 1000 decks.
 * Use --next=16 to print the next unillustrated senses in deck order.
 */
import fs from 'node:fs';
import { findFlashcardIllustration } from '../src/lib/flashcardIllustrations.ts';
import { vocabKey } from '../src/lib/vocabulary.ts';

const senses = new Map();
for (const deckFolder of ['vocab', 'core']) {
    const directory = new URL(`../public/${deckFolder}/`, import.meta.url);
    for (const file of fs.readdirSync(directory).filter((name) => name.endsWith('.json')).sort()) {
        const entries = JSON.parse(fs.readFileSync(new URL(file, directory), 'utf8'));
        for (const { word, def = '', vi, ex } of entries) {
            const key = vocabKey(word, def);
            if (!senses.has(key)) senses.set(key, { word, def, vi, ex });
        }
    }
}

const missing = [];
const files = new Set();
for (const sense of senses.values()) {
    const image = findFlashcardIllustration(sense.word, sense.def);
    if (image) files.add(image.file);
    else missing.push(sense);
}

for (const file of files) {
    if (!fs.existsSync(new URL(`../public/flashcards/${file}.webp`, import.meta.url))) {
        throw new Error(`Missing illustration: ${file}.webp`);
    }
}

console.log(`${senses.size - missing.length}/${senses.size} senses illustrated with ${files.size} files.`);
const next = Number(process.argv.find((value) => value.startsWith('--next='))?.slice(7) ?? 0);
if (next > 0) console.log(JSON.stringify(missing.slice(0, next), null, 2));
