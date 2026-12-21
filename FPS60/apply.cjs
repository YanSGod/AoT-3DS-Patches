'use strict'
const bytesOf = hex => Uint8Array.from(hex.match(/../g), h=>parseInt(h,16))
const u32 = (b,i) => new DataView(b.buffer,b.byteOffset,b.length).getUint32(i,true)
const fail = () => { throw Error('version') }
const ascii = (b,i,n) => String.fromCharCode(...b.subarray(i,i+n))
const digest = async b => new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256',b))

async function apply60(file,profile){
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
 const layout=profile.layouts[end]
 if(!layout || new DataView(hdr.buffer).getBigUint64(0x118,true)!==BigInt('0x'+profile.tid))fail()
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
 const hash=Array.from(await digest(code.subarray(layout.site-296,layout.site+176)),x=>x.toString(16).padStart(2,'0')).join('')
 if(hash!==layout.sha || u32(code,layout.site)!==0x0a00000d)fail()
 code.set(bytesOf('00f020e3'),layout.site)
 // Rebuild ExeFS metadata for the new copy. The original file stays unchanged.
 table.set(await digest(code),480-slot*32)
 const sum=await digest(table)
 const pieces=[]
 if(ascii(card,0x1100,4)==='NCCH'){
  pieces.push(file.slice(0,0x11c0),sum,file.slice(0x11e0,part+448))
 }else pieces.push(file.slice(0,part+448))
 pieces.push(sum,file.slice(part+480,ex),table,file.slice(ex+512,start),code,file.slice(start+len))
 const blob=new Blob(pieces,{type:'application/octet-stream'})
 if(blob.size!==file.size)fail()
 return blob
}
if(typeof module!=='undefined')module.exports={apply60}
