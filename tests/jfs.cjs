const test=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const voice=require('../JFS/voice.cjs')
const engine=new Function('module',fs.readFileSync('JFS/voice.cjs','utf8')+'\n'+fs.readFileSync('JFS/game.cjs','utf8')+'\nreturn module.exports')({})
test('JFS uses one offline input and a combined download',()=>{
 const html=fs.readFileSync('JFS/JFS.html','utf8')
 assert(html.includes("connect-src 'none'"))
 assert(html.includes(fs.readFileSync('JFS/code.ips').toString('base64')))
 assert.equal((html.match(/type="file"/g)||[]).length,1)
 assert.equal((html.match(/ download="/g)||[]).length,1)
 new Function(html.split('<script>')[1].split('</script>')[0])
})
test('ADTS header fields and size limits',()=>{
 for(const [rate,idx,ch] of [[24000,6,1],[32000,5,1],[24000,6,2]]){
  const h=voice.header(2754,rate,ch)
  assert.equal((h[2]>>2)&15,idx)
  assert.equal(h[3]>>6,ch)
  assert.equal(((h[3]&3)<<11)+(h[4]<<3)+(h[5]>>5),2754)
 }
 for(const args of [[7,24000,1],[8192,24000,1],[128,44100,1],[128,24000,3]])assert.throws(()=>voice.header(...args))
})
test('Unsupported games and modified programs stop before voice processing',async()=>{
 const fail=b=>engine.buildGame(new Blob([b]),new Uint8Array())
 await assert.rejects(fail(Buffer.alloc(100)),/game/)
 const b=Buffer.alloc(1024)
 b.write('NCCH',256)
 b.writeBigUInt64LE(0x00040000001ae100n,280)
 b[399]=4
 b.writeUInt32LE(1,416)
 await assert.rejects(fail(b),/version/)
})
test('ZIP headers and CRC',async()=>{
 const data=Buffer.from('123456789')
 assert.equal(engine.crc32(data),0xcbf43926)
 const buf=Buffer.from(await engine.archive([['a',data],['b',data]]).arrayBuffer())
 assert.equal(buf.readUInt32LE(0),0x04034b50)
 assert.equal(buf.readUInt16LE(buf.length-12),2)
 assert.equal(buf.readUInt32LE(buf.length-6),80)
 assert.equal(buf.readUInt32LE(80),0x02014b50)
})

test('every guide has one download per game, including one combined JFS tool',()=>{
 const release=require('../src/release.json')
 const page=fs.readFileSync('docs/index.html','utf8')
 const pages=JSON.parse(page.match(/const helpPages=(.*);/)[1])
 const base='https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/'+release.version+'/'
 const expected=Object.values(release.assets).map(name=>base+name)
 assert.equal(new Set(expected).size,4)
 for(const [k,{downloads}] of Object.entries(pages)){
  assert.deepEqual(downloads.map(x=>x.url),expected)
  assert.equal(downloads.filter(x=>x.file==='JFS.html'&&x.tid==='00040000001AE100').length,1)
  const md=fs.readFileSync('docs/'+k+'.md','utf8')
  for(const url of expected)assert.equal(md.split(url).length,2)
 }
 for(const name of ['README.md','RELEASE.md']){
  const doc=fs.readFileSync(name,'utf8')
  for(const url of expected)assert.equal(doc.split(url).length,2)
 }
})

test('JFS Chinese title and symptom guide stay consistent',()=>{
 for(const k of ['zh-Hans','zh-Hant'])assert.equal(require('../src/jfs.json')[k][4],'死地逃生')
 for(const name of ['README.md','RELEASE.md','JFS/README.md','JFS/JFS.html','docs/index.html','docs/zh-Hans.md','docs/zh-Hant.md','.github/ISSUE_TEMPLATE/rendering.md']){
  const doc=fs.readFileSync(name,'utf8')
  assert(doc.includes('死地逃生'),name)
  assert.doesNotMatch(doc,/絕境逢生|绝境逢生|绝地逢生/)
 }
 for(const name of ['README.md','RELEASE.md','JFS/README.md']){
  const doc=fs.readFileSync(name,'utf8')
  assert(doc.includes('Failed to decode AAC buffer')&&doc.includes('invalid physical address'))
 }
})
