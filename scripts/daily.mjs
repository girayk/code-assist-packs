import {batch,limit} from "./batch.mjs";
import { verify } from "./verify.mjs";
import { profiles, target } from "./profiles.mjs";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { isDeepStrictEqual } from "node:util";
import { packEntries, registry, compare, sampleAnchors } from "./upstream.mjs";

const stable = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
const major = v => Number(v.split(".")[0]);

export async function discover(lines, versions, inspect, day = 0) {
  const rows = [];
  const groups = Object.entries(Object.groupBy(lines, p => p.dependency));
  let cursor = 0;
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (cursor < groups.length) {
      const [name, packs] = groups[cursor++];
      let available;
      try {
        available = (await versions(name)).filter(v => stable.test(v) &&
          v.split(".").every(n => Number.isSafeInteger(Number(n)))).sort(compare);
        if (!available.length) throw Error();
      } catch {
        rows.push({ name, reason: "registry unavailable" });
        continue;
      }
      for (const version of available) {
        const line = packs.find(p => major(p.version) === major(version));
        if (!line) {
          if (major(version) > Math.min(...packs.map(p => major(p.version))))
            rows.push({ name, version, reason: "unsupported major" });
          continue;
        }
        const pins = [line.version, ...line.releases.map(f => f.slice(0,-5))];
        if (pins.includes(version) || pins.every(v => compare(version,v) < 0)) continue;
        rows.push({ name, version, line });
      }
    }
  }));
  rows.sort((a,b) => a.name.localeCompare(b.name) || compare(a.version,b.version));
  // Deterministic bounded proof triage. Never let completion order choose candidates.
  const pending = rows.filter(r => r.line && !Object.keys(r.line.pack.requires ?? {}).length);
  const start = (day * 6) % (pending.length || 1);
  const batch = new Set([...pending.slice(start), ...pending.slice(0,start)].slice(0,6));
  for (const row of rows) {
    if (!row.line) continue;
    const { line, version } = row;
    delete row.line;
    try {
      row.reason = Object.keys(line.pack.requires ?? {}).length
        ? "explicit companion pins required"
        : batch.has(row) ? await inspect(line,version)
        : "proof review queued, runtime tests required";
    } catch {
      row.reason = "candidate unavailable";
    }
  }
  return rows;
}

async function inspect({name, dependency}, version) {
  const res = await fetch("https://registry.npmjs.org/" + encodeURIComponent(dependency) + "/" + version,
    { cache:"no-store", signal:AbortSignal.timeout(10000) });
  if (!res.ok) throw Error();
  const meta = await res.json();
  if (meta.name !== dependency || meta.version !== version || !(meta.gitHead || meta.dist?.attestations?.provenance))
    return "missing immutable upstream ref";
  if (!/^[a-f0-9]{40}$/.test(meta.gitHead)) return "signed source available, proof and runtime tests required";
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(),"daily-"));
  try {
    const summary = path.join(tmp,"summary.json");
    execFileSync(process.execPath, ["scripts/upstream.mjs","candidate","--pack",name,"--dependency",dependency,
      "--version",version,"--ref",meta.gitHead,"--summary",summary,"--cache",process.env.SURVEY_PROOFS || tmp],
      {timeout:30000,stdio:"ignore"});
    const s = JSON.parse(fs.readFileSync(summary));
    if (!s.blocking || s.pinned !== s.blocking || s.review.length ||
        s.stats.external || s.stats.changed || s.stats.missing) return "incomplete or changed proof";
    return "proof mapped, published-package runtime tests required";
  } catch (e) {
    return e.status === 2 ? "incomplete or changed proof" : "candidate unavailable";
  } finally {
    fs.rmSync(tmp,{recursive:true,force:true});
  }
}

// Compare only signed entries. The cursor controls reporting, never publication.
export function publishedChanges(packs, count) {
  if (!Number.isSafeInteger(count) || count < 0 || count > packs.length)
    throw Error("Invalid daily history cursor");
  const lines = [];
  const previous = new Map();
  for (const [i, entry] of packs.entries()) {
    const pins = [entry.version, ...entry.releases];
    const prior = previous.get(entry.id) ?? [];
    previous.set(entry.id,pins);
    if (i < count) continue;
    const added = pins.filter(v => !prior.includes(v));
    lines.push("- `" + entry.id + "@" + entry.packVersion + "` — " +
      (added.length ? added.join(", ") : "no new exact pins"));
  }
  return lines.join("\n") || "No change to published revisions.";
}

export function writeLog(dir, index, survey) {
  const daily = path.join(dir,"daily");
  fs.mkdirSync(daily,{recursive:true});
  const cursor = path.join(daily,"count.json");
  if (fs.existsSync(path.join(daily,index.release + ".md"))) return;
  const anchor = n => createHash("sha256").update(JSON.stringify(index.packs.slice(0,n))).digest("hex");
  const prior = fs.existsSync(cursor) ? JSON.parse(fs.readFileSync(cursor)) : undefined;
  if (prior !== undefined && prior?.hash !== anchor(prior?.count)) throw Error("Daily report history mismatch");
  const count = prior ? prior.count :
    index.packs.filter(p => p.commit === "49a92086688478e9635dd79ac46ffbe02bc78bdd").length;
  const text = ["# " + index.release, "", "## Published since the last daily report",
    publishedChanges(index.packs,count), "", survey].join("\n");
  fs.writeFileSync(path.join(daily,index.release + ".md"),text,{flag:"wx"});
  fs.writeFileSync(cursor, JSON.stringify({count:index.packs.length,hash:anchor(index.packs.length)}) + "\n");
}

// Round-robin between eligible lines. Try newest gaps before rotating backfills.
export function plan(rows, policies, day, limit = 6) {
  const byLine = new Map(policies.map(p=>[p.dependency+"@"+p.major,p]));
  const groups = new Map();
  for (const row of rows) {
    if (!stable.test(row.version)) continue;
    const p = byLine.get(row.name+"@"+major(row.version));
    if (!p) continue;
    if (!groups.has(p.key)) groups.set(p.key,[]);
    groups.get(p.key).push(row);
  }
  const work = [...groups.entries()].sort(([a],[b])=>a.localeCompare(b));
  // Move past the whole planned window. A one-line shift repeats most
  // work and makes the last lines wait almost a full catalog length.
  const reserve=limit>1 && work.length>=limit && work.some(([,gaps])=>gaps.length>1);
  const stride=limit-Number(reserve);
  const start = (day * stride) % (work.length || 1);
  const queue = [], fallback = [];
  for (const [key,gaps] of [...work.slice(start),...work.slice(0,start)]) {
    gaps.sort((a,b)=>compare(a.version,b.version));
    queue.push({key,row:gaps.pop()});
    if (gaps.length) fallback.push({key,row:gaps[day % gaps.length]});
  }
  // Reserve one attempt for older gaps even when many lines have updates.
  if (reserve)
    return [...queue.slice(0,limit-1),fallback[0]];
  return queue.concat(fallback).slice(0,limit);
}

export async function triage(rows, run = verify, day = Math.floor(Date.now()/86400000)) {
  const passed=[];
  const policies=profiles();
  const first=plan(rows,policies,day);
  const tried=new Set(first.map(x=>x.row));
  const spare=first.length===6 ? plan(rows,policies,day+1).filter(x=>!tried.has(x.row)) : [];
  const deadline=Date.now()+20*60*1000;
  for (const attempt of [...first,...spare]) {
    if (Date.now()>=deadline || (passed.length && !tried.has(attempt.row))) break;
    const {key,row}=attempt;
    if (passed.some(p=>p.key===key)) continue;
    try {
      const result = await run(key,row.version);
      rows.splice(rows.indexOf(row),1);
      passed.push({...result,key});
      if (passed.length===limit) break;
    } catch (err) {
      row.reason = err.message;
    }
  }
  return passed;
}

export function report(rows, verified=[]) {
  const results=verified.map(v=>{
    const p=target(v.key,v.version);
    return "- "+p.dependency+"@"+v.version+" — "+p.rules.join(", ")+" passed offline at "+v.ref+
      " ("+v.integrity+"). See the published revisions above for publication status.";
  });
  return ["## Verified versions and pack revisions", results.join("\n") || "None from automatic verification.",
    "", "## Needs review / unsupported", "Versions below each line’s earliest pin are unsupported and excluded from forward discovery.", ...(!rows.length ? ["No change detected."] :
      rows.map(r => "- `" + r.name + (r.version ? "@" + r.version : "") + "` — " + r.reason)), ""].join("\n");
}

export function dailyTag(previous, requested, verified) {
  if (!/^catalog-\d{4}\.\d{2}\.\d{2}\.0$/.test(requested)) throw Error("Invalid daily tag");
  const day = requested.slice(0,-2);
  if (!previous.startsWith(day+".")) return requested;
  if (!verified) return null;
  return day+"."+(BigInt(previous.slice(day.length+1))+1n);
}

export function dailyGuard(prior, next, proof) {
  const latest=new Map(prior.packs.map(p=>[p.id,p]));
  const additions=new Map();
  if (proof) {
    for (const {line,file,item:{version},digest} of batch(proof).entries) {
      const old=latest.get(line);
      if (!old || old.releases.includes(version) || Object.hasOwn(old.files,file))
        throw Error("Expected a new verified release");
      additions.set(line,{...old,commit:next.commit,
        packVersion:"1.0."+(Number(old.packVersion.split(".")[2])+1),
        files:{...old.files,[file]:digest},releases:[...old.releases,version].sort(),
        releaseRequires:{...old.releaseRequires,[version]:{}}});
    }
  }
  if (!isDeepStrictEqual(prior.packs,next.packs.slice(0,prior.packs.length)))
    throw Error("History changed");
  for (const entry of next.packs.slice(prior.packs.length)) {
    if (!isDeepStrictEqual(entry,additions.get(entry.id))) throw Error("Unverified revision");
    additions.delete(entry.id);
  }
  if (additions.size) throw Error("Incomplete batch");
  if (prior.release === next.release) return false;
  if (prior.release.localeCompare(next.release,"en",{numeric:true}) > 0) throw Error("Stale date");
  return true;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [, , command, only] = process.argv;
  if (command === "log") {
    const index = JSON.parse(fs.readFileSync("index.json"));
    if (!/^catalog-\d{4}\.\d{2}\.\d{2}\.\d+$/.test(index.release)) throw Error("Invalid daily tag");
    writeLog(".", index, fs.readFileSync(only,"utf8"));
    process.exit(0);
  }
  const lines = packEntries().filter(p => !only || p.name === only);
  if (command !== "survey" || !lines.length) throw Error("Expected survey [pack]");
  const day = Math.floor(Date.now() / 86400000);
  if (process.env.SURVEY_PROOFS) {
    const dir=process.env.SURVEY_PROOFS;
    fs.mkdirSync(dir,{recursive:true});
    const before=fs.readdirSync(dir).length;
    const {count,unavailable}=await sampleAnchors(lines,day,dir);
    console.error("Public source cache entries before sample:",before,"after:",fs.readdirSync(dir).length);
    console.error("Available historical anchors:",count-unavailable.length,"of",count);
    for(const url of unavailable) console.error("Unavailable historical anchor",url);
  }
  const rows = await discover(lines, async name => (await registry(name,true)).versions,
    inspect, day);
  const window=day*2+Number(new Date().getUTCHours()>=11);
  const verified = await triage(rows,verify,window);
  if (verified.length && process.env.GITHUB_OUTPUT)
    fs.appendFileSync(process.env.GITHUB_OUTPUT,"batch="+batch(verified).json+"\n");
  process.stdout.write(report(rows,verified));
}
