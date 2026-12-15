function chooseLanguage(preferences, available) {
  for (const raw of preferences) {
    if (typeof raw !== 'string') continue;
    const parts = raw.trim().toLowerCase().replaceAll('_','-').split('-');
    const base = parts[0];
    const exact = available.find(k=>k.toLowerCase()===parts.join('-'));
    if (exact) return exact;
    if (base==='zh') {
      const traditional=parts.includes('hant') ||
        (!parts.includes('hans') && parts.some(x=>['hk','tw','mo'].includes(x)));
      const key=traditional?'zh-Hant':'zh-Hans';
      if (available.includes(key)) return key;
    } else {
      const match=available.find(k=>k.split('-')[0]===base);
      if (match) return match;
    }
  }
  return 'en';
}
if(typeof module!=='undefined') module.exports=chooseLanguage;
