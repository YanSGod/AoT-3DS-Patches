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

test('public build labels use game names and language only',()=>{
 for(const p of profiles){
  assert.match(p.title,/^[A-Z]+$/)
  assert.match(p.id,/^[a-z]+$/)
 }
 for(const name of require('node:fs').readdirSync('patches'))assert.match(name,/^[A-Z]+-(JP|ZH)\.ips$/)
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
