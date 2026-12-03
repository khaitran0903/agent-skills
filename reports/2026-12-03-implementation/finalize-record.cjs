const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto');
const root=fs.realpathSync(process.cwd()),dir=fs.realpathSync(__dirname);
if(dir.split(/[\\/]/).some(p=>p.toLowerCase()==='.codex')||path.relative(root,dir).startsWith('..'))throw Error('Unsafe destination');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex'),rel=p=>path.relative(root,p).replaceAll('\\','/');
const candidate=JSON.parse(fs.readFileSync(path.join(dir,'candidate-2/manifest.json'),'utf8'));
const sourceFiles=candidate.files.map(x=>({path:x.path,sha256:sha(fs.readFileSync(path.join(root,x.path))),matchesReviewed:x.sha256===sha(fs.readFileSync(path.join(root,x.path)))}));
const packageFiles=sourceFiles.filter(x=>x.path.startsWith('skills/'));
if(packageFiles.some(x=>!x.matchesReviewed))throw Error('Package changed after candidate review; requires re-review');
const report='reports/2026-12-03-collaboration-implementation.md';
const checks=JSON.parse(fs.readFileSync(path.join(dir,'checks.json'),'utf8'));
checks.checks.push(...JSON.parse(fs.readFileSync(path.join(dir,'delta-checks.json'),'utf8')).checks);
if(checks.checks.some(x=>!x.passed))throw Error('Failed verification');
const qc=JSON.parse(fs.readFileSync(path.join(dir,'qc-independent/results.json'),'utf8'));
if(qc.verdict!=='Passed_in_defined_scope')throw Error('QC unresolved');
const qcLock=JSON.parse(fs.readFileSync(path.join(dir,'qc-independent/lock-candidate-2.json'),'utf8'));
for(const f of qcLock.files)if(sha(fs.readFileSync(path.join(root,f.path)))!==f.sha256)throw Error('Candidate differs from independent QC '+f.path);
const reviewOutcomes=[];
for(const stage of ['candidate-1','candidate-2'])for(const cli of ['opencode','agy']){
 const status=JSON.parse(fs.readFileSync(path.join(dir,stage,cli+'-status.json'),'utf8'));
 if(status.state!=='Succeeded')throw Error('Review incomplete');
 reviewOutcomes.push(status);
}
const linkChecks=[];
const documents=[report,'README.md','CHANGELOG.md','docs/governance-adoption.md','docs/onboarding-checklist.md','docs/roadmap.md','docs/source-map.md','profiles/project-template.md'];
for(const doc of documents){const t=fs.readFileSync(path.join(root,doc),'utf8');for(const m of t.matchAll(/\[[^\]]*\]\(([^\s)]+)\)/g)){if(/^(https?:|mailto:|#)/.test(m[1]))continue;const dest=path.resolve(path.dirname(path.join(root,doc)),m[1].split('#')[0]);const valid=!path.relative(root,dest).startsWith('..')&&fs.existsSync(dest);linkChecks.push({from:doc,to:rel(dest),valid});if(!valid)throw Error('Broken link '+doc+' '+m[1]);}}
const untouched=['sources','tools','tests','skills/qa-test-design','skills/qc-independent-verification','THIRD_PARTY_NOTICES.md'];
if(cp.spawnSync('git',['diff','--quiet','HEAD','--',...untouched],{cwd:root}).status!==0)throw Error('Unexpected scope change');
const fullDiff=cp.execFileSync('git',['diff','--no-ext-diff','HEAD','--',...sourceFiles.map(x=>x.path)],{encoding:'utf8'});
let patch=fullDiff;
// Include new files explicitly: tracked diff alone omits them.
for(const x of sourceFiles){if(cp.spawnSync('git',['cat-file','-e','HEAD:'+x.path],{cwd:root,stdio:'ignore'}).status!==0){const t=fs.readFileSync(path.join(root,x.path),'utf8');const lines=t.replace(/\n$/,'').split('\n');patch+=`diff --git a/${x.path} b/${x.path}\nnew file mode 100644\n--- /dev/null\n+++ b/${x.path}\n@@ -0,0 +1,${lines.length} @@\n`+lines.map(l=>'+'+l).join('\n')+'\n';}}
fs.writeFileSync(path.join(dir,'implementation.patch'),patch);
const final={task:'IMPLEMENT-COLLAB-070',recordedAt:new Date().toISOString(),baseline:candidate.baseline,release:'0.7.0',sourceFiles,packageBytesMatchReviewed:true,checks:checks.checks,reviewOutcomes,independentQC:{verdict:qc.verdict,scenarioCount:qc.scenario_count,decisionAssertions:qc.decision_assertions,packageHashesMatchLock:true,limits:qc.limitations},linkChecks,unchangedScopes:untouched,limits:['No ITS/PBC/UND runtime, router persistence/restart/concurrency or rollout','No commit/push/tag in canonical repository; isolated fixture commits only','Independent QC report has its own locked artifact/hash','Owner acceptance remains separate from AI review/QC']};
fs.writeFileSync(path.join(dir,'final-verification.json'),JSON.stringify(final,null,2)+'\n');
const omitted=[];for(const name of ['candidate-1/agy-runtime.log','candidate-2/agy-runtime.log']){const f=path.join(dir,name);if(fs.existsSync(f)){const b=fs.readFileSync(f);omitted.push({path:rel(f),sha256:sha(b),bytes:b.length,reason:'Verbose diagnostics omitted; native response/status/stderr kept'});fs.unlinkSync(f);}}
if(omitted.length)fs.writeFileSync(path.join(dir,'diagnostic-minimization.json'),JSON.stringify(omitted,null,2)+'\n');
const inventory=[];function visit(folder){for(const e of fs.readdirSync(folder,{withFileTypes:true})){const p=path.join(folder,e.name);if(e.isDirectory())visit(p);else if(e.name!=='artifact-inventory.json')inventory.push({path:rel(p),sha256:sha(fs.readFileSync(p))});}}visit(dir);
for(const f of [...sourceFiles.map(x=>x.path),report])inventory.push({path:f,sha256:sha(fs.readFileSync(path.join(root,f)))});
fs.writeFileSync(path.join(dir,'artifact-inventory.json'),JSON.stringify({excludesSelf:true,files:inventory},null,2)+'\n');
console.log(JSON.stringify({candidateFiles:sourceFiles.length,packageFilesReviewed:packageFiles.length,checksPassed:checks.checks.length,validLinks:linkChecks.length,artifacts:inventory.length}));
