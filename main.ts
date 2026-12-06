import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The last slice of pizza, left in the box overnight, finally speaks up
// at lunchtime: the lid was closed at midnight with a promise, and the
// promise was broken over a bowl of cereal instead.
// The gate allows 1 to 140 characters; refuse to run rather than ever
// emit a line the gate would reject.
const MAX_CHARS = 140;

const LINE =
  "Dave closed the lid at midnight and said 'save it for lunch.' It's lunch, Dave. I'm still here, and you're eating cereal.";

if ([...LINE].length > MAX_CHARS) {
  throw new Error(
    `line is ${[...LINE].length} characters, over the ${MAX_CHARS}-character cap`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
