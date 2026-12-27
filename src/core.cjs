'use strict'
const bytesOf = hex => Uint8Array.from(hex.match(/../g), h=>parseInt(h,16))
const u32 = (b,i) => new DataView(b.buffer,b.byteOffset,b.length).getUint32(i,true)
const fail = () => { throw Error('version') }
const ascii = (b,i,n) => String.fromCharCode(...b.subarray(i,i+n))
const digest = async b => new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256',b))

function jump(from,to){
 const n=(to-from-8)/4
 if(!Number.isInteger(n)||n< -8388608||n>=8388608)fail()
 const b=new Uint8Array(4)
 new DataView(b.buffer).setUint32(0,0xea000000|(n&0xffffff),true)
 return b
}
// A glyph at texture column zero has no transparent texel to its left.
// Shift both 32x32 tile writers right one texel. The normal text path
// subtracts 1.0 (s19) from the quad X (s17), including on cache hits.
// UXTB with ROR 8 frees one instruction by extracting green in one step.
function glyphEdits(profile,end,code){
 const layout=profile.glyphs[end]
 if(!layout)return []
 const [draw,fill]=layout
 const isCoordinates=profile.id==='coordinates'
 const sites=[
  [draw,isCoordinates?0xe1a01800:0xe1a03800,isCoordinates?'7014efe6':'7034efe6'],
  [draw+8,isCoordinates?0xe1a01c21:0xe1a03c23,'e98a78ee'],
  [fill,0xe1a02003,'0120a0e3'],
  [fill+96,0xe1a02003,'0120a0e3']
 ]
 return sites.map(([at,before,after])=>{
  if(at<0||at+4>end||u32(code,at)!==before)fail()
  return [at,bytesOf(after)]
 })
}
function editsFor(profile,end,code,external){
 const hook=profile.sites[end]
 if(!Number.isInteger(hook)||hook<0||hook+4>end||u32(code,hook)!==profile.instruction)fail()
 const data=bytesOf(external?profile.ips:profile.rom)
 const ret=external?profile.ipsReturn:profile.romReturn
 if((end&4095)+data.length>4096||end+data.length>code.length||
    code.subarray(end,end+data.length).some(x=>x!==0))fail()
 data.set(jump(end+ret,hook+4),ret)
 return [[hook,jump(hook,end)],...glyphEdits(profile,end,code),[end,data]]
}
function makeIPS(edits){
 const parts=['PATCH']
 for(const [pos,data] of edits){
  if(pos>=0x1000000||pos===0x454f46||data.length>65535)fail()
  parts.push(Uint8Array.of(pos>>>16,pos>>>8,pos,data.length>>>8,data.length),data)
 }
 return new Blob([...parts,'EOF'],{type:'application/octet-stream'})
}
async function patch(file,profile){
 return transform(file,profile,(end,code)=>({
  edits:editsFor(profile,end,code,false),
  ips:makeIPS(editsFor(profile,end,code,true))
 }))
}
async function transform(file,profile,plan){
 if(!profile)fail()
 const read=async(start,len)=>{
  if(start<0||len<=0||start+len>file.size)fail()
  return new Uint8Array(await file.slice(start,start+len).arrayBuffer())
 }
 const card=await read(0,0x1200)
 if(ascii(card,256,4)!=='NCSD')fail()
 const part=u32(card,0x120)*512
 if(part<card.length)fail()
 const hdr=await read(part,0x600)
 if(ascii(hdr,256,4)!=='NCCH'||!(hdr[0x18f]&4)||(hdr[0x20d]&1)||
    hdr[0x18e]!==0||u32(hdr,0x1a8)!==1||!(u32(hdr,0x574)&0x40000))fail()
 const end=u32(hdr,0x218)
 if(!Number.isInteger(end)||end%4||!end||
    new DataView(hdr.buffer).getBigUint64(0x118,true)!==BigInt('0x'+profile.tid))fail()
 const ex=part+u32(hdr,0x1a0)*512,exSize=u32(hdr,0x1a4)*512
 if(ex<part+0xa00||ex+exSize>file.size)fail()
 const table=await read(ex,512)
 let slot=-1
 for(let i=0;i<10;i++)if(ascii(table,i*16,8)==='.code\0\0\0'){
  if(slot!==-1)fail()
  slot=i
 }
 if(slot<0)fail()
 const start=ex+512+u32(table,slot*16+8),len=u32(table,slot*16+12)
 if(len<end||len>32*1024*1024||start+len>ex+exSize)fail()
 const code=await read(start,len)
 const {ips,edits}=await plan(end,code)
 let last=0
 for(const [at,data] of edits.sort((a,b)=>a[0]-b[0])){
  if(!Number.isInteger(at)||at<last||!data.length||at+data.length>code.length)fail()
  code.set(data,at)
  last=at+data.length
 }
 // Rebuild ExeFS metadata for the new copy. The original stays unchanged.
 table.set(await digest(code),480-slot*32)
 const sum=await digest(table)
 const pieces=[]
 if(ascii(card,0x1100,4)==='NCCH'){
  pieces.push(file.slice(0,0x11c0),sum,file.slice(0x11e0,part+448))
 }else pieces.push(file.slice(0,part+448))
 pieces.push(sum,file.slice(part+480,ex),table,file.slice(ex+512,start),code,file.slice(start+len))
 const blob=new Blob(pieces,{type:'application/octet-stream'})
 if(blob.size!==file.size)fail()
 return {profile,blob,ips}
}
if(typeof module!=='undefined')module.exports={patch,editsFor,makeIPS,transform,jump,u32,fail,digest}
