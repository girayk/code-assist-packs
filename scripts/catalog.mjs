import { dailyGuard, dailyTag } from "./daily.mjs";
import { execFileSync } from "node:child_process";
import { createPrivateKey, createPublicKey } from "node:crypto";
import os from "node:os";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import {
  buildRevisionIndex,
  checkRules,
  compatibility,
  seal,
  verifySnapshot,
} from "./revision-index.mjs";

const trusted = createPublicKey(`-----BEGIN PUBLIC KEY-----
MCowBQYDK2VwAyEAad0yYmukvJwkY+lubJuk8stbLf3mXWAfBhXO3vCbgJ8=
-----END PUBLIC KEY-----`);
const require = createRequire(import.meta.url);
const json = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const metadata = json("scripts/compatibility.json");
// Publication stays disabled until a reviewed, released reader is pinned.
export function checkReaderPin(reader = metadata.reader) {
  if (
    reader?.version !== "1.0.0-pre.4" ||
    !/^[0-9a-f]{40}$/.test(reader.commit)
  )
    throw Error("Pin the released reader commit before catalog publication");
}

// Only a parser-recognized rule carries these annotations. In particular
// argumentContract.test is executable, while rule.test cites upstream proof.
const ruleAnnotations = new Set([
  "source", "requirement", "fix", "advisory", "evidence", "evidenceVersion",
  "since", "typesOnlySince",
]);

// Compute each declaration's local context bottom-up. A child containing
// rules gets its own path segment, so adding an independent sibling cannot
// rewrite another rule's identity. Predicate arrays retain order and nesting.
function declarationContexts(root, ids) {
  const contexts = new WeakMap();
  function project(value) {
    if (value === null || typeof value !== "object") return value;
    if (Array.isArray(value)) {
      const items = value.map(project);
      return items.includes(undefined) ? undefined : items;
    }
    const rule = ids.has(value.id);
    let containsRule = rule;
    const fields = Object.create(null);
    for (const key of Object.keys(value).sort()) {
      const child = value[key];
      if (rule && (ruleAnnotations.has(key) ||
          (key === "test" && typeof child === "string"))) continue;
      const projected = project(child);
      if (projected === undefined) containsRule = true;
      else fields[key] = projected;
    }
    if (!containsRule) return fields;
    contexts.set(value, JSON.stringify(fields));
    return undefined;
  }
  project(root);
  return contexts;
}

function readTree() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "pack-index-"));
  const out = path.join(dir, "index.json");
  try {
    execFileSync(process.execPath, ["scripts/index.mjs", "--out", out], {
      env: {},
    });
    return json(out).packs;
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}
export function validateTree(
  engines,
  previous,
  release,
  commit,
  config = metadata,
) {
  const parsers = new Map();
  let reader;
  for (const engine of engines) {
    const { version, name } = json(path.resolve(engine, "package.json"));
    if (name !== "code-assist") throw Error("Unexpected engine package");
    if (config.reader?.commit && version === config.reader.version)
      reader = require(
        path.resolve(engine, ".build/registry/revision-index.js"),
      );
    parsers.set(version, require(path.resolve(engine, ".build/pack.js")));
  }

  if (config.reader?.commit && !reader)
    throw Error("Missing parser for released reader");
  const packs = readTree();
  if (!packs.length) throw Error("Empty catalog");

  const active = Object.create(null);
  for (const entry of packs) {
    const raw = json(entry.path + "/pack.json");
    const { minEngineVersion, packFormat } = compatibility(config, entry.path);
    const parser = parsers.get(minEngineVersion);
    if (!parser || raw.format !== packFormat)
      throw Error(
        "Missing parser for " + entry.path + " at " + minEngineVersion,
      );
    const { pack: parsed } = parser.loadPackEntry(".", entry.path);
    entry.releaseRequires = Object.fromEntries(
      (parsed.verifiedReleases ?? []).map((r) => [r.version, r.requires ?? {}]),
    );
    const ids = new Set(parser.rules(parsed).map((rule) => rule.id));
    const contexts = declarationContexts(raw, ids);
    function visit(value, role) {
      if (!value || typeof value !== "object") return;
      if (Array.isArray(value))
        return value.forEach((item) => visit(item, role));
      if (!contexts.has(value)) return;
      if (value !== raw) role += contexts.get(value);
      if (ids.has(value.id)) {
        if (active[value.id]) throw Error("Duplicate rule " + value.id);
        active[value.id] = { line: entry.path, role };
        ids.delete(value.id);
      }
      for (const [key, child] of Object.entries(value))
        visit(child, role + "." + key);
    }
    visit(raw, "pack");
    if (ids.size) throw Error("Unlocated rule in " + entry.path);
  }
  const history = checkRules(active, previous.history ?? {});
  const index = buildRevisionIndex(
    packs,
    previous.index,
    release,
    commit,
    config,
  );
  if (reader) reader.parseRevisionIndex(index);
  console.log(
    "Validated",
    packs.length,
    "packs and",
    Object.keys(active).length,
    "rules.",
  );
  return { index, history };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [mode, requested, commit, stateDir, ...engines] = process.argv.slice(2);
  let release = requested;
  if (!["check", "publish", "bootstrap", "daily"].includes(mode))
    throw Error("Expected check, publish, daily or bootstrap");
  if (mode !== "check") checkReaderPin();
  const previous =
    mode !== "publish" && mode !== "daily"
      ? {}
      : verifySnapshot(
          Object.fromEntries(
            [
              "channel.json",
              "index.json",
              "index.json.sig",
              "rules.json",
              "rules.json.sig",
            ].map((name) => [
              name,
              fs.readFileSync(path.join(stateDir, name), "utf8"),
            ]),
          ),
          trusted,
        );

  if (mode === "daily") {
    release = dailyTag(previous.index.release, requested, process.env.RECHECKED_VERSION);
    if (!release) {
      console.log("Catalog already published today");
      if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, "skip=true\n");
      process.exit(0);
    }
  }
  const { index, history } = validateTree(engines, previous, release, commit);
  if (mode === "daily") dailyGuard(previous.index, index, {
    key:process.env.RECHECKED_PROFILE, version:process.env.RECHECKED_VERSION, digest:process.env.RECHECKED_DIGEST,
  });
  if (mode !== "check") {
    if (
      mode === "bootstrap" &&
      fs.existsSync(path.join(stateDir, "channel.json"))
    )
      throw Error("Channel exists");
    const snapshot = seal(
      index,
      history,
      createPrivateKey(process.env.PACKS_SIGNING_KEY),
    );
    verifySnapshot(snapshot, trusted);
    if (mode === "daily" && process.env.GITHUB_ENV)
      fs.appendFileSync(process.env.GITHUB_ENV, "TAG="+release+"\n");
    for (const [name, bytes] of Object.entries(snapshot))
      fs.writeFileSync(path.join(stateDir, name), bytes);
  }
}
