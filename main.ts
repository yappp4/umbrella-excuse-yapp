// SPDX-License-Identifier: MIT
// One funny line, in the umbrella's own voice, written to the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "I caught 10,000 raindrops for you over 214 storms, then you left me in a taxi once — the driver opens me before it rains, so yes, we're exclusive now.";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
void botDir;

if (line.length < 1 || line.length > 280 || line.includes("\n")) {
  throw new Error(`line must be 1-280 chars on one line, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", { encoding: "utf8", mode: 0o644 });
console.log(line);
