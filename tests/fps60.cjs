const {test}=require('node:test')
const assert=require('node:assert/strict')
const {apply60}=require('../FPS60/apply.cjs')
const profiles=require('../FPS60/profiles.json')
const hash=b=>require('node:crypto').createHash('sha256').update(b).digest()
for(const profile of profiles)for(const [end,layout] of Object.entries(profile.layouts))test(profile.key+end+' validates program and modifies only the wait and metadata',async()=>{
 const p={...profile,end:Number(end),site:layout.site}
 const part=0x4000,ex=part+0x1000,start=ex+512
 const bytes=Buffer.alloc(start+p.end+512)
 bytes.write('NCSD',256)
 bytes.writeUInt32LE(part/512,288)
 bytes.write('NCCH',0x1100)
 bytes.write('NCCH',part+256)
 bytes.writeBigUInt64LE(BigInt('0x'+p.tid),part+0x118)
 bytes[part+399]=4
 bytes.writeUInt32LE(p.end,part+0x218)
 bytes.writeUInt32LE(8,part+0x1a0)
 bytes.writeUInt32LE(Math.ceil(p.end/512)+1,part+0x1a4)
 bytes.writeUInt32LE(1,part+0x1a8)
 bytes.writeUInt32LE(0x40000,part+0x574)
 bytes.write('.code',ex)
 bytes.writeUInt32LE(p.end,ex+12)
 const code=bytes.subarray(start,start+p.end)
 code.writeUInt32LE(0x0a00000d,p.site)
 const input=new Blob([bytes])
 const demo={...p,layouts:{[end]:{site:p.site,sha:hash(code.subarray(p.site-296,p.site+176)).toString('hex')}}}
 await assert.rejects(apply60(input,p))
 await assert.rejects(apply60(input,{...demo,tid:'0'}))
 await assert.rejects(apply60(input,{...demo,layouts:{[end]:{...demo.layouts[end],site:p.site+4}}}))
 const out=await apply60(input,demo)
 await assert.rejects(apply60(out,demo))
 code.writeUInt32LE(0xe320f000,p.site)
 hash(code).copy(bytes,ex+480)
 const digest=hash(bytes.subarray(ex,ex+512))
 digest.copy(bytes,0x11c0)
 digest.copy(bytes,part+448)
 assert(bytes.equals(Buffer.from(await out.arrayBuffer())))
})

test('only CHAIN and Coordinates offer integrated 60 FPS in every language',()=>{
 const fs=require('node:fs')
 const pages=JSON.parse(fs.readFileSync('docs/index.html','utf8').match(/const helpPages=(.*);/)[1])
 for(const [k,info] of Object.entries(pages)){
  const md=fs.readFileSync('docs/'+k+'.md','utf8')
  assert(md.includes(info.project[0])&&md.includes(info.project[3]))
  const fps=info.downloads.filter(x=>x.fps)
  assert.deepEqual(fps.map(x=>x.tid),profiles.map(p=>p.tid))
  fps.forEach((x,i)=>{
   assert.equal(x.fps,true)
   assert(!md.includes('fps60-beta'))
   assert(md.includes(x.url)&&fs.readFileSync('README.md','utf8').includes(x.url))
  })
 }
})
