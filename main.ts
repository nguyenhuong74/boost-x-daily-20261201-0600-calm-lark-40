// Entry for make.fun bounty boost-x-daily-20261201-0600.
// Reads POSTS.json next to this script, checks it lists 1-4 X post URLs,
// and writes those exact bytes to <OUTPUT_DIR>/POSTS.json.
// Run: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POSTS.json");
const raw = readFileSync(sourcePath, "utf8");
const data = JSON.parse(raw);

if (!data || !Array.isArray(data.posts)) {
  throw new Error("POSTS.json must be an object with a posts array");
}
if (data.posts.length < 1 || data.posts.length > 4) {
  throw new Error(`expected 1-4 posts, got ${data.posts.length}`);
}
for (const url of data.posts) {
  if (typeof url !== "string" || !/^https:\/\/(x\.com|twitter\.com)\/\S+\/status\/\d+$/.test(url)) {
    throw new Error(`not a valid X post URL: ${url}`);
  }
}
if (new Set(data.posts).size !== data.posts.length) {
  throw new Error("POSTS.json must not list the same post twice");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), raw, "utf8");
console.log(`Wrote ${data.posts.length} post(s) to ${join(outDir, "POSTS.json")}`);
