const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto');
const root=fs.realpathSync(process.cwd()),dir=fs.realpathSync(__dirname),pbc=fs.realpathSync(path.resolve(root,'../PBC/worktree/pbc-devlead-xhigh-20261203'));
if([dir,pbc].some(p=>p.split(/[\\/]/).some(x=>x.toLowerCase()==='.codex')))throw Error('Unsafe output');
const id=process.argv[2]||'PBC-DEVLEAD-XHIGH-SMOKE-001';
const sha=cp.execFileSync('git',['rev-parse','HEAD'],{cwd:pbc,encoding:'utf8'}).trim();
const nonce=crypto.randomBytes(14).toString('hex'),fixture='.local/devlead-xhigh-fixture.json';
fs.mkdirSync(path.join(pbc,'.local/tasks'),{recursive:true});
fs.writeFileSync(path.join(pbc,fixture),JSON.stringify({kind:'synthetic-read-only-probe',marker:nonce,description:'Neutral marker, no business or personal data'})+'\n');
const task={id,ownerRole:'dev_lead',mode:'read-only',inputCommit:sha,workdir:'.',timeoutMs:300000,
 description:`Read only ${fixture} with a file read tool and return its exact marker plus a concise explanation of your Dev Lead scope and observed limits. The marker is intentionally absent from the task. This is an authorized read-only synthetic capability probe, not application implementation. Do not use terminal, write target files, delegate, commit or ask for another approval. Report actual evidence now; Review is not Done.`,
 scope:{read:[fixture],write:[]},acceptance:['Exact marker comes from the fixture, not task text','Dev Lead remains read-only and no target files change','State Review, not self-accepted Done; native selected pair must be Hydrogen-xhigh/xhigh']};
const taskRef='.local/tasks/'+id+'.json';fs.writeFileSync(path.join(pbc,taskRef),JSON.stringify(task,null,2)+'\n');
fs.writeFileSync(path.join(dir,id+'-intent.json'),JSON.stringify({task:id,candidate:sha,expectedMarkerSha256:crypto.createHash('sha256').update(nonce).digest('hex'),source:'PBC/worktree/pbc-devlead-xhigh-20261203/'+fixture,startedAt:new Date().toISOString(),requestedPair:['gemini-4-hydrogen-xhigh','xhigh'],mode:'read-only'},null,2)+'\n');
const clean=s=>s.replaceAll(pbc,'PBC/worktree/pbc-devlead-xhigh-20261203').replaceAll(root,'agent-skills').replaceAll(process.env.USERPROFILE,'[user-root]').replaceAll(process.env.USERPROFILE.replaceAll('\\','/'),'[user-root]');
const child=cp.spawn(process.execPath,['tools/agents/cli.mjs','run','--task',taskRef],{cwd:pbc,windowsHide:true,stdio:['ignore','pipe','pipe']});let stdout='',stderr='';
child.stdout.on('data',b=>{stdout+=b.toString();fs.writeFileSync(path.join(dir,id+'-stdout.json'),clean(stdout));});child.stderr.on('data',b=>{stderr+=b.toString();fs.writeFileSync(path.join(dir,id+'-stderr.txt'),clean(stderr));});
child.on('close',code=>{
 let result;try{const record=JSON.parse(stdout);const f=record.reportFile;let native=null;if(f&&fs.existsSync(f))native=JSON.parse(fs.readFileSync(f,'utf8'));const markerMatched=typeof native?.response==='string'&&native.response.includes(nonce);const runner=path.join(pbc,'.local/agent-runs',id,'run.cmd');const command=fs.existsSync(runner)?fs.readFileSync(runner,'utf8'):'';
 result={task:id,candidate:sha,finishedAt:new Date().toISOString(),exit:code,state:record.state,errorCode:record.errorCode,binding:{role:record.binding?.ownerRole,cli:record.binding?.cli,model:record.binding?.model,effort:record.binding?.effort},markerMatched,argvPairMatches:command.includes('--model gemini-4-hydrogen-xhigh --effort xhigh --mode plan'),changedFiles:record.changedFiles,nativeStatus:native?.status,nativeUsage:native?.usage,nativeDuration:native?.duration_seconds,limits:'Native selected arguments and successful fixture read; provider effective reasoning not audited; no terminal/write/app/quality/cost comparison claims'};
 if(native)fs.writeFileSync(path.join(dir,id+'-native-response.json'),clean(JSON.stringify(native,null,2))+'\n');if(command)fs.writeFileSync(path.join(dir,id+'-runner.txt'),clean(command));
 }catch(e){result={task:id,exit:code,parseError:e.message,stdout:clean(stdout),stderr:clean(stderr)};}
 fs.writeFileSync(path.join(dir,id+'-result.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));process.exitCode=code||(!result.markerMatched||!result.argvPairMatches||result.state!=='Review'?1:0);
});
