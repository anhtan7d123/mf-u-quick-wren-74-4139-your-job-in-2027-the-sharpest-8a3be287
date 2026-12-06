import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "By 2027, AI will read every X-ray in 0.2 seconds, leaving radiologists to bill $400 just to sign 'correlate clinically.'";

if (ENTRY.length < 1 || ENTRY.length > 140 || !ENTRY.trim()) {
  throw new Error(`Invalid entry length: ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
