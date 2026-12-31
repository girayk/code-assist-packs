import test from "node:test";
import assert from "node:assert/strict";
import { generateKeyPairSync } from "node:crypto";
import { buildRevisionIndex, seal, verifySnapshot } from "./revision-index.mjs";
import { discover, report, dailyGuard } from "./daily.mjs";

const line = { name:"demo", dependency:"demo", version:"3.1.0", releases:["3.1.2.json"], pack:{} };
test("stable gaps per line, independent of latest", async () => {
  let calls = 0;
  const rows = await discover([line, {...line,version:"4.0.0",releases:[]}], async () => {
    calls++;
    return ["4.0.1","3.1.10","3.1.1","3.1.2","3.1.0","3.1.4-beta","5.0.0","3.1.01"];
  }, async () => "missing runtime tests");
  assert.equal(calls,1);
  assert.deepEqual(rows.map(r=>r.version),["3.1.1","3.1.10","4.0.1","5.0.0"]);
  assert.match(rows.at(-1).reason,/unsupported major/);
  assert.match(report(rows),/Verified[\s\S]*None[\s\S]*Needs review[\s\S]*missing runtime tests/);
});
test("isolate failed registries and candidates, never infer companion versions", async () => {
  const rows = await discover([line,{...line,dependency:"other"},{...line,dependency:"peer",pack:{requires:{x:"1.0.0"}}}],
    async name=>{if(name==="other") throw Error(); return ["3.1.1"]},
    async ()=>{throw Error()});
  assert.match(report(rows),/candidate unavailable[\s\S]*registry unavailable[\s\S]*companion/);
  assert.match(report([]),/No change/);
});
test("daily signature advances without changing pack history, retries and drift fail closed", () => {
  const {privateKey, publicKey}=generateKeyPairSync("ed25519");
  const tree=[{path:"npm/demo/v3", files:{a:"hash"}}];
  const build=(date,old)=>buildRevisionIndex(tree,old,"catalog-2027.01."+date+".0","a".repeat(40),
    {lines:{},baseline:{minEngineVersion:"1.0.0-pre.3",packFormat:1}});
  const old=build("01"), next=build("02",old);
  assert.equal(dailyGuard(old,next),true);
  assert.equal(dailyGuard(next,next),false);
  assert.throws(()=>dailyGuard(next,old));
  const saved=verifySnapshot(seal(next,{},privateKey),publicKey);
  assert.deepEqual(saved.index.packs,old.packs);
  tree[0].files={a:"different"};
  assert.throws(()=>dailyGuard(old,build("02",old)));
});

test("scheduled publication requires successful validation at main and isolates npm", async () => {
  const { readFileSync } = await import("node:fs");
  const [survey, publish] = readFileSync(".github/workflows/release.yml","utf8").split("\n  catalog:\n");
  assert.match(survey,/survey:[\s\S]*contents: read[\s\S]*persist-credentials: false[\s\S]*node scripts\/daily.mjs survey/);
  assert.doesNotMatch(publish,/daily.mjs survey|git push .*main|--force/);
  assert.match(publish,/validate.yml\/runs.*head_sha=\$GITHUB_SHA[\s\S]*success[\s\S]*PACKS_SIGNING_KEY/);
  assert.match(publish,/git add .*daily/);
});

test("daily log lists only newly published exact pins and revisions since the prior log", async () => {
  const { publishedChanges } = await import("./daily.mjs");
  const before = {id:"npm/demo/v3",version:"3.0.0",releases:["3.1.0"],packVersion:"1.0.0"};
  const packs = [before,{...before, releases:["3.1.0","3.1.3"],packVersion:"1.0.1"}];
  const changes = publishedChanges(packs,1);
  assert.match(changes,/npm\/demo\/v3@1\.0\.1.*3\.1\.3/);
  assert.doesNotMatch(changes,/3\.1\.[012]/);
  assert.match(publishedChanges(packs,2),/No change/);
  assert.throws(()=>publishedChanges(packs,3));
});

test("bounded batches rotate even when old gaps persist", async () => {
  const versions = async () => Array.from({length:12},(_,i)=>"3.2."+i);
  const seen = new Set();
  for (const day of [0,1]) {
    const rows = await discover([line],versions,async (_,v)=>{seen.add(v); return "no harness"},day);
    assert.equal(rows.filter(r=>r.reason==="no harness").length,6);
    assert.equal(rows.length,12);
  }
  assert.equal(seen.size,12);
});
