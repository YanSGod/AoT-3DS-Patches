'use strict'
const titleID='00040000001AE100'
const programs=new Set([
 '1f8bac505ee3f4f016ee5e18e39966d6da43e2dedfd41361bf678129fab4c06f',
 '0e4bb18699037b68e181fdc8fe802b7e0b4f3ef6638b198a54b2680c76b43aa2',
 'c47cf868a55d0c00093daa92b3f6fde233db5f7cc94bcd16a89f76123da176bb'
])
async function verifyGame(file) {
 const read=async (at,n)=>{
  if(at<0||at+n>file.size)throw Error('game')
  return new DataView(await file.slice(at,at+n).arrayBuffer())
 }
 const card=await read(0,512)
 const part=card.getUint32(256)===0x4e435344?card.getUint32(288,true)*512:0
 const h=await read(part,512)
 if(h.getUint32(256)!==0x4e434348||h.getBigUint64(280,true)!==BigInt('0x'+titleID)||!(h.getUint8(399)&4))throw Error('game')
 const ex=part+h.getUint32(416,true)*512
 const table=await read(ex,512)
 if(table.getBigUint64(0)!==0x2e636f6465000000n||table.getUint32(12,true)!==2592768)throw Error('version')
 const program=await read(ex+512+table.getUint32(8,true),2592768)
 if(!programs.has(await hash(program.buffer)))throw Error('version')
 for(const offset of [0x1f8dc,0x1fbbc])check(program.getUint32(offset,true)===0xe3a01c01)
}
function crc32(data){
 const table=new Uint32Array(256)
 for(let i=0;i<256;i++){
  let v=i
  for(let j=0;j<8;j++)v=(v>>>1)^((v&1)?0xedb88320:0)
  table[i]=v
 }
 let crc=0xffffffff
 for(let i=0;i<data.length;i++)crc=(crc>>>8)^table[(crc^data[i])&255]
 return (crc^0xffffffff)>>>0
}
// Stored ZIP entries, no external libraries or recompression.
function archive(files){
 const local=[],central=[]
 let offset=0,size=0
 for(const [path,data] of files){
  const name=new TextEncoder().encode(path)
  const header=new Uint8Array(30+name.length),h=new DataView(header.buffer)
  h.setUint32(0,0x04034b50,true)
  h.setUint16(4,20,true)
  h.setUint16(12,33,true)
  h.setUint32(14,crc32(data),true)
  h.setUint32(18,data.length,true)
  h.setUint32(22,data.length,true)
  h.setUint16(26,name.length,true)
  header.set(name,30)
  const entry=new Uint8Array(46+name.length),e=new DataView(entry.buffer)
  e.setUint32(0,0x02014b50,true)
  e.setUint16(4,20,true)
  entry.set(header.subarray(4,30),6)
  e.setUint32(42,offset,true)
  entry.set(name,46)
  central.push(entry)
  local.push(header,data)
  offset+=header.length+data.length
  size+=entry.length
 }
 const footer=new DataView(new ArrayBuffer(22))
 footer.setUint32(0,0x06054b50,true)
 footer.setUint16(8,files.length,true)
 footer.setUint16(10,files.length,true)
 footer.setUint32(12,size,true)
 footer.setUint32(16,offset,true)
 return new Blob([...local,...central,footer.buffer],{type:'application/zip'})
}
async function buildGame(file,patch,report=()=>{}){
 report('gamecheck')
 await verifyGame(file)
 check(await hash(patch)==='780eca7bff5bb045a3207ec0fa8e79f6e08816903973bdef47424bf213774939')
 const voice=await convert(file,report)
 report('zip')
 return archive([[titleID+'/code.ips',patch],[titleID+'/romfs/Sound/data/VOICE.g1l',voice]])
}
if(typeof module!=='undefined')module.exports={buildGame,verifyGame,archive,crc32}
