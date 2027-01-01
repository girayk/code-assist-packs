import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { validateTree } from "./catalog.mjs";

test("optional publisher defaults require the pre.4 line and retain historical revisions", () => {
  const engines = ["../engine", "../prior-reader", "../reader"].map(p => path.resolve(p));
  const start = process.cwd();
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "catalog-defaults-"));
  try {
    for (const rel of ["scripts", "npm/resend"])
      fs.cpSync(rel, path.join(dir, rel), { recursive: true });
    process.chdir(dir);
    const config = {
      baseline: { minEngineVersion: "1.0.0-pre.2", packFormat: 1 },
      lines: {},
    };
    const first = validateTree(engines, {}, "catalog-2027.01.01.0", "a".repeat(40), config);
    const file = "npm/resend/v6/pack.json";
    const pack = JSON.parse(fs.readFileSync(file, "utf8"));
    pack.ruleDefaults = { "RESEND-006": "accept" };
    fs.writeFileSync(file, JSON.stringify(pack));
    assert.throws(() => validateTree(engines, first, "catalog-2027.01.01.1", "b".repeat(40), config), /ruleDefaults/);
    config.lines["npm/resend/v6"] = { minEngineVersion: "1.0.0-pre.3", packFormat: 1 };
    assert.throws(() => validateTree(engines, first, "catalog-2027.01.01.1", "b".repeat(40), config), /ruleDefaults/);
    config.lines["npm/resend/v6"] = { minEngineVersion: "1.0.0-pre.4", packFormat: 1 };
    const next = validateTree(engines, first, "catalog-2027.01.01.1", "b".repeat(40), config);
    assert.deepEqual(next.history, first.history);
    assert.deepEqual(next.index.packs[0], first.index.packs[0]);
    assert.equal(next.index.packs[1].packVersion, "1.0.1");
    assert.equal(next.index.packs[1].minEngineVersion, "1.0.0-pre.4");
  } finally {
    process.chdir(start);
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
