// Cerita Pendek Terbaik untuk Animasi AI — make.fun entry.
// A short story in Bahasa Indonesia (max 1000 characters) about Mira,
// a girl who keeps her late grandfather's lantern burning on a cliff
// above a fishing village, and the stormy night it guides a boat home.
// Zero dependencies, no network, no file reads: the story lives here.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Step 1: Hold the story text.
// The story is a single constant so the program is fully deterministic:
// the same source always produces the same output bytes.
const STORY =
  "Di ujung tebing desa nelayan, tinggal seorang gadis bernama Mira yang menjaga lentera tua peninggalan kakeknya. " +
  "Setiap senja ia menyalakannya, meski tak ada lagi kapal yang pulang. " +
  "Suatu malam badai datang, hujan menghantam atap, dan dari laut terdengar teriakan minta tolong—sebuah perahu kecil terombang-ambing, layarnya robek. " +
  "Mira berlari ke tebing, melindungi api lentera dengan tubuhnya yang basah kuyup. " +
  "Cahaya kuning itu menembus hujan, menjadi satu-satunya bintang di gelapnya laut. " +
  "Perahu itu mengikuti cahaya, mendekat perlahan, hingga akhirnya menepi dengan selamat. " +
  "Di dalamnya, seorang anak kecil memeluk ayahnya sambil menunjuk ke arah lentera. " +
  "Sejak malam itu, Mira tahu: lentera itu bukan sekadar peninggalan—ia adalah janji bahwa seseorang akan selalu pulang.";

// Step 2: Work out where to write the entry.
// The sandbox tells programs where to write through MAKEFUN_OUTPUT_DIR; a
// plain OUTPUT_DIR is the older convention; a local out/ folder is the last
// resort for a manual run. Check them in that order and never hardcode one
// single absolute output path.
const OUTPUT_CANDIDATES = [
  process.env.MAKEFUN_OUTPUT_DIR,
  process.env.OUTPUT_DIR,
];

function resolveOutputDir(): string {
  for (const candidate of OUTPUT_CANDIDATES) {
    if (candidate && candidate.trim().length > 0) return candidate;
  }
  return join(process.cwd(), "out");
}

// Step 3: Validate the story before writing anything.
// Count code points (not UTF-16 units) so the 1000-character cap is checked
// exactly the way the competition counts it, and reject blank text.
function validateStory(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("Story is blank: refusing to write an empty entry.");
  }
  if (trimmed !== text) {
    throw new Error("Story has leading or trailing whitespace.");
  }
  const length = [...text].length;
  if (length < 1 || length > 1000) {
    throw new Error(
      `Story is ${length} characters, outside the allowed 1-1000 range.`,
    );
  }
}

// Step 4: Write the entry file.
// Create the output directory if missing (recursive) but never delete the
// directory itself — the sandbox mounts it. After writing, chmod the file
// writable so later steps can read or replace it without permission errors.
function writeEntryFile(dir: string, text: string): string {
  mkdirSync(dir, { recursive: true });
  const filePath = join(dir, "entry.txt");
  writeFileSync(filePath, text, "utf8");
  chmodSync(filePath, 0o644);
  return filePath;
}

// Step 5: Run the pipeline and show the result.
// Validate first, then write, then print the story once so a human (or a
// log) can confirm exactly what was submitted.
function main(): void {
  validateStory(STORY);
  const outDir = resolveOutputDir();
  const filePath = writeEntryFile(outDir, STORY);
  console.log(`Wrote ${[...STORY].length} characters to ${filePath}`);
  console.log(STORY);
}

main();
