import {batch} from "./batch.mjs";
import {appendFileSync} from "node:fs";
import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {fileURLToPath} from "node:url";
import {setTimeout as delay} from "node:timers/promises";

const checks = ["Zero-dependency layout & index check","Full Zod parsePack & unique rule ID validation"];

function checkedProposal({repo,branch,head,base,expected,pr,files,rules,run,jobs}) {
  assert(pr.state==="open" && pr.draft===false && pr.user.login==="github-actions[bot]", "Expected open Actions bot PR");
  assert(pr.base.repo.full_name===repo && pr.head.repo.full_name===repo &&
    pr.head.ref===branch && pr.head.sha===head && pr.base.ref==="main" && pr.base.sha===base,
    "Repository, head or base changed");
  assert(pr.commits===1 && pr.changed_files===expected.length && files.every(f=>f.status==="added"),
    "Unexpected PR changes");
  assert.deepEqual(files.map(f=>f.filename).sort(),expected);
  assert(rules.some(r=>r.type==="pull_request"),"Missing PR protection");
  const required=rules.filter(r=>r.type==="required_status_checks")
    .flatMap(r=>r.parameters.required_status_checks.map(c=>c.context));
  assert(checks.every(name=>required.includes(name)),"Missing required validation rules");
  assert(run.event==="workflow_dispatch" && run.head_sha===head && run.head_branch===branch &&
    run.conclusion==="success","Validation did not succeed at expected head");
  for(const name of new Set([...required,"Isolated package verification"])) {
    const matching=jobs.filter(j=>j.name===name);
    assert(matching.length===1 && matching[0].head_sha===head && matching[0].conclusion==="success",
      "Missing or unsuccessful check: "+name);
  }
}

export function eligible(evidence) {
  checkedProposal(evidence);
  const {pr}=evidence;
  assert(pr.mergeable===true && pr.mergeable_state==="clean","GitHub merge state: "+pr.mergeable_state);
}

// Authorize CI only for the exact generated tree after the independent replay.
export function checkPending(evidence, pending, number) {
  checkedProposal(evidence);
  const {repo, head, branch} = evidence;
  assert(pending.event === "pull_request" && pending.path === ".github/workflows/validate.yml");
  assert(pending.head_sha === head && pending.head_branch === branch);
  assert(pending.head_repository.full_name === repo && pending.repository.full_name === repo);
  assert(pending.actor.login === "github-actions[bot]" && pending.pull_requests.length === 1);
  assert.equal(pending.pull_requests[0].number, Number(number));
}

async function merge() {
  const {GITHUB_REPOSITORY:repo,GITHUB_SHA:base,BATCH}=process.env;
  const [number,head]=process.argv.slice(2);
  assert.match(number,/^\d+$/);
  assert.match(head,/^[a-f0-9]{40}$/);
  const {branch,files:expected}=batch(JSON.parse(BATCH));
  const gh=(...args)=>execFileSync("gh",args,{encoding:"utf8",timeout:30000});
  const api=(path,...args)=>JSON.parse(gh("api","repos/"+repo+"/"+path,...args));
  const path="pulls/"+number;
  const latest=()=>api("actions/workflows/validate.yml/runs?event=workflow_dispatch&head_sha="+head+"&per_page=1").workflow_runs[0];
  const previous=latest()?.id;
  gh("workflow","run","validate.yml","--ref",branch);
  let approved = false;
  for(let attempt=0;attempt<80;attempt++) {
    await delay(15000);
    const run=latest();
    if(!run || run.id===previous || run.status!=="completed") continue;
    const jobs=api("actions/runs/"+run.id+"/jobs").jobs;
    const rules=api("rules/branches/main");
    const files=api(path+"/files");
    const pr=api(path);
    const evidence = {repo,branch,head,base,expected,pr,files,rules,run,jobs};
    checkedProposal(evidence);
    const ci = api("actions/workflows/validate.yml/runs?event=pull_request&head_sha="+head+"&per_page=1").workflow_runs[0];
    if (!ci) continue;
    if (ci.conclusion === "action_required") {
      if (!approved) {
        checkPending(evidence, api("actions/runs/"+ci.id), number);
        assert.equal(api("branches/main").commit.sha,base);
        gh("api","-X","POST","repos/"+repo+"/actions/runs/"+ci.id+"/approve");
        approved = true;
      }
      continue;
    }
    if (ci.status !== "completed") continue;
    assert.equal(ci.conclusion,"success","Required PR validation failed");
    if (pr.mergeable === null || pr.mergeable_state === "blocked") continue;
    eligible({repo,branch,head,base,expected,pr,files,rules,run,jobs});
    assert.equal(api("branches/main").commit.sha,base,"Main advanced during checks");
    // Normal GitHub merge with a head precondition. No bypass or deferred merge.
    const result=api(path+"/merge","-X","PUT","-f","sha="+head,"-f","merge_method=squash");
    assert(result.merged===true,result.message);
    console.log("Merged verified PR",number,result.sha);
    assert.match(result.sha,/^[a-f0-9]{40}$/);
    assert.equal(api("branches/main").commit.sha,result.sha);
    appendFileSync(process.env.GITHUB_OUTPUT,"commit="+result.sha+"\n");
    // Token merges need an explicit validation event before signing.
    try {
      gh("workflow","run","validate.yml","--ref","main");
    } catch (err) {
      throw Error("Already merged at "+result.sha+". Dispatch Validate packs on main: "+err.message);
    }
    return;
  }
  throw Error("No completed dispatch for "+head+" within twenty minutes");
}

if(process.argv[1]===fileURLToPath(import.meta.url)) await merge();
