import { writeFileSync, mkdirSync } from "node:fs";

// Best AI Shorts formula: hook, caption, retention. Gate: 1-280 chars, UTF-8.
// Hook, caption and retention in one line; length for its own sake does not count.
const ENTRY =
  "HOOK: the first 2 seconds ask the question your viewer already Googled. CAPTION: one line, big text, the answer they came for. RETENTION: a new visual or payoff every 4 seconds — if nothing changes, they scroll.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {}
const text = ENTRY.endsWith("\n") ? ENTRY : ENTRY + "\n";
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
process.stdout.write(text);
