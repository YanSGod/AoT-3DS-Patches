'use strict'
// The caller selects the game. Only read the instruction and the padding we replace.
async function patch(file, profile) {
  if (!profile) throw Error('version')
  const edits=profile.edits
  const [hook,space]=edits.slice(-2)
  const end=space[0]+space[1].length/2
  if (end>file.size) throw Error('version')
  const old=new Uint8Array(await file.slice(hook[0],hook[0]+4).arrayBuffer())
  const padding=new Uint8Array(await file.slice(space[0],end).arrayBuffer())
  if (Array.from(old,x=>x.toString(16).padStart(2,'0')).join('')!==profile.instruction ||
      padding.some(x=>x!==0)) throw Error('version')
  const parts=[]
  let offset=0
  for (const [start,hex] of edits) {
    if (!Number.isSafeInteger(start)||start<offset||!/^(?:[a-f0-9]{2})+$/.test(hex)) throw Error('patch')
    const bytes=Uint8Array.from(hex.match(/../g),x=>parseInt(x,16))
    parts.push(file.slice(offset,start),bytes)
    offset=start+bytes.length
  }
  parts.push(file.slice(offset))
  return {profile,blob:new Blob(parts,{type:'application/octet-stream'})}
}
if (typeof module!=='undefined') module.exports={patch}
