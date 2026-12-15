const fs=require('node:fs')
const names=require('../src/titles.json')
const editions=require('../src/editions.json')
const profiles=require('../src/manifest.json')
const dict=require('../src/strings.json')
const read=p=>fs.readFileSync('src/'+p,'utf8').replace(/\r\n/g,'\n')
const html=read('index.html').replace('__NAMES__',JSON.stringify(names)).replace('__PROFILES__',JSON.stringify(profiles))
.replace('__STRINGS__',JSON.stringify(dict)).replace('__LOCALE__',()=>read('locale.cjs')).replace('__CORE__',()=>read('core.cjs'))
fs.writeFileSync('Patcher.html',html)
const help=require('../src/help.json')
const ids=['faq','compatibility','recovery','rendering','roadmap']
const root='https://github.com/YanSGod/AoT-3DS-Rendering-Fix'
const pages={}
function support(k){
 const {headings,sections}=help[k]
 const matrix=editions.flatMap(g=>g.patches.map(({hash})=>[names[k][g.key],hash.slice(0,8),profiles.some(p=>p.input===hash)?'Patcher.html / IPS':names[k].ips]))
 const rows=[['3DS','SHA-256','Patcher.html / IPS'],...matrix]
 const links=[null,['SHA-256',root+'#sha-256'],null,['research.md',root+'/blob/main/docs/research.md'],['GitHub Issues',root+'/issues/new/choose']]
 const esc=x=>x.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const table='<table>'+rows.map((row,i)=>{const tag=i?'td':'th';return '<tr>'+row.map(x=>'<'+tag+'>'+esc(x)+'</'+tag+'>').join('')+'</tr>'}).join('')+'</table>'
 const mdTable=rows.map(row=>'| '+row.join(' | ')+' |').toSpliced(1,0,'|---|---|---|').join('\n')
 const mdNav=headings.map((h,i)=>'['+h+'](#'+ids[i]+')').join(' · ')
 const htmlNav='<nav>'+headings.map((h,i)=>'<a href="#'+ids[i]+'">'+esc(h)+'</a>').join('')+'</nav>'
 const md=[],html=[]
 headings.forEach((h,i)=>{
  const lines=sections[i],link=links[i]
  const parts=lines.map(line=>'- '+line.replace('load/mods/<Title ID>/code.ips','`load/mods/<Title ID>/code.ips`'))
  if(i===1)parts.splice(1,0,'\n'+mdTable+'\n')
  md.push('<a name="'+ids[i]+'"></a>\n\n## '+h+'\n\n'+parts.join('\n')+(link?'\n\n['+link[0]+']('+link[1]+')':''))
  html.push('<section id="'+ids[i]+'"><h2>'+esc(h)+'</h2>'+lines.map((line,j)=>'<p>'+esc(line)+'</p>'+(i===1&&j===0?table:'')).join('')+(link?'<a href="'+link[1]+'">'+link[0]+'</a>':'')+'</section>')
 })
 pages[k]={nav:htmlNav,body:html.join('')}
 return {nav:mdNav,body:md.join('\n\n')}
}
const nav=Object.entries(dict).map(([k,v])=>'['+v[0]+']('+k+'.md)').join(' · ')
for(const [k,v] of Object.entries(dict)){
 const info=support(k)
 const body=[nav,'# '+v[1],info.nav,'**'+v[3]+'**',editions.map(p=>'- **'+names[k][p.key]+'** · `'+p.tid+'`').join('\n'),
 '1. [Patcher.html](../Patcher.html) → **'+v[4]+'**  (.3ds / .cci)\n2. '+v[2]+'\n3. '+v[5]+' → **'+v[6]+'**\n4. '+v[9],
 '## IPS',require('../src/guide.json')[k][3],'`load/mods/<Title ID>/code.ips`',editions.map(p=>'- '+names[k][p.key]+' · SHA-256 '+p.patches.map(x=>'['+x.hash.slice(0,8)+'](../patches/'+x.file+')').join(' / ')).join('\n'),'⚠ '+v[7]+' '+v[8],'[SHA-256](../README.md#sha-256) · [IPS](../README.md#ips)',info.body]
 fs.writeFileSync('docs/'+k+'.md',body.join('\n\n')+'\n')
}
const labels=require('../src/guide.json')
const texts={}
for(const [k,v] of Object.entries(dict)){
 const g=labels[k]
 if(g.length!==6 || !g.every(Boolean))throw Error(k)
 texts[k]=[v[0],g[0],v[3],g[2],v[2],g[1],v[9],g[5],g[3],v[7],g[4]]
}
fs.writeFileSync('docs/index.html',read('guide.html').replace('__HELP__',()=>JSON.stringify(pages)).replace('__NAMES__',JSON.stringify(names)).replace('__EDITIONS__',JSON.stringify(editions)).replace('__LOCALE__',()=>read('locale.cjs')).replace('__GUIDE__',JSON.stringify(texts)))
