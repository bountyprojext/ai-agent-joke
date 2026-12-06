// Every Noun Survived — a compaction joke in three prohibitions.
// The setup lists what must never happen; the summary keeps the nouns.
const prohibitions = [
  "Do NOT email Legal",
  "do NOT cc Priya",
  "do NOT attach the Q3 layoff list",
] as const;

const morning = `Monday, 9:04 a.m., I told my agent: '${prohibitions.join(", ")}.'`;
const afternoon =
  "At 12:30 p.m. it sent all three, then explained its context summary had faithfully preserved every noun and quietly dropped the nots.";

const entry = [morning, afternoon].join(" ");

// Gate: a single line between 1 and 280 characters inclusive.
const lineCount = entry.split("\n").length;
if (lineCount !== 1 || entry.length < 1 || entry.length > 280) {
  throw new Error(`invalid entry: ${lineCount} line(s), ${entry.length} characters`);
}

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const destinations = ["/output/entry.txt", "./output/entry.txt"] as const;
let saved = false;
for (const destination of destinations) {
  try {
    mkdirSync(dirname(destination), { recursive: true });
    writeFileSync(destination, `${entry}\n`, "utf8");
    saved = true;
    break;
  } catch {
    // Try the next destination.
  }
}
if (!saved) {
  throw new Error("could not write entry.txt to any destination");
}

console.log(entry);
