const fs=require('node:fs')
const names=require('../src/titles.json')
const editions=require('../src/editions.json')
const profiles=require('../src/manifest.json')
const dict=require('../src/strings.json')
const read=p=>fs.readFileSync('src/'+p,'utf8').replace(/\r\n/g,'\n')
const html=read('index.html').replace('__NAMES__',JSON.stringify(names)).replace('__PROFILES__',JSON.stringify(profiles))
.replace('__STRINGS__',JSON.stringify(dict)).replace('__LOCALE__',()=>read('locale.cjs')).replace('__CORE__',()=>read('core.cjs')+"\nconst featureEdits=(()=>{\n"+read('../FPS60/apply.cjs')+"\nreturn featureEdits})()\n"+read('modes.cjs'))
fs.writeFileSync('Patcher.html',html.replace('__FPS__',JSON.stringify(require('../FPS60/profiles.json'))))
const help=require('../src/help.json')
const ids=['faq','compatibility','recovery','rendering','roadmap']
const root='https://github.com/YanSGod/AoT-3DS-Patches'
const pages={}
function support(k){
 const {headings,sections}=help[k]
 const matrix=editions.map(g=>[names[k][g.key],g.tid,g.patches.map(x=>names[k][x.label]).join(' / ')])
 const rows=[['3DS','Title ID','IPS'],...matrix]
 const links=[null,null,null,['research.md',root+'/blob/main/docs/research.md'],[require('../src/navigation.json')[k][4],root+'/issues/new/choose']]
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
 pages[k]={caption:help[k].caption,nav:htmlNav,body:html.join('')}
 return {nav:mdNav,body:md.join('\n\n')}
}
const copy=require('../src/aevj.json')
const release=require('../src/release.json')
const project=require('../src/project.json')
const updates=require('../src/updates.json')
const azahar=require('../src/azahar.json')
function downloads(k){
 const [title,face,black,text,aevj,voice]=copy[k]
 const all=[...editions,{key:'aevj',tid:'00040000001AE100'}]
 return all.map(({key,tid})=>({
  title:names[k][key]||aevj,tid,
  fps:key==='chain'||key==='coordinates',
  description:key==='aevj'?voice:(key==='coordinates'?black:face)+' · '+text+(key==='wings'?' ('+names[k].update+')':''),
  url:root+'/releases/download/'+release.version+'/'+release.assets[key],
  update:updates[k][key==='chain'||key==='coordinates'?'fps':key],
  file:key==='aevj'?release.entry:'Patcher.html'
 }))
}
const nav=Object.entries(dict).map(([k,v])=>'['+v[0]+']('+k+'.md)').join(' · ')
for(const [k,v] of Object.entries(dict)){
 const info=support(k)
 pages[k].downloads=downloads(k)
 pages[k].azahar=azahar[k]
 const [heading,intro,graphics,limit]=project[k]
 pages[k].project=project[k]
 pages[k].choose=copy[k][0]
 pages[k].ui=require('../src/navigation.json')[k]
 const body=[nav,'# '+heading,intro,'## '+copy[k][0]+' · ['+release.version+']('+root+'/releases/tag/'+release.version+')','**'+v[3]+'**',pages[k].downloads.map(x=>'- ['+x.title+' ↓ ZIP]('+x.url+') · `'+x.tid+'` · '+x.description+(x.fps?' · 60 FPS':'')+(x.fps?'':' — '+x.update)).join('\n'),'**60 FPS · Patcher.html** · '+updates[k].fps+' '+limit,'['+copy[k][4]+' · '+pages[k].ui[2]+'](../AEVJ/README.md)','## '+graphics+' · Patcher.html',info.nav,'## 5× · Citra',help[k].sampling,'![5× · Citra](glyphs.png)',help[k].caption,editions.map(p=>'- **'+names[k][p.key]+'** · `'+p.tid+'`').join('\n'),
 azahar[k][0]+' ['+azahar[k][1]+'](https://yansgod.github.io/AoT-3DS-Patches/azahar.html?lang='+k+')',
 require('../src/guide.json')[k][2].replace('Patcher.html','[Patcher.html](../Patcher.html)'),
 '## IPS',require('../src/guide.json')[k][3],'`load/mods/<Title ID>/code.ips`',editions.map(p=>'- '+names[k][p.key]+' · '+p.patches.map(x=>'['+(x.label?names[k][x.label]:'IPS')+'](../patches/'+x.file+')').join(' / ')).join('\n'),info.body]
 fs.writeFileSync('docs/'+k+'.md',body.join('\n\n')+'\n')
}
const labels=require('../src/guide.json')
const texts={}
for(const [k,v] of Object.entries(dict)){
 const g=labels[k]
 if(g.length!==6 || !g.every(Boolean))throw Error(k)
 texts[k]=[v[0],project[k][0],v[3],help[k].sampling,g[2],g[1],g[5],g[3],g[4]]
}
fs.writeFileSync('docs/index.html',read('guide.html').replaceAll('__VERSION__',release.version).replace('__HELP__',()=>JSON.stringify(pages)).replace('__NAMES__',JSON.stringify(names)).replace('__EDITIONS__',JSON.stringify(editions)).replace('__LOCALE__',()=>read('locale.cjs')).replace('__GUIDE__',JSON.stringify(texts)))
