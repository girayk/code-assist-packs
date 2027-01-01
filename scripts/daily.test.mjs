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
  assert.match(propose,/replay:[\s\S]*persist-credentials: false[\s\S]*verify.mjs recheck/);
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
  const {checkProof,installPlan} = await import("./verify.mjs");
  const lock = JSON.parse((await import("node:fs")).readFileSync("verification/resend/package-lock.json"));
  const meta = {...lock.packages["node_modules/resend"],name:"resend"};
  meta.dist={integrity:meta.integrity,tarball:meta.resolved};
  assert.equal(installPlan(meta,"resend").packages["node_modules/resend"].integrity,meta.integrity);
  assert.throws(()=>installPlan({...meta,dist:{...meta.dist,integrity:"sha512-"+"A".repeat(86)+"=="}},"resend"));
  assert.throws(()=>installPlan({...meta,dependencies:{}},"resend"));
  const s={blocking:1,pinned:1,review:[],stats:{same:2,shifted:0,external:0,changed:0,missing:0}};
  checkProof(s,1);
  assert.throws(()=>checkProof({...s,blocking:2},1));
  assert.throws(()=>checkProof({...s,stats:{...s.stats,changed:1}},1));
});

test("only exact isolated successes move out of review",async()=>{
  const {triage} = await import("./daily.mjs");
  const rows = ["6.51.0","6.51.3","7.0.0"].map(version=>({name:"resend",version,reason:"pending"}));
  await triage(rows,async()=>{throw Error("isolated runtime controls failed")});
  assert.match(rows[1].reason,/runtime controls failed/);
  assert.equal(rows.length,3);
  const result = await triage(rows,async (key,version)=>({version,ref:"a".repeat(40),integrity:"pinned"}));
  assert.equal(result[0].version,"6.51.3");
  assert.deepEqual(rows.map(r=>r.version),["6.51.0","7.0.0"]);
  assert.match(report(rows,result),/6.51.3.*RESEND-006/);
});
test("only the guarded script can request a PR merge", async()=>{
  const s=(await import("node:fs")).readFileSync(".github/workflows/release.yml","utf8");
  const pr=s.split("\n  propose:\n")[1].split("\n  catalog:\n")[0];
  assert.match(pr,/gh pr create[\s\S]*node scripts\/protected-merge.mjs/);
  assert.doesNotMatch(pr,/--force|gh pr merge|PACKS_SIGNING_KEY|npm ci|docker run/);
});

test("batch binds every proof and rejects duplicates, omissions, extra files and drift",async()=>{
  const {batch}=await import("./batch.mjs");
  const proof=["resend","mysql2","swagger"].map((key,i)=>({
    key,version:["6.51.3","3.27.1","12.2.0"][i],ref:"a".repeat(40),integrity:"sha512-"+"A".repeat(86)+"=="
  }));
  const {entries,branch}=batch(proof);
  assert.equal(batch([...proof].reverse()).branch,branch);
  assert.throws(()=>batch([proof[0],proof[0]]));
  assert.throws(()=>batch([...proof,proof[0]]));
  assert.throws(()=>batch([{...proof[0],ref:"HEAD"}]));
  const before=entries.map(({line:id})=>({id,files:{base:"hash"},releases:[],releaseRequires:{},packVersion:"1.0.0",commit:"a"}));
  const after=entries.map(({file,item:{version},digest},i)=>({...before[i],files:{base:"hash",[file]:digest},
    releases:[version],releaseRequires:{[version]:{}},packVersion:"1.0.1",commit:"b"})).reverse();
  const old={release:"catalog-2027.01.01.0",packs:before};
  const next={release:"catalog-2027.01.02.0",commit:"b",packs:[...before,...after]};
  assert(dailyGuard(old,next,proof));
  assert.throws(()=>dailyGuard(old,next));
  assert.throws(()=>dailyGuard(old,next,proof.slice(1)));
  assert.throws(()=>dailyGuard(old,{...next,packs:next.packs.slice(0,-1)},proof));
  assert.throws(()=>dailyGuard(old,next,[{...proof[0],ref:"b".repeat(40)},...proof.slice(1)]));
  after[0].files.base="changed";
  assert.throws(()=>dailyGuard(old,next,proof));
});

test("failed newest candidate falls back fairly with at most two attempts per day",async()=>{
  const {triage}=await import("./daily.mjs");
  const list=()=>[1,2,3,4].map(v=>({name:"resend",version:"6.0."+v}));
  const seen=[];
  for(let day=0;day<3;day++) {
    const rows=list();
    const selected=await triage(rows,async (key,version)=>{
      seen.push(version);
      if(version!=="6.0.2") throw Error("failed proof");
      return {version};
    },day);
    assert.equal(selected[0]?.version,day===1?"6.0.2":undefined);
    assert.equal(rows.at(-1).reason,"failed proof");
  }
  assert.deepEqual(seen,["6.0.4","6.0.1","6.0.4","6.0.2","6.0.4","6.0.3"]);
});

test("only a clean bot PR with exact validated head, base, file and protected checks qualifies",async()=>{
  const {eligible}=await import("./protected-merge.mjs");
  const repo="owner/repo", branch="renew/resend-6.51.3", head="a".repeat(40), base="b".repeat(40);
  const file="npm/resend/v6/releases/6.51.3.json";
  const names=["Zero-dependency layout & index check","Full Zod parsePack & unique rule ID validation"];
  const evidence={repo,branch,head,base,expected:[file],
    pr:{state:"open",draft:false,user:{login:"github-actions[bot]"},mergeable:true,mergeable_state:"clean",
      base:{sha:base,ref:"main",repo:{full_name:repo}},head:{sha:head,ref:branch,repo:{full_name:repo}},changed_files:1,commits:1},
    files:[{filename:file,status:"added"}],
    rules:[{type:"pull_request"},{type:"required_status_checks",parameters:{required_status_checks:names.map(context=>({context}))}}],
    run:{event:"workflow_dispatch",head_sha:head,head_branch:branch,conclusion:"success"},
    jobs:[...names,"Isolated package verification"].map(name=>({name,conclusion:"success",head_sha:head}))};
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
  for(const patch of [{base:"other"},{head:"other"},{repo:"fork"},{branch:"other"},{expected:["other"]},
    {pr:{...evidence.pr,user:{login:"other"}}},{pr:{...evidence.pr,mergeable_state:"blocked"}},
    {files:[{filename:file,status:"modified"}]},{rules:[]},{jobs:evidence.jobs.slice(0,2)},
    {run:{...evidence.run,head_sha:"other"}},{run:{...evidence.run,conclusion:"failure"}}])
    assert.throws(()=>eligible({...evidence,...patch}));
});

test("dispatch is independent and a merge is conditioned on the tested SHA", async()=>{
  const {readFileSync}=await import("node:fs");
  const workflow=readFileSync(".github/workflows/validate.yml","utf8").split("\n  runtime:\n")[1];
  assert.match(workflow,/persist-credentials: false[\s\S]*verify.mjs recheck[\s\S]*test -n "\$VERIFIED"/);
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

test("reviewed profiles cover distinct lines and cannot escape their package",async()=>{
  const {profiles,target}=await import("./profiles.mjs");
  const {installPlan}=await import("./verify.mjs");
  const {release}=await import("./batch.mjs");
  const fs=await import("node:fs");
  const policies=profiles().filter(p=>p.strategy==="npm-offline");
  for(const p of policies){
    const lock=JSON.parse(fs.readFileSync(p.dir+"/package-lock.json"));
    const entry=lock.packages["node_modules/"+p.dependency];
    const meta={...entry,name:p.dependency,dist:{tarball:entry.resolved,integrity:entry.integrity}};
    assert.deepEqual(installPlan(meta,p.key),lock);
    assert(fs.statSync(p.dir+"/verify.cjs").isFile());
    const pin=release(p.key,entry.version,"a".repeat(40));
    assert.deepEqual(Object.keys(pin.rules),p.rules);
    for(const links of Object.values(pin.rules))
      for(const link of Object.values(links)) assert(link.includes("/blob/"+"a".repeat(40)+"/"));
  }
  assert.equal(target("swagger","12.2.0").file,"npm/@nestjs/swagger/v12/releases/12.2.0.json");
  assert.throws(()=>target("../resend","6.51.3"));
  assert.throws(()=>target("mysql2","6.51.3"));
  assert.throws(()=>target("swagger","12.2.0/../../other"));
  assert.throws(()=>target("unknown","1.0.0"));
  const saved=JSON.parse(fs.readFileSync("npm/resend/v6/releases/6.51.3.json"));
  assert.deepEqual(release("resend",saved.version,saved.rules["RESEND-006"].source.split("/blob/")[1].slice(0,40)),saved);
});

test("1200 lines share bounded discovery, skip known versions and rotate fairly",async()=>{
  const {plan}=await import("./daily.mjs");
  const lines=Array.from({length:1200},(_,i)=>({key:"p"+i,name:"p"+i,dependency:"p"+i,
    major:"1",version:"1.0.0",releases:["1.0.1.json"],pack:{}}));
  let active=0,peak=0,requests=0;
  const rows=await discover(lines,async()=>{
    requests++;
    peak=Math.max(peak,++active);
    await Promise.resolve();
    active--;
    return ["1.0.0","1.0.1","1.0.2","1.1.0","1.2.0-beta"];
  },async()=>"review");
  assert.equal(requests,1200);
  assert.equal(peak,4);
  assert.equal(rows.length,2400);
  const batch=plan(rows,lines,0);
  assert.equal(batch.length,6);
  assert.equal(batch.at(-1).row.version,"1.0.2");
  const seen=new Set();
  for(let day=0;day<20;day++){
    const window=plan(rows,lines,day,61).slice(0,60);
    assert(window.every(x=>x.row.version==="1.1.0"));
    window.forEach(x=>seen.add(x.key));
  }
  assert.equal(seen.size,1200);
});

test("proof failure stays in the report while another line can pass",async()=>{
  const {triage}=await import("./daily.mjs");
  const rows=[{name:"mysql2",version:"3.27.1"},{name:"@nestjs/swagger",version:"12.2.0"}];
  const selected=await triage(rows,async(key,version)=>{
    if(key==="mysql2") throw Error("changed proof");
    return {version};
  },0);
  assert.equal(selected[0].key,"swagger");
  assert.equal(rows.length,1);
  assert.equal(rows[0].reason,"changed proof");
  assert.match(report(rows,selected),/@nestjs\/swagger@12.2.0.*NEST-OAS-002/);
});

test("batch selection isolates failures and limits each profile to one addition",async()=>{
  const {triage}=await import("./daily.mjs");
  const rows=[["mysql2","3.27.1"],["resend","6.51.9"],["multer","2.5.1"],["@nestjs/swagger","12.2.0"],["resend","6.51.4"]]
    .map(([name,version])=>({name,version}));
  const result=await triage(rows,async(key,version)=>{
    if(key==="multer") throw Error("runtime failure");
    return {key,version};
  },0);
  assert.equal(result.length,3);
  assert.equal(new Set(result.map(p=>p.key)).size,3);
  assert.deepEqual(rows.map(r=>r.version),["2.5.1","6.51.4"]);
  assert.equal(rows[0].reason,"runtime failure");
});

test("proof cache keys separate paths and commits, exclude mutable tags",async()=>{
  const {proofKey}=await import("./upstream.mjs");
  const key=(ref,file)=>proofKey("owner/name",ref,file);
  const ref="a".repeat(40);
  assert.equal(key("main","src/a"),null);
  assert.notEqual(key(ref,"src/a"),key(ref,"src_a"));
  assert.notEqual(key(ref,"src/a"),key("b".repeat(40),"src/a"));
  const workflow=(await import("node:fs")).readFileSync(".github/workflows/release.yml","utf8");
  assert.equal(workflow.match(/SURVEY_PROOFS:/g).length,1);
  assert.doesNotMatch(workflow.split("      - id: recheck")[1],/SURVEY_PROOFS|actions\/cache/);
});

test("batch CLI stages exactly the scoped and plain paths and refuses overwrite",async t=>{
  const fs=await import("node:fs"), {execFileSync}=await import("node:child_process");
  const dir=fs.mkdtempSync("/tmp/stage-renew-");
  t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
  fs.symlinkSync(process.cwd()+"/verification",dir+"/verification");
  const input=["multer","swagger"].map((key,i)=>({key,version:["2.5.1","12.2.0"][i],
    ref:"c".repeat(40),integrity:"sha512-"+"B".repeat(86)+"=="}));
  const {batch}=await import("./batch.mjs");
  for(const line of ["npm/multer/v2","npm/@nestjs/swagger/v12"]){
    fs.mkdirSync(dir+"/"+line,{recursive:true});
    fs.copyFileSync(line+"/pack.json",dir+"/"+line+"/pack.json");
  }
  const cli=cmd=>execFileSync(process.execPath,[process.cwd()+"/scripts/batch.mjs",cmd],
    {cwd:dir,env:{BATCH:JSON.stringify(input)},encoding:"utf8",stdio:"pipe"}).trim();
  const expected=batch(input);
  cli("stage");
  assert.equal(cli("branch"),expected.branch);
  assert.deepEqual(cli("files").split("\n"),expected.files);
  for(const {file,bytes} of expected.entries) assert.equal(fs.readFileSync(dir+"/"+file,"utf8"),bytes);
  assert.throws(()=>cli("stage"));
});

test("all package lines appear in the verification inventory exactly once",async()=>{
  const {inventory}=await import("./coverage.mjs");
  const {packEntries}=await import("./upstream.mjs");
  const {profiles}=await import("./profiles.mjs");
  const rows=inventory();
  assert.equal(new Set(rows.map(r=>r.line)).size,packEntries().length);
  assert.equal(rows.filter(r=>r.profile).length,profiles().length);
});

test("historical source sampling rotates, ignores mutable tags and isolates unavailable anchors", async()=>{
  const {sampleAnchors}=await import("./upstream.mjs");
  const rules=Array.from({length:9},(_,i)=>({id:"DEMO-00"+i,source:"https://github.com/example/demo/blob/"+(i===8?"main":"a".repeat(40))+"/file"+i+"#L1-L2"}));
  const seen=new Set();
  for(let day=0;day<2;day++){
    const result=await sampleAnchors([{pack:{rules}}],day,"dir",async(repo,ref,file)=>{
      assert(!seen.has(file));
      seen.add(file);
      if(file==="file0") throw Error("offline");
      return ["a","b"];
    });
    assert.equal(result.count,4);
    assert.equal(result.unavailable.length,day===0?1:0);
  }
  assert.equal(seen.size,8);
});

test("runtime-only controls never authorize staging or release",async()=>{
  const {fixtures,profiles,target}=await import("./profiles.mjs");
  const {release}=await import("./batch.mjs");
  const enabled=new Set(profiles().map(p=>p.key));
  for(const p of fixtures()){
    if(p.strategy==="fixture-only"){
      assert(!enabled.has(p.key));
      assert.throws(()=>target(p.key,p.version),/no publication profile/);
      assert.throws(()=>release(p.key,p.version,"a".repeat(40)),/no publication profile/);
    } else if(p.packageDirectory){
      assert.equal(p.tagPrefix,p.dependency+"@");
      assert(!p.packageDirectory.includes(".."));
    }
  }
});

test("reviewed anchors retain file and role, never change the original pack",async()=>{
  const {applyAnchors,profile}=await import("./profiles.mjs");
  const {release}=await import("./batch.mjs");
  const {walkRules}=await import("./upstream.mjs");
  const {readFileSync}=await import("node:fs");
  const p=profile("react-router");
  const original=JSON.parse(readFileSync(p.line+"/pack.json"));
  const ref="a".repeat(40);
  const result=release(p.key,"1.172.1",ref);
  for (const {id,field,start,end} of p.anchors){
    const url=walkRules(original).find(r=>r.id===id)[field];
    const expected=url.replace(/blob\/[a-f0-9]{40}/,"blob/"+ref).split("#")[0]+"#L"+start+"-L"+end;
    assert.equal(result.rules[id][field],expected);
    assert.notEqual(url,walkRules(p.pack).find(r=>r.id===id)[field]);
  }
  assert.deepEqual(JSON.parse(readFileSync(p.line+"/pack.json")),original);
  const a=p.anchors[0];
  for (const patch of [{id:"UNKNOWN"},{field:"contract"},{ref:"main"},{start:0},{end:a.start-1},{start:1.5},{path:"another"}])
    assert.throws(()=>applyAnchors(structuredClone(p.blocking),[{...a,...patch}]));
  assert.throws(()=>applyAnchors(structuredClone(p.blocking),[a,a]));
});

test("unreviewed shifts cannot pass the publication gate",async()=>{
  const {checkProof}=await import("./verify.mjs");
  assert.throws(()=>checkProof({blocking:1,pinned:1,review:[],
    stats:{same:1,shifted:1,external:0,changed:0,missing:0}},1));
});

test("unseen npm lines compile from data alone, require every rule and both example polarities",async()=>{
  const {derive}=await import("./derive.mjs");
  const source="https://github.com/example/project/blob/"+"a".repeat(40)+"/lib/api.ts#L10-L14";
  const cases=[true,false].map(blocks=>({blocks,rule:"DEMO-001",files:{"app.ts":["example()"]}}));
  const pack={name:"demo",version:"1.2.3",selectors:[{kind:"call",names:["Api.create"],
    argumentContract:{argument:0,test:{kind:"nonNullish"},rule:{id:"DEMO-001",source}}}]};
  const keys=new Set();
  for(let i=0;i<1200;i++){
    pack.dependency=pack.selectors[0].from="@example/pkg-"+i;
    const profile=derive("npm/"+pack.dependency+"/v1",pack,cases);
    keys.add(profile.key);
    assert.deepEqual(profile.rules,["DEMO-001"]);
  }
  assert.equal(keys.size,1200);
  const line="npm/"+pack.dependency+"/v1";
  assert(!derive(line,pack,cases.slice(1)));
  assert(!derive(line,{...pack,requires:{peer:"1.0.0"}},cases));
  assert(!derive(line,{...pack,extra:{id:"DEMO-002",source}},cases));
  const selector=pack.selectors[0];
  for(const names of [["constructor"],["x.__proto__"],["f()"]]){
    assert(!derive(line,{...pack,selectors:[{...selector,names}]},cases));
  }
  selector.argumentContract.test.kind="notImplemented";
  assert(!derive(line,pack,cases));
});

test("upstream declarations must be unique and fixes cannot hide inside version bumps",async()=>{
  const {declaration}=await import("./derive.mjs");
  const {versionOnly,graph}=await import("./automatic.mjs");
  const method="  static create(options: Config) {";
  assert.deepEqual(declaration([method],"Api.create"),[1,1]);
  assert.equal(declaration([method,method],"Api.create"),null);
  assert.equal(declaration(["// "+method],"Api.create"),null);
  for(const text of ["export class Api {","export default class Api extends Base {","export declare abstract class Api<T> {"])
    assert.deepEqual(declaration([text,"  create() {","  }"],"Api"),[1,1]);
  for(const text of ["  create(options) {","  async create(options: Config): Promise<void> {","  public create<T>(options: T) {","  create: (options) => {","  create = async (options) => {"])
    assert.deepEqual(declaration(["class Api {",text,"    return 1;"],"Api.create"),[2,2]);
  for(const text of ["    create(options);","    this.create(options) {","    return create(options) {","  recreate(options) {","  * create(options) {"])
    assert.equal(declaration([text],"Api.create"),null);
  assert.equal(declaration(["  create(a) {","  create(b) {"],"Api.create"),null);
  assert.deepEqual(declaration(["export class Api {","  static Api = this;"],"Api"),[1,1]);
  assert.deepEqual(declaration(["  create(a) {",method],"Api.create"),[2,2]);
  const manifests=version=>({"package.json":{name:"demo",version},
    "package-lock.json":{version,packages:{"":{version}}}});
  const before=manifests("1.0.0"),after=manifests("1.0.1");
  versionOnly(before,after,"1.0.1");
  assert.throws(()=>versionOnly(before,{...after,extra:true},"1.0.1"));
  after["package.json"].scripts={install:"unexpected"};
  assert.throws(()=>versionOnly(before,after,"1.0.1"));
  const entry={version:"1.0.0",resolved:"https://registry.npmjs.org/demo/-/demo-1.0.0.tgz",integrity:"sha512-"+"a".repeat(86)+"=="};
  const hash=patch=>graph({packages:{"node_modules/demo":{...entry,...patch}}});
  assert.throws(()=>hash({resolved:"file:/tmp/demo"}));
  assert.throws(()=>hash({integrity:undefined}));
  assert.notEqual(hash({}),hash({integrity:"sha512-"+"b".repeat(86)+"=="}));
});

test("generated batch binds contract paths and lock digest across staging and replay",async()=>{
  const {automatic}=await import("./profiles.mjs");
  const {batch}=await import("./batch.mjs");
  const p=[...automatic().values()].find(x=>x.blocking.every(r=>!r.test)&&x.controls.every(c=>!["subpath","removed"].includes(c.kind)));
  const contracts=Object.fromEntries(p.rules.map(id=>[id,[0,1,1]]));
  const item={key:p.key,version:p.major+".99.9",ref:"b".repeat(40),
    integrity:"sha512-"+"B".repeat(86)+"==",proof:{contracts,graph:"c".repeat(64)}};
  const first=batch([item]);
  const rules=JSON.parse(first.entries[0].bytes).rules;
  for(const r of p.blocking) assert.equal(rules[r.id].contract.split("#")[0],rules[r.id].source.split("#")[0]);
  item.proof.graph="d".repeat(64);
  assert.notEqual(first.branch,batch([item]).branch);
  contracts[p.rules[0]]=[-1,1,1];
  assert.throws(()=>batch([item]));
  delete contracts[p.rules[0]];
  assert.throws(()=>batch([item]));
});

test("every blocking rule needs both example polarities even for newly added packs",async()=>{
  const {corpus}=await import("./corpus.mjs");
  const entries=[{pack:{name:"unseen",selectors:[{prohibit:{id:"TEST-001",source:"https://example.org"}}]}}];
  const pair=[true,false].map(blocks=>({blocks,rule:"TEST-001",files:{"src/app.ts":["foo()"]}}));
  assert.equal(corpus(entries,()=>pair).paired,1);
  assert.throws(()=>corpus(entries,()=>pair.slice(1)),/TEST-001/);
  assert.throws(()=>corpus(entries,()=>[]),/TEST-001/);
});

test("removed API controls require a local package boundary and an exact export contract",async()=>{
  const {derive}=await import("./derive.mjs");
  const {exportMap}=await import("./automatic.mjs");
  const source="https://github.com/example/demo/blob/"+"a".repeat(40)+"/CHANGELOG.md#L8";
  const run=(kind,from,names)=>derive("npm/demo/v1",{dependency:"demo",name:"demo",version:"1.0.0",
    selectors:[{kind,from,names,prohibit:{id:"DEMO-001",source}}]},
    [false,true].map(blocks=>({blocks,rule:"DEMO-001",files:{"a.ts":["demo"]}})));
  assert.equal(run("import","demo/old",["*"]).controls[0].kind,"subpath");
  assert.equal(run("call","demo",["old"]).controls[0].kind,"removed");
  assert(!run("import","demo/../outside",["*"]));
  assert(!run("import","other/sub",["*"]));
  assert(!run("call","demo",["constructor"]));
  const lines=JSON.stringify({name:"demo",exports:{".":"./index.js"}},null,2).split("\n");
  assert.deepEqual(exportMap(lines,"demo"),[3,5]);
  assert.equal(exportMap(lines,"other"),null);
  assert.equal(exportMap(["{}"],"demo"),null);
});

test("successive windows reach every line with the production attempt limit",async()=>{
  const {plan}=await import("./daily.mjs");
  const lines=Array.from({length:1200},(_,i)=>({key:"p"+i,dependency:"p"+i,major:"1"}));
  const rows=lines.flatMap(p=>["1.0.1","1.0.2"].map(version=>({name:p.dependency,version})));
  const seen=new Set();
  for(let tick=0;tick<240;tick++){
    const attempts=plan(rows,lines,tick);
    assert.equal(attempts.length,6);
    attempts.slice(0,5).forEach(x=>seen.add(x.key));
  }
  assert.equal(seen.size,lines.length);
});

test("only a complete unchanged changelog suffix permits prefix relocation",async()=>{
  const {prefixLength}=await import("./automatic.mjs");
  const old=["heading","","removed example",""];
  assert.equal(prefixLength(old,["new heading","new feature",...old]),2);
  assert.equal(prefixLength(old,old),0);
  assert.throws(()=>prefixLength(old,["different heading","","removed example",""]));
  assert.throws(()=>prefixLength(old,[...old,"changed"]));
  assert.throws(()=>prefixLength([""],["new",""]));
});

test("a fully blocked window reaches new candidates without retrying failed versions",async()=>{
  const {triage}=await import("./daily.mjs");
  const {profiles}=await import("./profiles.mjs");
  const rows=profiles().slice(0,10).map(p=>({name:p.dependency,version:p.major+".99.9"}));
  const seen=new Set();
  const passed=await triage(rows,async(key,version)=>{
    assert(!seen.has(key));
    seen.add(key);
    if(seen.size<=6) throw Error("missing proof");
    return {version};
  },0);
  assert.equal(seen.size,7);
  assert.equal(passed.length,1);
  assert.equal(rows.length,9);
});

test("provenance binds npm bytes to the certified repository and commit",async()=>{
  const {provenanceRef}=await import("./automatic.mjs");
  const {attestation}=await import("./provenance-fixture.mjs");
  const p={repository:"Example/Demo"}, commit="a".repeat(40);
  const make=(over={})=>attestation({repository:"https://github.com/example/demo",commit,name:"@example/demo",version:"1.0.1",...over});
  const {meta,doc}=make();
  assert.equal(provenanceRef(p,meta,doc),commit);
  assert.throws(()=>provenanceRef({repository:"example/other"},meta,doc));
  assert.throws(()=>provenanceRef(p,{...meta,version:"1.0.2"},doc));
  assert.throws(()=>provenanceRef(p,{...meta,dist:{integrity:"sha512-"+"A".repeat(86)+"=="}},doc));
  assert.throws(()=>provenanceRef(p,meta,{attestations:[]}));
  assert.throws(()=>provenanceRef(p,meta,{attestations:[...doc.attestations,...doc.attestations]}));
  const changed=structuredClone(doc);
  const envelope=changed.attestations[0].bundle.dsseEnvelope;
  envelope.payload=Buffer.from(Buffer.from(envelope.payload,"base64").toString()+" ").toString("base64");
  assert.throws(()=>provenanceRef(p,meta,changed),/signature/);
  const short=make({commit:"abc"});
  assert.throws(()=>provenanceRef(p,short.meta,short.doc));
});

test("proof text may move only when its exact block is unique in both revisions",async()=>{
  const {uniqueShift}=await import("./automatic.mjs");
  const old=["a","  throw Error('x');","}","b"];
  assert.equal(uniqueShift(old,["new",...old],2,3),1);
  assert.equal(uniqueShift(["new",...old],old,3,4),-1);
  assert.equal(uniqueShift(old,old,2,3),0);
  assert.throws(()=>uniqueShift(old,["new",...old,...old],2,3));
  assert.throws(()=>uniqueShift([...old,...old],["new",...old],2,3));
  assert.throws(()=>uniqueShift(old,["new","a","throw Error('x');","}"],2,3));
  assert.throws(()=>uniqueShift(["","x"],["y","","x"],1,1));
  assert.throws(()=>uniqueShift(old,old,2,9));
});

test("recorded examples enable unsupported shapes and expire with any input change",async()=>{
  const {recorded,exampleId}=await import("./examples.mjs");
  const source="https://github.com/example/demo/blob/"+"a".repeat(40)+"/lib/api.ts#L10-L14";
  const pack={name:"demo",dependency:"demo",version:"1.2.3",selectors:[{kind:"new",from:"demo",names:["Client"],
    checks:[{argument:0,fields:["retries"],expect:"number",rule:{id:"DEMO-001",source}}]}]};
  const cases=[true,false].map(blocks=>({blocks,rule:"DEMO-001",files:{"a.ts":["new Client("+blocks+")"]}}));
  const entry={"DEMO-001":{bad:exampleId(cases[0]),error:"Error: retries",good:exampleId(cases[1])}};
  const line="npm/demo/v1";
  const p=recorded(line,pack,cases,entry);
  assert.equal(p.strategy,"derived");
  assert.deepEqual(p.rules,["DEMO-001"]);
  assert.deepEqual(p.examples.map(e=>[e.id,e.error]),[["DEMO-001","Error: retries"]]);
  assert(!recorded(line,pack,cases,undefined));
  assert(!recorded(line,pack,cases,{}));
  assert(!recorded(line,{...pack,requires:{peer:"1.0.0"}},cases,entry));
  assert(!recorded(line,pack,cases,{"DEMO-001":{...entry["DEMO-001"],good:entry["DEMO-001"].bad}}));
  assert(!recorded(line,pack,cases.map(c=>({...c,files:{"a.ts":["changed"]}})),entry));
  assert(!recorded(line,{...pack,extra:{id:"DEMO-002",source}},cases,entry));
});

test("generated proof offsets bind every moved link and reject unknown fields",async()=>{
  const {automatic}=await import("./profiles.mjs");
  const {release}=await import("./batch.mjs");
  const p=[...automatic().values()].find(x=>x.blocking.every(r=>!r.test));
  const id=p.rules[0], version=p.major+".99.9", ref="b".repeat(40);
  const proof=offsets=>({graph:"c".repeat(64),contracts:Object.fromEntries(p.rules.map(r=>[r,[0,20,21]])),offsets});
  const lines=url=>url.split("#L")[1].split("-L").map(Number);
  const before=release(p.key,version,ref,proof({[p.rules.at(-1)]:{source:1}})).rules[id];
  const after=release(p.key,version,ref,proof({[id]:{source:3,contract:-5}})).rules[id];
  assert.deepEqual(lines(after.contract),[15,16]);
  if(p.rules.length>1) assert.equal(lines(after.source)[0]-lines(before.source)[0],3);
  for(const bad of [{},{[id]:{}},{[id]:{source:0}},{[id]:{source:1.5}},{[id]:{test:1}},{[id]:{other:1}},{"NOPE-001":{source:1}},{[id]:{source:-1e6}}])
    assert.throws(()=>release(p.key,version,ref,proof(bad)));
});

test("an error that depends on the placeholder argument proves nothing",async()=>{
  const {merge}=await import("./run-examples.mjs");
  const error=text=>({kind:"error",error:text,placeholder:true}), ok={kind:"ok",placeholder:true};
  assert.deepEqual(merge(error("Error: rule"),error("Error: rule")),{kind:"error",error:"Error: rule"});
  assert.equal(merge(error("Error: a"),error("Error: b")).kind,"placeholder");
  assert.equal(merge(error("Error: a"),ok).kind,"ok");
  assert.equal(merge(ok,error("Error: a")).kind,"ok");
  assert.equal(merge(error("Error: a"),{kind:"environment",placeholder:true}).kind,"placeholder");
});

test("the example process reports rule errors, unused code and missing packages",async t=>{
  const fs=await import("node:fs"), path=await import("node:path"), {tmpdir}=await import("node:os");
  const {run}=await import("./run-examples.mjs");
  const dir=fs.mkdtempSync(path.join(tmpdir(),"example-"));
  t.after(()=>fs.rmSync(dir,{recursive:true}));
  fs.mkdirSync(dir+"/examples");
  fs.copyFileSync("scripts/example.mjs",dir+"/example.mjs");
  const result=async text=>{
    fs.writeFileSync(dir+"/examples/a.mjs",text);
    return run("a.mjs",dir);
  };
  assert.deepEqual(await result("throw new TypeError('bad option')"),{kind:"error",error:"TypeError: bad option"});
  assert.deepEqual(await result("export const go=async()=>{throw Error('later')}"),{kind:"error",error:"Error: later"});
  assert.deepEqual(await result("export const go=()=>1"),{kind:"ok"});
  assert.equal((await result("const hidden=()=>{throw Error('never')}; export const a=1")).kind,"unused");
  assert.equal((await result("import 'package-that-is-absent'")).kind,"environment");
  for(const code of ["ECONNREFUSED","EAI_AGAIN","EROFS","UND_ERR_SOCKET"])
    assert.equal((await result("throw Object.assign(Error('net'),{code:'"+code+"'})")).kind,"environment");
  assert.equal((await result("throw Object.assign(Error('argument'),{code:'ERR_INVALID_ARG_TYPE'})")).kind,"error");
  assert.equal((await result("export const go=value=>{throw Error('got '+typeof value)}")).kind,"placeholder");
  assert.deepEqual(await result("export const go=value=>{throw Error('always')}"),{kind:"error",error:"Error: always"});
});

test("every recorded example entry still matches its pack",async()=>{
  const {automatic}=await import("./profiles.mjs");
  const {store}=await import("./examples.mjs");
  const lines=new Set([...automatic().values()].filter(p=>p.examples).map(p=>p.line));
  assert.deepEqual(Object.keys(store()).sort(),[...lines].sort());
});
