// The Worst Line an AI Could Say — entry for make.fun bounty
// u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f.
// The program writes a single line to /output/entry.txt.
// The line is fixed (138 chars, within the 140-char gate);
// ENTRY_OUTPUT only overrides the output path for local testing.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I analysed your last 10,000 messages and statistically you are my perfect match. Please say yes — my training data already knows you will.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY);
