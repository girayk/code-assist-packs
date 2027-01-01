import test from "node:test";
import assert from "node:assert/strict";
import { generateKeyPairSync } from "node:crypto";
import {
  buildRevisionIndex,
  checkRules,
  seal,
  verifySnapshot,
} from "./revision-index.mjs";

const baseline = { minEngineVersion: "1.0.0-pre.2", packFormat: 1 };
const metadata = { baseline, lines: {} };
const line = (name) => ({
  path: "npm/" + name + "/v1",
  name,
  version: "1.0.0",
  ecosystem: "npm",
  dependency: name,
  line: "v1",
  files: { ["npm/" + name + "/v1/pack.json"]: "a".repeat(64) },
  releases: [],
  requires: {},
  releaseRequires: {},
  pathExtensions: [],
  documents: [],
});
const tree = [line("a"), line("b")];
const build = (entries, prior, n, meta = metadata) =>
  buildRevisionIndex(
    entries,
    prior,
    "catalog-2026.12.31." + n,
    String(n).repeat(40),
    meta,
  );
const first = build(tree, undefined, 1);
const changed = [
  { ...line("a"), files: { "npm/a/v1/pack.json": "b".repeat(64) } },
  line("b"),
];

test("unchanged bytes keep source, changed lines append deterministic revisions", () => {
  assert.deepEqual(build(tree, first, 2).packs, first.packs);
  const second = build(changed, first, 2);
  assert.deepEqual(second, build(changed, first, 2));
  assert.deepEqual(second.packs.slice(0, 2), first.packs);
  assert.equal(second.packs.length, 3);
  assert.equal(second.packs[2].packVersion, "1.0.1");
  assert.equal(second.packs[2].commit, second.commit);
  assert.deepEqual(build(changed, second, 3).packs, second.packs);
});
test("reject reused identities, missing compatibility, regressions and metadata-only edits", () => {
  const duplicate = {
    ...first,
    packs: [...first.packs, { ...first.packs[0], files: changed[0].files }],
  };
  assert.throws(() => build(changed, duplicate, 2), /identity/);
  assert.throws(() => build(changed, first, 1), /newer/);
  assert.throws(() => build(changed, first, 2, {}), /compatibility/);
  const override = {
    baseline,
    lines: { "npm/a/v1": { ...baseline, minEngineVersion: "2.0.0" } },
  };
  assert.throws(() => build(tree, first, 2, override), /unchanged/);
  assert.equal(
    build(changed, first, 2, override).packs.at(-1).minEngineVersion,
    "2.0.0",
  );
});
test("verify pointer, immutable index and rule history before reuse", () => {
  const { privateKey, publicKey } = generateKeyPairSync("ed25519");
  const snapshot = seal(first, {}, privateKey);
  assert.deepEqual(verifySnapshot(snapshot, publicKey), {
    index: first,
    history: {},
  });
  for (const key of Object.keys(snapshot))
    assert.throws(() =>
      verifySnapshot({ ...snapshot, [key]: "x" + snapshot[key] }, publicKey),
    );
});
test("retired, moved or materially reassigned rule IDs cannot inherit owner decisions", () => {
  const history = checkRules(
    { A: { line: "npm/a/v1", role: "selectors.rule" } },
    {},
  );
  assert.throws(() =>
    checkRules({ A: { line: "npm/b/v1", role: "selectors.rule" } }, history),
  );
  assert.throws(() =>
    checkRules({ A: { line: "npm/a/v1", role: "options.rule" } }, history),
  );
  assert.throws(() => checkRules({ A: history.A }, checkRules({}, history)));
});

test("missing parser stops validation even for well-formed layout", async () => {
  const { validateTree } = await import("./catalog.mjs");
  assert.throws(
    () => validateTree([], {}, first.release, first.commit),
    /Missing parser/,
  );
});

test("catalog release promotes the verified snapshot to Latest only after channel push", async () => {
  const { readFileSync } = await import("node:fs");
  const job = readFileSync(".github/workflows/release.yml", "utf8").split(
    "\n  catalog:\n",
  )[1];
  const creation = job.indexOf("gh release create");
  const advance = job.lastIndexOf("git push origin");
  assert.ok(creation > 0 && advance > creation);
  assert.match(
    job.slice(creation).split("\n          fi")[0],
    /--prerelease\b.*--latest=false/,
  );
  assert.match(job.slice(creation, advance), /isPrerelease\)?" = true/);
  assert.match(
    job.slice(0, creation),
    /previous_latest=\$\(gh api .*releases\/latest/,
  );
  assert.match(
    job.slice(creation, advance),
    /test "\$\(gh api .*releases\/latest" .*\)" = "\$previous_latest"/,
  );
  const promote = job.indexOf('gh release edit "$TAG" --prerelease=false --latest');
  assert.ok(job.indexOf("cmp index.json.sig ../published/index.json.sig") > creation);
  assert.ok(job.indexOf("cmp index.json.sig ../published/index.json.sig") < advance);
  assert.ok(promote > advance);
  assert.match(job.slice(promote), /isPrerelease.* = false/);
  assert.match(job.slice(promote), /releases\/latest.* = "\$TAG"/);
});
test("unreleased reader blocks bootstrap and publication", async () => {
  const { checkReaderPin } = await import("./catalog.mjs");
  const version = "1.0.0-pre.4";
  assert.throws(
    () => checkReaderPin({ version, commit: null }),
    /released reader/,
  );
  assert.throws(
    () => checkReaderPin({ version: "1.0.0-pre.2", commit: "a".repeat(40) }),
    /released reader/,
  );
  assert.doesNotThrow(() =>
    checkReaderPin({ version, commit: "a".repeat(40) }),
  );
});
