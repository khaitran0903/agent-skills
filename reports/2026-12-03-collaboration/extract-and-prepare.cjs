const fs=require('fs'),path=require('path'),crypto=require('crypto');
const dir=__dirname;
const round=process.argv[2]||'r1';
for(const cli of ['codex','opencode','agy']){
 const file=path.join(dir,`${round}-${cli}-stdout.jsonl`);
 if(!fs.existsSync(file))continue;
 const raw=fs.readFileSync(file,'utf8');
 const texts=[];
 for(const line of raw.split(/\r?\n/)){
  try{
   const x=JSON.parse(line);
   if(x.type==='item.completed'&&x.item?.type==='agent_message')texts.push(x.item.text);
   else if(x.type==='text'&&x.part?.text)texts.push(x.part.text);
   else if(typeof x.response==='string')texts.push(x.response);
   else if(typeof x.result==='string')texts.push(x.result);
  }catch{}
 }
 if(texts.length){fs.writeFileSync(path.join(dir,`${round}-${cli}.md`),texts.join('\n\n')+'\n');console.log(`${round}-${cli}: extracted ${texts.join('').length} characters`);}
 else console.log(`${round}-${cli}: no review extracted (${raw.length} chars)`);
}
const active=['agy','codex'];
if(round==='r1' && active.every(c=>fs.existsSync(path.join(dir,`r1-${c}.md`)))){
 const reviews=active.map(c=>`\n## Reviewer ${c}\n${fs.readFileSync(path.join(dir,`r1-${c}.md`),'utf8')}`).join('\n');
 const lock={round:'r1',lockedAt:new Date().toISOString(),mode:'Degraded two-CLI review: OpenCode authentication failed, no substitute claimed',artifacts:active.map(c=>({path:`reports/2026-12-03-collaboration/r1-${c}.md`,sha256:crypto.createHash('sha256').update(fs.readFileSync(path.join(dir,`r1-${c}.md`))).digest('hex')}))};
 fs.writeFileSync(path.join(dir,'r1-lock.json'),JSON.stringify(lock,null,2)+'\n');
 const questions=`Coordinator focus questions: (Q1) How to select light versus full collaboration without fixed universal gates? (Q2) How to document actual reviewer independence, exposure and shared runtime limits? (Q3) How to close rebuttals without majority voting or mandatory endless round 3? (Q4) How to distribute protocol and templates while keeping each installed package self-contained? (Q5) Separate discussion rounds from fix/retest counters. (Q6) What minimum neutral pilot rejects false success claims? (Q7) Is a new automatic multi-CLI launcher in scope now? Prefer reusable process first, project adapter later, unless evidence warrants otherwise.`;
 for(const cli of active){
  const source=fs.readFileSync(path.join(dir,`r1-${cli}-input.md`),'utf8');
  const prefix=source.slice(0,source.indexOf('\nRound 1:'));
  const prompt=prefix+`\nRound 2: Operational change: OpenCode role B failed provider authentication (401 Invalid token) and produced NO review. It is NOT replaced or counted. This is a degraded TWO-CLI review, technical implementation synthesis remains the coordinator responsibility, not an independent third reviewer. Your own Round 1 and the ONE other successful review are now deliberately supplied. Critique that peer with at least 4 concrete comments, referencing IDs. Give each comment an ID ${cli.toUpperCase()}-R2-01 etc, disposition agree/amend/reject, evidence/reason and exact proposed wording or acceptance check. Also revise your own prior claims in anticipation of the peer, identify unresolved choices and recommend bounded closure. Specifically scrutinize whether proposal-only incorrectly prohibits writing the requested report; universal approval gates; semantics of independence; minimal protocol versus overengineering. Do not say peer already replied to you. This is real cross-review via caller handoff, not direct CLI messaging. Output Vietnamese <=1200 words.\n`+questions+'\n'+reviews+'\n## Same baseline source\n'+fs.readFileSync(path.join(dir,'source-snapshot.md'),'utf8');
  fs.writeFileSync(path.join(dir,`r2-${cli}-input.md`),prompt);
 }
 console.log('Round 1 locked; all Round 2 inputs prepared.');
}
