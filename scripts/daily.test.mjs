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
  assert.match(publish,/validate.yml\/runs.*head_sha=\$SOURCE_SHA[\s\S]*success[\s\S]*PACKS_SIGNING_KEY/);
  assert.match(publish,/git add .*daily/);
});

test("manual daily recovery shares all daily gates and cannot queue a second unpublished revision", async () => {
  const wf = (await import("node:fs")).readFileSync(".github/workflows/release.yml","utf8");
  const [trigger, rest] = wf.split("\n  survey:\n");
  const [survey, jobs] = rest.split("\n  propose:\n");
  const [propose, catalog] = jobs.split("\n  catalog:\n");
  assert.equal((trigger.match(/- cron:/g) ?? []).length,2);
  assert.match(survey,/github.event_name == 'schedule' \|\| \(github.event_name == 'workflow_dispatch' && inputs.daily\)/);
  assert.match(catalog,/github.event_name == 'workflow_dispatch' && !inputs.daily[\s\S]*needs.survey.result == 'success'/);
  assert.doesNotMatch(catalog,/github.event_name == 'schedule'/);
  assert.match(propose,/needs.survey.outputs.merged == ''/);
  assert.match(catalog,/needs.replay.result == 'success'/);
  assert.match(catalog,/needs.propose.outputs.commit \|\| github.sha/);
  assert.doesNotMatch(catalog,/\$GITHUB_SHA/);
  assert.match(propose,/replay:[\s\S]*persist-credentials: false[\s\S]*resend.mjs recheck/);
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

test("bind duplicate names to exact line and dependency", async () => {
  const {selectLine} = await import("./upstream.mjs");
  const a = {...line, dir:"npm/demo/v3"}, b = {...line,version:"4.0.0",dir:"npm/demo/v4"};
  assert.equal(selectLine([a,b],"demo","4.0.1","demo"),b);
  assert.throws(()=>selectLine([a,b],"demo","4.0.1","other"));
  assert.throws(()=>selectLine([b,b],"demo","4.0.1"));
});
test("manual same-day snapshot gets one report, cursor drift fails visibly", async t => {
  const fs = await import("node:fs"), {writeLog} = await import("./daily.mjs");
  const tmp = fs.mkdtempSync("/tmp/report-");
  t.after(()=>fs.rmSync(tmp,{recursive:true,force:true}));
  const index = {release:"catalog-2027.01.01.2",packs:[]};
  writeLog(tmp,index,"first");
  writeLog(tmp,index,"retry");
  assert.match(fs.readFileSync(tmp+"/daily/catalog-2027.01.01.2.md","utf8"),/first/);
  writeLog(tmp,{...index,release:"catalog-2027.01.01.3"},"another");
  assert.match(fs.readFileSync(tmp+"/daily/catalog-2027.01.01.3.md","utf8"),/another/);
  fs.writeFileSync(tmp+"/daily/count.json","0");
  assert.throws(()=>writeLog(tmp,{...index,release:"catalog-2027.01.02.0"},"next"));
});
test("publisher checks final head and stops on an unverifiable draft", async () => {
  const s=(await import("node:fs")).readFileSync(".github/workflows/release.yml","utf8");
  assert.match(s,/git ls-remote origin refs\/heads\/main[^\n]*\n +git push origin HEAD:refs\/heads\/catalog-v2/);
  assert.match(s,/draft.*manual recovery/i);
});

test("Resend proof gate rejects partial coverage, changed links and altered integrity", async () => {
  const {checkProof,installPlan} = await import("./resend.mjs");
  const lock = JSON.parse((await import("node:fs")).readFileSync("scripts/resend/package-lock.json"));
  const meta = {...lock.packages["node_modules/resend"],name:"resend"};
  meta.dist={integrity:meta.integrity,tarball:meta.resolved};
  assert.equal(installPlan(meta).packages["node_modules/resend"].integrity,meta.integrity);
  assert.throws(()=>installPlan({...meta,dist:{...meta.dist,integrity:"sha512-"+"A".repeat(86)+"=="}}));
  assert.throws(()=>installPlan({...meta,dependencies:{}}));
  const s={blocking:1,pinned:1,review:[],stats:{same:2,shifted:0,external:0,changed:0,missing:0}};
  checkProof(s);
  assert.throws(()=>checkProof({...s,blocking:2}));
  assert.throws(()=>checkProof({...s,stats:{...s.stats,changed:1}}));
});

test("only exact isolated successes move out of review",async()=>{
  const {triageResend} = await import("./daily.mjs");
  const rows = ["6.51.0","6.51.3","7.0.0"].map(version=>({name:"resend",version,reason:"pending"}));
  await triageResend(rows,async()=>{throw Error("isolated runtime controls failed")});
  assert.match(rows[1].reason,/runtime controls failed/);
  assert.equal(rows.length,3);
  const result = await triageResend(rows,async version=>({version,ref:"a".repeat(40),integrity:"pinned"}));
  assert.equal(result.version,"6.51.3");
  assert.deepEqual(rows.map(r=>r.version),["6.51.0","7.0.0"]);
  assert.match(report(rows,result),/6.51.3.*RESEND-006/);
});
test("only the guarded script can request a PR merge", async()=>{
  const s=(await import("node:fs")).readFileSync(".github/workflows/release.yml","utf8");
  const pr=s.split("\n  propose:\n")[1].split("\n  catalog:\n")[0];
  assert.match(pr,/gh pr create[\s\S]*node scripts\/protected-merge.mjs/);
  assert.doesNotMatch(pr,/--force|gh pr merge|PACKS_SIGNING_KEY|npm ci|docker run/);
});

test("daily signer admits only the reverified additive Resend file",()=>{
  const id="npm/resend/v6", version="6.51.3", file=id+"/releases/"+version+".json";
  const before={id,files:{base:"hash"},releases:[],releaseRequires:{},packVersion:"1.0.0",commit:"a"};
  const after={...before,files:{...before.files,[file]:"b".repeat(64)},releases:[version],
    releaseRequires:{[version]:{}},packVersion:"1.0.1",commit:"b"};
  const old={release:"catalog-2027.01.01.0",packs:[before]};
  const next={release:"catalog-2027.01.02.0",commit:"b",packs:[before,after]};
  const proof={version,digest:"b".repeat(64)};
  assert.throws(()=>dailyGuard(old,next));
  assert.throws(()=>dailyGuard(old,next,{...proof,digest:"a".repeat(64)}));
  assert(dailyGuard(old,next,proof));
  after.files.base="changed";
  assert.throws(()=>dailyGuard(old,next,proof));
});

test("failed newest candidate falls back fairly with at most two attempts per day",async()=>{
  const {triageResend}=await import("./daily.mjs");
  const list=()=>[1,2,3,4].map(v=>({name:"resend",version:"6.0."+v}));
  const seen=[];
  for(let day=0;day<3;day++) {
    const rows=list();
    const selected=await triageResend(rows,async version=>{
      seen.push(version);
      if(version!=="6.0.2") throw Error("failed proof");
      return {version};
    },day);
    assert.equal(selected?.version,day===1?"6.0.2":undefined);
    assert.equal(rows.at(-1).reason,"failed proof");
  }
  assert.deepEqual(seen,["6.0.4","6.0.1","6.0.4","6.0.2","6.0.4","6.0.3"]);
});

test("only a clean bot PR with exact validated head, base, file and protected checks qualifies",async()=>{
  const {eligible}=await import("./protected-merge.mjs");
  const repo="owner/repo", branch="renew/resend-6.51.3", head="a".repeat(40), base="b".repeat(40);
  const file="npm/resend/v6/releases/6.51.3.json";
  const names=["Zero-dependency layout & index check","Full Zod parsePack & unique rule ID validation"];
  const evidence={repo,branch,head,base,file,
    pr:{state:"open",draft:false,user:{login:"github-actions[bot]"},mergeable:true,mergeable_state:"clean",
      base:{sha:base,ref:"main",repo:{full_name:repo}},head:{sha:head,ref:branch,repo:{full_name:repo}},changed_files:1,commits:1},
    files:[{filename:file,status:"added"}],
    rules:[{type:"pull_request"},{type:"required_status_checks",parameters:{required_status_checks:names.map(context=>({context}))}}],
    run:{event:"workflow_dispatch",head_sha:head,head_branch:branch,conclusion:"success"},
    jobs:[...names,"Isolated Resend verification"].map(name=>({name,conclusion:"success",head_sha:head}))};
  eligible(evidence);
  const {checkPending}=await import("./protected-merge.mjs");
  const pending={event:"pull_request",path:".github/workflows/validate.yml",head_sha:head,
    head_branch:branch,head_repository:{full_name:repo},repository:{full_name:repo},
    actor:{login:"github-actions[bot]"},pull_requests:[{number:22}]};
  checkPending(evidence,pending,22);
  for(const patch of [{head_sha:"other"},{event:"push"},{actor:{login:"other"}},
    {head_repository:{full_name:"fork"}},{path:"other"},{pull_requests:[{number:23}]}])
    assert.throws(()=>checkPending(evidence,{...pending,...patch},22));
  assert.throws(()=>checkPending({...evidence,jobs:[]},pending,22));
  for(const patch of [{base:"other"},{head:"other"},{repo:"fork"},{branch:"other"},{file:"other"},
    {pr:{...evidence.pr,user:{login:"other"}}},{pr:{...evidence.pr,mergeable_state:"blocked"}},
    {files:[{filename:file,status:"modified"}]},{rules:[]},{jobs:evidence.jobs.slice(0,2)},
    {run:{...evidence.run,head_sha:"other"}},{run:{...evidence.run,conclusion:"failure"}}])
    assert.throws(()=>eligible({...evidence,...patch}));
});

test("dispatch is independent and a merge is conditioned on the tested SHA", async()=>{
  const {readFileSync}=await import("node:fs");
  const workflow=readFileSync(".github/workflows/validate.yml","utf8").split("\n  runtime:\n")[1];
  assert.match(workflow,/persist-credentials: false[\s\S]*resend.mjs recheck[\s\S]*test -n "\$VERIFIED"/);
  assert.doesNotMatch(workflow,/secrets\.|write|GH_TOKEN/);
  const guard=readFileSync("scripts/protected-merge.mjs","utf8");
  assert.match(guard,/eligible\(\{repo[\s\S]*api\("branches\/main"\)[\s\S]*"\/merge".*"sha="\+head/);
  assert.doesNotMatch(guard,/--admin|--auto|git push/);
});

test("daily publication increments only for same-day reverified additions", async()=>{
  const {dailyTag}=await import("./daily.mjs");
  const tag="catalog-2027.01.01.0", old="catalog-2027.01.01.9";
  assert.equal(dailyTag(old,tag,""),null);
  const release=dailyTag(old,tag,"6.51.3");
  assert.equal(release,"catalog-2027.01.01.10");
  assert(dailyGuard({release:old,packs:[]},{release,packs:[]}));
  assert.equal(dailyTag(old,"catalog-2027.01.02.0",""),"catalog-2027.01.02.0");
  assert.throws(()=>dailyTag(old,old,"6.51.3"));
});
