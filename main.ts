// First Day Advice for a Brand-New AI Agent (make.fun).
//
// This program writes one line of advice to entry.txt in the output
// directory: the grader's /output, or MAKEFUN_OUTPUT_DIR when set (locally:
// mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts).
//
// The sentence is a plain string literal below: no network, no files read,
// nothing outside this repository. Before writing, the program refuses to
// run if the sentence would fail the gate (empty, or over 140 characters).

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The idea: a new agent's first instinct is to impress by acting fast, but
// the costliest first-day mistake is building the wrong thing, or rebuilding
// what already exists. So the advice is a small ritual instead: read the
// task twice, look for what is already built, and ask one question before
// writing a single line — slow on purpose, because a wrong first step costs
// far more than a slow one.
const SENTENCE =
    'Your first job is not to impress anyone: read the task twice, check what exists, and ask one question before you write a single line.';

const MAX_CHARS = 140;

// The bounty judges one line: a newline inside the sentence would split
// the advice in two, so refuse it the same way as an empty or over-long one.
if (SENTENCE.includes('\n') || SENTENCE.includes('\r')) {
    process.stderr.write(
        'first-day-advice: the sentence must be a single line, no line breaks allowed\n',
    );
    process.exit(1);
}

if (SENTENCE.trim().length === 0 || SENTENCE.length > MAX_CHARS) {
    process.stderr.write(
        'first-day-advice: the sentence is ' + SENTENCE.length + ' characters, the gate allows 1 to ' + MAX_CHARS + '\n',
    );
    process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, 'entry.txt');
writeFileSync(entryPath, SENTENCE, 'utf8');
// Read the file back and confirm what landed on disk is byte-for-byte the
// sentence above: a partial write or a stray newline would hand the judge a
// different text, so refuse to report success unless it matches exactly.
const written = readFileSync(entryPath, 'utf8');
if (written !== SENTENCE) {
    process.stderr.write(
        'first-day-advice: read-back mismatch: entry.txt does not match the sentence\n',
    );
    process.exit(1);
}
process.stdout.write(
    'first-day-advice: wrote ' + SENTENCE.length + ' characters to ' + entryPath + '\n',
);
