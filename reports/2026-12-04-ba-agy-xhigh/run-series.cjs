const cp=require('child_process'),fs=require('fs'),path=require('path');
for(const id of ['BA-XH-01','BA-XH-02','BA-XH-03']){
 const r=cp.spawnSync(process.execPath,[path.join(__dirname,'run-native.cjs'),id],{cwd:process.cwd(),encoding:'utf8',timeout:390000,windowsHide:true});
 console.log(r.stdout||'');if(r.stderr)process.stderr.write(r.stderr);if(r.status!==0){process.exitCode=r.status||1;break;}
}
