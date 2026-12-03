const fs=require('fs'),path=require('path'),crypto=require('crypto'),cp=require('child_process');
const dir=fs.realpathSync(__dirname),root=fs.realpathSync(path.resolve(dir,'../..'));
if(dir.split(/[\\/]/).some(p=>p.toLowerCase()==='.codex')||path.relative(root,dir).startsWith('..'))throw Error('Unsafe destination');
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const manifest=JSON.parse(fs.readFileSync(path.join(dir,'baseline.json'),'utf8'));
const sourceChecks=manifest.files.map(x=>({path:x.path,unchanged:hash(fs.readFileSync(path.join(root,x.path)))===x.sha256}));
if(sourceChecks.some(x=>!x.unchanged))throw Error('Baseline changed');
const lock=JSON.parse(fs.readFileSync(path.join(dir,'r1-lock.json'),'utf8'));
const lockChecks=lock.artifacts.map(x=>({path:x.path,unchanged:hash(fs.readFileSync(path.join(root,x.path)))===x.sha256}));
if(lockChecks.some(x=>!x.unchanged))throw Error('Round 1 artifact changed');
const reports=['reports/2026-12-03-de-xuat-hieu-chinh-quy-trinh-phoi-hop.md','reports/2026-12-03-bien-ban-phoi-hop.md'];
const links=[];
for(const file of reports){
 const text=fs.readFileSync(path.join(root,file),'utf8');
 if(/[A-Z]:[\\/]/i.test(text)||/file:\/\//i.test(text))throw Error(`Machine path in ${file}`);
 for(const m of text.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)){
  if(/^https?:|^#/i.test(m[1]))continue;
  const target=path.resolve(path.dirname(path.join(root,file)),m[1].split('#')[0]);
  const good=!path.relative(root,target).startsWith('..')&&fs.existsSync(target);
  links.push({from:file,target:path.relative(root,target).replaceAll('\\','/'),valid:good});
  if(!good)throw Error(`Broken link ${m[1]}`);
 }
}
const attemptNotes={task:'COLLAB-20261203',notes:[
 {attempt:'r1-codex-a1',state:'FailedBeforeReview',reason:'Wrapper target missing (ENOENT); original failed state retained in previous-status'},
 {attempt:'r1-agy-a1',state:'FailedBeforeReview',reason:'Prompt argument exceeded Windows command-line length (ENAMETOOLONG)'},
 {attempt:'r1-agy-a2',state:'FailedBeforeReview',reason:'stdin attempt ended with write EOF; previous-status Running is a historical stale record, corrected by this entry'},
 {attempt:'agy-probe',state:'Excluded',reason:'Short prompt succeeded, stdin dash was interpreted literally; neither output counted as a review'},
 {attempt:'r1-opencode',state:'InterruptedAfterClientTimeout',reason:'Provider 401 Invalid token, no review; native interrupt confirmed true; see reconciliation'},
 {attempt:'r2-opencode',state:'NotRun',reason:'No valid Round 1 output; no model/credential fallback'},
 {attempt:'r2-close-opencode',state:'NotRun',reason:'Role B never produced a review'}
]};
fs.writeFileSync(path.join(dir,'attempt-corrections.json'),JSON.stringify(attemptNotes,null,2)+'\n');
// These are task-created verbose diagnostics, not source or reviewer outputs.
// Keep only essential execution evidence to avoid distributing unrelated runtime context.
const removed=[];
for(const name of ['agy-probe.log','agy-stdin-probe.log','r1-agy-runtime.log','r2-agy-runtime.log','r2-close-agy-runtime.log']){
 const file=path.join(dir,name);
 if(fs.existsSync(file)){const b=fs.readFileSync(file);removed.push({file:name,bytes:b.length,sha256:hash(b),reason:'Verbose runtime diagnostics omitted; native response, status, stderr and relevant observations retained'});fs.unlinkSync(file);}
}
if(removed.length)fs.writeFileSync(path.join(dir,'diagnostic-minimization.json'),JSON.stringify(removed,null,2)+'\n');
// Normalize provider-generated workspace URI references. Raw captures are already
// path-redacted by the launcher and are not byte-identical provider transcripts.
for(const name of fs.readdirSync(dir)){
 if(!/\.(md|jsonl|log)$/.test(name))continue;
 const file=path.join(dir,name),text=fs.readFileSync(file,'utf8');
 const cleaned=text.replaceAll('file:///./','').replaceAll('file:///[user-root]/','[user-root]/');
 if(cleaned!==text)fs.writeFileSync(file,cleaned);
}
const durations=[];
for(const round of ['r1','r2','r2-close'])for(const cli of ['agy','codex','opencode']){
 const file=path.join(dir,`${round}-${cli}-status.json`);
 if(!fs.existsSync(file))continue;
 const s=JSON.parse(fs.readFileSync(file,'utf8'));
 const fmt=t=>new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Bangkok',dateStyle:'short',timeStyle:'medium'}).format(new Date(t));
 durations.push({attempt:s.attempt,state:s.state,exitCode:s.exitCode,startLocal:fmt(s.startedAt),finishLocal:s.finishedAt?fmt(s.finishedAt):null,seconds:s.finishedAt?(new Date(s.finishedAt)-new Date(s.startedAt))/1000:null});
}
const verification={task:'COLLAB-20261203',recordedAt:new Date().toISOString(),baseline:manifest.baseline,reportRoot:'reports/2026-12-03-collaboration',checks:{sourceHashes:sourceChecks,round1Lock:lockChecks,reportLinks:links,trackedSourceDiffUnchanged:cp.spawnSync('git',['diff','--quiet','HEAD','--','AGENTS.md','README.md','catalog.json','CONTRIBUTING.md','skills','docs','profiles'],{cwd:root}).status===0},durations,limits:['Two successful CLIs, OpenCode failed authentication','Reviewers did not independently verify baseline hashes','Model/effort effective not verified for successful inference','Not a package implementation or runtime pilot for ITS/PBC/UND','Final editorial corrections checked by coordinator, not re-reviewed by both CLIs','Owner acceptance Pending']};
fs.writeFileSync(path.join(dir,'verification.json'),JSON.stringify(verification,null,2)+'\n');
const inventory=[];
for(const name of fs.readdirSync(dir).sort()){
 if(['artifact-inventory.json'].includes(name))continue;
 const file=path.join(dir,name);if(fs.statSync(file).isFile())inventory.push({path:`reports/2026-12-03-collaboration/${name}`,sha256:hash(fs.readFileSync(file))});
}
for(const file of reports)inventory.push({path:file,sha256:hash(fs.readFileSync(path.join(root,file)))});
fs.writeFileSync(path.join(dir,'artifact-inventory.json'),JSON.stringify({task:'COLLAB-20261203',excludesSelf:true,files:inventory},null,2)+'\n');
console.log(JSON.stringify({sourceFilesUnchanged:sourceChecks.length,round1OutputsLocked:lockChecks.length,validReportLinks:links.length,successfulCliCount:2,artifactCount:inventory.length,trackedSourceUnchanged:verification.checks.trackedSourceDiffUnchanged,durations},null,2));
