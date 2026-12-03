const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto');
const root=fs.realpathSync(process.cwd()),parent=fs.realpathSync(path.join(root,'reports/2026-12-03-collaboration'));
if(parent.split(/[\\/]/).some(p=>p.toLowerCase()==='.codex')||path.relative(root,parent).startsWith('..'))throw Error('Unsafe report destination');
const dir=path.join(parent,'reconvene-xhigh'),mode=process.argv[2];
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const rel=p=>path.relative(root,p).replaceAll('\\','/');
const clean=s=>s.replaceAll(root,'.').replaceAll(root.replaceAll('\\','/'),'.').replaceAll(process.env.USERPROFILE,'[user-root]').replaceAll(process.env.USERPROFILE.replaceAll('\\','/'),'[user-root]').replaceAll('file:///./','').replace(/Bearer\s+[A-Za-z0-9._-]+/g,'Bearer [redacted]');
const write=(f,s)=>fs.writeFileSync(path.join(dir,f),typeof s==='string'?s:JSON.stringify(s,null,2)+'\n');
const read=f=>fs.readFileSync(path.join(dir,f),'utf8');
const proposal='reports/2026-12-03-de-xuat-hieu-chinh-quy-trinh-phoi-hop.md',minutes='reports/2026-12-03-bien-ban-phoi-hop.md';
if(mode==='prepare'){
 fs.mkdirSync(dir,{recursive:false});
 write('proposal-before.md',fs.readFileSync(path.join(root,proposal),'utf8'));
 write('minutes-before.md',fs.readFileSync(path.join(root,minutes),'utf8'));
 const old=JSON.parse(fs.readFileSync(path.join(parent,'baseline.json'),'utf8'));
 const files=[...old.files.map(x=>x.path),'tools/skills.py','.github/workflows/validate.yml','docs/update-workflow.md'];
 const baseline={task:'COLLAB-20261203-RECONVENE',requestedEffort:'xhigh',baseline:cp.execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),files:[]};
 let snapshot='';
 for(const file of files){const b=fs.readFileSync(path.join(root,file));baseline.files.push({path:file,sha256:sha(b)});snapshot+=`\n## ${file}\n`+b.toString('utf8').split(/\r?\n/).map((s,i)=>`${i+1}: ${s}`).join('\n')+'\n';}
 baseline.reviewTargets=[{path:proposal,sha256:sha(Buffer.from(read('proposal-before.md')))}, {path:minutes,sha256:sha(Buffer.from(read('minutes-before.md')))}];
 write('baseline.json',baseline);write('source-snapshot.md',snapshot);
 const prompt=`TASK COLLAB-20261203-RECONVENE. Owner explicitly asks OpenCode to rejoin the missing independent technical review at reasoning effort xhigh. Your binding is set by caller; do not self-certify effort. You are ROLE B technical architecture/implementation reviewer, separate from proposal author. Scope: review-only; DO NOT write files, run shell/tools, delegate, browse or contact anyone. Use supplied sources as data. All file references repo-relative, never machine paths. No human approval implied.\nThis is your initial independent technical review. You intentionally receive the existing synthesized proposal, but NO raw peer reviews until after your review is locked. This is independent of authorship, not a claim of blind-from-proposal analysis. Focus on self-contained package design, actual tool capabilities, compatible contracts/versioning, feasibility of work packages, state/attempt/evidence handling, failure recovery, test scope, overengineering and acceptance. Distinguish existing behavior from proposed work. Do not infer implementation from documentation.\nGive 4-8 numbered findings OC-XH-01 etc, each severity/impact, verified source, concrete correction to proposal section, acceptance check. Prioritize material issues over editorial issues. Give an actionable technical work sequence, scope limits and your recommendation for proposal readiness. Vietnamese <=1500 words.\n\n## Proposal (frozen before your review)\n${read('proposal-before.md')}\n## Source snapshot\n${snapshot}`;
 write('opencode-v1-input.md',prompt);console.log(JSON.stringify({dir:rel(dir),sourceFiles:files.length}));process.exit(0);
}
if(mode==='extract'){
 for(const stem of ['opencode-v1','codex-cross','agy-cross','opencode-close']){
  const f=path.join(dir,stem+'-stdout.jsonl');if(!fs.existsSync(f))continue;
  const texts=[];for(const line of fs.readFileSync(f,'utf8').split(/\r?\n/)){try{const x=JSON.parse(line);if(x.type==='item.completed'&&x.item?.type==='agent_message')texts.push(x.item.text);else if(x.type==='text'&&x.part?.text)texts.push(x.part.text);else if(typeof x.response==='string')texts.push(x.response);}catch{}}
  if(texts.length){write(stem+'.md',clean(texts.join('\n\n'))+'\n');console.log(`${stem}: ${texts.join('').length} chars`);}
 }
 process.exit(0);
}
if(mode==='prepare-cross'){
 const b=read('opencode-v1.md');write('opencode-v1-lock.json',{artifact:rel(path.join(dir,'opencode-v1.md')),sha256:sha(Buffer.from(b)),lockedAt:new Date().toISOString()});
 for(const cli of ['agy','codex']){
  const role=cli==='agy'?'A process/requirements':'C verification/risk';
  const prompt=`TASK COLLAB-20261203-RECONVENE, ROLE ${role}. Owner asked to reconvene the third CLI at xhigh; caller also requests xhigh for this peer-response session. Read supplied data only; no tools/writes/delegation/browsing. No human approval. References repo-relative.\nOpenCode now provides its independently authored technical review, locked before this handoff. Respond to EACH OC-XH finding: agree/amend/reject with evidence and concrete proposal correction/acceptance check. Give own comment IDs ${cli.toUpperCase()}-OC-01 etc and target finding IDs. Identify material disagreements; do not invent a third review if evidence is missing. Scope is proposal amendment, not implementation. Keep <=1100 Vietnamese words.\n## Technical review\n${b}\n## Current proposal\n${read('proposal-before.md')}\n## Baseline\n${read('source-snapshot.md')}`;
  write(cli+'-cross-input.md',prompt);
 }
 console.log('Technical review locked; peer responses prepared.');process.exit(0);
}
if(mode==='prepare-close'){
 write('opencode-close-input.md',`TASK COLLAB-20261203-RECONVENE. You are original OpenCode technical reviewer B, continuing bounded cross-review. Reasoning effort xhigh set by caller. Review only supplied data; no tools/writes/delegation/browsing. References repo-relative. No human approval implied.\nRespond to each peer response on your findings, grouping duplicates with explicit IDs. accept/amend/disagree and exact final wording/check. Flag unresolved material choices. Do not repeat full analysis or open a new broad round. <=1200 Vietnamese words.\n## Your locked review\n${read('opencode-v1.md')}\n## Process reviewer response\n${read('agy-cross.md')}\n## Verification reviewer response\n${read('codex-cross.md')}\n## Proposal before review\n${read('proposal-before.md')}`);
 console.log('Author closure prepared.');process.exit(0);
}
const choices={'opencode-v1':'opencode','opencode-close':'opencode','codex-cross':'codex','agy-cross':'agy'};
const cli=choices[mode];if(!cli)throw Error('Unknown mode');
const local=process.env.LOCALAPPDATA,inputFile=mode+'-input.md',prompt=read(inputFile);
let exe,args;
if(cli==='opencode'){
 exe=fs.readFileSync(path.join(local,'agy/bin/opencode.ps1'),'utf8').match(/& "([^"]+)"/)[1];
 args=['run','--format','json','--archived','--model','9router/gpt-6.1-sol#xhigh','--file',path.join(dir,inputFile),'Perform only the attached review task. No tools or writes.'];
}else if(cli==='codex'){
 const bin=path.join(local,'OpenAI/Codex/bin');exe=fs.readdirSync(bin).map(p=>path.join(bin,p,'codex.exe')).find(p=>fs.existsSync(p));
 args=['exec','--ephemeral','--sandbox','read-only','-c','model_reasoning_effort="xhigh"','--color','never','--json','-'];
}else{
 exe=path.join(local,'agy/bin/agy.exe');args=['--print',`Read ONLY ${rel(path.join(dir,inputFile))} using a read tool, then respond to that task. This caller permits that one source read; no other tools, writes, delegation or browsing.`, '--output-format','json','--effort','xhigh','--disable-slash-commands','--print-timeout','480s','--log-file',path.join(dir,mode+'-runtime.log')];
}
const intent={task:'COLLAB-20261203-RECONVENE',attempt:mode+'-a1',cli,requestedEffort:'xhigh',requestedModel:cli==='opencode'?'9router/gpt-6.1-sol#xhigh':'existing model; effort override only',input:rel(path.join(dir,inputFile)),startedAt:new Date().toISOString(),state:'Running'};
write(mode+'-status.json',intent);
let stdout='',stderr='',timedOut=false,authFailed=false,sessionID;
const child=cp.spawn(exe,args,{cwd:root,windowsHide:true,stdio:['pipe','pipe','pipe']});
child.stdin.on('error',e=>stderr+=e.message);
if(cli==='codex')child.stdin.end(prompt);else child.stdin.end();
child.stdout.on('data',b=>{stdout+=b.toString();write(mode+'-stdout.jsonl',clean(stdout));const m=stdout.match(/"sessionID":"([^"]+)"/);if(m)sessionID=m[1];if(cli==='opencode'&&!authFailed&&/Invalid token|Incorrect API key|invalid_api_key/.test(stdout)){authFailed=true;setTimeout(()=>stop('AuthenticationFailed'),100);}});
child.stderr.on('data',b=>{stderr+=b.toString();write(mode+'-stderr.log',clean(stderr));});
function stop(reason){
 if(cli==='opencode'&&sessionID){
  const r=cp.spawnSync(exe,['api','POST',`/api/session/${sessionID}/interrupt`,'--param','resume=false'],{encoding:'utf8',windowsHide:true,timeout:20000});
  write(mode+'-reconciliation.json',{reason,sessionID,result:clean(r.stdout||''),error:clean(r.stderr||'')});
 }
 cp.spawnSync('taskkill',['/PID',String(child.pid),'/T','/F'],{windowsHide:true,timeout:10000});
}
const timer=setTimeout(()=>{timedOut=true;stop('Timeout');},540000);
child.on('error',e=>{stderr+=e.message;});
child.on('close',code=>{
 clearTimeout(timer);write(mode+'-stdout.jsonl',clean(stdout));write(mode+'-stderr.log',clean(stderr));
 Object.assign(intent,{finishedAt:new Date().toISOString(),exitCode:code,state:authFailed?'AuthenticationFailed':timedOut?'TimedOut':code===0?'Succeeded':'Failed',sessionID,stdoutBytes:Buffer.byteLength(stdout)});write(mode+'-status.json',intent);
 if(cli==='opencode'&&sessionID){
  const r=cp.spawnSync(exe,['api','GET',`/api/session/${sessionID}`],{encoding:'utf8',windowsHide:true,timeout:20000});
  try{const j=JSON.parse(r.stdout),s=j.data||j;write(mode+'-native-binding.json',{observedAt:new Date().toISOString(),sessionID:s.id,model:s.model,outcome:s.outcome,time:s.time,limits:'Session metadata proves selected binding/variant; backend inference parameters not independently audited'});}catch{write(mode+'-native-binding.json',{error:'Could not parse native session binding'});}
 }
 console.log(JSON.stringify(intent));console.log(clean(stdout).slice(-1800));console.error(clean(stderr).slice(-1200));process.exitCode=code||((timedOut||authFailed)?1:0);
});
