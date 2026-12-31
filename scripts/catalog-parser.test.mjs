import test from "node:test";
import assert from "node:assert/strict";
import { generateKeyPairSync } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { seal, verifySnapshot } from "./revision-index.mjs";
import { validateTree } from "./catalog.mjs";

test("a released parser gates signed snapshots and refuses unknown schema keys", () => {
  const parser = path.resolve(process.env.CATALOG_ENGINE ?? "../engine");
  const start = process.cwd();
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "catalog-fixture-"));
  try {
    for (const rel of ["scripts", "npm/resend", "npm/zod"])
      fs.cpSync(rel, path.join(dir, rel), { recursive: true });
    process.chdir(dir);
    const { privateKey, publicKey } = generateKeyPairSync("ed25519");
    function publish(n, prior = {}) {
      const { index, history } = validateTree(
        [parser],
        prior,
        "catalog-2026.12.31." + n,
        String(n).repeat(40),
        {
          baseline: { minEngineVersion: "1.0.0-pre.2", packFormat: 1 },
          lines: {},
        },
      );
      const snapshot = seal(index, history, privateKey);
      return verifySnapshot(snapshot, publicKey);
    }
    const a = publish(1);
    const file = "npm/resend/v6/pack.json";
    const pack = JSON.parse(fs.readFileSync(file, "utf8"));
    fs.appendFileSync(file, "\n");
    const b = publish(2, a);
    assert.deepEqual(b.index.packs.slice(0, 2), a.index.packs);
    assert.equal(b.index.packs.length, 3);
    const changed = b.index.packs[2];
    assert.equal(changed.name, "resend");
    assert.equal(changed.packVersion, "1.0.1");
    assert.deepEqual(
      Object.keys(changed.releaseRequires).sort(),
      changed.releases,
    );
    const check = pack.selectors
      .flatMap((s) => s.checks ?? [])
      .find((c) => c.rule.id === "RESEND-005");
    assert.deepEqual(check.fields, ["idempotencyKey"]);
    check.rule.requirement = "Reviewed wording.";
    check.rule.source = check.rule.source.replace("#L41-L64", "#L41-L65");
    fs.writeFileSync(file, JSON.stringify(pack));
    const corrected = publish(3, b);
    assert.deepEqual(corrected.history, b.history);
    check.fields = ["differentOption"];
    fs.writeFileSync(file, JSON.stringify(pack));
    assert.throws(() => publish(4, corrected), /reassigned rule: RESEND-005/);
    check.fields = ["idempotencyKey"];
    const contract = pack.selectors.find(
      (s) => s.argumentContract?.rule.id === "RESEND-004",
    ).argumentContract;
    const predicate = contract.test.tests[0];
    assert.equal(predicate.kind, "nonEmptyString");
    contract.rule.test = contract.rule.test.replace("#L132-L157", "#L132-L158");
    contract.rule.fix = "Updated guidance.";
    contract.test.tests[0] = Object.fromEntries(Object.entries(predicate).reverse());
    fs.writeFileSync(file, JSON.stringify(pack));
    const annotated = publish(4, corrected);
    assert.deepEqual(annotated.history, corrected.history);
    contract.test.tests[0].kind = "function";
    fs.writeFileSync(file, JSON.stringify(pack));
    assert.throws(() => publish(5, annotated), /reassigned rule: RESEND-004/);
    contract.test.tests[0] = predicate;
    pack.unsupportedLifecycleKey = true;
    fs.writeFileSync(file, JSON.stringify(pack));
    assert.throws(() => publish(3, b), /unsupportedLifecycleKey/);
  } finally {
    process.chdir(start);
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
