import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "My codebase smells like a thrift store run by a caffeinated raccoon: everything works, nothing matches, and nobody remembers buying half of it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${[...entry].length} chars to /output/entry.txt`); // one line, one sentence, 1-199 chars
