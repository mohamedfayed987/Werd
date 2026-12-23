// وِرد: «التلاوات الأصلية» — بث مباشر من مصادر التسجيلات الأصلية (بدون أي نسخة على سيرفر ورد)
// المصادر من ملف «مصادر التسجيلات الأصلية» (٢٣ ديسمبر ٢٠٢٦): الصفوف المؤكدة فقط.
// مستبعد عمدًا: أي نسخة «مع الصدى»، مجلدات mp3quran غير المسمّاة، IslamWay 212، archive.org للمنشاوي، ar.mustafaismail.
(function(){
const QA="https://download.quranicaudio.com/qdc/",M3="https://cdn.mp3quran.net/audio/",IN="https://cdn.islamic.network/quran/audio-surah/128/",AO="https://archive.org/download/";
// ok: true = اتسمع وتأكد إنه أصلي بدون صدى. اللي لسه false بيظهر في المعاينة بس، بعلامة «بانتظار فحص الاستماع»
const LSN=[
 {id:"mn-m",r:"محمد صديق المنشاوي",k:"المرتل",src:[["QuranicAudio",QA+"siddiq_minshawi/murattal/{n}.mp3"],["mp3quran",M3+"muhammad-minshawi/r1/{nnn}.mp3"]]},
 {id:"mn-j",r:"محمد صديق المنشاوي",k:"المجوّد",src:[["QuranicAudio",QA+"siddiq_al-minshawi/mujawwad/{nnn}.mp3"],["Islamic Network",IN+"ar.muhammadsiddiqalminshawimujawwad/{n}.mp3"],["mp3quran",M3+"muhammad-minshawi/r2/{nnn}.mp3"]]},
 {id:"hs-r",r:"محمود خليل الحصري",k:"المرتل — الإذاعة المصرية",src:[["archive.org",AO+"HosaryRadio/{nnn}.mp3"]]},
 {id:"hs-m",r:"محمود خليل الحصري",k:"المرتل",src:[["QuranicAudio",QA+"khalil_al_husary/murattal/{n}.mp3"]]},
 {id:"hs-j",r:"محمود خليل الحصري",k:"المجوّد",src:[["mp3quran",M3+"mahmoud-husary/r2/{nnn}.mp3"],["archive.org",AO+"Mahmoud_Khalil_Al-Hussary_MUJAWAD_MP3_Quran/{nnn}.mp3"]]},
 {id:"hs-t",r:"محمود خليل الحصري",k:"المعلّم",src:[["QuranicAudio",QA+"khalil_al_husary/muallim/{n}.mp3"]]},
 {id:"ab-m",r:"عبد الباسط عبد الصمد",k:"المرتل",src:[["QuranicAudio",QA+"abdul_baset/murattal/{n}.mp3"],["Islamic Network",IN+"ar.abdulbasitmurattal/{n}.mp3"]]},
 {id:"ab-j",r:"عبد الباسط عبد الصمد",k:"المجوّد",src:[["QuranicAudio",QA+"abdul_baset/mujawwad/{n}.mp3"],["Islamic Network",IN+"ar.abdulbasitmujawwad/{n}.mp3"]]},
 {id:"mi-m",r:"مصطفى إسماعيل",k:"المرتل",src:[["mp3quran",M3+"mustafa-ismail/r1/{nnn}.mp3"]]},
 {id:"mi-j",r:"مصطفى إسماعيل",k:"المجوّد",src:[["mp3quran",M3+"mustafa-ismail/r2/{nnn}.mp3"]]},
 {id:"bn-m",r:"محمود علي البنا",k:"المرتل",src:[["mp3quran",M3+"mahmoud-banna/r1/{nnn}.mp3"],["Islamic Network",IN+"ar.mahmoudalialbanna/{n}.mp3"]]}
];
const OK=new Set(/*LSN_OK*/[]),ALL=/*LSN_ALL*/true;
const LIST=LSN.filter(m=>ALL||OK.has(m.id));if(!LIST.length)return;
const arD=s=>String(s).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
const SN=typeof NAMES!=="undefined"?NAMES:[];
const url=(t,s)=>t.replace("{nnn}",String(s).padStart(3,"0")).replace("{n}",String(s));
const tm=x=>{if(!isFinite(x))return"";x=Math.floor(x);const h=Math.floor(x/3600),m=Math.floor(x/60)%60,s=x%60;return arD((h?h+":"+String(m).padStart(2,"0"):m)+":"+String(s).padStart(2,"0"))};
let ST={m:LIST[0].id,s:1};try{Object.assign(ST,JSON.parse(localStorage.getItem("werd-lsn")||"{}"))}catch(e){}
if(!LIST.some(m=>m.id===ST.m))ST.m=LIST[0].id;
const sv=()=>{try{localStorage.setItem("werd-lsn",JSON.stringify({m:ST.m,s:ST.s}))}catch(e){}};
const mus=()=>LIST.find(m=>m.id===ST.m)||LIST[0];
let A=null,si=0,cur=null,WIRD=null;
// سور صفحات من..إلى (حسب بداية كل صفحة في مصحف المدينة)
function surs(a,b){try{const s1=PST[a-1][0];let s2=114;if(b<604){const[s,ay]=PST[b];s2=ay===1?s-1:s}const o=[];for(let s=s1;s<=s2;s++)o.push(s);return o}catch(e){return[]}}
function todayWird(){try{const i=idxFor(new Date());if(i==null)return null;const st=state[i];if(!st||!st.tj)return null;const P=dayPages(st);return{a:P[0],b:P[P.length-1],j:st.tj}}catch(e){return null}}
function la(){if(A)return A;A=new Audio;A.preload="none";
 A.addEventListener("timeupdate",prog);A.addEventListener("loadedmetadata",prog);A.addEventListener("play",ui);A.addEventListener("pause",ui);
 A.addEventListener("waiting",()=>info("جارٍ التحميل من "+mus().src[si][0]+"…"));A.addEventListener("playing",()=>{info("");ui()});
 A.addEventListener("ended",()=>{const L=cur&&cur.q;const k=L?L.indexOf(ST.s):-1;if(L&&k>=0&&k<L.length-1)play(L[k+1],L);else if(!L&&ST.s<114)play(ST.s+1)});
 A.addEventListener("error",()=>{if(!cur)return;const m=mus();if(si<m.src.length-1){si++;info("المصدر الأول لم يستجب، جارٍ التشغيل من "+m.src[si][0]+"…");A.src=url(m.src[si][1],ST.s);A.play().catch(()=>{})}else{A.pause();info("تعذّر تشغيل هذه السورة الآن. تأكد من اتصالك بالإنترنت وحاول مرة أخرى");ui()}});
 return A}
function stopMain(){try{if(typeof aud!=="undefined"&&aud&&aud!==A&&!aud.paused)aud.pause()}catch(e){}}
function play(s,q){const a=la();ST.s=s;sv();si=0;cur={q:q||null};a.src=url(mus().src[0][1],s);stopMain();a.play().catch(()=>{});meta();render()}
function toggle(){const a=la();if(!a.src){play(ST.s,cur&&cur.q);return}if(a.paused){stopMain();a.play().catch(()=>{})}else a.pause()}
function meta(){try{if("mediaSession"in navigator){navigator.mediaSession.metadata=new MediaMetadata({title:"سورة "+SN[ST.s-1],artist:mus().r+" — "+mus().k,album:"التلاوات الأصلية — وِرد"});
 navigator.mediaSession.setActionHandler("nexttrack",()=>ST.s<114&&play(ST.s+1,cur&&cur.q));navigator.mediaSession.setActionHandler("previoustrack",()=>ST.s>1&&play(ST.s-1,cur&&cur.q))}}catch(e){}}
const $l=id=>document.getElementById(id);
function info(t){const e=$l("lsnInfo");if(e){e.textContent=t;e.hidden=!t}}
function prog(){const r=$l("lsnRg"),a=A;if(!r||!a)return;const d=a.duration;r.max=isFinite(d)?d:0;if(!r._drag)r.value=a.currentTime||0;$l("lsnT").textContent=tm(a.currentTime)+(isFinite(d)?" / "+tm(d):"")}
function ui(){const b=$l("lsnPP");if(!b)return;const on=A&&!A.paused;b.innerHTML=on?'<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" rx="1.2" fill="currentColor"/><rect x="13.5" y="5" width="4" height="14" rx="1.2" fill="currentColor"/></svg>':'<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>';b.setAttribute("aria-label",on?"إيقاف مؤقت":"تشغيل");
 document.querySelectorAll("#lsn .lsr").forEach(x=>x.classList.toggle("on",+x.dataset.s===ST.s&&!!(A&&A.src)))}
function render(){const R=$l("lsn");if(!R||R.hidden)return;const m=mus(),rs=[...new Set(LIST.map(x=>x.r))];
 $l("lsnRe").innerHTML=rs.map(r=>`<button class="lsc${r===m.r?" on":""}" data-r="${r}">${r}</button>`).join("");
 $l("lsnMu").innerHTML=LIST.filter(x=>x.r===m.r).map(x=>`<button class="lsm${x.id===m.id?" on":""}" data-m="${x.id}">${x.k}</button>`).join("");
 $l("lsnSrc").innerHTML="البث من: "+m.src.map(x=>x[0]).join("، ثم ")+(OK.has(m.id)?"":' <span class="lsbad">بانتظار فحص الاستماع</span>');
 const W=WIRD||todayWird();let h="";if(W){const L=surs(W.a,W.b);h=`<div class="lsw"><div class="lswh"><b>ورد التلاوة اليوم</b><small>الجزء ${typeof JUZN!=="undefined"?JUZN[W.j-1]||arD(W.j):arD(W.j)}، الصفحات ${arD(W.a)}–${arD(W.b)}</small><button class="lswp" data-q="${L.join(",")}">تشغيل الورد</button></div>${L.map(s=>row(s,L)).join("")}</div>`}
 $l("lsnW").innerHTML=h;
 const f=($l("lsnF").value||"").trim();$l("lsnL").innerHTML=SN.map((nm,i)=>[nm,i+1]).filter(([nm,s])=>!f||nm.includes(f)||arD(s)===f||String(s)===f).map(([nm,s])=>row(s)).join("");
 $l("lsnNm").textContent="سورة "+(SN[ST.s-1]||"");$l("lsnBy").textContent=m.r+" — "+m.k;ui();prog()}
function row(s,q){return`<button class="lsr" data-s="${s}"${q?` data-q="${q.join(",")}"`:""}><i>${arD(s)}</i><span>${SN[s-1]||""}</span></button>`}
function open(w){const R=$l("lsn");WIRD=w||null;R.hidden=false;document.body.classList.add("lsnon");render();const B=document.querySelector("#lsn .lsb");if(B)B.scrollTop=0}
function close(){$l("lsn").hidden=true;document.body.classList.remove("lsnon")}
function build(){if($l("lsn"))return;const d=document.createElement("div");d.id="lsn";d.hidden=true;d.setAttribute("role","dialog");d.setAttribute("aria-label","التلاوات الأصلية");
 d.innerHTML=`<div class="lsh"><button class="lsx" id="lsnX" aria-label="رجوع">‹</button><div><b>التلاوات الأصلية</b><small>تسجيلات الإذاعة والاستوديو الأصلية، تُبث مباشرة من مصادرها</small></div></div>
<div class="lsb"><div class="lsrow" id="lsnRe"></div><div class="lsrow lsmr" id="lsnMu"></div><p class="lssrc" id="lsnSrc"></p><div id="lsnW"></div>
<input class="lsf" id="lsnF" type="search" placeholder="ابحث باسم السورة أو رقمها" aria-label="ابحث عن سورة"><div class="lsl" id="lsnL"></div></div>
<div class="lsp"><div class="lspt"><div><b id="lsnNm"></b><small id="lsnBy"></small></div><span id="lsnT" dir="ltr"></span></div>
<input type="range" id="lsnRg" min="0" max="0" step="1" value="0" aria-label="موضع التلاوة">
<div class="lspc"><button id="lsnPv" aria-label="السورة السابقة"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M17 6v12M15 12L5 6v12z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg></button><button id="lsnPP" class="lspp"></button><button id="lsnNx" aria-label="السورة التالية"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 6v12M9 12l10-6v12z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg></button></div>
<p class="lsi" id="lsnInfo" hidden></p></div>`;document.body.appendChild(d);
 d.addEventListener("click",e=>{const t=e.target.closest("button");if(!t)return;
  if(t.id==="lsnX")return close();if(t.id==="lsnPP")return toggle();
  if(t.id==="lsnNx")return ST.s<114&&play(ST.s+1,cur&&cur.q);if(t.id==="lsnPv")return ST.s>1&&play(ST.s-1,cur&&cur.q);
  if(t.dataset.r){const m=LIST.find(x=>x.r===t.dataset.r);ST.m=m.id;sv();if(A&&A.src&&!A.paused)play(ST.s,cur&&cur.q);else{if(A)A.removeAttribute("src");render()}return}
  if(t.dataset.m){ST.m=t.dataset.m;sv();if(A&&A.src&&!A.paused)play(ST.s,cur&&cur.q);else{if(A)A.removeAttribute("src");render()}return}
  if(t.classList.contains("lswp")){const q=t.dataset.q.split(",").map(Number);return play(q[0],q)}
  if(t.dataset.s){const q=t.dataset.q?t.dataset.q.split(",").map(Number):null;if(+t.dataset.s===ST.s&&A&&A.src)return toggle();return play(+t.dataset.s,q)}});
 $l("lsnF").addEventListener("input",render);
 const r=$l("lsnRg");r.addEventListener("input",()=>{r._drag=1});r.addEventListener("change",()=>{r._drag=0;if(A&&isFinite(A.duration))A.currentTime=+r.value});
 window.addEventListener("popstate",()=>{if(!$l("lsn").hidden)close()})}
// تلاوة التطبيق الأساسية تُوقف التلاوة الأصلية والعكس
try{const _ea=ensureAudio;ensureAudio=function(){const a=_ea.apply(this,arguments);if(a&&!a._lsn){a._lsn=1;a.addEventListener("play",()=>{if(A&&!A.paused)A.pause()})}return a}}catch(e){}
document.addEventListener("click",e=>{const b=e.target.closest("[data-lsn]");if(!b)return;e.preventDefault();e.stopPropagation();build();const v=b.dataset.lsn;if(v&&v!=="1"){const[a,c]=v.split(",").map(Number);const W=todayWird();open(a&&c?{a,b:c,j:W&&W.a<=a&&a<=W.b?W.j:(typeof juzOf==="function"?juzOf(a):0)}:null)}else open(null)},true);
window.werdListen=w=>{build();open(w)};
// القرّاء الجدد داخل صفحة «القرّاء والتلاوة» (تحت قائمة القارئ): كل قارئ يفتح تسجيلاته الأصلية
function rcBlock(){const L=document.getElementById("reciList");if(!L||document.getElementById("lsnRc"))return;const rs=[...new Set(LIST.map(x=>x.r))];
 const d=document.createElement("div");d.id="lsnRc";
 d.innerHTML='<div class="rcsec">التلاوات الأصلية — تسجيلات الإذاعة والاستوديو</div><div class="rcgrp">'+rs.map(r=>`<div class="rci"><button class="rcsel" data-lsr="${r}"><svg class="lsrcp" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg><span><b>${r}</b><small>${LIST.filter(x=>x.r===r).map(x=>x.k).join("، ")}</small></span></button></div>`).join("")+'</div>';
 L.after(d);d.addEventListener("click",e=>{const b=e.target.closest("[data-lsr]");if(!b)return;const m=LIST.find(x=>x.r===b.dataset.lsr);ST.m=m.id;sv();if(A&&!A.paused)A.pause();if(A)A.removeAttribute("src");build();open(null)})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",rcBlock);else rcBlock();
})();
