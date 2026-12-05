import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "The app that makes you pass a full CAPTCHA proving you are human just to close the settings window.";

function writeText(text: string): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const file = join(outDir, "entry.txt");
  writeFileSync(file, text, "utf8");
  return file;
}

console.log(`wrote ${writeText(LINE)}`);
