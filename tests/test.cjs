const assert=require('node:assert/strict')
const {test}=require('node:test')
const {patch}=require('../src/core.cjs')
const dict=require('../src/strings.json')
const profiles=require('../src/manifest.json')
require('./azahar.cjs')
test('profiles, languages and generated page',()=>{
 assert.equal(Object.keys(dict).length,11)
 for(const v of Object.values(dict))assert(v.length===11&&v.every(Boolean))
 assert.equal(profiles.length,3)
 for(const p of profiles){
  assert.equal(Object.keys(p.sites).length,2)
  assert(!p.blocks&&!p.input&&!p.output)
 }
 const page=require('node:fs').readFileSync('Patcher.html','utf8')
 new Function(page.split('<script>')[1].split('</script>')[0])
 assert(page.includes("connect-src 'none'"))
})
test('manual selection writes only a new ROM and the intended IPS for all six layouts',async()=>{
 const fs=require('node:fs'),crypto=require('node:crypto')
 const sum=b=>crypto.createHash('sha256').update(b).digest()
 const games=require('../src/editions.json')
 for(const [i,p] of profiles.entries())for(const [j,entry] of games[i].patches.entries()){
  const [end,hook]=Object.entries(p.sites)[j].map(Number)
  const n=0x4000,e=0x7000,start=e+512,length=Math.ceil(end/4096)*4096
  const image=Buffer.alloc(start+length+32)
  image.write('NCSD',256)
  image.writeUInt32LE(n/512,288)
  image.write('NCCH',n+256)
  image.writeBigUInt64LE(BigInt('0x'+p.tid),n+0x118)
  image.write('NCCH',0x1100)
  image[n+0x18f]=4
  image.writeUInt32LE(0x40000,n+0x574)
  image.writeUInt32LE(end,n+536)
  image.writeUInt32LE((e-n)/512,n+416)
  image.writeUInt32LE(1+length/512,n+420)
  image.writeUInt32LE(1,n+424)
  image.write('.code',e)
  image.writeUInt32LE(length,e+12)
  image.writeUInt32LE(p.instruction,start+hook)
  const layout=p.glyphs[end]
  assert.equal(Boolean(layout),i!==0||j!==0)
  if(layout){
   const [draw,fill]=layout
   image.writeUInt32LE(i===2?0xe1a01800:0xe1a03800,start+draw)
   image.writeUInt32LE(i===2?0xe1a01c21:0xe1a03c23,start+draw+8)
   for(const at of [fill,fill+96])image.writeUInt32LE(0xe1a02003,start+at)
  }
  image.fill(123,start+length)
  const fps=require('../FPS60/profiles.json').find(x=>x.tid===p.tid)
  const {setup,checkFPS}=require('./fixture.cjs')
  const fixture=fps&&setup(image.subarray(start,start+length),fps,end)
  const original=new Blob([image])
  const {blob,ips}=await patch(original,p)
  const generated=fs.readFileSync('Patcher.html','utf8').split('<script>')[1].split('const mode=document')[0]
  const run=new Function(generated+';return applyMode')()
  assert.deepEqual(await (await run(original,p,'render')).blob.arrayBuffer(),await blob.arrayBuffer())
  await assert.rejects(run(original,p,'both',fps))
  if(fps){
   for(const mode of ['both','fps','render'])for(const pad of [true,false])for(const sharp of [true,false]){
    const result=await run(original,p,mode,fixture,{pad,sharp})
    assert.equal(!!result.ips,mode==='render'&&!pad&&!sharp)
    const actual=Buffer.from(await result.blob.arrayBuffer())
    const code=actual.subarray(start,start+length)
    const lay=fixture.layouts[end]
    if(mode!=='render')checkFPS(code,lay,end)
    else assert.equal(code.readUInt32LE(lay.site),0x0a00000d)
    assert.equal(code.readUInt32LE(lay.lod),sharp?0xea000026:0x0a000026)
    assert.equal(code[lay.pad+3],pad?0xea:0xe9)
    assert.equal(code.readUInt32LE(hook)===p.instruction,mode==='fps')
    assert.deepEqual(sum(code),actual.subarray(e+480,e+512))
    const hash=sum(actual.subarray(e,e+512))
    for(const at of [n+448,0x11c0])assert.deepEqual(hash,actual.subarray(at,at+32))
    await assert.rejects(run(result.blob,p,mode,fixture,{pad,sharp}),/version/)
   }
  }
  const actual=Buffer.from(await blob.arrayBuffer())
  assert.equal(actual.length,image.length)
  assert(actual.subarray(-32).equals(image.subarray(-32)))
  assert(Buffer.from(await original.arrayBuffer()).equals(image))
  assert(Buffer.from(await ips.arrayBuffer()).equals(fs.readFileSync('patches/'+entry.file)))
  if(layout){
   const [draw,fill]=layout
   const expected=[[draw,i===2?0xe6ef1470:0xe6ef3470],[draw+8,0xee788ae9],[fill,0xe3a02001],[fill+96,0xe3a02001]]
   const bytes=Buffer.from(await ips.arrayBuffer())
   for(const [at,word] of expected){
    assert.equal(actual.readUInt32LE(start+at),word)
    const rec=Buffer.alloc(9)
    rec.writeUIntBE(at,0,3)
    rec.writeUInt16BE(4,3)
    rec.writeUInt32LE(word,5)
    assert(bytes.includes(rec))
    image[start+at]^=1
    await assert.rejects(patch(new Blob([image]),p),/version/)
    image[start+at]^=1
   }
  }
  const target=i=>i+8+((actual.readUInt32LE(i)<<8)>>6)
  assert.equal(target(start+hook),start+end)
  assert.equal(target(start+end+p.romReturn),start+hook+4)
  assert(actual.subarray(e+480,e+512).equals(sum(actual.subarray(start,start+length))))
  for(const off of [n+448,4544])assert(actual.subarray(off,off+32).equals(sum(actual.subarray(e,e+512))))
  await assert.rejects(patch(blob,p),/version/)
  await assert.rejects(patch(original,profiles[(i+1)%3]),/version/)
  image[start+end]=42
  await assert.rejects(patch(new Blob([image]),p),/version/)
  image[start+end]=0;image[n+0x20d]=1
  await assert.rejects(patch(new Blob([image]),p),/version/)
 }
 const html=fs.readFileSync('Patcher.html','utf8')
 assert(html.includes('<select id="games"')&&html.includes('p.id===games.value'))
 assert(html.includes('download="code.ips"'))
 assert(!html.includes('file.arrayBuffer()'))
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
test('three games and six IPS downloads in every locale',()=>{
 const fs=require('node:fs'),names=require('../src/titles.json'),games=require('../src/editions.json')
 const read=f=>fs.readFileSync(f,'utf8')
 assert.deepEqual(Object.keys(names).sort(),Object.keys(dict).sort())
 assert.deepEqual(games.map(g=>g.key),['wings','chain','coordinates'])
 assert.deepEqual(games.map(g=>g.patches.map(p=>p.label)),games.map(()=>['base','update']))
 assert(read('docs/index.html').includes('YanSGod/AoT-3DS-Patches/releases/download/'))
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
    assert(md.includes('](../patches/'+file+')'))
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
  const {headings,sections,sampling}=help[k]
  assert(sampling && md.includes(sampling) && web.includes(sampling))
  const caption=help[k].caption
  assert(caption && md.includes(caption) && web.includes(caption))
  assert(md.includes('](glyphs.png)') && web.includes('src="glyphs.png"'))
  assert(root.includes('](docs/glyphs.png)') && fs.existsSync('docs/glyphs.png'))
  assert.deepEqual(sections.map(x=>x.length),[3,2,2,2,2])
  for(const [i,id] of ['faq','compatibility','recovery','rendering','roadmap'].entries()){
   assert(md.includes('](#'+id+')')&&md.includes('<a name="'+id+'"></a>'))
   assert(md.includes('## '+headings[i])&&web.includes(headings[i]))
   if(k==='en'||k==='zh-Hans')assert(fs.readFileSync(k==='en'?'README.md':'README.zh-Hans.md','utf8').includes('docs/'+k+'.md#'+id))
  }
  for(const p of profiles)assert.equal(md.split('| '+p.tid+' | ').length,2)
  assert(!/sha-?256/i.test(md+web+root))
 }
})

test('guide labels and download links in every language',()=>{
 const fs=require('node:fs')
 const page=fs.readFileSync('docs/index.html','utf8')
 const data=JSON.parse(page.match(/const translations=(.*);/)[1])
 const pages=JSON.parse(page.match(/const helpPages=(.*);/)[1])
 for(const k of Object.keys(dict)){
  assert.equal(pages[k].ui.length,8)
  assert(pages[k].ui.every(Boolean)&&data[k].every(Boolean))
  assert.equal(pages[k].downloads.length,4)
  assert.equal(pages[k].azahar.length,2)
  assert(pages[k].azahar.every(s=>s && readGuide(k).includes(s)))
  assert(readGuide(k).includes('/azahar.html?lang='+k+')'))
  assert(readGuide(k).includes('[Patcher.html](../Patcher.html)'))
 }
 function readGuide(k){return fs.readFileSync('docs/'+k+'.md','utf8')}
 assert.equal(pages.en.downloads[3].title,'Attack on Titan: Escape from Certain Death')
 assert.equal(pages['zh-Hans'].downloads[3].title,'逃出死地')
 assert(!/[一-鿿]/.test(fs.readFileSync('README.en.md','utf8').split('\n').slice(4).join('')))
})

test('release page matches each game, locale and documented test scope',()=>{
 const fs=require('node:fs'),release=require('../src/release.json')
 const web=fs.readFileSync('docs/index.html','utf8')
 const pages=JSON.parse(web.match(/const helpPages=(.*);/)[1])
 assert(web.includes('/releases/tag/'+release.version))
 assert(!web.includes('__VERSION__'))
 for(const [k,info] of Object.entries(pages)){
  const md=fs.readFileSync('docs/'+k+'.md','utf8')
  const [wings,chain,coordinates,escape]=info.downloads
  assert.equal(chain.update,coordinates.update)
  assert.equal(new Set(info.downloads.map(g=>g.update)).size,3)
  assert(md.includes('Azahar 2127.1.1') && md.includes('OpenGL'))
  for(const [i,g] of info.downloads.entries()){
   assert(g.update && md.includes(g.update))
   assert.equal(g.fps,i===1||i===2)
   assert.equal(g.file,i===3?release.entry:'Patcher.html')
   const key=['wings','chain','coordinates','aevj'][i]
   assert(g.url.endsWith('/'+release.version+'/'+release.assets[key]))
   assert(md.includes(g.url))
  }
 }
})
