'use strict';
const chunkSize = 16 * 1024 * 1024;
async function fingerprint(bytes) {
  const hash = new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256', bytes));
  return Array.from(hash, x => x.toString(16).padStart(2,'0')).join('');
}

// Keep the original file immutable. Only the first block contains edits.
async function patch(file, profiles, report = () => {}) {
  const profile = profiles.find(p => p.size === file.size);
  if (!profile || profile.blocks.length !== Math.ceil(file.size / chunkSize)) throw Error('version');
  let first;
  for (let i=0; i<profile.blocks.length; i++) {
    const data = await file.slice(i*chunkSize,(i+1)*chunkSize).arrayBuffer();
    if (await fingerprint(data) !== profile.blocks[i]) throw Error('version');
    if (!i) first = new Uint8Array(data);
    report((i+1) / profile.blocks.length);
  }
  let end=0;
  for (const [start,hex] of profile.edits) {
    if (!Number.isSafeInteger(start) || start<end || !/^(?:[a-f0-9]{2})+$/.test(hex)) throw Error('patch');
    const data=Uint8Array.from(hex.match(/../g), x=>parseInt(x,16));
    first.set(data,start);
    end=start+data.length;
  }
  if (await fingerprint(first) !== profile.patchedBlock) throw Error('patch');
  const blob = new Blob([first,file.slice(chunkSize)],{type:'application/octet-stream'});
  if (blob.size !== file.size) throw Error('patch');
  return {profile,blob};
}
if (typeof module!=='undefined') module.exports={patch,fingerprint,chunkSize};

