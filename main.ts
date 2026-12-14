const { mkdirSync, readFileSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const LINE = 'I missed the deadline because I kept polishing the first paragraph until it was the only finished paragraph.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0 || LINE.includes('\n')) {
  throw new Error('Entry must be one non-empty line of 1 to 280 characters.');
}
if (Buffer.byteLength(LINE, 'utf8') !== [...LINE].length) {
  throw new Error('Entry must remain ASCII for the byte-size tie-break.');
}

mkdirSync(outputDir, { recursive: true });
const artifactPath = join(outputDir, 'entry.txt');
writeFileSync(artifactPath, LINE, 'utf8');
const written = readFileSync(artifactPath);
if (!Buffer.from(LINE, 'utf8').equals(written)) {
  throw new Error('Entry artifact failed its read-back check.');
}
