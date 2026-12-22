'use strict'
const original = '2623f53185e3e559e83a8ebc2ff1f0d2d6d9003bbfb28e9398259d75cf05bcca'
const converted = '0016a8242e03e6cbf28b155d123a02dcb858a15f19b874aef6f1424d03b5f4cc'
const inputBytes = 252194371, frames = 709226, entries = 8569
const outputBytes = inputBytes + frames * 7
const check = ok => { if (!ok) throw Error('invalid') }
async function hash(data) {
 const h = await crypto.subtle.digest('SHA-256', data)
 return Array.from(new Uint8Array(h), b => b.toString(16).padStart(2,'0')).join('')
}
// Scan bounded slices with overlap. Only an exact match can be processed.
async function locate(file) {
 if (file.size === inputBytes) return file
 if (file.size === outputBytes && await hash(await file.arrayBuffer()) === converted) throw Error('done')
 if (file.size < inputBytes || file.size > 4294967296) throw Error('unsupported')
 const chunk = 8388608
 for (let off=0;off<=file.size-inputBytes;off+=chunk) {
  const data = new Uint8Array(await file.slice(off,off+chunk+23).arrayBuffer())
  const view = new DataView(data.buffer)
  for (let j=data.indexOf(95);j>=0 && j<chunk;j=data.indexOf(95,j+1)) {
   if (view.getUint32(j,true)===0x47314c5f && view.getUint32(j+8,true)===inputBytes &&
       view.getUint32(j+20,true)===entries && off+j+inputBytes<=file.size)
    return file.slice(off+j,off+j+inputBytes)
  }
 }
 throw Error('unsupported')
}
function header(size,hz,ch) {
 check((hz===24000 || hz===32000) && (ch===1 || ch===2) && size>7 && size<=8191)
 return [255,241,hz===24000?88:84,ch*64+(size>>11),(size>>3)&255,((size&7)<<5)|31,252]
}
function rebuild(src) {
 const view = new DataView(src.buffer,src.byteOffset,src.length)
 const u = i=>view.getUint32(i,true)
 check(src.length===inputBytes && u(8)===src.length && u(20)===entries)
 const out = new Uint8Array(outputBytes), dest = new DataView(out.buffer)
 const put = (i,v)=>dest.setUint32(i,v,true)
 let pos=u(12), count=0
 check(pos===24+4*entries && u(24)===pos)
 out.set(src.subarray(0,pos))
 for (let i=0;i<entries;i++) {
  const slot=24+i*4, start=u(slot), end=i+1===entries?src.length:u(slot+4)
  const n=u(start+60), meta=u(start+12), hz=u(start+24), ch=src[start+32]
  check(u(start)===0x4341544b && end-start===u(start+8) && meta===64+4*n && meta<=end-start)
  const dst=pos
  put(slot,pos)
  out.set(src.subarray(start,start+meta),pos)
  pos+=meta
  let p=start+meta
  for(let j=0;j<n;j++) {
   const at=64+4*j, size=u(start+at)
   check(p+size<=end)
   put(dst+at,size+7)
   out.set(header(size+7,hz,ch),pos)
   out.set(src.subarray(p,p+size),pos+7)
   p+=size
   pos+=size+7
  }
  check(p===end)
  put(dst+8,pos-dst)
  put(dst+16,pos-dst-meta)
  count+=n
 }
 check(count===frames && pos===out.length)
 put(8,pos)
 return out
}
async function convert(file,report=()=>{}) {
 report('scan')
 const part=await locate(file)
 report('verify')
 const src=new Uint8Array(await part.arrayBuffer())
 if (await hash(src)!==original) throw Error('unsupported')
 report('build')
 const out=rebuild(src)
 report('check')
 check(await hash(out)===converted)
 return out
}
if(typeof module!=='undefined')module.exports={convert,header,hash,original,converted,locate,inputBytes,outputBytes}
