const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {test}=require('node:test')
const html=fs.readFileSync(require('node:path').join(__dirname,'../docs/azahar.html'),'utf8')
const elements={'#msg':{},'#pick':{},'#save':{},'#language':{},'nav a':{}},input=elements['#pick'],link=elements['#save']
let out
link.removeAttribute=()=>{link.href=null}
const fix=vm.runInNewContext(html.split('<script>')[1].split('</script>')[0]+';enable',{
 document:{documentElement:{},querySelector:sel=>elements[sel]},TextDecoder,Blob,URLSearchParams,
 location:{search:'?lang=en'},navigator:{language:'zh-CN'},
 URL:{createObjectURL:b=>{out=b;return 'blob:ok'},revokeObjectURL:()=>{out=null}}
})
const id='00040000001AA200.ini',key='shaders_accurate_mul',slot=key+'=true\n'
test('Azahar Android settings preserve unrelated values and reject ambiguous INIs',()=>{
for (const val of ['0','false','FALSE','1','true']){
 const raw='; Start\r\n[Renderer]\r\n  '+key+' = '+val+' ; note\r\nuse_hw_shader=true\r\n[Layout]\r\nscreen=双屏'
 const want=raw.replace('= '+val+' ;','= true ;')
 assert.equal(fix(raw),want)
 assert.equal(fix(want),want)
}
assert.equal(fix('[Renderer]'),'[Renderer]\n'+slot)
assert.equal(fix('[Renderer]\r\n[Other]\r\nA=1'),'[Renderer]\r\n'+slot.trimEnd()+'\r\n[Other]\r\nA=1')
assert.equal(fix('[Other]\n'+key+'=0'),'[Other]\n'+key+'=0\n[Renderer]\n'+slot)
for(const bad of ['','[Renderer]\n[Renderer]','[Renderer]\n'+slot+slot,'[Renderer]\n'+key+'=invalid','[Renderer]\n'+key+'\\use_global=true','[Renderer]\n\0','unrelated','[renderer]\n'+slot])assert.throws(()=>fix(bad))
})
async function run(name,bytes){
 out=null
 input.files=[{name,size:bytes.length,arrayBuffer:async()=>bytes}]
 await input.onchange()
 assert.equal(input.disabled,false)
}
test('Azahar exports a local copy only for the expected game and keeps the original BOM',async()=>{
 const bytes=Buffer.from('\ufeff[Renderer]\r\n'+key+' = 0\r\n[Controls]\r\nbutton_a=A\r\n')
 await run(id,bytes)
 assert(!link.hidden)
 assert(Buffer.from(await out.arrayBuffer()).equals(Buffer.from(bytes.toString().replace('= 0','= true'))))
 await run('config.ini',bytes);assert(!out&&link.hidden)
 await run(id,Buffer.from('[Renderer]\n'+slot));assert(!out&&link.hidden)
 await run(id,Buffer.from([255,254,255]));assert(!out&&link.hidden)
 await run(id,Buffer.alloc(1024*1024+1));assert(!out&&link.hidden)
 assert.match(elements['#msg'].textContent,/Select 00040000001AA200/)
 elements['#language'].onclick()
 assert.match(elements['#msg'].textContent,/仅接受本作/)
 assert.match(elements['nav a'].href,/coordinates&lang=zh-Hans/)
})
