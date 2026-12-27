const {test}=require('node:test')
const assert=require('node:assert/strict')
const {apply60}=require('../FPS60/apply.cjs')
const profiles=require('../FPS60/profiles.json')
const hash=b=>require('node:crypto').createHash('sha256').update(b).digest()
const {setup,checkFPS}=require('./fixture.cjs')
for(const profile of profiles)for(const [key,layout] of Object.entries(profile.layouts))test(profile.key+key+' checks all timing sites before writing',async()=>{
 const end=Number(key),length=Math.ceil(end/4096)*4096
 const part=0x4000,ex=part+0x1000,start=ex+512
 const bytes=Buffer.alloc(start+length)
 bytes.write('NCSD',256)
 bytes.writeUInt32LE(part/512,288)
 bytes.write('NCCH',0x1100)
 bytes.write('NCCH',part+256)
 bytes.writeBigUInt64LE(BigInt('0x'+profile.tid),part+0x118)
 bytes[part+399]=4
 bytes.writeUInt32LE(end,part+0x218)
 bytes.writeUInt32LE(8,part+0x1a0)
 bytes.writeUInt32LE(length/512+1,part+0x1a4)
 bytes.writeUInt32LE(1,part+0x1a8)
 bytes.writeUInt32LE(0x40000,part+0x574)
 bytes.write('.code',ex)
 bytes.writeUInt32LE(length,ex+12)
 const code=bytes.subarray(start)
 const demo=setup(code,profile,end)
 const input=new Blob([bytes])
 await assert.rejects(apply60(input,profile),/version/)
 const out=await apply60(input,demo)
 await assert.rejects(apply60(out,demo),/version/)
 const actual=Buffer.from(await out.arrayBuffer()),patched=actual.subarray(start)
 checkFPS(patched,layout,end)
 const {site,manager,y2r}=layout
 for(const [i,n] of [[site,4],[manager,4],[manager+24,4],[end+144,56]])patched.copy(code,i,i,i+n)
 hash(code).copy(bytes,ex+480)
 const digest=hash(bytes.subarray(ex,ex+512))
 digest.copy(bytes,0x11c0)
 digest.copy(bytes,part+448)
 assert(bytes.equals(actual))
 const original=Buffer.from(await input.arrayBuffer())
 for(const at of [part+0x118,part+0x20d,...[site,manager,manager+24,y2r-4,end+144].map(i=>i+start)]){
  original[at]^=1
  await assert.rejects(apply60(new Blob([original]),demo),/version/)
  original[at]^=1
 }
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
