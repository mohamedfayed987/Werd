// usage: node cmpstyle.js port outJSON
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,port,out]=process.argv;const b=await chromium.launch();const R={};
const sc=[['today',390,844,'{}',"go('today')"],['azk',390,844,'{}',"go('azk')"],['set',390,844,'{}',"go('set')"],['plan',390,844,'{}',"go('plan')"],
['mw',390,844,'{}',"curPage=543;drawn='';go('mushaf')"],['mc',390,844,'{"hifz-pm":"cream"}',"curPage=50;drawn='';go('mushaf')"],['mn',390,844,'{"hifz-pm":"night"}',"curPage=543;drawn='';go('mushaf')"],
['mtap',390,844,'{}',"curPage=543;drawn='';go('mushaf');setTimeout(()=>setChrome(true),500)"],['taf',390,844,'{"hifz-taf":"1"}',"curPage=50;drawn='';go('mushaf')"],
['desk',1280,800,'{}',"curPage=50;drawn='';go('mushaf')"],['dtoday',1280,800,'{}',"go('today')"],['dark',390,844,'{"hifz-theme":"dark"}',"go('today')"]];
for(const [nm,w,h,ls,js] of sc){const c=await b.newContext({viewport:{width:w,height:h},storageState:'/tmp/claude-0/s/276921159450/scratchpad/state.json'});const p=await c.newPage();
await p.goto(`http://localhost:${port}/`);await p.waitForTimeout(1200);await p.evaluate(ls=>{const o=JSON.parse(ls);for(const k in o)localStorage.setItem(k,o[k])},ls);await p.reload();await p.waitForTimeout(1500);
await p.evaluate(js);await p.waitForTimeout(3000);
R[nm]=await p.evaluate(()=>{const o=[];const all=document.querySelectorAll('body *');all.forEach((e,i)=>{for(const ps of [null,'::before','::after']){const c=getComputedStyle(e,ps);if(ps&&c.content==='none')continue;let s='';for(let k=0;k<c.length;k++){const n=c[k];if(n==='transition'||n.startsWith('transition-'))continue;s+=n+':'+c.getPropertyValue(n)+';'}o.push((e.id||e.tagName+'.'+e.className)+(ps||'')+'|'+s)}});return o});
await c.close()}
fs.writeFileSync(out,JSON.stringify(R));await b.close()})();
