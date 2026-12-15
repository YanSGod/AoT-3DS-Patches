const fs=require('node:fs')
const {pipeline}=require('node:stream/promises')
const {createHash}=require('node:crypto')
const {patch}=require('../src/core.cjs')
const profiles=require('../src/manifest.json')
async function run(){
 const [, ,input,output]=process.argv
 if(!input)throw Error('node tools/patch.cjs INPUT [NEW-FILE.3ds]')
 const {profile,blob}=await patch(await fs.openAsBlob(input),profiles)
 console.log('Verified',profile.title,profile.input)
 if(!output)return
 await pipeline(blob.stream(),fs.createWriteStream(output,{flags:'wx'}))
 const hash=createHash('sha256')
 for await(const b of fs.createReadStream(output))hash.update(b)
 if(hash.digest('hex')!==profile.output)throw Error('Output verification failed. Do not use the copy.')
 console.log('Verified output',profile.output)
}
run().catch(e=>{console.error(e.message==='version'?'Unsupported or modified input':e.message);process.exitCode=1})
