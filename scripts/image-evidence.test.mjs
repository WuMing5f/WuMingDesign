// All images/receipts below are SYNTHETIC SOFTWARE FIXTURES, never model results.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { deflateSync } from 'node:zlib';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { buildPlan, summarize } from './wuming.mjs';
import { sha256, sealPlan, pngDimensions } from './image-evidence.mjs';
import { probeAdapters } from '../adapters/image/index.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const briefs = JSON.parse(fs.readFileSync(path.join(root,'benchmarks/image-studio/briefs.json')));
const prompt = fs.readFileSync(path.join(root,'skills/wuming-image-design/PROMPT.zh-CN.md'),'utf8');

function png(value) {
  function chunk(kind, bytes) {
    const type=Buffer.from(kind), part=Buffer.concat([type,bytes]); let crc=0xffffffff;
    for(const b of part){crc^=b;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
    const len=Buffer.alloc(4),check=Buffer.alloc(4);len.writeUInt32BE(bytes.length);check.writeUInt32BE((crc^0xffffffff)>>>0);
    return Buffer.concat([len,part,check]);
  }
  const header=Buffer.alloc(13);header.writeUInt32BE(16);header.writeUInt32BE(9,4);header[8]=8;header[9]=2;
  const pixels=Buffer.alloc((16*3+1)*9,value);for(let i=0;i<9;i++)pixels[i*49]=0;
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',header),chunk('IDAT',deflateSync(pixels)),chunk('IEND',Buffer.alloc(0))]);
}
function fixture(t) {
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'wuming-fixture-'));t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
  const kit=buildPlan(briefs,prompt,[{id:'software-fixture',model:'SYNTHETIC_TEST_MODEL',host:'software-fixture'}],1,['I01'],()=>.42);
  const proof=Buffer.from('SYNTHETIC SOFTWARE RECEIPT. NO PROVIDER CALL.');fs.writeFileSync(path.join(dir,'proof.txt'),proof);
  const receipt={path:'proof.txt',sha256:sha256(proof)};
  kit.results=kit.results.map((row,i)=>{
    const run=kit.privatePlan.runs.find(r=>r.blind_id===row.blind_id),image=png(i+1);
    fs.writeFileSync(path.join(dir,row.blind_id+'.png'),image);fs.writeFileSync(path.join(dir,row.blind_id+'.txt'),run.input);
    return {...row,status:'SUCCESS',actual_model_version:run.model,actual_tool:'SYNTHETIC_TOOL',actual_aspect:'16:9',actual_attempts:1,output_kind:'single_image',isolated_session:true,session_id:'synthetic-session-'+i,brief_pass:true,critical_defects:[],settings:{size:'16x9',seed:'unsupported'},output_path:row.blind_id+'.png',output_sha256:sha256(image),width:16,height:9,latency_ms:1,cost:{amount:0,currency:'CNY',incremental_cny:0,evidence:receipt},submitted_prompt:{path:row.blind_id+'.txt',sha256:run.input_sha256},model_evidence:receipt,session_evidence:receipt,execution_evidence:receipt,operator_verified:true,evidence_kind:'formal'};
  });
  // Formal-shaped flags solely exercise validation; fixtures remain outside the repo
  // and this suite's counts must never be reported as image-generation evidence.
  Object.assign(kit.review,{reviewer_id:'SYNTHETIC_REVIEWER',blinded:true,independent_of_operator:true});
  kit.review.pairs[0].preference='tie';kit.review.pairs[0].notes='SYNTHETIC validation fixture';
  return {...kit,dir};
}
const summary=f=>summarize(f.privatePlan,f.results,f.review,f.dir);

test('frozen A/B inputs and four-task default plan do not leak WUMING into A',()=>{
  const kit=buildPlan(briefs,prompt,[{id:'fixture',model:'SYNTHETIC',host:'fixture'}],1,['I01','I06','I09','I14'],()=>.42);
  assert.equal(kit.results.length,8);assert.equal(kit.review.pairs.length,4);
  for(const r of kit.privatePlan.runs){assert.equal(r.input.includes(prompt.trim()),r.arm==='B');assert.equal(sha256(r.input),r.input_sha256)}
  assert.throws(()=>buildPlan(briefs,prompt,[{id:'fixture',model:'SYNTHETIC',host:'fixture'}],1,['I20'],()=>0),/fixture/);
});
test('valid synthetic-shaped records exercise admission, without becoming model evidence',t=>{
  const f=fixture(t),out=summary(f);assert.equal(out.verified_images,2);assert.equal(out.paired_preferences.tie,1);assert.equal(out.release_ready,false);
});
test('nonexistent image cannot count as success',t=>{const f=fixture(t);f.results[0].output_path='absent.png';assert.throws(()=>summary(f),/ENOENT/)});
test('changed image hash is rejected',t=>{const f=fixture(t);f.results[0].output_sha256='0'.repeat(64);assert.throws(()=>summary(f),/SHA-256/)});
test('corrupt or truncated PNG bytes are rejected even with a matching file hash',t=>{
  const f=fixture(t),r=f.results[0],b=fs.readFileSync(path.join(f.dir,r.output_path));b[45]^=1;fs.writeFileSync(path.join(f.dir,r.output_path),b);r.output_sha256=sha256(b);assert.throws(()=>summary(f),/PNG/);assert.throws(()=>pngDimensions(b.subarray(0,24)),/PNG/);
});
test('actual dimensions and aspect are read from the original bytes',t=>{const f=fixture(t);f.results[0].width=17;assert.throws(()=>summary(f),/dimensions/)});
test('unverified and positive incremental costs are rejected',t=>{const f=fixture(t);f.results[0].cost=null;assert.throws(()=>summary(f),/cost/);f.results[0].cost={amount:1,currency:'CNY',incremental_cny:1};assert.throws(()=>summary(f),/cost/)});
test('duplicate sessions cannot impersonate independent calls',t=>{const f=fixture(t);f.results[1].session_id=f.results[0].session_id;assert.throws(()=>summary(f),/distinct isolated/)});
test('actual model must match the planned version',t=>{const f=fixture(t);f.results.forEach(r=>r.actual_model_version='UNPLANNED');assert.throws(()=>summary(f),/planned exact version/)});
test('submitted prompt must match its frozen arm',t=>{const f=fixture(t);f.results[0].submitted_prompt=f.results[1].submitted_prompt;assert.throws(()=>summary(f),/frozen input/)});
test('blank reviewer and undeclared blinding cannot produce preference totals',t=>{const f=fixture(t);f.review.reviewer_id=null;assert.throws(()=>summary(f),/independent blind/)});
test('quality failures are retained instead of selecting only good generations',t=>{const f=fixture(t);f.results[0].brief_pass=false;f.results[0].critical_defects=['wrong subject'];const out=summary(f);assert.equal(out.quality_failures,1);assert.equal(out.success,2);assert.equal(out.paired_preferences.tie,1)});
test('object key order does not create a false settings mismatch',t=>{const f=fixture(t);f.results[1].settings={seed:'unsupported',size:'16x9'};assert.equal(summary(f).paired_preferences.tie,1)});
test('legacy plans, changed plans, missing rows and foreign review pairs fail closed',t=>{
  const f=fixture(t);const legacy=structuredClone(f.privatePlan);legacy.protocol='image-prompt-single-pass-v2';assert.throws(()=>summarize(legacy,f.results,f.review,f.dir),/v3/);
  const altered=structuredClone(f.privatePlan);altered.runs[0].input+='changed';assert.throws(()=>summarize(altered,f.results,f.review,f.dir),/Plan hash/);
  assert.throws(()=>summarize(f.privatePlan,f.results.slice(1),f.review,f.dir),/Every planned run/);
  f.review.pairs[0].right_id='UNKNOWN';assert.throws(()=>summary(f),/mapping/);
});
test('exploratory and synthetic records cannot enter formal counts',t=>{const f=fixture(t);for(const kind of ['synthetic','exploratory']){f.results[0].evidence_kind=kind;assert.throws(()=>summary(f),/formal evidence/)}});
test('paths outside the evidence directory and escaping symlinks are rejected',t=>{
  const f=fixture(t);f.results[0].model_evidence={path:'../outside.txt',sha256:'0'.repeat(64)};assert.throws(()=>summary(f),/inside/);
  fs.symlinkSync('/etc/hosts',path.join(f.dir,'escape'));f.results[0].model_evidence={path:'escape',sha256:'0'.repeat(64)};assert.throws(()=>summary(f),/escapes/);
});
test('empty actual settings do not pass evidence admission',t=>{const f=fixture(t);f.results[0].settings={};assert.throws(()=>summary(f),/actual settings/)});
test('unknown manual access is blocked without making inference calls',t=>{const f=fixture(t);const r=probeAdapters([{id:'builtin',adapter:'manual-subscription',actual_model_version:null}],f.dir);assert.equal(r.provider_calls,0);assert.equal(r.adapters[0].status,'BLOCKED');assert.ok(r.adapters[0].blockers.includes('ZERO_INCREMENTAL_COST_UNVERIFIED'))});
test('image-only validation, pack, plan and summary run as actual CLI commands',t=>{
  const f=fixture(t);const command=(...args)=>spawnSync(process.execPath,['scripts/wuming.mjs',...args],{cwd:root,encoding:'utf8'});
  let r=command('validate','wuming-image-design');assert.equal(r.status,0,r.stderr);assert.deepEqual(JSON.parse(r.stdout).skills,['wuming-image-design']);
  const dest=path.join(f.dir,'packed');r=command('pack',dest,'wuming-image-design');assert.equal(r.status,0,r.stderr);
  assert.deepEqual(fs.readdirSync(dest).sort(),['manifest.json','wuming-image-design']);
  const manifest=JSON.parse(fs.readFileSync(path.join(dest,'manifest.json')));assert.equal(manifest.files.length,26);for(const e of manifest.files)assert.equal(sha256(fs.readFileSync(path.join(dest,e.path))),e.sha256);
  assert.notEqual(command('pack',dest,'wuming-image-design').status,0);
  fs.writeFileSync(path.join(f.dir,'models.json'),JSON.stringify([{id:'fixture',model:'SYNTHETIC',host:'software-only'}]));
  r=command('plan',path.join(f.dir,'plan'),path.join(f.dir,'models.json'));assert.equal(r.status,0,r.stderr);
  const p=path.join(f.dir,'plan');r=command('summary',path.join(p,'private-plan.json'),path.join(p,'results.json'),path.join(p,'review.json'));assert.equal(r.status,0,r.stderr);assert.equal(JSON.parse(r.stdout).not_run,8);assert.equal(JSON.parse(r.stdout).verified_images,0);
});
