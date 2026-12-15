const assert=require('node:assert/strict')
const {test}=require('node:test')
const {patch}=require('../src/core.cjs')
const dict=require('../src/strings.json')
const profiles=require('../src/manifest.json')
test('profiles, languages and generated page',()=>{
 assert.equal(Object.keys(dict).length,11)
 for(const v of Object.values(dict))assert(v.length===10&&v.every(Boolean))
 assert.equal(profiles.length,3)
 for(const p of profiles){
  assert.equal(p.edits.length,5)
  assert(!p.blocks&&!p.input&&!p.output)
 }
 const page=require('node:fs').readFileSync('Patcher.html','utf8')
 new Function(page.split('<script>')[1].split('</script>')[0])
 assert(page.includes("connect-src 'none'"))
})
test('manual selection only edits specified ranges and preserves the original',async()=>{
 const original=new Blob([new Uint8Array([9,1,2,3,4,8,0,0,7])])
 const p={instruction:'01020304',edits:[[1,'feff1011'],[6,'bbbb']]}
 const {blob}=await patch(original,p)
 assert.deepEqual([...new Uint8Array(await blob.arrayBuffer())],[9,254,255,16,17,8,187,187,7])
 assert.deepEqual([...new Uint8Array(await original.arrayBuffer())],[9,1,2,3,4,8,0,0,7])
 await assert.rejects(patch(original),/version/)
 await assert.rejects(patch(blob,p),/version/)
 await assert.rejects(patch(original.slice(0,4),p),/version/)
 const html=require('fs').readFileSync('Patcher.html','utf8')
 assert(html.includes('<select id="games"')&&html.includes('p.id===games.value'))
 assert(!/SHA-256|subtle.digest|fingerprint/.test(html))
})

test('public build labels use game names only',()=>{
 for(const p of profiles){
  assert.equal(p.title,require('../src/titles.json').en[p.id])
  assert.match(p.id,/^[a-z]+$/)
 }
 for(const name of require('node:fs').readdirSync('patches'))assert.match(name,/^[A-Za-z2-]+\.ips$/)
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
test('three games and four IPS downloads in every locale',()=>{
 const fs=require('node:fs'),names=require('../src/titles.json'),games=require('../src/editions.json')
 const read=f=>fs.readFileSync(f,'utf8')
 assert.deepEqual(Object.keys(names).sort(),Object.keys(dict).sort())
 assert.deepEqual(games.map(g=>g.key),['wings','chain','coordinates'])
 assert.deepEqual(games.map(g=>g.patches.map(p=>p.label)),[['update'],['update'],['base','update']])
 assert(read('docs/index.html').includes('YanSGod/AoT-3DS-Rendering-Fix/releases/download/'))
 for(const [code,t] of Object.entries(names)){
  const md=read('docs/'+code+'.md')
  assert.equal(t.chain,t.wings+' CHAIN')
  assert.match(t.coordinates,/[2２]/)
  assert(!t.cn&&!t.jp)
  for(const g of games){
   const p=profiles.find(x=>x.id===g.key)
   assert.equal(p.tid,g.tid)

   assert(read('docs/index.html').includes(t[g.key])&&read('Patcher.html').includes(t[g.key]))
   for(const {file,label} of g.patches){
    assert(read('README.md').includes('](patches/'+file+')'))
    assert(md.includes('['+(label?t[label]:'IPS')+'](../patches/'+file+')'))
    assert.equal(read('patches/'+file).slice(0,5),'PATCH')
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
  for(const p of profiles)assert.equal(md.split('| '+p.tid+' | ').length,2)
  assert(!/sha-?256/i.test(md+web+root))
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
