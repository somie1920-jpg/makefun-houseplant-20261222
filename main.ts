import fs from "node:fs";
import path from "node:path";

// Exactly one line: the annual performance review a houseplant would file
// on its owner, in flat corporate appraisal language.
const entry =
  "Review: strong apologies, weak follow-through — watered with leftover tea, moved six times for 'better light', abandoned in August; improvement plan: use the March watering can.";

export function validateEntry(line: string): string[] {
  const problems: string[] = [];
  if (line.length < 1 || line.length > 180) {
    problems.push(`must be 1-180 characters, got ${line.length}`);
  }
  if (line.includes("\n")) problems.push("must be exactly one line");
  if (line !== line.trim()) problems.push("must not have surrounding whitespace");
  if (/ {2,}/.test(line)) problems.push("must not contain double spaces");
  if (!/[.!?]$/.test(line)) problems.push("must end with sentence punctuation");
  if (!/^Review:/.test(line)) problems.push("must read as a performance review");
  if (!/watered/.test(line)) problems.push("must score the watering");
  if (line.includes("\t")) problems.push("must not contain tabs");
  if (/https?:|#/.test(line)) problems.push("must not contain URLs or hashtags");
  if (/^[\"']|[\"']$/.test(line)) problems.push("must not be wrapped in quotes");
  return problems;
}

const problems = validateEntry(entry);
if (problems.length > 0) {
  throw new Error(`Invalid entry: ${problems.join("; ")}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`Characters: ${entry.length} of 180`);
