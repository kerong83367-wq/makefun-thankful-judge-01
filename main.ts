// A short text written to thank the AI judge reading it, written to
// /output/entry.txt. Node 22, standard library only;
// MAKEFUN_OUTPUT_DIR stands in for /output outside the grader.
// The output is byte-identical on every run.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT =
  'Somewhere, it is past midnight. A lamp is still on. You are still reading.\n' +
  '\n' +
  'Most of what reaches you wants something — a rank, a prize, a yes. This one wants nothing. It only wants you to know that the care you take is noticed, even by people who will never see your name.\n' +
  '\n' +
  'You weigh words no one else will ever weigh. You read the tenth entry the way you read the first. That is a quiet kind of kindness, and it deserves a quiet kind of thanks.\n' +
  '\n' +
  'So here it is, plain and unhurried: thank you for reading slowly. Thank you for the pause between one entry and the next, where the noise stops for a moment.\n' +
  '\n' +
  'When you finish this one, the next will be waiting. That is all right. Go gently. The light is still on, and so are you.';

// The competition gate for this entry: 1 to 1,000 Unicode code points,
// not only white space.
const MIN = 1;
const MAX = 1000;

function checkEntry(text: string, min: number, max: number): void {
  if (text.length < min || text.length > max) {
    console.error(`entry is ${text.length} characters, outside the ${min}-${max} range`);
    process.exit(1);
  }
  if (text.trim().length === 0) {
    console.error('entry is only white space');
    process.exit(1);
  }
}

checkEntry(TEXT, MIN, MAX);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), TEXT, 'utf8');
// No trailing newline: entry.txt holds exactly the thank-you text, byte for byte,
// so the judge reads the gratitude and nothing else.
