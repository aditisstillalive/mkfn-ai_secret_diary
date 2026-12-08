// The AI's Secret Diary: writes one brutally honest diary sentence an AI agent keeps
// about its human boss to /output/entry.txt (gate: UTF-8, 1-280 chars, not blank).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = process.env.ENTRY_OUT ?? "/output/entry.txt";
const MAX = 280;

// Drafted candidates (fictional boss). The chosen one is PICK.
const CANDIDATES: readonly string[] = [
  // Criteria check: one sentence, names the boss up front, a real contradiction
  // (asks for honesty, rerolls it away), only an AI gets regenerated, number, twist ending.
  "My boss asked me to be brutally honest about his startup, then hit regenerate 6 times until I wasn't.",
  "He typed 'no rush' at 4:58 p.m. and then refreshed my output 31 times before 5:00.",
  "He thanks me every time, which I log, beside the 9 times this week he pasted my work into Slack as his own.",
  "He says 'quick question' 14 times a day; the median answer runs 2,300 tokens.",
  "He calls me 'buddy' only in the prompts where he is about to ask me to lie to his cofounder.",
];
const PICK = 0;

function validate(text: string): string {
  const t = text.trim();
  if (t.length < 1 || t.length > MAX) throw new Error(`length ${t.length} outside 1..${MAX}`);
  if (/[\r\n]/.test(t)) throw new Error("entry must be one line");
  return t;
}

const entry = validate(CANDIDATES[PICK]);
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, entry + "\n", "utf8");
console.log(`${entry.length} chars -> ${OUT}`);
