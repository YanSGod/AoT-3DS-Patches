const fs=require('node:fs')
const {pipeline}=require('node:stream/promises')
const {patch}=require('../src/core.cjs')
const profiles=require('../src/manifest.json')
async function run(){
 const [, ,game,input,output]=process.argv
 const profile=profiles.find(p=>p.id===game)
 if(!profile||!output)throw Error('node tools/patch.cjs GAME INPUT OUTPUT\n'+profiles.map(p=>p.id+'  '+p.title).join('\n'))
 if(!/\.(ips|3ds|cci)$/i.test(output))throw Error("Use .ips, .3ds or .cci for output")
 const {blob,ips}=await patch(await fs.openAsBlob(input),profile)
 await pipeline((/\.ips$/i.test(output)?ips:blob).stream(),fs.createWriteStream(output,{flags:'wx'}))
 console.log(profile.title,output)
}
run().catch(e=>{console.error(e.message==='version'?'Cannot apply this patch at the expected location.':e.message);process.exitCode=1})
