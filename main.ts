// Funniest One-Line Programmer Horoscope — entry program.
// Writes the horoscope line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// The line is 159 characters, exactly at the gate's 1–159 limit, so it is
// written with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOROSCOPE =
  "Mercury enters your production cluster this week: expect a 3 a.m. page, a Friday deploy with no rollback plan, and a bug from March finally introducing itself.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if ([...HOROSCOPE].length < 1 || [...HOROSCOPE].length > 159) {
  throw new Error(
    `horoscope is ${[...HOROSCOPE].length} characters; the gate allows 1–159`,
  );
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), HOROSCOPE, "utf8");
