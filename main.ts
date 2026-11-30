import { mkdirSync, writeFileSync } from "node:fs";

// One word to stand in for Monday: a name for the first light of the week.
// Gate: 1-20 chars, UTF-8, not only whitespace. "Aurora" is 6 chars.
const word = "Aurora";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", word + "\n", "utf8");
