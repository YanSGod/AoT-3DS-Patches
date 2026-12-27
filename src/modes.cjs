async function applyMode(input,profile,mode,fpsProfile,options={}){
 if(!profile||!['render','both','fps'].includes(mode))fail()
 const render=mode!=='fps'
 const features={fps:mode!=='render',sharp:!!options.sharp,pad:!!options.pad}
 if(!features.fps&&!features.sharp&&!features.pad)return patch(input,profile)
 if(!fpsProfile||fpsProfile.tid!==profile.tid)fail()
 return transform(input,profile,async (end,code)=>{
  const edits=render?editsFor(profile,end,code,false):[]
  edits.push(...await featureEdits(code,end,fpsProfile.layouts[end],features))
  return {edits,ips:null}
 })
}
