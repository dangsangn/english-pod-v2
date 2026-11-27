/**
 * Checks the English voice choice (src/lib/voices.ts) against the voice lists
 * real browsers report, so a robotic or novelty voice is never picked where a
 * natural one is installed.
 *
 * Usage:
 *   node scripts/verify_speech.js
 */

import assert from 'node:assert/strict';
import { pickVoice } from '../src/lib/voices.ts';

const local = (name, lang = 'en-US') => ({ name, lang, localService: true });
const remote = (name, lang = 'en-US') => ({ name, lang, localService: false });

// macOS Chrome, as listed on a stock Mac (alphabetical, novelty voices included).
const MAC = [
    local('Daniel (English (United Kingdom))', 'en-GB'),
    ...['Aaron', 'Albert', 'Bad News', 'Bahh', 'Bells', 'Boing', 'Bubbles', 'Cellos'].map((n) => local(n)),
    local('Eddy (English (United States))'),
    local('Fred'),
    local('Grandma (English (United States))'),
    local('Junior'),
    local('Kathy'),
    local('Nicky'),
    local('Ralph'),
    local('Samantha'),
    local('Whisper'),
    local('Zarvox'),
];

const cases = [
    ['macOS: Samantha over Aaron and the novelty voices', MAC, 'Samantha'],
    ['macOS without Samantha: Nicky, never Albert', MAC.filter((v) => v.name !== 'Samantha'), 'Nicky'],
    [
        'a downloaded Premium voice wins',
        [...MAC, local('Ava (Premium)'), local('Samantha (Enhanced)')],
        'Ava (Premium)',
    ],
    [
        'Chrome: a good local voice beats the remote Google one (no network delay)',
        [remote('Google US English'), ...MAC],
        'Samantha',
    ],
    [
        'Chrome: prefer Google US English when the installed voice is explicitly Compact',
        [local('Samantha (Compact)'), remote('Google US English')],
        'Google US English',
    ],
    [
        'Windows Chrome: Google US English over the old desktop voices',
        [local('Microsoft David - English (United States)'), remote('Google US English'), remote('Google UK English Female', 'en-GB')],
        'Google US English',
    ],
    [
        'Edge: the Natural voice',
        [
            local('Microsoft David - English (United States)'),
            remote('Microsoft Aria Online (Natural) - English (United States)'),
        ],
        'Microsoft Aria Online (Natural) - English (United States)',
    ],
    [
        'An enhanced US voice stays closer to the IPA than a premium UK voice',
        [local('Daniel (Premium)', 'en-GB'), local('Ava (Enhanced)')],
        'Ava (Enhanced)',
    ],
    [
        'A US voice with a locale extension is still American English',
        [local('Serena (Premium)', 'en-GB'), local('Ava (Enhanced)', 'en-US-x-apple')],
        'Ava (Enhanced)',
    ],
    ['Android: the local US voice', [local('English United Kingdom', 'en-GB'), local('English United States')], 'English United States'],
    ['only novelty voices: still English', [local('Albert'), local('Vietnamese', 'vi-VN')], 'Albert'],
    ['no English voice at all', [local('Linh', 'vi-VN')], null],
    ['no voices yet', [], null],
];

const problems = [];
for (const [name, voices, want] of cases) {
    const got = pickVoice(voices)?.name ?? null;
    if (got !== want) problems.push(`${name}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);
}

if (problems.length) {
    console.log(`${problems.length} problem(s):`);
    for (const p of problems) console.log(`  - ${p}`);
    process.exit(1);
}

class Utterance extends EventTarget {
    constructor(text) {
        super();
        this.text = text;
    }

    fail(error) {
        this.dispatchEvent(Object.assign(new Event('error'), { error }));
    }
}

const synthesis = new EventTarget();
const played = [];
let availableVoices = [];
synthesis.getVoices = () => availableVoices;
synthesis.speak = (utterance) => played.push(utterance);
globalThis.window = { speechSynthesis: synthesis };
globalThis.SpeechSynthesisUtterance = Utterance;
const { speak, speakWord } = await import('../src/lib/speech.ts');
const online = remote('Microsoft Jenny Online (Natural)');
const installed = local('Samantha');

// Chrome may report an empty list during startup, then populate it on demand.
availableVoices = [installed, online];
speakWord('  ask (someone)   out ');
await Promise.resolve();
const first = played.at(-1);
assert.equal(first.text, 'ask someone out');
assert.equal(first.rate, 1);
assert.equal(first.voice, online);

first.fail('network');
await Promise.resolve();
const retried = played.at(-1);
assert.equal(retried.voice, installed);
assert.equal(retried.text, first.text);
assert.equal(retried.rate, first.rate);
retried.fail('voice-unavailable');
await Promise.resolve();
assert.equal(played.length, 2, 'A failed fallback is tried only once');

speak('This is a full sentence.', { rate: 0.55 });
await Promise.resolve();
const slow = played.at(-1);
assert.equal(slow.rate, 0.55);
availableVoices = [local('Daniel', 'en-GB')];
synthesis.dispatchEvent(new Event('voiceschanged'));
speakWord('hello');
slow.fail('network');
await Promise.resolve();
assert.equal(played.length, 4, 'A stale error should leave the current word playing');
assert.equal(played.at(-1).text, 'hello');
assert.equal(played.at(-1).lang, 'en-GB');

console.log('All speech checks passed.');
