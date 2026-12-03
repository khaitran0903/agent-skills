const fs=require('fs'),path=require('path'),crypto=require('crypto'),cp=require('child_process');
const dir=fs.realpathSync(__dirname),root=fs.realpathSync(path.resolve(dir,'../../..')),parent=path.dirname(dir);
if(dir.split(/[\\/]/).some(p=>p.toLowerCase()==='.codex')||path.relative(root,dir).startsWith('..'))throw Error('Unsafe report root');
const read=p=>fs.readFileSync(p),sha=b=>crypto.createHash('sha256').update(b).digest('hex'),json=p=>JSON.parse(read(p));
const reportPaths=['reports/2026-12-03-de-xuat-hieu-chinh-quy-trinh-phoi-hop.md','reports/2026-12-03-bien-ban-phoi-hop.md'];
const baseline=json(path.join(dir,'baseline.json'));
const source=baseline.files.map(x=>({path:x.path,unchanged:sha(read(path.join(root,x.path)))===x.sha256}));
if(source.some(x=>!x.unchanged))throw Error('Source baseline changed');
const historical=json(path.join(parent,'artifact-inventory.json')).files.map(x=>{
 let f=path.join(root,x.path);
 if(x.path===reportPaths[0])f=path.join(dir,'proposal-before.md');
 if(x.path===reportPaths[1])f=path.join(dir,'minutes-before.md');
 return {path:x.path,unchanged:sha(read(f))===x.sha256,comparison:reportPaths.includes(x.path)?'frozen pre-reconvene copy':'original artifact'};
});
if(historical.some(x=>!x.unchanged))throw Error('Historical artifact changed');
const lock=json(path.join(dir,'opencode-v1-lock.json'));
if(sha(read(path.join(root,lock.artifact)))!==lock.sha256)throw Error('Technical review changed after lock');
// These two artifacts are generated below by this same verified run.
for(const name of ['verification.json','artifact-inventory.json'])if(!fs.existsSync(path.join(dir,name)))fs.writeFileSync(path.join(dir,name),'{}\n');
const links=[];
for(const file of reportPaths){const s=read(path.join(root,file)).toString('utf8');if(/[A-Z]:[\\/]|file:\/\//i.test(s))throw Error('Machine path in report');for(const m of s.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)){if(/^https?:|^#/.test(m[1]))continue;const t=path.resolve(path.dirname(path.join(root,file)),m[1].split('#')[0]);const valid=!path.relative(root,t).startsWith('..')&&fs.existsSync(t);links.push({from:file,target:path.relative(root,t).replaceAll('\\','/'),valid});if(!valid)throw Error('Broken report link '+m[1]);}}
const statuses=['opencode-v1','agy-cross','codex-cross','opencode-close'].map(s=>json(path.join(dir,s+'-status.json')));
if(statuses.some(x=>x.state!=='Succeeded'))throw Error('Unsuccessful reviewer attempt');
const native=['opencode-v1','opencode-close'].map(s=>json(path.join(dir,s+'-native-binding.json')));
if(native.some(x=>x.model?.variant!=='xhigh'||x.outcome!=='succeeded'))throw Error('Native xhigh binding not confirmed');
const omitted=[];
for(const name of ['agy-cross-runtime.log']){const f=path.join(dir,name);if(fs.existsSync(f)){const b=read(f);omitted.push({path:name,bytes:b.length,sha256:sha(b),reason:'Verbose diagnostics omitted; response/status/stderr retained'});fs.unlinkSync(f);}}
if(omitted.length)fs.writeFileSync(path.join(dir,'diagnostic-minimization.json'),JSON.stringify(omitted,null,2)+'\n');
const check={task:'COLLAB-20261203-RECONVENE',verifiedAt:new Date().toISOString(),timezone:'Asia/Bangkok',baseline:baseline.baseline,source,historical,technicalReviewLock:true,reportLinks:links,statuses,nativeBindings:native,trackedSourceUnchanged:cp.spawnSync('git',['diff','--quiet','HEAD','--','AGENTS.md','README.md','catalog.json','CONTRIBUTING.md','skills','docs','profiles','tools','.github'],{cwd:root}).status===0,limits:['Supplemental technical review after proposal synthesis; not three blind simultaneous reviews','Native session/message metadata confirms selected xhigh; backend parameters not audited','No package implementation, sync, application runtime pilot or Owner acceptance','Final editorial corrections checked by coordinator, not another full review round']};
fs.writeFileSync(path.join(dir,'verification.json'),JSON.stringify(check,null,2)+'\n');
const inventory=[];for(const name of fs.readdirSync(dir).sort()){if(name==='artifact-inventory.json')continue;const f=path.join(dir,name);if(fs.statSync(f).isFile())inventory.push({path:path.relative(root,f).replaceAll('\\','/'),sha256:sha(read(f))});}for(const p of reportPaths)inventory.push({path:p,sha256:sha(read(path.join(root,p)))});
fs.writeFileSync(path.join(dir,'artifact-inventory.json'),JSON.stringify({excludesSelf:true,files:inventory},null,2)+'\n');
console.log(JSON.stringify({sourceFilesUnchanged:source.length,historicalArtifactsPreserved:historical.length,technicalReviewLocked:true,validReportLinks:links.length,successfulSupplementAttempts:statuses.length,openCodeXhighNativeSessions:native.length,trackedSourceUnchanged:check.trackedSourceUnchanged,artifactCount:inventory.length}));
