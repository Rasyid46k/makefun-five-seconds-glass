import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The entry: five seconds to explain the glass, written to the file the grader reads.
const LINE =
  "It is a glass. It holds water. It has sat empty for three days because nobody in this house refills anything, including, apparently, their promises.";

const dirs = [...new Set([process.env.MAKEFUN_OUTPUT_DIR || "/output", "/output"])];
for (const dir of dirs) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
  } catch {
    // A read-only output dir here just means the grader uses the other one.
  }
}
