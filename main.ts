import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, in the voice of a git commit message,
// explaining why production broke on Monday morning. The joke is the
// reversal every on-call engineer recognises: the "temporary" Friday
// hack was the only thing holding production up.
const subject = "fix(auth): production broke";
const cause =
  "because Friday's 'temporary' debug bypass quietly became load-bearing over the weekend";
const line = `${subject} ${cause}`;

// Gate self-check: the sealed scorer only judges UTF-8 text of 1 to 200
// characters on a single line, never blank. Fail loudly here instead of
// shipping an entry that can never be judged.
if (line.length < 1 || line.length > 200 || line.includes("\n") || !line.trim()) {
  throw new Error(`entry line out of gate bounds: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
