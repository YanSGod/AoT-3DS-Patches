'use strict'
// The HTML build supplies the same reader as the graphics tool.
const engine=typeof require==='function' && typeof module!=='undefined'
 ? require('../src/core.cjs') : {transform,jump,u32,fail,digest}

function words(...values){
 const b=new Uint8Array(values.length*4),view=new DataView(b.buffer)
 values.forEach((v,i)=>view.setUint32(i*4,v,true))
 return b
}
async function featureEdits(code,end,layout,{fps,sharp,pad}){
 const {jump,u32,fail,digest}=engine
 if(!layout)fail()
 const {site,y2r,manager,lod}=layout
 const expect=async (at,n,hash)=>{
  if(!Number.isInteger(at)||at<0||at+n>end)fail()
  const bytes=await digest(code.subarray(at,at+n))
  if(Array.from(bytes,v=>v.toString(16).padStart(2,'0')).join('')!==hash)fail()
 }
 // Leave the first 144 bytes of page padding for the graphics routine.
 let cursor=end+144
 const edits=[]
 function append(b){
  if(cursor+b.length>Math.ceil(end/4096)*4096||cursor+b.length>code.length||
     code.subarray(cursor,cursor+b.length).some(Boolean))fail()
  edits.push([cursor,b])
  cursor+=b.length
 }
 if(fps){
  await expect(site-296,472,layout.sha)
  await expect(y2r-60,228,layout.y2rHash)
  await expect(manager-12,48,layout.managerHash)
  const flag=u32(code,y2r-4),delta=u32(code,site+160)
  if(u32(code,site)!==0x0a00000d||flag!==u32(code,y2r+160)||
     u32(code,site-292)!==0xe59f41bc||u32(code,site+40)!==0xedc40a00)fail()
  // Keep the engine's comparison. Only the one-VBlank case visits this stub.
  // Read the Y2R service's own initialized byte. No new writable memory.
  const branch=jump(site,cursor)
  branch[3]=0x0a
  edits.push([site,branch])
  append(words(0xe59fc00c,0xe5dcc000,0xe35c0000)) // ldr ip, flag / ldrb ip,[ip] / cmp ip,0
  const wait=jump(cursor,site+60)
  wait[3]=0x1a
  append(wait)
  append(jump(cursor,site+4))
  append(words(flag))
  // Only replace the two literal loads. Resume at the original tail branches.
  for(const at of [manager,manager+24]){
   if(u32(code,at)!==0xed9f0a00||u32(code,at+8)!==0x3f800000)fail()
   edits.push([at,jump(at,cursor)])
   append(words(0xe59fc004,0xed9c0a00)) // ldr ip, delta / vldr s0,[ip]
   append(jump(cursor,at+4))
   append(words(delta))
  }
 }
 if(sharp){
  await expect(lod-16,180,layout.lodHash)
  if(u32(code,lod)!==0x0a000026||u32(code,lod-12)!==0xe3a01000)fail()
  edits.push([lod,words(0xea000026)]) // take the existing zero-LOD path
 }
 if(pad){
  const at=layout.pad
  await expect(at,132,layout.padHash)
  if(u32(code,at)!==0xe92d40f0||u32(code,at+128)!==0x408)fail()
  edits.push([at,jump(at,cursor)])
  // Preserve the arguments around GetSystemInfo. Only IDs 1 and 2 with
  // a successful query cancel the applet. Otherwise replay the prologue.
  append(words(0xe92d500f,0xe3a00000,0xe3a01802,0xe3a02000,0xef00002a,
               0xe3500000,0x03520000,0x1a000001,0xe3510001,0x13510002,
               0xe8bd500f,0x03a01000,0x05c01000,0x03a00000,0x012fff1e,0xe92d40f0))
  append(jump(cursor,at+4))
 }
 return edits
}
async function apply60(file,profile){
 const result=await engine.transform(file,profile,async (end,code)=>({
  edits:await featureEdits(code,end,profile.layouts[end],{fps:true}),ips:null
 }))
 return result.blob
}
if(typeof module!=='undefined')module.exports={apply60,featureEdits}
