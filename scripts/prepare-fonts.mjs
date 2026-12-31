import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import subsetFont from 'subset-font';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC_DIR = path.join(ROOT_DIR, 'src');
const GENERATED_DIR = path.join(SRC_DIR, 'generated');
const FONTS_DIR = path.join(ROOT_DIR, 'fonts');
const OUTPUT_DIR = path.join(ROOT_DIR, 'generated-fonts');
const SOURCE_EXTENSIONS = new Set(['.ts', '.tsx', '.css']);
const CONDENSED_ALPHA_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz .-';
const EXTRA_LATIN_CHARS = '·©–—';

function isLatinCodePoint(cp) {
  return (cp >= 0x20 && cp <= 0x024f) || (cp >= 0x1e00 && cp <= 0x1eff);
}

function isCjkCodePoint(cp) {
  return (
    (cp >= 0x3000 && cp <= 0x303f) ||
    (cp >= 0x2e80 && cp <= 0x9fff) ||
    (cp >= 0xf900 && cp <= 0xfaff) ||
    (cp >= 0xfe30 && cp <= 0xfe4f) ||
    (cp >= 0xff00 && cp <= 0xffef) ||
    (cp >= 0x20000 && cp <= 0x2ceaf)
  );
}

async function collectSourceFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (fullPath === GENERATED_DIR) {
      continue;
    }
    if (entry.isDirectory()) {
      files.push(...(await collectSourceFiles(fullPath)));
    } else if (entry.isFile() && SOURCE_EXTENSIONS.has(path.extname(entry.name))) {
      files.push(fullPath);
    }
  }
  return files;
}

function buildCharSets(sourceText) {
  const latinSet = new Set();
  for (let cp = 0x20; cp <= 0x7e; cp += 1) {
    latinSet.add(String.fromCodePoint(cp));
  }
  for (const ch of EXTRA_LATIN_CHARS) {
    latinSet.add(ch);
  }

  const cjkSet = new Set();

  for (const ch of sourceText) {
    const cp = ch.codePointAt(0);
    if (isLatinCodePoint(cp)) {
      latinSet.add(ch);
    } else if (isCjkCodePoint(cp)) {
      cjkSet.add(ch);
    }
  }

  return {
    latinChars: Array.from(latinSet).join(''),
    condensedAlphaChars: CONDENSED_ALPHA_CHARS,
    cjkChars: Array.from(cjkSet).join(''),
  };
}

async function main() {
  const sourceFiles = await collectSourceFiles(SRC_DIR);
  const contents = await Promise.all(sourceFiles.map((filePath) => readFile(filePath, 'utf8')));
  const { latinChars, condensedAlphaChars, cjkChars } = buildCharSets(contents.join('\n'));

  const jobs = [
    { file: 'IoskeleyMono-Regular.woff2', chars: latinChars },
    { file: 'IoskeleyMono-Medium.woff2', chars: latinChars },
    { file: 'IoskeleyMono-SemiBold.woff2', chars: latinChars },
    { file: 'IoskeleyMono-Bold.woff2', chars: latinChars },
    { file: 'IoskeleyMono-Condensed.woff2', chars: condensedAlphaChars },
    { file: 'NotoSansSC.woff2', chars: cjkChars },
  ];

  await mkdir(OUTPUT_DIR, { recursive: true });

  for (const job of jobs) {
    const inputPath = path.join(FONTS_DIR, job.file);
    const outputPath = path.join(OUTPUT_DIR, job.file);
    const fontBuffer = await readFile(inputPath);
    const subsetBuffer = await subsetFont(fontBuffer, job.chars, { targetFormat: 'woff2' });
    await writeFile(outputPath, subsetBuffer);
    console.log(
      `${job.file}: ${fontBuffer.byteLength} -> ${subsetBuffer.byteLength} bytes (${Array.from(job.chars).length} chars)`,
    );
  }
}

await main();
