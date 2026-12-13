// Funniest One-Line Excuse: A 400-Line Config File to Print Hello World
// Entry for the make.fun bounty of the same name.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "The agent insisted on a 400-line config file to print hello world: hardcoding a greeting without feature flags and a rollback plan is how outages start.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");

console.log(line);
console.log(`Wrote ${line.length} characters to ${outputPath}`);
