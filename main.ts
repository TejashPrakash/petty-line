import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "The installer that sticks at 99% for an hour, deletes your custom wallpaper, then drops a desktop shortcut to a survey on your patience.";

function writeText(text: string): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const file = join(outDir, "entry.txt");
  writeFileSync(file, text, "utf8");
  return file;
}

console.log(`wrote ${writeText(LINE)}`);
