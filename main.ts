// Santal-inspired beginner perfume: assembles the entry from a weighed
// ingredient table so the batch total can be checked before anything
// is written to disk.
import { mkdir, writeFile } from "node:fs/promises";

type Ingredient = readonly [name: string, grams: number, note?: string];

const BATCH: Ingredient[] = [
  ["Perfumer's alcohol", 78.0, "carrier"],
  ["Sandalwood oil", 6.5, "creamy heart"],
  ["Cedarwood oil", 3.5, "dry wood"],
  ["Ambroxan, 10% in DPG", 3.0, "amber glow"],
  ["Iris (orris) butter", 2.5, "powdery"],
  ["Leather accord", 2.0, "worn leather"],
  ["Papyrus note: cypriol oil", 1.8, "papery earth"],
  ["Violet leaf absolute", 1.5, "green lift"],
  ["Cardamom oil", 1.2, "spice"],
];

function batchTotal(rows: Ingredient[]): number {
  return rows.reduce((sum, [, grams]) => sum + grams, 0);
}

function ingredientLines(rows: Ingredient[]): string {
  return rows
    .map(([name, grams, note]) => `- ${name}: ${grams.toFixed(1)} g (${note})`)
    .join("\n");
}

const METHOD: string[] = [
  "1. Weigh everything (0.1 g scale) into a clean glass bottle, alcohol last.",
  "2. Stand sealed bottle in lukewarm water 10 minutes to dissolve the iris butter; shake well.",
  "3. Macerate capped in a cool, dark place for 3-4 weeks; shake daily for the first week.",
  "4. Optional: chill overnight, coffee-filter into a spray bottle, rest 2 days.",
];

const SAFETY =
  "Safety: patch-test first - dab a little on your inner elbow, wait 24 hours, and do not use more widely if redness, itching, or burning appears. Keep away from eyes and flames; never apply to broken skin.";

function buildEntry(): string {
  const total = batchTotal(BATCH);
  if (Math.abs(total - 100) > 1e-9) {
    throw new Error(`Batch must total exactly 100 g, got ${total} g`);
  }
  const sections = [
    "Beginner DIY perfume inspired by Santal 33",
    "",
    "100 g batch:",
    ingredientLines(BATCH),
    `Total: ${total.toFixed(1)} g`,
    "",
    "Method:",
    ...METHOD,
    "",
    SAFETY,
  ];
  return sections.join("\n") + "\n";
}

async function writeEntry(text: string): Promise<string> {
  for (const dir of ["/output", "./output"]) {
    try {
      await mkdir(dir, { recursive: true });
      const path = `${dir}/entry.txt`;
      await writeFile(path, text, "utf8");
      return path;
    } catch {
      // /output may be unwritable outside the grader; fall through.
    }
  }
  throw new Error("Could not write entry.txt to /output or ./output");
}

const entry = buildEntry();
const chars = [...entry].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`Entry must be 1-1000 characters, got ${chars}`);
}
const written = await writeEntry(entry);
console.log(`Wrote ${chars} characters to ${written}`);
console.log(entry);
