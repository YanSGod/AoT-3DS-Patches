const {createHash}=require('node:crypto')
const hash=b=>createHash('sha256').update(b).digest('hex')
const target=(b,i)=>i+8+((b.readUInt32LE(i)<<8)>>6)
function setup(code,profile,end){
 const layout={...profile.layouts[end]}
 const {site,y2r,manager,pad,lod}=layout
 function word(at,num){code.writeUInt32LE(num,at)}
 word(site,0x0a00000d)
 word(site-292,0xe59f41bc)
 word(site+40,0xedc40a00)
 word(site+160,0x712340)
 word(y2r-4,0x789ab1)
 word(y2r+160,0x789ab1)
 for(const at of [manager,manager+24]){
  word(at,0xed9f0a00)
  word(at+8,0x3f800000)
 }
 word(pad,0xe92d40f0)
 word(pad+128,0x408)
 word(lod,0x0a000026)
 word(lod-12,0xe3a01000)
 for(const [key,at,n] of [['sha',site-296,472],['y2rHash',y2r-60,228],
    ['managerHash',manager-12,48],['padHash',pad,132],['lodHash',lod-16,180]]){
  layout[key]=hash(code.subarray(at,at+n))
 }
 return {...profile,layouts:{[end]:layout}}
}
function checkFPS(b,layout,end){
 const assert=require('node:assert/strict')
 const {site,manager,y2r}=layout
 const slot=target(b,site)
 assert.equal(b[site+3],0x0a)
 assert.equal(slot,end+144)
 assert.equal(target(b,slot+12),site+60)
 assert.equal(b[slot+15],0x1a)
 assert.equal(target(b,slot+16),site+4)
 assert.equal(b.readUInt32LE(slot+20),b.readUInt32LE(y2r-4))
 assert.equal(b.readUInt32LE(slot+4),0xe5dcc000)
 for(const at of [manager,manager+24]){
  const stub=target(b,at)
  assert.equal(target(b,stub+8),at+4)
  assert.equal(b.readUInt32LE(stub+12),b.readUInt32LE(site+160))
 }
}
module.exports={setup,target,checkFPS}
