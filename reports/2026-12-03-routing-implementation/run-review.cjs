const fs=require('fs'),path=require('path'),cp=require('child_process');
const root=fs.realpathSync(process.cwd()),dir=fs.realpathSync(__dirname),mode=process.argv[2],cli=process.argv[3],attemptSuffix=process.argv[4]||'a1';
if(dir.split(/[\\/]/).some(p=>p.toLowerCase()==='.codex')||path.relative(root,dir).startsWith('..'))throw Error('Unsafe report root');
const rel=p=>path.relative(root,p).replaceAll('\\','/');
const clean=s=>s.replaceAll(root,'.').replaceAll(root.replaceAll('\\','/'),'.').replaceAll(process.env.USERPROFILE,'[user-root]').replaceAll(process.env.USERPROFILE.replaceAll('\\','/'),'[user-root]').replaceAll('file:///./','').replace(/Bearer\s+[A-Za-z0-9._-]+/g,'Bearer [redacted]');
const write=(f,s)=>fs.writeFileSync(path.join(dir,f),typeof s==='string'?s:JSON.stringify(s,null,2)+'\n');
const read=f=>fs.readFileSync(path.join(dir,f),'utf8');
if(!['agy','opencode','codex'].includes(cli)||!['r1','r2','close','evidence'].includes(mode))throw Error('Unknown mode');
const local=process.env.LOCALAPPDATA,inputFile=mode+'-'+cli+'-input.md',prompt=read(inputFile);
let exe,args;
if(cli==='opencode'){
 exe=fs.readFileSync(path.join(local,'agy/bin/opencode.ps1'),'utf8').match(/& "([^"]+)"/)[1];
 args=['run','--format','json','--archived','--model','9router/gpt-6.1-sol#xhigh','--file',path.join(dir,inputFile),'Perform only the attached review task. No tools or writes.'];
}else if(cli==='codex'){
 const bin=path.join(local,'OpenAI/Codex/bin');exe=fs.readdirSync(bin).map(p=>path.join(bin,p,'codex.exe')).find(p=>fs.existsSync(p));
 args=['exec','--ephemeral','--sandbox','read-only','-c','model_reasoning_effort="xhigh"','--color','never','--json','-'];
}else{
 exe=path.join(local,'agy/bin/agy.exe');args=['--print',`Read ONLY ${rel(path.join(dir,inputFile))} using a read tool, then respond to that task. This caller permits that one source read; no other tools, writes, delegation or browsing.`, '--output-format','json','--model','gemini-4-hydrogen-xhigh','--effort','xhigh','--disable-slash-commands','--print-timeout','480s','--log-file',path.join(dir,mode+'-'+cli+'-runtime.log')];
}
const intent={task:'ROUTING-IMPLEMENT-20261203',attempt:mode+'-'+cli+'-'+attemptSuffix,cli,requestedEffort:'xhigh',requestedModel:cli==='opencode'?'9router/gpt-6.1-sol#xhigh':cli==='agy'?'gemini-4-hydrogen-xhigh':'existing model; effort override only',input:rel(path.join(dir,inputFile)),startedAt:new Date().toISOString(),state:'Running'};
if(fs.existsSync(path.join(dir,mode+'-'+cli+'-status.json')))throw Error('Existing attempt must be archived before rerun');
write(mode+'-'+cli+'-status.json',intent);
let stdout='',stderr='',timedOut=false,authFailed=false,sessionID;
const child=cp.spawn(exe,args,{cwd:root,windowsHide:true,stdio:['pipe','pipe','pipe']});
child.stdin.on('error',e=>stderr+=e.message);
if(cli==='codex')child.stdin.end(prompt);else child.stdin.end();
child.stdout.on('data',b=>{stdout+=b.toString();write(mode+'-'+cli+'-stdout.jsonl',clean(stdout));const m=stdout.match(/"sessionID":"([^"]+)"/);if(m)sessionID=m[1];if(cli==='opencode'&&!authFailed&&/Invalid token|Incorrect API key|invalid_api_key/.test(stdout)){authFailed=true;setTimeout(()=>stop('AuthenticationFailed'),100);}});
child.stderr.on('data',b=>{stderr+=b.toString();write(mode+'-'+cli+'-stderr.log',clean(stderr));});
function stop(reason){
 if(cli==='opencode'&&sessionID){
  const r=cp.spawnSync(exe,['api','POST',`/api/session/${sessionID}/interrupt`,'--param','resume=false'],{encoding:'utf8',windowsHide:true,timeout:20000});
  write(mode+'-'+cli+'-reconciliation.json',{reason,sessionID,result:clean(r.stdout||''),error:clean(r.stderr||'')});
 }
 cp.spawnSync('taskkill',['/PID',String(child.pid),'/T','/F'],{windowsHide:true,timeout:10000});
}
const timer=setTimeout(()=>{timedOut=true;stop('Timeout');},540000);
child.on('error',e=>{stderr+=e.message;});
child.on('close',code=>{
 clearTimeout(timer);write(mode+'-'+cli+'-stdout.jsonl',clean(stdout));write(mode+'-'+cli+'-stderr.log',clean(stderr));
 Object.assign(intent,{finishedAt:new Date().toISOString(),exitCode:code,state:authFailed?'AuthenticationFailed':timedOut?'TimedOut':code===0?'Succeeded':'Failed',sessionID,stdoutBytes:Buffer.byteLength(stdout)});write(mode+'-'+cli+'-status.json',intent);
 if(cli==='opencode'&&sessionID){
  const r=cp.spawnSync(exe,['api','GET',`/api/session/${sessionID}`],{encoding:'utf8',windowsHide:true,timeout:20000});
  try{const j=JSON.parse(r.stdout),s=j.data||j;write(mode+'-'+cli+'-native-binding.json',{observedAt:new Date().toISOString(),sessionID:s.id,model:s.model,outcome:s.outcome,time:s.time,limits:'Session metadata proves selected binding/variant; backend inference parameters not independently audited'});}catch{write(mode+'-'+cli+'-native-binding.json',{error:'Could not parse native session binding'});}
 }
 console.log(JSON.stringify(intent));console.log(clean(stdout).slice(-1800));console.error(clean(stderr).slice(-1200));process.exitCode=code||((timedOut||authFailed)?1:0);
});
