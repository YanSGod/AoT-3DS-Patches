const fs=require('node:fs')
const profiles=require('../src/manifest.json')
const dict=require('../src/strings.json')
const read=p=>fs.readFileSync('src/'+p,'utf8').replace(/\r\n/g,'\n')
const html=read('index.html').replace('__PROFILES__',JSON.stringify(profiles))
.replace('__STRINGS__',JSON.stringify(dict)).replace('__LOCALE__',()=>read('locale.cjs')).replace('__CORE__',()=>read('core.cjs'))
fs.writeFileSync('Patcher.html',html)
const nav=Object.entries(dict).map(([k,v])=>'['+v[0]+']('+k+'.md)').join(' · ')
for(const [k,v] of Object.entries(dict)){
 const body=[nav,'# '+v[1],'**'+v[3]+'**',profiles.map(p=>'- '+p.title+' · ZH · `'+p.tid+'`').join('\n'),
 '1. [Patcher.html](../Patcher.html) → **'+v[4]+'**  (.3ds / .cci)\n2. '+v[2]+'\n3. '+v[5]+' → **'+v[6]+'**\n4. '+v[9],
 '⚠ '+v[7]+' '+v[8],'[SHA-256](../README.md#sha-256) · [IPS](../README.md#ips)']
 fs.writeFileSync('docs/'+k+'.md',body.join('\n\n')+'\n')
}
const labels=require('../src/guide.json')
const texts={}
for(const [k,v] of Object.entries(dict)){
 const g=labels[k]
 if(g.length!==6 || !g.every(Boolean))throw Error(k)
 texts[k]=[v[0],g[0],v[3],g[2],v[2],g[1],v[9],g[5],g[3],v[7],g[4]]
}
fs.writeFileSync('docs/index.html',read('guide.html').replace('__LOCALE__',()=>read('locale.cjs')).replace('__GUIDE__',JSON.stringify(texts)))
