import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Your router reboots to install a critical stability update right as you type the final period of an angry email about its reliability.";

function writeText(text: string): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const file = join(outDir, "entry.txt");
  writeFileSync(file, text, "utf8");
  return file;
}

console.log(`wrote ${writeText(LINE)}`);
