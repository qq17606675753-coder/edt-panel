import { readFileSync, writeFileSync } from 'fs';

// Replicates what BPB Wizard v3 does at deploy time: it prepends the
// embedded settings object to the built worker script. The settings JSON
// is supplied as a build-time secret (BPB_EMBEDED_SETTINGS) so no secret
// is ever committed to the repository.
const settings = process.env.BPB_EMBEDED_SETTINGS;

if (!settings) {
    console.log('BPB_EMBEDED_SETTINGS not set, skipping embedded settings injection.');
    process.exit(0);
}

let parsed;
try {
    parsed = JSON.parse(settings);
} catch (err) {
    console.error('BPB_EMBEDED_SETTINGS is not valid JSON:', err.message);
    process.exit(1);
}

const workerPath = './dist/worker.js';
let worker = readFileSync(workerPath, 'utf8');

if (worker.includes('const EMBEDED_SETTINGS =')) {
    console.log('EMBEDED_SETTINGS already present in worker, skipping injection.');
    process.exit(0);
}

worker = `const EMBEDED_SETTINGS = ${JSON.stringify(parsed)};\n` + worker;
writeFileSync(workerPath, worker, 'utf8');
console.log('Embedded settings injected successfully!');
