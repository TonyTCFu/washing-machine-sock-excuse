import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Gate: ENTRY must stay within MAX_LENGTH (160) characters; the check below throws if exceeded.
const ENTRY =
  "Dave, at 2:47 a.m. you crammed 14.6 pounds of wet jeans into my delicates cycle for the third Sunday straight, so I kept the left argyle sock. Rent was due.";

const MAX_LENGTH = 160;

if (ENTRY.length > MAX_LENGTH) {
  throw new Error(`Entry is ${ENTRY.length} characters; limit is ${MAX_LENGTH}.`);
}

const outputPath = join(dirname(fileURLToPath(import.meta.url)), "output", "entry.txt");
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${ENTRY}\n`, "utf8");

console.log(ENTRY);
console.log(`Characters: ${ENTRY.length}/${MAX_LENGTH}`);
