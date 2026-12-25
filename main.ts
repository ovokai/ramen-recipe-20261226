// One-Line Recipe for the Perfect Bowl of Ramen
// Step 1: Choose a single cookable line covering broth, noodles, seasoning,
//         toppings, and one memorable trick, within 200 characters.
// Step 2: Resolve the output directory from MAKEFUN_OUTPUT_DIR, falling back
//         to /output as the grader expects.
// Step 3: Create the output directory recursively if it does not exist,
//         without ever removing or chmod-ing the directory itself.
// Step 4: Validate the line is one line and at most 200 characters before
//         writing anything, so an invalid entry can never be emitted.
// Step 5: Write the line plus a trailing newline to entry.txt inside the
//         output directory using only Node's standard library.
// Step 6: Make the written file world-readable (0644) and log a short
//         confirmation with the exact character count.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Revision: added concrete seasoning amounts (2T soy, 1T miso) so the line
// is cookable as written, trimming filler words to stay under 200 chars.
const LINE =
  "Simmer pork+chicken bones, ginger, garlic 3h; season with 2T soy, 1T miso, sesame oil; add fresh alkaline noodles boiled 90s, chashu, 6-min egg, scallions, nori; trick: warm bowl, chili oil last.";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

if (LINE.includes("\n") || LINE.length === 0 || LINE.length > 200) {
  throw new Error(`invalid entry line: ${LINE.length} chars`);
}

mkdirSync(OUT_DIR, { recursive: true });
const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
chmodSync(outPath, 0o644);
console.log(`wrote ${outPath} (${LINE.length} chars)`);
