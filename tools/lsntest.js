const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,storageState:'/tmp/claude-0/s/276921159450/scratchpad/state.json'});const p=await c.newPage();let errs=[];p.on('pageerror',e=>errs.push(e.message));
const reqs=[];p.on('request',r=>{if(/mp3/.test(r.url()))reqs.push(r.url())});
await p.goto('http://localhost:8080/');await p.waitForTimeout(2000);
await p.evaluate(()=>go('today'));await p.waitForTimeout(800);
const hasBtn=await p.evaluate(()=>{OPEN="t";renderToday();return document.querySelectorAll('[data-lsn]:not([data-lsn="1"])').length});
console.log('wird buttons',hasBtn);
await p.screenshot({path:'/tmp/claude-0/s/276921159450/scratchpad/lsn_today.png'});
if(hasBtn){await p.click('[data-lsn]:not([data-lsn="1"])');}else{await p.evaluate(()=>go('set'));await p.waitForTimeout(500);await p.click('[data-lsn="1"]')}
await p.waitForTimeout(800);await p.screenshot({path:'/tmp/claude-0/s/276921159450/scratchpad/lsn_open.png'});
await p.click('#lsn .lswp').catch(e=>console.log('no wird play',e.message.split('\n')[0]));await p.waitForTimeout(4000);
console.log('info:',await p.evaluate(()=>document.getElementById('lsnInfo').textContent));
await p.screenshot({path:'/tmp/claude-0/s/276921159450/scratchpad/lsn_play.png'});
await p.click('#lsn .lsc:nth-child(2)');await p.waitForTimeout(400);
await p.evaluate(()=>document.documentElement.classList.add('dk'));await p.waitForTimeout(300);
await p.screenshot({path:'/tmp/claude-0/s/276921159450/scratchpad/lsn_dark.png'});
console.log('requests',reqs.slice(0,6));console.log('errors',errs);await b.close()})();
