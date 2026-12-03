const fs=require('fs'),path=require('path'),crypto=require('crypto');
const dir=fs.realpathSync(__dirname),root=fs.realpathSync(path.resolve(dir,'../..')),workspace=fs.realpathSync(path.resolve(root,'..'));
if(dir.split(/[\\/]/).some(p=>p.toLowerCase()==='.codex')||path.relative(root,dir).startsWith('..'))throw Error('Unsafe destination');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex'),rel=p=>path.relative(root,p).replaceAll('\\','/');
const read=f=>fs.readFileSync(path.join(dir,f),'utf8');
const baseline=JSON.parse(read('baseline.json'));
const sourceChecks=baseline.sources.map(x=>({repo:x.repo,path:x.path,sha256:x.sha256,unchanged:sha(fs.readFileSync(path.join(workspace,x.repo,x.path)))===x.sha256}));
if(sourceChecks.some(x=>!x.unchanged))throw Error('Meeting source changed; reconcile before claiming current recommendations');
const lockChecks=[];for(const file of ['r1-lock.json','r2-lock.json'])for(const x of JSON.parse(read(file)).artifacts){const actual=sha(fs.readFileSync(path.join(workspace,x.path)));lockChecks.push({path:x.path,unchanged:actual===x.sha256});if(actual!==x.sha256)throw Error('Locked review modified');}
const statuses=[],cliBindings=[];for(const round of ['r1','r2','close'])for(const cli of ['agy','opencode','codex']){
 const s=JSON.parse(read(`${round}-${cli}-status.json`));if(s.state!=='Succeeded')throw Error('Incomplete discussion '+round+' '+cli);statuses.push(s);
 if(cli==='opencode'){const b=JSON.parse(read(`${round}-${cli}-native-binding.json`));if(b.model?.variant!=='xhigh'||b.outcome!=='succeeded')throw Error('Unconfirmed native xhigh');cliBindings.push(b);}
}
const failed=JSON.parse(read('r1-agy-a1-status.json'));
const incoming={agy:['OPENCODE-R2-01','OPENCODE-R2-02','OPENCODE-R2-03','CODEX-R2-02','CODEX-R2-04','CODEX-R2-05'],opencode:['AGY-R2-01','AGY-R2-02','AGY-R2-03','CODEX-R2-01','CODEX-R2-03','CODEX-R2-06'],codex:['AGY-R2-04','AGY-R2-05','AGY-R2-06','OPENCODE-R2-04','OPENCODE-R2-05','OPENCODE-R2-06']};
const closureChecks=[];for(const [author,ids]of Object.entries(incoming))for(const id of ids){const present=read(`close-${author}.md`).includes(id);closureChecks.push({author,comment:id,responsePresent:present});if(!present)throw Error('Missing author response '+id);}
const report='reports/2026-12-03-cli-routing-dev-lead-xhigh.md',text=fs.readFileSync(path.join(root,report),'utf8');
if(/[A-Z]:[\\/]|file:\/\//i.test(text))throw Error('Machine path in report');
for(const name of ['verification.json','artifact-inventory.json'])if(!fs.existsSync(path.join(dir,name)))fs.writeFileSync(path.join(dir,name),'{}\n');
const links=[];for(const m of text.matchAll(/\[[^\]]*\]\(([^\s)]+)\)/g)){if(/^(https?:|#)/.test(m[1]))continue;const p=path.resolve(path.dirname(path.join(root,report)),m[1].split('#')[0]);const good=!path.relative(workspace,p).startsWith('..')&&fs.existsSync(p);links.push({target:rel(p),valid:good});if(!good)throw Error('Broken report link '+m[1]);}
const removed=[];for(const round of ['r1','r2','close']){const name=`${round}-agy-runtime.log`,file=path.join(dir,name);if(fs.existsSync(file)){const b=fs.readFileSync(file);removed.push({path:rel(file),bytes:b.length,sha256:sha(b),reason:'Verbose runtime diagnostics omitted; response/status/stderr retained'});fs.unlinkSync(file);}}
if(removed.length)fs.writeFileSync(path.join(dir,'diagnostic-minimization.json'),JSON.stringify(removed,null,2)+'\n');
const verification={task:baseline.task,recordedAt:new Date().toISOString(),timezone:'Asia/Bangkok',sourceChecks,lockChecks,successfulDiscussionAttempts:statuses.length,statuses,opencodeNativeBindings:cliBindings,initialAgyConflict:failed,closureChecks,reportLinks:links,limits:['PBC production registry/policy not modified; no launcher dispatch via PBC for this meeting','Meeting AGY variant gemini-4-hydrogen-xhigh with requested effort xhigh accepted; upstream effective inference effort not audited','OpenCode external reviewer remains disabled in PBC worker registry','R1 AGY alone saw new variant-conflict observation; all peers received it in R2','Recommendations and pilot criteria are not human approval, runtime acceptance or rollout','No commit/push or edits to prior WP01-04 artifact/source']};
fs.writeFileSync(path.join(dir,'verification.json'),JSON.stringify(verification,null,2)+'\n');
const items=[];for(const name of fs.readdirSync(dir).sort()){if(name==='artifact-inventory.json')continue;const p=path.join(dir,name);if(fs.statSync(p).isFile())items.push({path:rel(p),sha256:sha(fs.readFileSync(p))});}items.push({path:report,sha256:sha(fs.readFileSync(path.join(root,report)))});
fs.writeFileSync(path.join(dir,'artifact-inventory.json'),JSON.stringify({excludesSelf:true,files:items},null,2)+'\n');
console.log(JSON.stringify({unchangedSourceExcerpts:sourceChecks.length,lockedReviews:lockChecks.length,successfulDiscussionAttempts:statuses.length,opencodeNativeXhighSessions:cliBindings.length,reportLinks:links.length,artifacts:items.length}));
