import { mkdirSync, rmSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The alarm clock's excuse, in its own words: it rang once, gave up,
// and defected to the dream side instead — a clock that snores.
const LINE =
  "I rang once, then joined your dream — turns out I snore better than I beep.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });

// Empty only the contents of /output, never the directory itself:
// the grader mounts /output as a volume, so removing it would fail.
for (const entry of readdirSync(OUTPUT_DIR)) {
  rmSync(join(OUTPUT_DIR, entry), { recursive: true, force: true });
}

writeFileSync(OUTPUT_FILE, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${OUTPUT_FILE}`);
