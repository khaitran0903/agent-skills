const fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=fs.realpathSync(process.cwd()),dir=fs.realpathSync(__dirname);
if(dir.split(/[\\/]/).some(x=>x.toLowerCase()==='.codex'))throw Error('Forbidden report root');
const rel=p=>path.relative(root,p).replaceAll('\\','/'),hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const dirs=['reports/2026-12-03-collaboration','reports/2026-12-03-implementation','reports/2026-12-03-cli-routing-meeting','reports/2026-12-03-routing-implementation'];
const files=[];function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory())walk(p);else if(!['publication-inventory.json','git-sync-result.json'].includes(e.name))files.push(p);}}
dirs.forEach(walk);files.push(...fs.readdirSync(path.join(root,'reports')).filter(f=>f.startsWith('2026-12-03-')&&f.endsWith('.md')).map(f=>path.join(root,'reports',f)));
const rows=[...new Set(files.map(p=>path.resolve(p)))].sort().map(p=>{const b=fs.readFileSync(p);return {path:rel(p),bytes:b.length,sha256:hash(b)};});
const historical=['reports/2026-12-03-implementation/artifact-inventory.json','reports/2026-12-03-cli-routing-meeting/artifact-inventory.json','reports/2026-12-03-collaboration/artifact-inventory.json'];
const deviations=[];for(const f of historical){const j=JSON.parse(fs.readFileSync(f,'utf8'));for(const x of j.files||[]){const p=path.resolve(root,x.path);if(fs.existsSync(p)&&x.sha256&&hash(fs.readFileSync(p))!==x.sha256)deviations.push({inventory:f,path:x.path,sha256Historical:x.sha256,sha256Published:hash(fs.readFileSync(p))});}}
const record={recordType:'publication-byte-inventory',recordedAt:new Date().toISOString(),excludes:['Self','git-sync-result.json (post-push receipt)'],files:rows,historicalInventoryDeviations:deviations,limits:'Historical inventories remain frozen at their own capture time; portability/redaction changes are explicitly recorded by publication transform notes. This inventory describes published bytes, not new tests or human acceptance.'};
fs.writeFileSync(path.join(dir,'publication-inventory.json'),JSON.stringify(record,null,2)+'\n');console.log(JSON.stringify({files:rows.length,bytes:rows.reduce((s,x)=>s+x.bytes,0),historicalInventoryDeviations:deviations}));
