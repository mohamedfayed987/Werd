// v21: إصدار التطبيق ٤٤٧ — التطبيق بيفتح فورًا من النسخة المحفوظة من غير ما يستنى النت، والتحديث بيتنزّل في الخلفية ويحدّث الصفحة مرة واحدة لما يوصل؛ والصور والخطوط ما بقتش بتتنزّل تاني في كل فتحة
// v20: إصدار التطبيق ٤٤٥ — تنظيف: حذف تنسيقات وأكواد غير مستخدمة (بدون أي تغيير في الشكل)
// v19: إصدار التطبيق ٤٤٤ — رقم الصفحة داخل البيضاوي في أسفل الإطار
// v18: إصدار التطبيق ٤٤٣ — في وضع التفسير تظهر كل آية وتحتها تفسيرها
// v17: إصدار التطبيق ٤٤٢ — وضع التفسير بإطار المصحف وزخرفته وألوانه
// v16: إصدار التطبيق ٤٤١ — صفحة المصحف بالشاشة كاملة، وشريط القراءة يظهر ويختفي باللمس مثل الشريط العلوي
// v15: إصدار التطبيق ٤٤٠ — الشريط العلوي بألوان الإطار، وتقليب الصفحات بالإطار الجديد
// v14: إصدار التطبيق ٤٣٩ — صفحة المصحف بعرض الشاشة وارتفاعها كاملين
// v13: إصدار التطبيق ٤٣٨ — ألوان شريط القراءة متناسقة مع إطار المصحف
// v12: إصدار التطبيق ٤٣٧ — صفحة المصحف تملأ الشاشة بتكرار وحدة زخرفة الإطار الجانبية كاملةً دون مطّ
// v11: إصدار التطبيق ٤٣٦ — إطار صفحة المصحف وزخرفة أسماء السور من مجمع الملك فهد (/m/) بيتخزنوا للفتح بدون نت
// v10: إصدار التطبيق ٤٣٥ (نمط المدينة) — تغيير اسم كاش القشرة لتنظيف نسخ القشرة القديمة
// v9: الصفحة بتيجي من النت الأول (network-first)، والنسخة الجديدة من الـ service worker بتعيد تحميل الصفحة المفتوحة مرة واحدة لما تستلم
// v8: لو النسخة اللي اتنزّلت في الخلفية أحدث من المحفوظة، الصفحة المفتوحة بتتبلّغ وتحدّث نفسها، ولما الـ service worker نفسه يتحدّث بيجيب أحدث صفحة ويعيد فتح التطبيق مرة واحدة
// v7: الخطوط الاختيارية (نسخ وتجوال) بتتخزن لما تتستخدم بس، مش مع أول تثبيت
// v6: الصفحة بتفتح فورًا من النسخة المحفوظة، والتحديث بيتنزّل في الخلفية ويظهر في الفتحة اللي بعدها
// v5: البحث في كاش التطبيق بس (مش في التلاوات المحمّلة، لأنها كبيرة وبتبطّأ الفتح)، ولو النت بطيء الصفحة بتفتح من النسخة المحفوظة بعد ثانيتين ونص
// v4: تحديث التطبيق ما بقاش بيمسح كاش البيانات ولا التلاوات المحمّلة للتشغيل بدون نت
// v3: الصفحة بتتأكد من النت بالـETag (لو ما اتغيّرتش مش بتتنزّل تاني)
// v2: اتشالت ملفات زاد القديمة، والصفحة بتتجاب من النت من غير كاش المتصفح، وكل الكاش القديم بيتمسح
// وِرد: يخلّي التطبيق يفتح من غير نت. الصفحة نفسها بتتجاب من النت الأول (عشان التحديثات توصل)، ولو مفيش نت بتتفتح من النسخة المحفوظة
const V="werd-sw-13",PRE=["/", "/m/frame.webp", "/m/band.webp", "/m/frame.svg", "/m/band.svg", "/manifest-w6.webmanifest", "/i/w6-180.png", "/i/w6-192.png", "/i/appicon.png", "/i/az_e.webp", "/i/az_m.webp", "/i/az_p.webp", "/i/az_s.webp", "/i/az_sb.webp", "/i/az_w.webp", "/i/b_day.webp", "/i/b_khatma.webp", "/i/bn_night.webp", "/i/chime.mp3", "/i/click.mp3", "/i/hd_mosque.webp", "/i/sky_dhuhr.webp", "/i/sky_fajr.webp", "/i/sky_maghrib.webp", "/i/sr_kahf.webp", "/i/sr_mulk.webp", "/i/sr_waqia.webp", "/i/t_dome.webp", "/i/tk_dk.webp", "/i/tk_h.webp", "/i/tk_rv.webp", "/i/tk_t.webp", "/i/tp_book.webp", "/i/tp_leaf.webp", "/w/ama400.woff2", "/w/amt400.woff2", "/w/ama700.woff2", "/w/aml400.woff2", "/w/aml700.woff2", "/w/iba400.woff2", "/w/iba500.woff2", "/w/iba600.woff2", "/w/iba700.woff2", "/w/ibl400.woff2", "/w/ibl500.woff2", "/w/ibl600.woff2", "/w/ibl700.woff2"];
// لو فيه نسخة قديمة شغالة قبل كده (يعني ده تحديث مش أول تثبيت) بنعلّم ده في الكاش عشان نعيد تحميل الصفحة مرة واحدة
self.addEventListener("install",e=>{const upd=!!self.registration.active;self.skipWaiting();e.waitUntil(caches.open(V).then(c=>(upd?c.put("/__werd_upd",new Response("1")):Promise.resolve()).then(()=>Promise.all(PRE.map(u=>u==="/"?fetch("/",{cache:"no-cache"}).then(r=>r.ok&&c.put("/",r)).catch(()=>{}):c.add(u).catch(()=>{}))))))});
// لما النسخة الجديدة تستلم: بتمسك الصفحات المفتوحة وتعيد تحميلها مرة واحدة على الصفحة الجديدة (من غير ما تلمس بيانات المستخدم في localStorage)
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&/^werd-sw-/.test(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim()).then(()=>caches.open(V)).then(c=>c.match("/__werd_upd").then(h=>c.delete("/__werd_upd").then(()=>!!h))).then(upd=>{if(!upd)return;return self.clients.matchAll({type:"window"}).then(cs=>cs.forEach(cl=>{try{cl.navigate(cl.url).catch(()=>{try{cl.postMessage("werd-new")}catch(x){}})}catch(x){}}))}))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(r.headers.has("range"))return; // الفيديو والصوت الطويل بيتجابوا على أجزاء، نسيبهم للنت
  // الصفحة نفسها: بتفتح فورًا من النسخة المحفوظة، وفي نفس اللحظة بنسأل النت عن نسخة أحدث. لو لقينا نسخة جديدة بنحفظها ونبلّغ الصفحة المفتوحة فتحدّث نفسها مرة واحدة
  if(r.mode==="navigate"){const own=caches.open(V);
    e.respondWith(own.then(c=>c.match("/",{ignoreSearch:true}).then(hit=>{
      const net=fetch(r,{cache:"no-cache"}).then(res=>{if(res.ok){const cp=res.clone();return c.put("/",cp).then(()=>res,()=>res)}return res});
      if(!hit)return net.catch(()=>Response.error());
      const hc=hit.clone();
      e.waitUntil(net.then(res=>res.ok?isNew(hc,res).then(y=>y&&tellNew()):0).catch(()=>{}));
      return hit})));
    return}
  // باقي الملفات (صور، خطوط، بيانات الصفحات): من المحفوظ فورًا. بنتأكد من النت إن الملف ما اتغيّرش مرة كل ١٢ ساعة بس، بدل ما نعيد تنزيله في كل فتحة
  const fresh=u.pathname.startsWith("/api/");
  e.respondWith(caches.open(V).then(c=>c.match(r).then(hit=>{const net=()=>fetch(r).then(res=>{const ct=res.headers.get("content-type")||"";if(res.status===200&&!/^(video|audio)\//.test(ct)){const cp=res.clone();c.put(r,cp).catch(()=>{})}return res});if(hit){if(fresh||old(hit))e.waitUntil(net().catch(()=>{}));return hit}return net()})))});
// النسخة المحفوظة أقدم من ١٢ ساعة؟ (من تاريخ الرد اللي اتحفظ)
function old(h){const d=Date.parse(h.headers.get("date")||"");return !(d>0)||Date.now()-d>432e5}
// هل الصفحة اللي جت من النت مختلفة عن المحفوظة؟ بنقارن المحتوى نفسه (مش الهيدرز) عشان ما يحصلش تحديث وهمي يعيد الفتح كل مرة
function isNew(a,b){return Promise.all([a.arrayBuffer(),b.arrayBuffer()]).then(([x,y])=>{if(x.byteLength!==y.byteLength)return true;const p=new Uint8Array(x),q=new Uint8Array(y);for(let i=0;i<p.length;i++)if(p[i]!==q[i])return true;return false})}
// بنبلّغ كل الصفحات المفتوحة إن فيه نسخة جديدة (الصفحة نفسها بتقرر تحدّث إمتى عشان ما تقطعش تلاوة شغالة)
function tellNew(){return self.clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>cs.forEach(cl=>{try{cl.postMessage("werd-new")}catch(x){}}))}
