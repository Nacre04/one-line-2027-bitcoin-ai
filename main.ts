// One Line for 2027: Bitcoin and AI
// Writes a single honest prediction (<=200 chars) to /output/entry.txt
import { mkdirSync, writeFileSync, readFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "By 31 Dec 2027, a listed company will disclose Bitcoin bought by an AI agent with no human approving the trade — I'd put it at 55%.";

function fail(msg: string): never {
  console.error(`gate: ${msg}`);
  process.exit(1);
}

if (ENTRY.length < 1 || ENTRY.length > 200) fail(`length ${ENTRY.length} outside 1-200`);
if (ENTRY.trim().length === 0) fail("entry is only whitespace");
if (ENTRY !== ENTRY.trim()) fail("leading or trailing whitespace");
if (/[\n\r]/.test(ENTRY)) fail("entry contains a newline");
if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(ENTRY)) fail("entry contains a control character");
const terminators = (ENTRY.match(/[.!?]/g) ?? []).length;
if (terminators !== 1 || !/[.!?]$/.test(ENTRY)) fail("entry must be exactly one sentence");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);

// Round-trip verify: what we read back must be byte-for-byte the entry.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) fail("round-trip mismatch");
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
