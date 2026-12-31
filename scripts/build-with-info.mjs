import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const GENERATED_DIR = path.join(ROOT_DIR, 'src', 'generated');
const BUILD_INFO_PATH = path.join(GENERATED_DIR, 'buildInfo.ts');
const WAKU_BIN = path.join(ROOT_DIR, 'node_modules', '.bin', 'waku');

function readPackageVersion() {
  const raw = readFileSync(path.join(ROOT_DIR, 'package.json'), 'utf8');
  const parsed = JSON.parse(raw);
  if (!parsed || typeof parsed !== 'object' || typeof parsed.version !== 'string') {
    throw new Error('package.json is missing a valid string version');
  }
  return parsed.version.trim();
}

function resolveCommitId() {
  const fromEnv = process.env.GITHUB_SHA?.trim();
  if (fromEnv) {
    return fromEnv.slice(0, 7);
  }

  try {
    const gitSha = execFileSync('git', ['rev-parse', '--short', 'HEAD'], {
      cwd: ROOT_DIR,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (gitSha) {
      return gitSha.slice(0, 7);
    }
  } catch {
    return 'unknown';
  }

  return 'unknown';
}

const version = readPackageVersion();
const commitId = resolveCommitId();
const buildMonth = new Date().toISOString().slice(0, 7);

mkdirSync(GENERATED_DIR, { recursive: true });
writeFileSync(
  BUILD_INFO_PATH,
  `export const buildInfo = ${JSON.stringify({ version, commitId, buildMonth })} as const;\n`,
  'utf8',
);

const prepareResult = spawnSync(process.execPath, ['scripts/prepare-fonts.mjs'], {
  cwd: ROOT_DIR,
  stdio: 'inherit',
});
if (prepareResult.error || prepareResult.status !== 0) {
  if (prepareResult.error) {
    console.error(prepareResult.error);
  }
  process.exit(prepareResult.status ?? 1);
}

if (process.argv.includes('--prepare-only')) {
  process.exit(0);
}

const buildResult = spawnSync(WAKU_BIN, ['build'], {
  cwd: ROOT_DIR,
  stdio: 'inherit',
});
if (buildResult.error) {
  console.error(buildResult.error);
}
process.exit(buildResult.status ?? 1);
