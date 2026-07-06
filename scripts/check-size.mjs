import { readFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";

const BASIC_ESM_PATH = new URL("../dist/esm/basic.js", import.meta.url);
const FULL_ESM_PATH = new URL("../dist/esm/index.js", import.meta.url);
const BASIC_UMD_PATH = new URL("../dist/jsQR.basic.js", import.meta.url);
const FULL_UMD_PATH = new URL("../dist/jsQR.js", import.meta.url);
const MAX_BASIC_GZIP_BYTES = 25_000;

const importPattern =
  /\bimport\s+(?:[^'"]+\s+from\s+)?["']([^"']+)["']|\bexport\s+[^'"]*\s+from\s+["']([^"']+)["']/g;

async function readEsmGraph(entryUrl) {
  const modules = new Map();

  async function visit(moduleUrl) {
    if (modules.has(moduleUrl.href)) {
      return;
    }

    const source = await readFile(moduleUrl, "utf8");
    modules.set(moduleUrl.href, source);

    for (const match of source.matchAll(importPattern)) {
      const specifier = match[1] ?? match[2];
      if (specifier?.startsWith(".")) {
        await visit(new URL(specifier, moduleUrl));
      }
    }
  }

  await visit(entryUrl);
  return Array.from(modules.values()).join("\n");
}

function gzipSize(source) {
  return gzipSync(Buffer.from(source), { level: 9 }).length;
}

function assertBasicBuild(source, label) {
  const forbiddenPatterns = ["shiftJISTable", "decodeKanji", 'type: "kanji"', "assignmentNumber"];

  for (const pattern of forbiddenPatterns) {
    if (source.includes(pattern)) {
      throw new Error(`${label} unexpectedly contains ${pattern}`);
    }
  }
}

const [basicEsm, fullEsm, basicUmd, fullUmd] = await Promise.all([
  readEsmGraph(BASIC_ESM_PATH),
  readEsmGraph(FULL_ESM_PATH),
  readFile(BASIC_UMD_PATH, "utf8"),
  readFile(FULL_UMD_PATH, "utf8"),
]);

assertBasicBuild(basicEsm, "basic ESM graph");
assertBasicBuild(basicUmd, "basic UMD build");

const basicEsmGzipBytes = gzipSize(basicEsm);
const fullEsmGzipBytes = gzipSize(fullEsm);
const basicUmdGzipBytes = gzipSize(basicUmd);
const fullUmdGzipBytes = gzipSize(fullUmd);

if (basicEsmGzipBytes > MAX_BASIC_GZIP_BYTES) {
  throw new Error(
    `basic ESM graph is ${basicEsmGzipBytes} gzip bytes, above ${MAX_BASIC_GZIP_BYTES}`,
  );
}

if (basicUmdGzipBytes > MAX_BASIC_GZIP_BYTES) {
  throw new Error(
    `basic UMD build is ${basicUmdGzipBytes} gzip bytes, above ${MAX_BASIC_GZIP_BYTES}`,
  );
}

console.log(`Full ESM graph gzip size: ${fullEsmGzipBytes} bytes`);
console.log(`Basic ESM graph gzip size: ${basicEsmGzipBytes} bytes`);
console.log(`Full UMD gzip size: ${fullUmdGzipBytes} bytes`);
console.log(`Basic UMD gzip size: ${basicUmdGzipBytes} bytes`);
