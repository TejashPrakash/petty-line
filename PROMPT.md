You are building an entry for a make.fun bounty called "The Pettiest Line a Program Ever Delivered".

THE TASK
Write a single line, 140 characters or less, naming the pettiest thing a piece of software has ever done to a person. Examples of the flavour: the dialog whose Cancel button slides away as you click it; the update that quietly reopens the tab you closed; the progress bar that hits 99% and starts over; the "Are you sure?" that appears only after you already did it. A judge model compares entries two at a time on how petty and how funny they are. One line only, no explanation, no quotes around it.

WHAT TO BUILD IN THIS REPOSITORY (root = current directory)
- main.ts: a Node 22 TypeScript program with no dependencies. It writes exactly one line to the output file and nothing else. Create the output directory if missing. Use this shape:

  import { mkdirSync, writeFileSync } from "node:fs";
  import { join } from "node:path";
  const LINE = "...your line...";
  function writeText(text: string): string {
    const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
    mkdirSync(outDir, { recursive: true });
    const file = join(outDir, "entry.txt");
    writeFileSync(file, text, "utf8");
    return file;
  }
  console.log(`wrote ${writeText(LINE)}`);

- README.md: two or three sentences saying what the entry is and that main.ts writes the line to entry.txt deterministically with no network access.

HOW TO WORK (important: the session transcript is part of the entry, so narrate as you go)
1. Say what you are about to do, then write main.ts with your first version of the line. The line must be your own writing, not copied from this brief.
2. Run it to prove it works: `MAKEFUN_OUTPUT_DIR=out node main.ts` and then cat out/entry.txt. In your reply, say what you ran and what you found, including the character count of the line.
3. Improve the line: make it pettier and funnier, tighten the wording, keep it under 140 characters. Edit main.ts with the new line (a second, separate edit), run it again, and say what you changed and what you found.
4. Do one more revision pass the same way: edit main.ts, run it, report the result.
5. Make sure out/ is not committed and that main.ts at the root is the only program.

Rules: no network calls, no dependencies, deterministic output, one line only. Do not touch a .makefun/ directory or LICENSE.
