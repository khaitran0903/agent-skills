import assert from 'node:assert/strict';
import {fileURLToPath,pathToFileURL} from 'node:url';
import path from 'node:path';
const reportDir=path.dirname(fileURLToPath(import.meta.url));
const worker=path.resolve(reportDir,'../../../PBC/worktree/ba-agy-adoption-20261204');
const {resolveRole,commandLine,registry,validateTask}=await import(pathToFileURL(path.join(worker,'tools/agents/policy.mjs')));
const expected={pm:['codex','gpt-6.1-sol','max'],ba:['agy','gemini-4-hydrogen-xhigh','xhigh'],dev_lead:['agy','gemini-4-hydrogen-xhigh','xhigh'],ux_ui:['agy','gemini-4-hydrogen-high','high'],fe:['agy','gemini-4-hydrogen-high','high'],docs:['agy','gemini-4-hydrogen-high','high'],be:['codex','gpt-6.1-sol','high'],platform:['codex','gpt-6.1-sol','high'],architect:['codex','gpt-6.1-sol','xhigh'],data:['codex','gpt-6.1-sol','xhigh'],qa:['codex','gpt-6.1-sol','xhigh'],qc:['codex','gpt-6.1-sol','xhigh'],security:['codex','gpt-6.1-sol','xhigh']};
let assertions=0;const check=(a,b,label)=>{assert.deepEqual(a,b,label);assertions++;};
for(const [role,want]of Object.entries(expected)){const b=resolveRole(role);check([b.cli,b.model,b.effort],want,role);}
check([registry.clis.agy.model,registry.clis.agy.effort],['gemini-4-hydrogen-high','high'],'CLI default preserved');
const fallback=resolveRole('ba',{cli:'codex',model:'gpt-6.1-sol',effort:'max'});check([fallback.cli,fallback.model,fallback.effort],['codex','gpt-6.1-sol','max'],'explicit baseline fallback');
check(resolveRole('ba',{cli:'codex'}).effort,'xhigh','CLI-only follows destination CLI default');
const files={promptFile:'task.md',reportFile:'report.md',stdoutFile:'out.json',stderrFile:'err.log',mode:'read-only'};
const old={...fallback};check(/--sandbox read-only/u.test(commandLine(old,files)),true,'old binding renders native Codex sandbox');check(old,fallback,'old binding immutable');
for(const o of [{effort:'high'},{model:'gemini-4-hydrogen-high'},{model:'gemini-4-hydrogen-high',effort:'xhigh'},{model:'gemini-4-hydrogen-xhigh',effort:'high'}]){assert.throws(()=>resolveRole('ba',o),{code:'EFFORT_INVALID'});assertions++;}
for(const role of Object.keys(expected).filter(r=>!['ba','dev_lead'].includes(r))){assert.throws(()=>resolveRole(role,{cli:'agy',model:'gemini-4-hydrogen-xhigh',effort:'xhigh'}),{code:'EFFORT_INVALID'});assertions++;}
check(commandLine(resolveRole('ba'),files).includes('--model gemini-4-hydrogen-xhigh --effort xhigh --mode plan'),true,'BA argv');
assert.throws(()=>validateTask({id:'QC-WRITE-NEGATIVE',ownerRole:'qc',mode:'workspace-write'}),{code:'MODE_NOT_ALLOWED'});assertions++;
assert.throws(()=>resolveRole('ba',{cli:'opencode'}),{code:'CLI_DISABLED'});assertions++;
assert.throws(()=>resolveRole('maintainer'),{code:'ROLE_HUMAN_ONLY'});assertions++;
console.log(JSON.stringify({kind:'Host acceptance checks from explicit role contract; independent QC separate',assertions,passed:assertions}));
