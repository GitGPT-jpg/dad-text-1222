// Text From Dad: writes one dad reply (<= 160 chars) to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OPENER = 'Ask your mother. I only live here, pay for everything, ';

const PUNCH = 'and get blamed for touching the thermostat.';

const line = OPENER + PUNCH;

/** Self-check against the bounty caps: one line, 1-160 characters, unmistakably dad. */
function validate(text: string): void {
  if (text.length < 1 || text.length > 160) throw new Error(`line is ${text.length} chars, cap is 160`);
  if (text.includes('\n')) throw new Error('line must be a single line');
  if (!/mother/i.test(text) || !/thermostat/i.test(text)) throw new Error('line lost its dad markers');
  if (!/pay for everything/i.test(text)) throw new Error('dad must mention paying for everything');
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length < 10) throw new Error('line too thin to sound like dad');
}
validate(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line + '\n', 'utf8');
