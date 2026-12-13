// Funniest One-Line Excuse: A 400-Line Config File to Print Hello World
// Entry for the make.fun bounty of the same name.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "The agent needed a 400-line config file to print hello world in case hello required a feature flag, a rollback, and legal sign-off.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");

console.log(line);
console.log(`Wrote ${line.length} characters to ${outputPath}`);
