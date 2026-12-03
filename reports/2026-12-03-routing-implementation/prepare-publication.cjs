const fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=fs.realpathSync(process.cwd()),dir=fs.realpathSync(__dirname),pbc=path.resolve(root,'../PBC'),worker=path.join(pbc,'worktree/pbc-devlead-xhigh-20261203');
if(path.relative(root,dir).startsWith('..')||dir.split(/[\\/]/).some(p=>p.toLowerCase()==='.codex'))throw Error('Unsafe report root');
const digest=b=>crypto.createHash('sha256').update(b).digest('hex');
const notePath=path.join(dir,'publication-transforms.json'),notes=fs.existsSync(notePath)?JSON.parse(fs.readFileSync(notePath,'utf8')):[];
const mappings=[[worker,'PBC/worktree/pbc-devlead-xhigh-20261203'],[pbc,'PBC'],[root,'agent-skills'],[path.resolve(root,'../../TEMP/pbc-routing-validation-20261203/upstream'),'validation-fixtures/upstream'],[process.env.USERPROFILE,'[user-root]']];
function clean(s){
 for(const [from,to] of mappings){if(!from)continue;for(const variant of [from,from.replaceAll('\\','/'),JSON.stringify(from).slice(1,-1)]){
  const escaped=variant.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');s=s.replace(new RegExp('file:///'+escaped,'gi'),to).replace(new RegExp(escaped,'gi'),to);
 }}return s;
}
for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
 if(!entry.isFile()||entry.name==='publication-transforms.json'||entry.name.endsWith('.cjs'))continue;
 const file=path.join(dir,entry.name),before=fs.readFileSync(file);
 if(/^(r2|close|evidence)-agy-runtime\.log$/.test(entry.name)){
  notes.push({path:'reports/2026-12-03-routing-implementation/'+entry.name,sha256Original:digest(before),bytesOriginal:before.length,action:'Omit verbose runtime diagnostics; native response, status and stderr retained'});fs.unlinkSync(file);continue;
 }
 const after=Buffer.from(clean(before.toString('utf8')));
 if(!before.equals(after)){fs.writeFileSync(file,after);notes.push({path:'reports/2026-12-03-routing-implementation/'+entry.name,sha256Original:digest(before),sha256Published:digest(after),action:'Replace real machine roots with repo labels; verbatim source excerpts are a publication view, source bytes are identified by candidate manifest'});}
}
fs.writeFileSync(notePath,JSON.stringify(notes,null,2)+'\n');console.log(JSON.stringify({publicationTransforms:notes.length,scope:'Own immediate report files only; independent QC artifacts remain owned by QC'}));
