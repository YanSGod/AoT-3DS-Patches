const {apply60}=require('./apply.cjs'), profiles=require('./profiles.json')
const fs=require('node:fs'),assert=require('node:assert/strict')
const hash=b=>require('node:crypto').createHash('sha256').update(b).digest()
async function test(){
 for(const p of profiles){
 const file=await fs.openAsBlob(process.argv[p.key==='CHAIN'?2:3])
 await assert.rejects(apply60(file,profiles.find(q=>q!==p)))
 const result=await apply60(file,p)
 await assert.rejects(apply60(result,p))
 const read=async (f,i,n)=>Buffer.from(await f.slice(i,i+n).arrayBuffer())
 const part=(await read(file,288,4)).readUInt32LE()*512
 const ex=part+(await read(file,part+416,4)).readUInt32LE()*512
 const site=p.layouts[(await read(file,part+0x218,4)).readUInt32LE()].site
 const table=await read(result,ex,512)
 const start=ex+512+table.readUInt32LE(8),len=table.readUInt32LE(12)
 const code=await read(result,start,len)
 const old=await read(file,start,len)
 assert.equal(old.readUInt32LE(site),0x0a00000d)
 const end=(await read(file,part+0x218,4)).readUInt32LE()
 const layout=p.layouts[end]
 require('../tests/fixture.cjs').checkFPS(code,layout,end)
 const edits=[[site,4],[layout.manager,4],[layout.manager+24,4],[end+144,56]]
 for(const [i,n] of edits)code.copy(old,i,i,i+n)
 assert.deepEqual(code,old)
 assert.deepEqual(hash(code),table.subarray(480))
 for(const x of [0x11c0,part+448])assert.deepEqual(hash(table),await read(result,x,32))
 for(let i=0;i<result.size;i+=8388608){
  const expected=await read(file,i,8388608)
  for(const [addr,b] of [[0x11c0,hash(table)],[part+448,hash(table)],[ex+480,hash(code)],...edits.map(([a,n])=>[start+a,code.subarray(a,a+n)])])
   if(addr>=i && addr<i+expected.length)b.copy(expected,addr-i)
  assert(expected.equals(await read(result,i,8388608)))
 }
 console.log(p.key,result.size,'readback OK')
 }
}
test().catch(e=>{console.error(e.message.slice(0,120));process.exitCode=1})
