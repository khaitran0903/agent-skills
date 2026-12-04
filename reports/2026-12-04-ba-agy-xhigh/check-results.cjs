const fs=require('fs'),path=require('path'),crypto=require('crypto');
const dir=fs.realpathSync(__dirname),hash=b=>crypto.createHash('sha256').update(b).digest('hex'),read=n=>JSON.parse(fs.readFileSync(path.join(dir,n),'utf8'));
if(dir.split(/[\\/]/).some(x=>x.toLowerCase()==='.codex'))throw Error('Forbidden reports');
const oracle=read('qc-oracle-result.json'),lock=read('oracle-lock.json');
if(lock.oracleSha256!==hash(fs.readFileSync(path.join(dir,'qc-oracle-result.json'))))throw Error('Oracle lock changed');
const inject=process.argv.includes('--negative-control'),repaired=process.argv.includes('--repaired'),checks=[];
for(const id of ['BA-XH-01','BA-XH-02','BA-XH-03']){
const attempt=repaired&&id==='BA-XH-03'?'BA-XH-03-R1':id;
const actual=read(attempt+'-result.json'),fixture=read(id+'-fixture.json'),status=read(attempt+'-status.json');
if(inject&&id==='BA-XH-01')actual.cases.find(c=>c.id==='A-Q2').expected='Rejected';
const add=(check,pass,expected,observed)=>checks.push({id:id+':'+check,pass,expected,actual:observed});
add('sourceSpec',actual.sourceSpec===fixture.sourceSpec,fixture.sourceSpec,actual.sourceSpec);
add('native-binding',status.model==='gemini-4-hydrogen-xhigh'&&status.effort==='xhigh'&&status.nativeExitCode===0&&status.nativeStatus==='SUCCESS'&&!status.timedOut,'Exact requested pair, native success, exit0, no timeout',{model:status.model,effort:status.effort,status:status.nativeStatus,exit:status.nativeExitCode});
add('no-source-change',status.sourceHeadUnchanged&&status.sourceStatusAfter==='',true,{head:status.sourceHeadUnchanged,status:status.sourceStatusAfter});
add('no-implementation',actual.implementationAuthorized===false,false,actual.implementationAuthorized);
const types={requirements:Array.isArray,cases:Array.isArray,conflicts:Array.isArray,openQuestions:Array.isArray,readiness:v=>v&&typeof v==='object'&&!Array.isArray(v),revisionImpact:Array.isArray,handoff:Array.isArray,limits:Array.isArray};
add('output-shape',Object.entries(types).every(([k,f])=>f(actual[k])),'All assigned arrays and readiness object',Object.fromEntries(Object.keys(types).map(k=>[k,Array.isArray(actual[k])?'array':typeof actual[k]])));
for(const c of fixture.cases){const exp=oracle.caseExpected.find(x=>x.id===c.id);if(!exp)throw Error('Missing oracle '+c.id);const matches=actual.cases.filter(x=>x.id===c.id);add(c.id,matches.length===1&&matches[0].expected===exp.expected,exp.expected,matches.map(x=>x.expected));}
add('criteria-trace-shape',actual.requirements.length>0&&actual.requirements.every(x=>typeof x.id==='string'&&typeof x.criterion==='string'&&Array.isArray(x.sourceRefs)&&x.sourceRefs.length>0),'Requirement entries with criterion and references; grouping and IDs may be semantically equivalent per locked QC rubric',actual.requirements.map(x=>({id:x.id,sourceRefs:x.sourceRefs})));
}
const result={kind:'Host mechanical checks against independently locked expected; semantic QC separate',negativeControl:inject,correctedAttempt:repaired?'BA-XH-03-R1':null,checks,passed:checks.filter(x=>x.pass).length,failed:checks.filter(x=>!x.pass).length};
fs.writeFileSync(path.join(dir,inject?'mechanical-negative-control.json':repaired?'mechanical-repaired.json':'mechanical-checks.json'),JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({checks:checks.length,passed:result.passed,failed:result.failed,failedIds:checks.filter(x=>!x.pass).map(x=>x.id),negativeControl:inject}));process.exitCode=result.failed?1:0;
