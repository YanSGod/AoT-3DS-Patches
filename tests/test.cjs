const assert=require('node:assert/strict')
const {test}=require('node:test')
const {patch,chunkSize,fingerprint}=require('../src/core.cjs')
const dict=require('../src/strings.json')
const profiles=require('../src/manifest.json')
test('profiles, languages and generated page',()=>{
 assert.equal(Object.keys(dict).length,11)
 for(const v of Object.values(dict))assert(v.length===10&&v.every(Boolean))
 assert.equal(new Set(profiles.map(p=>p.size)).size,3)
 for(const p of profiles){
  assert.equal(p.blocks.length,Math.ceil(p.size/chunkSize))
  assert.equal(p.edits.length,5)
  for(const hex of [...p.blocks,p.patchedBlock,p.input,p.output])assert.match(hex,/^[0-9a-f]{64}$/)
 }
 const page=require('node:fs').readFileSync('Patcher.html','utf8')
 new Function(page.split('<script>')[1].split('</script>')[0])
 assert(page.includes("connect-src 'none'"))
})
test('block verification, copy semantics and rejection',async()=>{
 const first=new Uint8Array(chunkSize),tail=new Uint8Array([4,5])
 const source=new Blob([first,tail]), altered=first.slice()
 altered.set([254,255],1)
 const p={size:source.size,blocks:[await fingerprint(first),await fingerprint(tail)],edits:[[1,'feff']],patchedBlock:await fingerprint(altered)}
 const {blob}=await patch(source,[p])
 assert.deepEqual(new Uint8Array(await blob.slice(0,3).arrayBuffer()),new Uint8Array([0,254,255]))
 assert.deepEqual(new Uint8Array(await blob.slice(-2).arrayBuffer()),tail)
 assert.equal(await fingerprint(await source.slice(0,chunkSize).arrayBuffer()),p.blocks[0])
 for(const file of [blob,new Blob([]),new Blob([first,new Uint8Array([4,9])])])await assert.rejects(patch(file,[p]),/version/)
 await assert.rejects(patch(source,[{...p,edits:[[1,'abcd']]}]),/patch/)
})

test('public build labels use game names only',()=>{
 for(const p of profiles){
  assert.equal(p.title,require('../src/titles.json').en[p.id])
  assert.match(p.id,/^[a-z]+$/)
 }
 for(const name of require('node:fs').readdirSync('patches'))assert.match(name,/^[A-Za-z2-]+(?:-[a-f0-9]{8})?\.ips$/)
})

const chooseLanguage=require('../src/locale.cjs')
test('language priority and fallback',()=>{
 const keys=Object.keys(dict)
 for(const [prefs,expected] of [
  [['ru-RU','ja-JP','en-US'],'ja'],[['zh-HK'],'zh-Hant'],[['zh-MO'],'zh-Hant'],
  [['zh_TW'],'zh-Hant'],[['zh-Hans-TW'],'zh-Hans'],[['zh-Hant-CN'],'zh-Hant'],
  [['zh-CN'],'zh-Hans'],[['pt-PT'],'pt-BR'],[['es-MX'],'es'],[['en-US','ko'],'en'],
  [['ru','pl-PL'],'en'],[[],'en']
 ])assert.equal(chooseLanguage(prefs,keys),expected)
 for(const k of keys)assert.equal(chooseLanguage([k],keys),k)
 for(const f of ['Patcher.html','docs/index.html']){
  const s=require('node:fs').readFileSync(f,'utf8')
  assert(s.includes('navigator.languages')&&s.includes('function chooseLanguage'))
  new Function(s.split('<script>')[1].split('</script>')[0])
 }
})
test('three games and four hash-matched IPS downloads in every locale',()=>{
 const fs=require('node:fs'),names=require('../src/titles.json'),games=require('../src/editions.json')
 const read=f=>fs.readFileSync(f,'utf8')
 assert.deepEqual(Object.keys(names).sort(),Object.keys(dict).sort())
 assert.deepEqual(games.map(g=>g.key),['wings','chain','coordinates'])
 assert.deepEqual(games.map(g=>g.patches.length),[1,1,2])
 assert(read('docs/index.html').includes('YanSGod/AoT-3DS-Rendering-Fix/releases/download/'))
 for(const [code,t] of Object.entries(names)){
  const md=read('docs/'+code+'.md')
  assert.equal(t.chain,t.wings+' CHAIN')
  assert.match(t.coordinates,/[2２]/)
  assert(!t.cn&&!t.jp)
  for(const g of games){
   const p=profiles.find(x=>x.id===g.key)
   assert.equal(p.tid,g.tid)
   assert.equal(p.input,g.patches[0].hash)
   assert(read('docs/index.html').includes(t[g.key])&&read('Patcher.html').includes(t[g.key]))
   for(const {hash,file} of g.patches){
    const prefix=hash.slice(0,8)
    assert(read('README.md').includes('Input   '+hash))
    assert(read('README.md').includes('['+prefix+'](patches/'+file+')'))
    assert(md.includes('['+prefix+'](../patches/'+file+')'))
    assert.equal(read('patches/'+file).slice(0,5),'PATCH')
    if(g.patches.length>1)assert(file.endsWith('-'+prefix+'.ips'))
   }
  }
 }
})

test('all localized help links, sections and supported methods',()=>{
 const fs=require('node:fs'),help=require('../src/help.json')
 const web=fs.readFileSync('docs/index.html','utf8')
 const root=fs.readFileSync('README.md','utf8')
 for(const k of Object.keys(dict)){
  const md=fs.readFileSync('docs/'+k+'.md','utf8')
  const {headings,sections}=help[k]
  assert.deepEqual(sections.map(x=>x.length),[3,2,2,2,2])
  for(const [i,id] of ['faq','compatibility','recovery','rendering','roadmap'].entries()){
   assert(md.includes('](#'+id+')')&&md.includes('<a name="'+id+'"></a>'))
   assert(md.includes('## '+headings[i])&&web.includes(headings[i]))
   if(k==='en'||k==='zh-Hans')assert(root.includes('docs/'+k+'.md#'+id))
  }
  for(const p of profiles)assert(md.includes('| '+p.input.slice(0,8)+' | Patcher.html / IPS |'))
  assert(md.includes('| e875ec67 | '+require('../src/titles.json')[k].ips+' |'))
 }
})

test('guide labels and download links in every language',()=>{
 const fs=require('node:fs')
 const page=fs.readFileSync('docs/index.html','utf8')
 const slots=[...page.matchAll(/data-i="(\d+)"/g)].map(m=>Number(m[1]))
 const data=JSON.parse(page.match(/const translations=(.*);/)[1])
 for(const k of Object.keys(dict)){
  assert.deepEqual(slots,data[k].slice(1).map((_,i)=>i))
  assert(data[k].every(Boolean))
  const md=fs.readFileSync('docs/'+k+'.md','utf8')
  assert.equal(md.split('[Patcher.html](../Patcher.html)').length,2)
 }
})
