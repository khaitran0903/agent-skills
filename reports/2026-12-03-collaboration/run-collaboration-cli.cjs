const fs = require('fs');
const path = require('path');
const cp = require('child_process');
const root = fs.realpathSync(process.cwd());
const dir = fs.realpathSync(path.join(root, 'reports', '2026-12-03-collaboration'));
if (dir.split(/[\\/]/).some(p => p.toLowerCase() === '.codex') || path.relative(root, dir).startsWith('..')) throw Error('Unsafe destination');
const [cli, round, attemptSuffix = 'a1'] = process.argv.slice(2);
if (!['codex','opencode','agy'].includes(cli) || !['r1','r2','r2-close'].includes(round)) throw Error('Invalid CLI/round');
const inputFile = `${round}-${cli}-input.md`;
const prompt = fs.readFileSync(path.join(dir, inputFile), 'utf8');
const local = process.env.LOCALAPPDATA;
let exe, args;
if (cli === 'codex') {
 exe = fs.readFileSync(path.join(local,'agy','bin','codex.ps1'),'utf8').match(/\$target = "([^"]+)"/)[1];
 if (!fs.existsSync(exe)) {
  const bin = path.join(local,'OpenAI','Codex','bin');
  exe = fs.readdirSync(bin).map(p=>path.join(bin,p,'codex.exe')).find(p=>fs.existsSync(p));
 }
 args = ['exec','--ephemeral','--sandbox','read-only','--color','never','--json','-'];
} else if (cli === 'opencode') {
 exe = fs.readFileSync(path.join(local,'agy','bin','opencode.ps1'),'utf8').match(/& "([^"]+)"/)[1];
 args = ['run','--format','json','--archived','--file',path.join(dir,inputFile),'Read the attached task and source snapshot. Return only your requested review; use no tools.'];
} else {
 exe = path.join(local,'agy','bin','agy.exe');
 args = ['--print',`Read ONLY reports/2026-12-03-collaboration/${inputFile} using a read tool, then perform the task inside. This caller authorizes that one source read despite the task general no-tools restriction; all other tools/writes/delegation are prohibited. Answer in Vietnamese.`, '--output-format','json','--mode','plan','--disable-slash-commands','--print-timeout','240s','--log-file',path.join(dir,`${round}-agy-runtime.log`)];
}
function clean(s) {
 return s.replaceAll(root,'.').replaceAll(root.replaceAll('\\','/'),'.').replaceAll(process.env.USERPROFILE,'[user-root]').replaceAll(process.env.USERPROFILE.replaceAll('\\','/'),'[user-root]').replaceAll(dir,path.relative(root,dir)).replace(/Bearer\s+[A-Za-z0-9._-]+/g,'Bearer [redacted]');
}
const intent = { task:'COLLAB-20261203', attempt:`${round}-${cli}-${attemptSuffix}`, cli, requestedModel:'existing default; no override', source:'baseline.json', input:inputFile, startedAt:new Date().toISOString(), state:'Running' };
const statusPath=path.join(dir,`${round}-${cli}-status.json`);
if(fs.existsSync(statusPath)) fs.copyFileSync(statusPath,path.join(dir,`${round}-${cli}-previous-status.json`));
fs.writeFileSync(statusPath,JSON.stringify(intent,null,2)+'\n');
let child;
try { child = cp.spawn(exe,args,{cwd:root,windowsHide:true,stdio:['pipe','pipe','pipe']}); }
catch(e) {
 Object.assign(intent,{state:'Failed',finishedAt:new Date().toISOString(),error:clean(e.message),exitCode:null});
 fs.writeFileSync(statusPath,JSON.stringify(intent,null,2)+'\n');
 throw e;
}
let stdout='', stderr='', killed=false;
child.stdout.on('data', b => stdout += b.toString());
child.stderr.on('data', b => stderr += b.toString());
child.stdin.on('error', e => stderr += `stdin: ${e.message}\n`);
if (cli === 'codex') child.stdin.end(prompt); else child.stdin.end();
const timer=setTimeout(()=>{ killed=true; cp.spawnSync('taskkill',['/PID',String(child.pid),'/T','/F'],{windowsHide:true}); },300000);
child.on('error', e => stderr += e.message);
child.on('close', code => {
 clearTimeout(timer);
 fs.writeFileSync(path.join(dir,`${round}-${cli}-stdout.jsonl`),clean(stdout));
 fs.writeFileSync(path.join(dir,`${round}-${cli}-stderr.log`),clean(stderr));
 const log = path.join(dir,`${round}-agy-runtime.log`);
 if (cli === 'agy' && fs.existsSync(log)) fs.writeFileSync(log,clean(fs.readFileSync(log,'utf8')));
 Object.assign(intent,{finishedAt:new Date().toISOString(),exitCode:code,state:killed?'TimedOut':code===0?'Succeeded':'Failed',stdoutBytes:Buffer.byteLength(stdout),stderrBytes:Buffer.byteLength(stderr)});
 fs.writeFileSync(path.join(dir,`${round}-${cli}-status.json`),JSON.stringify(intent,null,2)+'\n');
 console.log(JSON.stringify(intent));
 console.log(clean(stdout).slice(-3500));
 console.error(clean(stderr).slice(-1800));
 process.exitCode=code || (killed?1:0);
});
