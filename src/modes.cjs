async function applyMode(input,profile,mode,fps){
 if(!profile||!['render','both','fps'].includes(mode))throw Error('version')
 if(mode==='render')return patch(input,profile)
 if(!fps||fps.tid!==profile.tid)throw Error('version')
 const source=mode==='both'?(await patch(input,profile)).blob:input
 return {profile,blob:await apply60(source,fps),ips:null}
}
