// Sorry, I Heard That Wrong — make.fun entry program.
//
// Reads the one-line entry from entry.txt next to this file and copies it
// byte for byte to <output dir>/entry.txt, after checking it is a single
// line of 1-140 characters. Zero dependencies, no network, runs on Node
// 22/24. The output directory comes from MAKEFUN_OUTPUT_DIR, or /output
// when that variable is not set.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUTPUT_ENV = "MAKEFUN_OUTPUT_DIR";
const FALLBACK_OUTPUT_DIR = "/output";
const MIN_CHARS = 1;
const MAX_CHARS = 140;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

async function main(): Promise<void> {
  // Locate entry.txt next to this script, independent of the CWD.
  const here = dirname(fileURLToPath(import.meta.url));
  const sourcePath = join(here, "entry.txt");

  let source: Buffer;
  try {
    source = await readFile(sourcePath);
  } catch (error) {
    fail(`cannot read ${sourcePath}: ${(error as Error).message}`);
  }

  // Decode as strict UTF-8; invalid bytes are a hard error.
  let entry: string;
  try {
    entry = new TextDecoder("utf-8", { fatal: true }).decode(source);
  } catch {
    fail(`${sourcePath} is not valid UTF-8`);
  }

  // The entry must be exactly one line: no CR or LF anywhere, not even
  // a trailing newline, so the file the judge reads is a single line.
  if (entry.includes("\r") || entry.includes("\n")) {
    fail(`${sourcePath} must contain exactly one line (no CR or LF)`);
  }

  // Count characters as Unicode code points, not UTF-16 units, so an
  // emoji or an em dash counts as one character each.
  const charCount = [...entry].length;
  if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
    fail(
      `${sourcePath} must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${charCount}`,
    );
  }

  // A line of only spaces or tabs is not an entry.
  if (entry.trim().length === 0) {
    fail(`${sourcePath} must not be empty or only whitespace`);
  }

  // No leading or trailing whitespace: the judge reads the line as-is,
  // so a stray space would silently change the entry.
  if (entry !== entry.trim()) {
    fail(`${sourcePath} must not have leading or trailing whitespace`);
  }

  const outputDir = process.env[OUTPUT_ENV] ?? FALLBACK_OUTPUT_DIR;
  const outputPath = join(outputDir, "entry.txt");

  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, source);

  // Read the output back and confirm it matches the source byte for byte.
  const written = await readFile(outputPath);
  if (!written.equals(source)) {
    fail(`${outputPath} does not match ${sourcePath} byte for byte`);
  }

  console.log(`output: ${outputPath}`);
  console.log(`characters: ${charCount}`);
  console.log(`bytes: ${source.length}`);
  console.log(`entry: ${entry}`);
}

main().catch((error: unknown) => {
  fail(error instanceof Error ? error.message : String(error));
});
