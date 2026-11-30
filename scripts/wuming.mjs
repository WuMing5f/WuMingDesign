import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const versions={
  "wuming-design-master": "0.1.0-alpha",
  "wuming-image-design": "0.2.0-alpha",
  "wuming-social-design": "0.1.0-alpha",
  "wuming-poster-design": "0.1.0-alpha",
  "wuming-web-design": "0.1.0-alpha",
  "wuming-slide-design": "0.1.0-alpha",
  "wuming-infographic": "0.1.0-alpha",
  "wuming-design-core": "0.1.0-alpha"
};
function validateSkillRecords(records, allPaths){
  const paths=new Set(allPaths), errors=[], warnings=[], ids=[];
  const normalize=(base,relative)=>{const a=base.split("/");for(const p of relative.split("/")){if(p===".." )a.pop();else if(p&&p!==".")a.push(p)}return a.join("/")};
  for(const [path,content] of Object.entries(records)){
    if(!/^skills\/[^/]+\/SKILL\.md$/.test(path))continue;
    const h=content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]+)$/);
    if(!h){errors.push(`${path}: missing frontmatter/body`);continue}
    const n=h[1].match(/^name:\s*(.+)$/m)?.[1]?.trim(),d=h[1].match(/^description:\s*(.+)$/m)?.[1]?.trim();
    if(!n||n.length>64||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(n)||path.split("/")[1]!==n)errors.push(`${path}: invalid or mismatched name`);
    if(!d||[...d].length>1024)errors.push(`${path}: invalid description`);
    if(n){if(ids.includes(n))errors.push(`${path}: duplicate skill name`);ids.push(n)}
    if(content.split(/\r?\n/).length>500)warnings.push(`${path}: >500 lines`);
    for(const m of h[2].matchAll(/\]\(([^)\s]+)\)/g)){const link=m[1].split("#")[0];if(!link||/^[a-z]+:|^\/\//i.test(link))continue;const dir=path.slice(0,path.lastIndexOf("/"));const target=normalize(dir,link);if(!target.startsWith(dir+"/")||!paths.has(target))errors.push(`${path}: missing or non-portable reference ${link}`)}
  }
  return {skills:ids.sort(),errors,warnings};
}
function buildPlan(briefs,prompt,models,repeats,ids,random){
  if(!Array.isArray(models)||!models.length||models.some(m=>!m||typeof m.id!=="string"||!m.id.trim()||typeof m.model!=="string"||!m.model.trim()||typeof m.host!=="string"||!m.host.trim())||new Set(models.map(m=>m.id)).size!==models.length)throw Error("Provide unique model IDs and actual model and host names");
  if(!Number.isInteger(repeats)||repeats<1||repeats>20||!Array.isArray(ids)||!ids.length||new Set(ids).size!==ids.length)throw Error("Invalid repeats or brief IDs");
  const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const pairs=[], runs=[];
  for(const model of models)for(const id of ids){
    const b=briefs.find(x=>x.id===id);if(!b||b.fixture_required)throw Error("Brief unavailable or requires a frozen fixture: "+id);
    for(let i=1;i<=repeats;i++){
      const pair_id="P"+String(pairs.length+1).padStart(4,"0");
      const pair={pair_id,brief_id:id,brief:b.brief,checks:b.checks,aspect:b.aspect,model_id:model.id,repeat:i};
      pairs.push(pair);
      const common=b.brief+"\n输出宽高比："+b.aspect+"。只生成一张符合本任务的独立图片，不进行追加迭代；不要生成评测报告、对照展板、评分或任务要求之外的文字。";
      for(const arm of ["A","B"])runs.push({pair_id,brief_id:id,model_id:model.id,model:model.model,host:model.host,repeat:i,arm,aspect:b.aspect,input:arm==="A"?common:prompt.trim()+"\n"+common});
    }
  }
  const randomized=shuffle(runs).map((r,i)=>({...r,blind_id:"V"+String(i+1).padStart(5,"0")}));
  const review=pairs.map(p=>{const [left,right]=shuffle(randomized.filter(r=>r.pair_id===p.pair_id));return {pair_id:p.pair_id,brief:p.brief,checks:p.checks,aspect:p.aspect,left_id:left.blind_id,right_id:right.blind_id,preference:null,notes:""}});
  const resultRows=randomized.map(r=>({blind_id:r.blind_id,status:"NOT_RUN",actual_model_version:null,actual_tool:null,actual_aspect:null,actual_attempts:null,output_kind:null,isolated_session:null,brief_pass:null,settings:null,output_path:null,latency_ms:null,cost:null,critical_defects:[],limitations:[]}));
  return {privatePlan:{protocol:"image-prompt-single-pass-v2",models,repeats,brief_ids:ids,runs:randomized},review:{reviewer_id:null,pairs:review},results:resultRows};
}
function summarize(plan,results,review){
  if(plan.protocol!=="image-prompt-single-pass-v2")throw Error("Regenerate the plan with protocol v2; do not silently migrate old evidence");
  const runs=plan.runs,known=new Set(runs.map(r=>r.blind_id)),res=new Map(),rev=new Map();
  for(const r of results){if(!known.has(r.blind_id)||res.has(r.blind_id)||!["NOT_RUN","SUCCESS","FAILED","UNSUPPORTED"].includes(r.status))throw Error("Invalid result row");if(r.status==="SUCCESS"&&(!r.output_path||!r.actual_model_version||!r.actual_tool||r.actual_attempts!==1||r.actual_aspect!==runs.find(x=>x.blind_id===r.blind_id).aspect||r.output_kind!=="single_image"||r.isolated_session!==true||r.brief_pass!==true||!Array.isArray(r.critical_defects)||r.critical_defects.length!==0||r.settings==null))throw Error("Success requires a verified single image, isolated session, brief pass, no critical defects, known settings, exact model/tool, one attempt and requested aspect");res.set(r.blind_id,r)}
  for(const v of review.pairs){if(rev.has(v.pair_id)||![null,"left","right","tie"].includes(v.preference))throw Error("Invalid review row");rev.set(v.pair_id,v)}
  const out={planned:runs.length,not_run:0,success:0,failed:0,unsupported:0,paired_preferences:{A:0,B:0,tie:0,unreviewed_or_ineligible:0},by_model:{}};
  for(const r of runs){const s=res.get(r.blind_id)?.status||"NOT_RUN";out[s.toLowerCase()]++}
  for(const pairId of new Set(runs.map(r=>r.pair_id))){const pair=runs.filter(r=>r.pair_id===pairId);const v=rev.get(pairId);const a=pair.find(x=>x.arm==="A"),b=pair.find(x=>x.arm==="B");const group=out.by_model[a.model_id]??={A:0,B:0,tie:0,unreviewed_or_ineligible:0};let key="unreviewed_or_ineligible";const ra=res.get(a.blind_id),rb=res.get(b.blind_id);if(v&&v.preference&&ra?.status==="SUCCESS"&&rb?.status==="SUCCESS"&&ra.actual_model_version===rb.actual_model_version&&ra.actual_tool===rb.actual_tool&&ra.settings!=null&&rb.settings!=null&&JSON.stringify(ra.settings)===JSON.stringify(rb.settings)&&new Set([v.left_id,v.right_id]).size===2&&[v.left_id,v.right_id].every(id=>pair.some(x=>x.blind_id===id))){key=v.preference==="tie"?"tie":pair.find(x=>x.blind_id===v[v.preference+"_id"]).arm}out.paired_preferences[key]++;group[key]++}
  return out;
}
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>{const p=path.join(dir,e.name);if(e.isSymbolicLink())throw Error('Symlinks not allowed: '+p);return e.isDirectory()?walk(p):e.isFile()?[p]:[]})}
const relative=p=>path.relative(root,p).split(path.sep).join('/');
const readJSON=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const writeJSON=(p,v)=>fs.writeFileSync(p,JSON.stringify(v,null,2)+'\n',{flag:'wx'});
function validate(){const all=walk(path.join(root,'skills')).map(relative);const records=Object.fromEntries(all.filter(p=>p.startsWith('skills/')&&p.split('/').length===3&&p.endsWith('/SKILL.md')).map(p=>[p,fs.readFileSync(path.join(root,p),'utf8')]));const result=validateSkillRecords(records,all);if(JSON.stringify(result.skills)!==JSON.stringify(Object.keys(versions).sort()))result.errors.push('Skill inventory mismatch');if(result.errors.length)throw Error(JSON.stringify(result,null,2));return result}
function newDir(p){if(!p)throw Error('Supply a new output directory');const out=path.resolve(p);fs.mkdirSync(out);return out}
const [cmd,...args]=process.argv.slice(2);
try{
 if(cmd==='validate')console.log(JSON.stringify(validate(),null,2));
 else if(cmd==='pack'){validate();const out=newDir(args[0]);const manifest=[];for(const [id,version] of Object.entries(versions)){const src=path.join(root,'skills',id);for(const file of walk(src)){const rel=path.join(id,path.relative(src,file));const dest=path.join(out,rel);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(file,dest,fs.constants.COPYFILE_EXCL);manifest.push({skill:id,version,path:rel.split(path.sep).join('/'),sha256:crypto.createHash('sha256').update(fs.readFileSync(dest)).digest('hex')})}}writeJSON(path.join(out,'manifest.json'),{status:'PRIVATE_UNRELEASED',files:manifest});console.log('Internal candidate folders created: '+out)}
 else if(cmd==='plan'){const [dest,modelFile,repeatArg='1',ids='I01,I06,I14']=args;const models=readJSON(modelFile);if(models.some(m=>/REPLACE_WITH/.test(m.model+' '+m.host)))throw Error('Replace placeholder model/host names');const briefs=readJSON(path.join(root,'benchmarks/image-studio/briefs.json'));const prompt=fs.readFileSync(path.join(root,'skills/wuming-image-design/PROMPT.zh-CN.md'),'utf8');const kit=buildPlan(briefs,prompt,models,Number(repeatArg),ids.split(','),()=>crypto.randomInt(0,1000000000)/1000000000);const out=newDir(dest);fs.mkdirSync(path.join(out,'inputs'));writeJSON(path.join(out,'private-plan.json'),kit.privatePlan);writeJSON(path.join(out,'review.json'),kit.review);writeJSON(path.join(out,'results.json'),kit.results);for(const r of kit.privatePlan.runs)fs.writeFileSync(path.join(out,'inputs',r.blind_id+'.txt'),r.input,{flag:'wx'});console.log('Planned '+kit.results.length+' runs; none executed. Keep plan and inputs private.')}
 else if(cmd==='summary'){if(args.length!==3)throw Error('Provide private plan, results and review files');console.log(JSON.stringify(summarize(...args.map(readJSON)),null,2))}
 else throw Error('Usage: validate | pack <new-dir> | plan <new-dir> <models.json> [repeats] [brief-ids] | summary <plan> <results> <review>');
}catch(e){console.error(e.message);process.exitCode=1;}
