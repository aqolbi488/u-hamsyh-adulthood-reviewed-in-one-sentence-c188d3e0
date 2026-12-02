import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Ordered freedom, got a 6am alarm, a leaking tap, and laundry that multiplies overnight — one star, would not recommend.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
