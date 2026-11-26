// Sorry, I Heard That Wrong — the entry runner.
//
// The bounty asks for a single line of at most 140 characters: the apology
// a smart speaker gives its owner after mishearing them. This program takes
// that line out of entry.txt, makes sure it is exactly what the bounty
// allows, and copies it to the file the judge reads.
//
// It has no dependencies and makes no network calls. It runs on Node 22
// and Node 24, from any working directory, because it finds entry.txt
// relative to this file rather than relative to where it was launched.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Where the judge expects the line, unless told otherwise.
const OUTPUT_VAR = "MAKEFUN_OUTPUT_DIR";
const DEFAULT_OUT = "/output";

// The bounty caps the line at 140 characters, and a line needs at least 1.
const LIMIT = 140;
const ENTRY_FILE = "entry.txt";

function die(reason: string): never {
  console.error(`entry runner: ${reason}`);
  process.exit(1);
}

async function loadEntry(): Promise<{ text: string; raw: Buffer }> {
  const folder = dirname(fileURLToPath(import.meta.url));
  const path = join(folder, ENTRY_FILE);

  let raw: Buffer;
  try {
    raw = await readFile(path);
  } catch (cause) {
    die(`cannot read ${path}: ${(cause as Error).message}`);
  }

  let text: string;
  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(raw);
  } catch {
    die(`${path} is not valid UTF-8`);
  }
  return { text, raw: raw! };
}

function checkEntry(text: string, path: string): number {
  // One line means one line: a newline anywhere, even at the end,
  // would hand the judge two lines instead of one.
  if (text.includes("\r") || text.includes("\n")) {
    die(`${path} must hold exactly one line, with no line breaks`);
  }

  // Count what a reader sees. Spreading the string counts Unicode code
  // points, so an em dash or an emoji is one character, not two or three.
  const chars = [...text].length;
  if (chars < 1 || chars > LIMIT) {
    die(`${path} must hold 1-${LIMIT} characters, but holds ${chars}`);
  }

  if (text.trim().length === 0) {
    die(`${path} must not be blank or only whitespace`);
  }

  // A stray space at either end would go to the judge unnoticed, so
  // treat it as a defect instead of trimming it away silently.
  if (text !== text.trim()) {
    die(`${path} must not start or end with whitespace`);
  }

  return chars;
}

async function emit(raw: Buffer, outDir: string): Promise<string> {
  const dest = join(outDir, ENTRY_FILE);
  await mkdir(outDir, { recursive: true });
  await writeFile(dest, raw);

  // Prove the copy is exact before claiming success: read the file back
  // and compare it byte for byte with what was read from entry.txt.
  const back = await readFile(dest);
  if (!back.equals(raw)) {
    die(`${dest} differs from the entry that was read`);
  }
  return dest;
}

async function run(): Promise<void> {
  const { text, raw } = await loadEntry();
  const chars = checkEntry(text, ENTRY_FILE);
  const outDir = process.env[OUTPUT_VAR] ?? DEFAULT_OUT;
  const dest = await emit(raw, outDir);

  console.log(`wrote: ${dest}`);
  console.log(`characters: ${chars}`);
  console.log(`bytes: ${raw.length}`);
  console.log(`line: ${text}`);
}

run().catch((cause: unknown) => {
  die(cause instanceof Error ? cause.message : String(cause));
});
