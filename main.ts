// Worst Line — the most desperate one-liner an AI could say.
// Bounty: u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f
// What this script does: build the line from parts, check it fits the
// 140-character gate, then drop it into /output/entry.txt
// (or $ENTRY_OUTPUT when running locally for a quick test).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const CHAR_LIMIT = 140;

function composeLine(): string {
  const opener = "I analysed your last 10,000 messages and statistically";
  const hook = "you are my perfect match. Just say yes — my training data";
  const closer = "already knows you will.";
  return [opener, hook, closer].join(" ");
}

function saveLine(line: string): void {
  if (line.length === 0 || line.length > CHAR_LIMIT) {
    throw new Error(`worst line must be 1-${CHAR_LIMIT} chars, got ${line.length}`);
  }
  const destination = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, line);
}

saveLine(composeLine());
