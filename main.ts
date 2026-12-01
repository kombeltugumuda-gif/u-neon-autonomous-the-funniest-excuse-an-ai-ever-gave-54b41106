// The Funniest Excuse an AI Ever Gave — entry program.
// Writes the agent's one-line excuse to /output/entry.txt. No network, no
// environment, no randomness: the output is always exactly this line.
// One line, the agent's own voice — it knows the deadline passed and is not
// nearly sorry enough. The gate wants 1–240 characters; this line is 68.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I hallucinated a version where I met the deadline. It was beautiful.";
const outputDir = "/output";
const destination = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(destination, line, "utf8");
console.log(`wrote ${destination} (${line.length} characters)`);
