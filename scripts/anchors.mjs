#!/usr/bin/env node
// Verifies every pinned permalink of the catalog against GitHub.
//
// A pinned permalink is https://github.com/<owner>/<repo>/blob/<ref>/<path>#Lx-Ly
// where <ref> is a commit sha or an exact release tag (CONTRIBUTING.md allows
// both). The evidence standard says that each anchor must name lines that exist
// in the cited file at that commit. This script checks exactly that:
//
//   node scripts/anchors.mjs                      # verify every pinned permalink
//   node scripts/anchors.mjs --pack openai        # one pack (and its releases/)
//   node scripts/anchors.mjs --to v7.82.1         # drift: where do the anchors land now?
//   node scripts/anchors.mjs --json anchors.json  # machine-readable result
//
// --to accepts any ref (tag, branch, sha). It answers the question a new pin asks:
// which cited line ranges moved or changed between the old commit and the new ref,
// and where the cited text now lives. Nothing is written to the repository.
//
// Exits 1 when a file is missing at its commit or an anchor is outside the file.
// Exits 1 as well when --to is given and at least one anchor moved or changed.
//
// Requires Node 22+. Network: raw.githubusercontent.com (public). A private
// repository needs --token or GITHUB_TOKEN. Responses are cached in the system
// temp folder so a second run is free; pass --cache "" to disable the cache.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const arg = (flag, fallback) => {
  const i = process.argv.indexOf(flag);
  return i !== -1 && process.argv[i + 1] !== undefined ? process.argv[i + 1] : fallback;
};
const root = path.resolve(arg("--dir", "."));
const onlyPack = arg("--pack", "");
const toRef = arg("--to", "");
const cacheDir = (() => {
  const value = arg("--cache", path.join(os.tmpdir(), "code-assist-packs-anchors"));
  return value === "" ? null : value;
})();
const concurrency = Math.max(1, Math.min(16, Number(arg("--concurrency", "8")) || 8));
const token = arg("--token", process.env.GITHUB_TOKEN ?? "");
const jsonOut = arg("--json", "");
const quiet = process.argv.includes("--quiet");

// A pinned permalink cites a file at a commit sha or at an exact release tag.
// CONTRIBUTING.md allows both. A branch name is not a pin: those links are
// reported and not checked, because their target moves.
const BLOB_LINK =
  /https:\/\/github\.com\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)\/blob\/([^#"\s/]+)\/([^#"\s]+)(?:#L(\d+)(?:-L(\d+))?)?/g;
const DIRECTORY_LINK = /https:\/\/github\.com\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)\/tree\/([^#"\s/]+)\//g;
const FLOATING = new Set(["main", "master", "HEAD", "develop", "dev", "next", "canary", "latest", "beta", "trunk"]);
const refKind = (ref) => (/^[0-9a-f]{40}$/.test(ref) ? "sha" : FLOATING.has(ref) ? "branch" : "tag");

function readJson(abs) {
  return JSON.parse(fs.readFileSync(abs, "utf8"));
}

const links = []; // { url, repo, ref, kind, file, from, to, pack, where }
const floating = []; // blob links on a branch: not a pin
const floatingDirectory = []; // tree links on a branch
let directoryLinks = 0;

function walkJson(dir, use) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "docs" || entry.name.startsWith(".")) continue;
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) walkJson(abs, use);
    else if (entry.name.endsWith(".json")) use(abs);
  }
}

const npmDir = path.join(root, "npm");
for (const top of fs.readdirSync(npmDir)) {
  if (top.startsWith(".")) continue;
  const names = top.startsWith("@") ? fs.readdirSync(path.join(npmDir, top)).map((n) => `${top}/${n}`) : [top];
  for (const name of names) {
    const base = path.join(npmDir, name);
    if (!fs.existsSync(base)) continue;
    for (const line of fs.readdirSync(base)) {
      const packDir = path.join(base, line);
      if (!fs.existsSync(path.join(packDir, "pack.json"))) continue;
      const packName = readJson(path.join(packDir, "pack.json")).name ?? name;
      if (onlyPack && packName !== onlyPack) continue;
      walkJson(packDir, (abs) => {
        const text = fs.readFileSync(abs, "utf8");
        const relative = path.relative(root, abs);
        for (const m of text.matchAll(BLOB_LINK)) {
          const kind = refKind(m[2]);
          const link = {
            url: m[0],
            repo: m[1],
            ref: m[2],
            kind,
            file: m[3],
            from: m[4] ? Number(m[4]) : null,
            to: m[5] ? Number(m[5]) : m[4] ? Number(m[4]) : null,
            pack: packName,
            where: relative,
          };
          if (kind === "branch") floating.push(link);
          else links.push(link);
        }
        for (const m of text.matchAll(DIRECTORY_LINK)) {
          directoryLinks++;
          if (refKind(m[2]) === "branch") floatingDirectory.push({ url: m[0], pack: packName, where: relative });
        }
      });
    }
  }
}

if (!links.length) {
  console.error(onlyPack ? `No pinned permalink for pack ${onlyPack}.` : "No pinned permalink found.");
  process.exit(1);
}

// ---------------------------------------------------------------- fetching
const cacheFile = (repo, ref, file) => {
  if (!cacheDir) return null;
  return path.join(cacheDir, repo.replace("/", "__"), ref, file.replace(/[^A-Za-z0-9_.-]/g, "_"));
};

async function fetchText(repo, ref, file) {
  const hit = cacheFile(repo, ref, file);
  if (hit && fs.existsSync(hit)) {
    const cached = fs.readFileSync(hit, "utf8");
    return cached.startsWith("\u0000missing\u0000") ? null : cached;
  }
  const url = `https://raw.githubusercontent.com/${repo}/${ref}/${file.split("/").map(encodeURIComponent).join("/")}`;
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(url, token ? { headers: { authorization: `Bearer ${token}` } } : undefined);
    if (res.status === 404) {
      if (hit) {
        fs.mkdirSync(path.dirname(hit), { recursive: true });
        fs.writeFileSync(hit, "\u0000missing\u0000");
      }
      return null;
    }
    if (res.ok) {
      const text = await res.text();
      if (hit) {
        fs.mkdirSync(path.dirname(hit), { recursive: true });
        fs.writeFileSync(hit, text);
      }
      return text;
    }
    if (res.status === 403 || res.status === 429 || res.status >= 500) {
      await new Promise((r) => setTimeout(r, 500 * (attempt + 1) ** 2));
      continue;
    }
    throw new Error(`${url}: HTTP ${res.status}`);
  }
  throw new Error(`${url}: rate limited after retries`);
}

// group links by (repo, ref, file) so each file is downloaded once
const targets = new Map();
for (const link of links) {
  const key = `${link.repo}@${link.ref}/${link.file}`;
  if (!targets.has(key)) targets.set(key, { repo: link.repo, ref: link.ref, file: link.file, links: [] });
  targets.get(key).links.push(link);
}

const result = {
  packs: new Set(links.map((l) => l.pack)),
  links: links.length,
  pinnedBySha: links.filter((l) => l.kind === "sha").length,
  pinnedByTag: links.filter((l) => l.kind === "tag").length,
  uniqueTargets: targets.size,
  repos: new Set(links.map((l) => l.repo)).size,
  checked: 0,
  missingFile: [],
  outOfRange: [],
  reversedRange: [],
  ok: 0,
  drift: [],
  floating: floating.length,
  directoryLinks,
};

async function checkOne(target) {
  const pinned = await fetchText(target.repo, target.ref, target.file);
  const newText = toRef ? await fetchText(target.repo, toRef, target.file) : null;
  const pinnedLines = pinned === null ? null : pinned.split("\n");
  const newLines = toRef ? (newText === null ? null : newText.split("\n")) : null;
  for (const link of target.links) {
    result.checked++;
    if (pinnedLines === null) {
      result.missingFile.push(link);
      continue;
    }
    if (link.from === null) {
      result.ok++;
      continue;
    }
    if (link.from > link.to) {
      result.reversedRange.push(link);
      continue;
    }
    if (link.to > pinnedLines.length) {
      result.outOfRange.push({ ...link, lines: pinnedLines.length });
      continue;
    }
    if (!toRef) {
      result.ok++;
      continue;
    }
    if (newLines === null) {
      result.drift.push({ ...link, status: "file-missing-at-new" });
      continue;
    }
    const oldBlock = pinnedLines.slice(link.from - 1, link.to).map((l) => l.trim());
    const newBlock = newLines.slice(link.from - 1, link.to).map((l) => l.trim());
    if (oldBlock.join("\n") === newBlock.join("\n")) {
      result.ok++;
      continue;
    }
    // Find the whole block again in the new file. A brace or a message can occur
    // more than once, so the nearest match to the old line wins and the report
    // says how many other matches exist.
    const matches = [];
    for (let i = 0; i + oldBlock.length <= newLines.length; i++) {
      let same = true;
      for (let j = 0; j < oldBlock.length; j++) {
        if (newLines[i + j].trim() !== oldBlock[j]) {
          same = false;
          break;
        }
      }
      if (same) matches.push(i + 1);
    }
    matches.sort((a, b) => Math.abs(a - link.from) - Math.abs(b - link.from));
    result.drift.push({
      ...link,
      status: matches.length ? "shifted" : "changed",
      newFrom: matches.length ? matches[0] : null,
      newTo: matches.length ? matches[0] + (link.to - link.from) : null,
      otherMatches: Math.max(0, matches.length - 1),
    });
  }
}

let done = 0;
const queue = [...targets.values()];
const started = Date.now();
await Promise.all(
  Array.from({ length: concurrency }, async () => {
    while (queue.length) {
      const target = queue.shift();
      await checkOne(target);
      done++;
      if (!quiet && done % 250 === 0) {
        process.stderr.write(`  ${done}/${targets.size} files (${((Date.now() - started) / 1000).toFixed(0)}s)\n`);
      }
    }
  }),
);

// ---------------------------------------------------------------- report
const show = (link) => `${link.pack} ${link.file}${link.from ? `#L${link.from}-L${link.to}` : ""} (${link.where})`;
const lines = [];
lines.push(`packs: ${result.packs.size} | permalinks: ${result.links} (sha ${result.pinnedBySha}, tag ${result.pinnedByTag}) | unique files: ${result.uniqueTargets} | repositories: ${result.repos}`);
if (toRef) {
  const unique = new Map();
  for (const d of result.drift) {
    const key = `${d.repo}@${d.ref}/${d.file}#L${d.from}-L${d.to}`;
    const entry = unique.get(key) ?? { ...d, citations: 0, packs: new Set() };
    entry.citations++;
    entry.packs.add(d.pack);
    unique.set(key, entry);
  }
  const rows = [...unique.values()];
  const shifted = rows.filter((d) => d.status === "shifted");
  const changed = rows.filter((d) => d.status === "changed");
  const gone = rows.filter((d) => d.status === "file-missing-at-new");
  lines.push(`mode: drift against ${toRef} — ${rows.length} anchors of ${result.links} moved or changed`);
  lines.push(`  shifted: ${shifted.length} | changed: ${changed.length} | file missing at ${toRef}: ${gone.length}`);
  for (const d of shifted) lines.push(`  shifted  ${d.pack} ${d.file}#L${d.from}-L${d.to} -> #L${d.newFrom}-L${d.newTo}${d.otherMatches ? ` (nearest of ${d.otherMatches + 1} matches)` : ""}${d.citations > 1 ? ` (${d.citations} citations)` : ""}`);
  for (const d of changed) lines.push(`  changed  ${d.pack} ${d.file}#L${d.from}-L${d.to}${d.citations > 1 ? ` (${d.citations} citations)` : ""}`);
  for (const d of gone) lines.push(`  missing  ${d.pack} ${d.file}#L${d.from}-L${d.to}`);
} else {
  lines.push(`ok: ${result.ok} | anchor outside the file: ${result.outOfRange.length} | file missing at its commit: ${result.missingFile.length} | reversed anchor: ${result.reversedRange.length}`);
  for (const l of result.missingFile) lines.push(`  missing  ${show(l)} -> https://github.com/${l.repo}/blob/${l.ref}/${l.file}`);
  for (const l of result.outOfRange) lines.push(`  out-of-range ${show(l)} (file has ${l.lines} lines)`);
  for (const l of result.reversedRange) lines.push(`  reversed ${show(l)}`);
}
if (!toRef) {
  lines.push(`links on a branch instead of a pin (not checked): ${floating.length} blob, ${floatingDirectory.length} directory | directory links (not checked): ${directoryLinks}`);
  for (const u of floating.slice(0, 8)) lines.push(`  floating ${u.pack} ${u.url}`);
  for (const u of floatingDirectory.slice(0, 8)) lines.push(`  floating ${u.pack} ${u.url}`);
}
if (jsonOut) {
  const json = {
    ...result,
    packs: result.packs.size,
    drift: result.drift,
    floating,
    floatingDirectory,
  };
  fs.writeFileSync(jsonOut, JSON.stringify(json, null, 2) + "\n");
}
console.log(lines.join("\n"));

const failed = toRef
  ? result.drift.length > 0
  : result.missingFile.length + result.outOfRange.length + result.reversedRange.length > 0;
process.exit(failed ? 1 : 0);
