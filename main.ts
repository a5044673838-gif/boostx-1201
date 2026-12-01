// boostx-1201 — entry for make.fun bounty boost-x-daily-20261201-0600.
//
// Reads POSTS.json from the repository root, validates its shape, then
// copies it byte-for-byte into the output directory. Nothing else:
// no network, no clock, no writes outside the output directory.
// Node 22+, standard library only.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The harness tells us where the repo lives and where output goes.
const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const inputPath = join(botDir, "POSTS.json");
const outputPath = join(outDir, "POSTS.json");

// A post entry must look like https://x.com/<handle>/status/<digits>.
const postPattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;

function fail(message: string): never {
  console.error(`boostx-1201: ${message}`);
  process.exit(1);
}

const raw = await readFile(inputPath).catch(() => {
  fail(`cannot read ${inputPath}`);
});

let data: unknown;
try {
  data = JSON.parse(raw.toString("utf8"));
} catch {
  fail("POSTS.json is not valid JSON");
}

if (typeof data !== "object" || data === null || !("posts" in data)) {
  fail('POSTS.json must be an object with a "posts" field');
}

const posts = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  fail('"posts" must be a list of 1 to 4 entries');
}

for (const post of posts) {
  if (typeof post !== "string" || !postPattern.test(post)) {
    fail(`invalid post URL: ${String(post)}`);
  }
}

// Each entry must quote or reply to a different pool post, so the list
// must not repeat a URL.
if (new Set(posts).size !== posts.length) {
  fail('"posts" must not contain duplicates');
}

// Validation passed: copy the original bytes unchanged.
await mkdir(outDir, { recursive: true });
await writeFile(outputPath, raw);
