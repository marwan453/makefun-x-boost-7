// main.ts — entry program for the make.fun "Boost make.fun's newest posts on X" bounty.
//
// The entry's work is the four X posts listed in POSTS.json. This program
// checks that the list is well formed and then copies POSTS.json byte for
// byte into the output directory. It writes nothing else, needs no network,
// and uses only the Node.js standard library.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const postsPath = join(botDir, "POSTS.json");

const raw = readFileSync(postsPath);
const data = JSON.parse(raw.toString("utf8"));

if (typeof data !== "object" || data === null || Array.isArray(data)) {
  throw new Error("POSTS.json must be an object with a posts list");
}

const posts = data.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must list between 1 and 4 posts");
}

const seenIds = new Set<string>();
let handle: string | null = null;

for (const entry of posts) {
  if (typeof entry !== "string") {
    throw new Error("every post in POSTS.json must be a URL string");
  }
  const match = entry.match(
    /^https?:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)/,
  );
  if (!match) {
    throw new Error(`not a valid X post address: ${entry}`);
  }
  const entryHandle = match[1];
  const entryId = match[2];
  if (entryHandle.toLowerCase() === "makefunai") {
    throw new Error("a post may not be from @makefunai itself");
  }
  if (handle === null) {
    handle = entryHandle;
  } else if (entryHandle.toLowerCase() !== handle.toLowerCase()) {
    throw new Error("all posts must come from one X account");
  }
  if (seenIds.has(entryId)) {
    throw new Error(`post listed twice: ${entryId}`);
  }
  seenIds.add(entryId);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "POSTS.json");
writeFileSync(outPath, raw);

// Prove the copy is byte for byte: read the output back and compare it
// with the input. If anything differs, fail loudly instead of passing a
// list the repository does not actually hold.
const written = readFileSync(outPath);
if (!written.equals(raw)) {
  throw new Error("output POSTS.json differs from the input file");
}

console.log(
  `Validated ${posts.length} posts from @${handle}; copied POSTS.json to ${outDir}/POSTS.json`,
);
