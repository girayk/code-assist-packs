#!/usr/bin/env node
// Prepares a verified release pin for a newer version of one pack.
//
// The two commands follow the work a new release asks for:
//
//   node scripts/upstream.mjs survey
//   node scripts/upstream.mjs candidate --pack openai --version 7.82.1 --ref <sha|tag>
//
// survey compares every pack with the npm registry and lists the packs that are
// behind. candidate maps the proof links of every blocking rule from the pinned
// commit to the new ref, writes the release file and names the rules that still
// need a person: a rule without an upstream test and without a documentation
// contract, a cited block that changed, or a rule the loader does not accept in
// a release file (evidenceVersion).
//
//   --dir <path>            packs checkout (default: .)
//   --cache <path>          raw.githubusercontent cache (default: system temp;
//                           --cache "" disables it)
//   --json <file>           machine-readable result of survey
//   --out <file>            write the candidate JSON there
//   --write                 write the candidate into the pack (releases/<version>.json)
//   --summary <file>        JSON summary for a workflow step
//   --contracts-from <file> reuse the contract links of an earlier release file
//   --requires <pkg>=<ver>  companion version of the new release, repeatable. A pack
//                           with requires needs every companion version here: the
//                           script cannot know whether a companion follows the pack.
//
// Exit codes of candidate: 0 every blocking rule is pinned, 2 a person must look
// at the review list, 1 an error. survey exits 0 and prints the list.
//
// Requires Node 22+. The block alignment is the one of scripts/anchors.mjs: the
// cited lines are compared with the new ref, and a moved block is searched again
// in the whole file; the nearest match wins.

import { fileURLToPath } from "node:url";
import {createHash} from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const RULE_ID = /^[A-Z][A-Z0-9]*(-[A-Z0-9]+)*(-\d+)?$/;
const PERMALINK =
  /^https:\/\/github\.com\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)\/blob\/([^#"\s/]+)\/([^#"\s]+?)(?:#L(\d+)(?:-L(\d+))?)?$/;

const flags = new Map();
const positional = [];
for (let i = 2; i < process.argv.length; i++) {
  const a = process.argv[i];
  if (a.startsWith("--")) {
    const next = process.argv[i + 1];
    if (next !== undefined && !next.startsWith("--")) {
      flags.set(a.slice(2), next);
      i++;
    } else flags.set(a.slice(2), true);
  } else positional.push(a);
}
const flag = (name, fallback = "") => {
  const v = flags.get(name);
  return v === undefined || v === true ? fallback : v;
};
const has = (name) => flags.get(name) !== undefined && flags.get(name) !== false;
const repeated = (name) => {
  const out = [];
  for (let i = 2; i < process.argv.length; i++) {
    if (process.argv[i] === `--${name}` && process.argv[i + 1] !== undefined) out.push(process.argv[i + 1]);
  }
  return out;
};

const root = path.resolve(flag("dir", "."));
const cacheDir = (() => {
  const v = flag("cache", path.join(os.tmpdir(), "code-assist-packs-upstream"));
  return v === "" ? null : v;
})();

// ------------------------------------------------------------------ pack layout

function packEntries() {
  const out = [];
  const npmDir = path.join(root, "npm");
  for (const top of fs.readdirSync(npmDir)) {
    if (top.startsWith(".")) continue;
    const names = top.startsWith("@") ? fs.readdirSync(path.join(npmDir, top)).map((n) => `${top}/${n}`) : [top];
    for (const dependency of names) {
      const base = path.join(npmDir, dependency);
      if (!fs.existsSync(base)) continue;
      for (const line of fs.readdirSync(base)) {
        const dir = path.join(base, line);
        const file = path.join(dir, "pack.json");
        if (!fs.existsSync(file)) continue;
        const pack = JSON.parse(fs.readFileSync(file, "utf8"));
        const releases = fs.existsSync(path.join(dir, "releases"))
          ? fs.readdirSync(path.join(dir, "releases")).filter((n) => n.endsWith(".json"))
          : [];
        out.push({ name: pack.name, dependency, version: pack.version, dir, pack, releases });
      }
    }
  }
  return out.sort((a, b) => a.name.localeCompare(b.name));
}

// The engine collects rules from a fixed list of pack keys. Walking the tree for
// objects with a rule id and a source link finds the same set: 1221 rules of the
// 100 packs today. bestPractices carry an id and a link too, so they are skipped.
function walkRules(node, out = []) {
  if (Array.isArray(node)) {
    for (const v of node) walkRules(v, out);
    return out;
  }
  if (!node || typeof node !== "object") return out;
  if (
    typeof node.id === "string" &&
    RULE_ID.test(node.id) &&
    typeof node.source === "string" &&
    /^https:\/\//.test(node.source)
  ) {
    out.push({
      id: node.id,
      advisory: Boolean(node.advisory),
      source: node.source,
      test: node.test,
      contract: node.contract,
      evidenceVersion: node.evidenceVersion,
      since: node.since,
    });
  }
  for (const k of Object.keys(node)) {
    if (k === "bestPractices") continue;
    walkRules(node[k], out);
  }
  return out;
}

// ------------------------------------------------------------------ fetching

export function proofKey(repo,ref,file) {
  if (!/^[a-f0-9]{40}$/.test(ref)) return null;
  return createHash("sha256").update(JSON.stringify([repo,ref,file])).digest("hex");
}

async function rawLines(repo, ref, file, directory=cacheDir) {
  const key = proofKey(repo,ref,file);
  const hit = directory && key && path.join(directory,key);
  if (hit && fs.existsSync(hit)) {
    const text = fs.readFileSync(hit, "utf8");
    return text.startsWith("\u0000missing\u0000") ? null : text.split("\n");
  }
  const url = `https://raw.githubusercontent.com/${repo}/${ref}/${file.split("/").map(encodeURIComponent).join("/")}`;
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(url,{signal:AbortSignal.timeout(15000)});
    if (res.status === 404) return null;
    if (res.ok) {
      const text = await res.text();
      if (hit) {
        fs.mkdirSync(path.dirname(hit), { recursive: true });
        fs.writeFileSync(hit, text);
      }
      return text.split("\n");
    }
    if (res.status === 403 || res.status === 429 || res.status >= 500) {
      await new Promise((r) => setTimeout(r, 500 * (attempt + 1) ** 2));
      continue;
    }
    throw new Error(`${url}: HTTP ${res.status}`);
  }
  throw new Error(`${url}: rate limited after retries`);
}

// Read a small rotating sample of existing proof anchors, even on quiet days.
// This reports availability only and never certifies an unpublished version.
export async function sampleAnchors(lines, day, directory, read=rawLines) {
  const links = new Set();
  for (const {pack} of lines) {
    for (const rule of walkRules(pack)) {
      if (rule.advisory) continue;
      for (const url of [rule.source,rule.test]) {
        const m = url?.match(PERMALINK);
        if (m?.[4] && proofKey(m[1],m[2],m[3])) links.add(url);
      }
    }
  }
  const all=[...links].sort();
  const size=Math.min(4,all.length);
  const sample=Array.from({length:size},(_,i)=>all[(day*size+i)%all.length]);
  const results=await Promise.all(sample.map(async url=>{
    const [,repo,ref,file,a,b]=url.match(PERMALINK);
    try {
      const rows=await read(repo,ref,file,directory);
      if(rows && +a>0 && +(b??a)>=+a && +(b??a)<=rows.length) return null;
    } catch { /* Report missing or unavailable sources without granting evidence. */ }
    return url;
  }));
  return {count:size,unavailable:results.filter(Boolean)};
}

// ------------------------------------------------------------------ survey

const registryCache = () => (cacheDir ? path.join(cacheDir, "registry") : null);

async function registry(name, fresh = false) {
  const dir = fresh ? null : registryCache();
  const file = dir ? path.join(dir, name.replace("/", "__") + ".json") : null;
  if (file && fs.existsSync(file)) return JSON.parse(fs.readFileSync(file, "utf8"));
  const res = await fetch(`https://registry.npmjs.org/${encodeURIComponent(name).replace(/^%40/, "@")}`, {
    ...(fresh && { signal: AbortSignal.timeout(15000), cache: "no-store" }),
    headers: { accept: "application/vnd.npm.install-v1+json" },
  });
  if (!res.ok) throw new Error(`${name}: registry HTTP ${res.status}`);
  const doc = await res.json();
  if (fresh && !Object.keys(doc.versions ?? {}).length) throw Error("Empty npm response");
  const out = { latest: doc["dist-tags"]?.latest ?? null, versions: Object.keys(doc.versions ?? {}) };
  if (file) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify(out));
  }
  return out;
}

const parseVersion = (v) => {
  const m = String(v).match(/^(\d+)\.(\d+)\.(\d+)(?:-(.+))?$/);
  return m ? { major: +m[1], minor: +m[2], patch: +m[3], pre: m[4] ?? null } : null;
};
const compare = (a, b) => {
  const x = parseVersion(a);
  const y = parseVersion(b);
  if (!x || !y) return 0;
  for (const k of ["major", "minor", "patch"]) if (x[k] !== y[k]) return x[k] - y[k];
  if (x.pre === y.pre) return 0;
  if (!x.pre) return 1;
  if (!y.pre) return -1;
  return x.pre < y.pre ? -1 : 1;
};

async function survey() {
  const only = flag("pack", "");
  const packs = packEntries().filter((p) => !only || p.name === only);
  if (!packs.length) throw new Error(only ? `No pack named ${only}.` : "No pack found.");
  const rows = [];
  let cursor = 0;
  await Promise.all(
    Array.from({ length: 8 }, async () => {
      while (cursor < packs.length) {
        const p = packs[cursor++];
        const reg = await registry(p.dependency);
        const stable = reg.versions.filter((v) => parseVersion(v) && !parseVersion(v).pre);
        const latest = reg.latest && parseVersion(reg.latest) && !parseVersion(reg.latest).pre
          ? reg.latest
          : stable.sort(compare).pop();
        const pinned = [p.version, ...p.releases.map((n) => n.replace(/\.json$/, ""))].sort(compare).pop();
        let status = "up-to-date";
        if (latest && compare(latest, pinned) > 0) {
          status = parseVersion(latest).major > parseVersion(pinned).major ? "new-major" : "new-version";
        } else if (compare(pinned, latest ?? pinned) > 0) status = "pack-ahead";
        rows.push({ pack: p.name, dependency: p.dependency, pinned, latest, status });
      }
    }),
  );
  rows.sort((a, b) => a.status.localeCompare(b.status) || a.pack.localeCompare(b.pack));
  const behind = rows.filter((r) => r.status === "new-major" || r.status === "new-version");
  const lines = [`packs: ${rows.length} | behind: ${behind.length} | up to date: ${rows.length - behind.length}`];
  for (const r of rows.filter((x) => x.status === "new-major")) {
    lines.push(`  new major   ${r.pack} ${r.pinned} -> ${r.latest}`);
  }
  for (const r of rows.filter((x) => x.status === "new-version")) {
    lines.push(`  new version ${r.pack} ${r.pinned} -> ${r.latest}`);
  }
  for (const r of rows.filter((x) => x.status === "pack-ahead")) {
    lines.push(`  pack ahead  ${r.pack} ${r.pinned} (registry latest ${r.latest})`);
  }
  const json = flag("json", "");
  if (json) fs.writeFileSync(json, JSON.stringify(rows, null, 2) + "\n");
  console.log(lines.join("\n"));
}

// ------------------------------------------------------------------ candidate

async function remapLink(url, newRef) {
  const m = url.match(PERMALINK);
  if (!m) return /^https:\/\//.test(url) ? { url, status: "external" } : { status: "not-https" };
  const [, repo, ref, file, a, b] = m;
  const from = a ? Number(a) : null;
  const to = b ? Number(b) : a ? Number(a) : null;
  const base = `https://github.com/${repo}/blob/${newRef}/${file}`;
  const oldLines = await rawLines(repo, ref, file);
  const newLines = await rawLines(repo, newRef, file);
  if (!oldLines) return { status: "old-missing" };
  if (!newLines) return { status: "file-missing-at-new" };
  if (from === null) return { url: base, status: "no-anchor" };
  const oldBlock = oldLines.slice(from - 1, to).map((l) => l.trim());
  if (newLines.slice(from - 1, to).map((l) => l.trim()).join("\n") === oldBlock.join("\n")) {
    return { url: `${base}#L${from}-L${to}`, status: "same" };
  }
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
  matches.sort((x, y) => Math.abs(x - from) - Math.abs(y - from));
  if (!matches.length) return { status: "changed" };
  return {
    url: `${base}#L${matches[0]}-L${matches[0] + (to - from)}`,
    status: "shifted",
    otherMatches: matches.length - 1,
  };
}

export function selectLine(entries, name, version, dependency) {
  const major = parseVersion(version).major;
  const matches = entries.filter(p => p.name === name &&
    (!dependency || p.dependency === dependency) &&
    parseVersion(p.version).major === major &&
    path.resolve(p.dir) === path.join(root,"npm",p.dependency,"v" + major));
  if (matches.length !== 1) throw Error("Expected one matching dependency and major for " + name);
  return matches[0];
}

async function candidate() {
  const packName = flag("pack");
  const version = flag("version");
  const newRef = flag("ref");
  if (!packName || !version || !newRef) {
    throw new Error("candidate needs --pack <name> --version <x.y.z> --ref <sha-or-tag>");
  }
  if (!parseVersion(version) || parseVersion(version).pre) {
    throw new Error(`--version must be an exact release: ${version}`);
  }
  const entry = selectLine(packEntries(), packName, version, flag("dependency"));
  if (entry.version === version) throw new Error(`${packName} is already pinned to ${version}.`);
  if (entry.releases.includes(version + ".json")) throw new Error(`${packName} already has a release file for ${version}.`);
  if (parseVersion(version).major !== parseVersion(entry.version).major) {
    throw new Error(`${version} is another major line; a release file cannot cross it.`);
  }

  const contractsFrom = flag("contracts-from", "");
  const earlier = contractsFrom ? JSON.parse(fs.readFileSync(path.resolve(contractsFrom), "utf8")).rules ?? {} : {};
  const blocking = walkRules(entry.pack).filter((r) => !r.advisory);
  const candidateRules = {};
  const review = [];
  const stats = { same: 0, shifted: 0, changed: 0, missing: 0, external: 0 };

  for (const rule of blocking) {
    if (rule.evidenceVersion) {
      review.push(`${rule.id}: evidenceVersion ${rule.evidenceVersion}, not eligible for a release file`);
      continue;
    }
    const proof = {};
    const notes = [];
    for (const field of ["source", "test", "contract"]) {
      let url = rule[field];
      if (!url && field !== "source" && earlier[rule.id]?.[field]) {
        url = earlier[rule.id][field];
        notes.push(`${field} from ${path.basename(contractsFrom)}`);
      }
      if (!url) continue;
      const mapped = await remapLink(url, newRef);
      if (mapped.status === "same") stats.same++;
      else if (mapped.status === "shifted") stats.shifted++;
      else if (mapped.status === "changed") stats.changed++;
      else if (mapped.status === "external") stats.external++;
      else stats.missing++;
      if (!mapped.url) {
        notes.push(`${field} ${mapped.status}`);
        continue;
      }
      proof[field] = mapped.url;
      if (mapped.status === "shifted") {
        notes.push(`${field} moved to ${mapped.url.replace(/^.*#/, "")}${mapped.otherMatches ? ` (nearest of ${mapped.otherMatches + 1})` : ""}`);
      }
    }
    // The schema has two strict shapes: { source, test } or { source, contract },
    // and a release rule always needs its source: without it the rule is not pinned.
    const normalized = !proof.source
      ? null
      : proof.test
        ? { source: proof.source, test: proof.test }
        : proof.contract
          ? { source: proof.source, contract: proof.contract }
          : null;
    if (normalized) candidateRules[rule.id] = normalized;
    if (!normalized) review.push(`${rule.id}: no complete proof (${notes.join("; ") || "no test or contract"})`);
    else if (notes.some((n) => /changed|missing|not-https/.test(n))) review.push(`${rule.id}: ${notes.join("; ")}`);
  }

  // The release file repeats the companion set of pack.json. A companion package
  // does not always follow the version of the pack (@nestjs/bullmq 12.1.0 still
  // needs @nestjs/core 12.7.x), so every version must be given with --requires.
  const requires = { ...(entry.pack.requires ?? {}) };
  const given = new Map();
  for (const value of repeated("requires")) {
    const at = value.indexOf("=");
    if (at < 1) throw new Error(`--requires expects <package>=<version>: ${value}`);
    const name = value.slice(0, at);
    if (!(name in requires)) throw new Error(`${name} is not a required package of ${packName}.`);
    requires[name] = value.slice(at + 1);
    given.set(name, value.slice(at + 1));
  }
  const missingRequires = Object.keys(requires).filter((name) => !given.has(name));
  if (missingRequires.length) {
    review.push(
      `requires: give every companion version of ${version} with ` +
        missingRequires.map((name) => `--requires ${name}=<version>`).join(" ") +
        ` (pack.json requires ${JSON.stringify(entry.pack.requires)})`,
    );
  }

  const release = {
    version,
    requires,
    rules: Object.fromEntries(Object.entries(candidateRules).sort(([a], [b]) => a.localeCompare(b))),
  };
  const listed = Object.keys(release.rules).length;
  const target = path.join(entry.dir, "releases", `${version}.json`);
  const relative = path.relative(root, target);

  const lines = [
    `pack ${packName} ${entry.version} -> ${version} at ${newRef}`,
    `blocking rules: ${blocking.length} | pinned: ${listed} | left for review: ${blocking.length - listed}`,
    `proof links: same ${stats.same}, moved ${stats.shifted}, changed ${stats.changed}, missing ${stats.missing}, external ${stats.external}`,
    `requires: ${JSON.stringify(requires)}`,
    `path: ${relative}`,
  ];
  if (review.length) {
    lines.push(`review (${review.length}):`);
    for (const r of review) lines.push(`  - ${r}`);
  }
  const out = flag("out", "");
  if (out) fs.writeFileSync(out, JSON.stringify(release, null, 2) + "\n");
  if (has("write")) {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, JSON.stringify(release, null, 2) + "\n");
    lines.push(`written: ${relative}`);
  }
  const summary = flag("summary", "");
  if (summary) {
    fs.writeFileSync(
      summary,
      JSON.stringify({ pack: packName, version, ref: newRef, path: relative, requires, blocking: blocking.length, pinned: listed, review, stats }, null, 2) + "\n",
    );
  }
  console.log(lines.join("\n"));
  process.exitCode = review.length ? 2 : 0;
}

// ------------------------------------------------------------------ main

export { packEntries, registry, compare, walkRules };
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const command = positional[0];
  if (command === "survey") await survey();
  else if (command === "candidate") await candidate();
  else {
    console.error("Usage:\n  node scripts/upstream.mjs survey [--json file] [--pack name]\n  node scripts/upstream.mjs candidate --pack name --version x.y.z --ref sha-or-tag [--out file] [--write] [--summary file] [--contracts-from file] [--requires pkg=version ...]");
    process.exitCode = 1;
  }
}
