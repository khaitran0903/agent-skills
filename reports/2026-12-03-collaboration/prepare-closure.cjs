const fs=require('fs'),path=require('path');
const dir=__dirname,root=path.resolve(dir,'../..');
const proposal=fs.readFileSync(path.join(root,'reports/2026-12-03-de-xuat-hieu-chinh-quy-trinh-phoi-hop.md'),'utf8');
const critiques=['agy','codex'].map(c=>`\n## ${c} Round 2\n`+fs.readFileSync(path.join(dir,`r2-${c}.md`),'utf8')).join('\n');
for(const cli of ['agy','codex']){
 const own=fs.readFileSync(path.join(dir,`r1-${cli}.md`),'utf8');
 const peer=cli==='agy'?'CODEX':'AGY';
 const input=`TASK COLLAB-20261203: bounded AUTHOR RESPONSE / closure inside Round 2, not a new broad debate or human approval. Proposal-only, no tools or writes, no delegation. All source references repository-relative. Two CLIs only: OpenCode failed 401 and native session was interrupted with confirmed interrupted:true. Caller computed baseline/source hashes; reviewers need not claim self-verification.\nYou are ${cli}, the author of the original Round 1 review below. The peer Round 2 critique is now supplied, along with the draft synthesis. Respond to EACH ${peer}-R2-* comment on your work: accept/amend/disagree plus why and whether the draft resolves it. Use original IDs. Flag only concrete material defects in the draft with exact section and correction. Specifically decide whether the proposed two-round default must remain task/policy-specific, whether the QA/QC changes should be conditional, and whether any universal approval gate remains. Do not treat draft as executed policy. Do not claim any Owner approval. End with limitations and your recommendation for delivering the proposal. Vietnamese <=650 words.\n\n## Your original review\n${own}\n${critiques}\n## Draft proposal\n${proposal}`;
 fs.writeFileSync(path.join(dir,`r2-close-${cli}-input.md`),input);
}
console.log('Prepared bounded author responses on peer critiques and draft.');
