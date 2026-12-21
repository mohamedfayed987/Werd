const {chromium}=require('playwright');(async()=>{const [,,port]=process.argv;const b=await chromium.launch();let errs=0;
for(const [nm,ls,steps] of [['tabs','{}',["go('today')","go('plan')","go('azk')","go('set')","go('mushaf')","turn(1)","turn(-1)","setChrome(true)","setChrome(false)","go('today')"]],
 ['taf','{"hifz-taf":"1"}',["curPage=50;drawn='';go('mushaf')","turn(1)","document.getElementById('plTaf').click()","document.getElementById('plTaf').click()"]],
 ['night','{"hifz-pm":"night"}',["curPage=300;drawn='';go('mushaf')","turn(1)","go('azk')"]],
 ['dark','{"hifz-theme":"dark"}',["go('today')","go('set')","go('azk')"]]]){
 const c=await b.newContext({viewport:{width:390,height:844},storageState:'/tmp/claude-0/s/276921159450/scratchpad/state.json'});const p=await c.newPage();
 p.on('pageerror',e=>{errs++;console.log(nm,'ERR',e.message)});
 await p.goto(`http://localhost:${port}/`);await p.waitForTimeout(1000);await p.evaluate(ls=>{const o=JSON.parse(ls);for(const k in o)localStorage.setItem(k,o[k])},ls);await p.reload();await p.waitForTimeout(1500);
 for(const s of steps){try{await p.evaluate(s)}catch(e){errs++;console.log(nm,'STEP',s,e.message.split('\n')[0])}await p.waitForTimeout(1200)}
 // click every visible button in today view lightly? only count
 await c.close()}
console.log('port',port,'errors',errs);await b.close()})();
