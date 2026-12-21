import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The alarm rang inside my dream, so I hit snooze in there and woke up legally innocent.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
