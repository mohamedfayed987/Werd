import sys
P='/home/user/prod/'
def rep(s,old,new,cnt=1):
    n=s.count(old)
    assert n==cnt,(n,old[:80])
    return s.replace(old,new)
h=open(P+'index.html',encoding='utf-8').read()

# 1) layout JS: size the sheet to the official frame's exact proportions
JS=('let KFAR=960/1415;function kfOn(){const S=$("sheet");return!!(S&&S.classList.contains("kf"))}'
 'function kfLayout(){const V=$("v-mushaf"),S=$("sheet");if(!V||!S)return;const on=tab==="mushaf"&&!!madani;S.classList.toggle("kf",on);S.classList.toggle("kft",on&&!!showTaf);if(!on)return;KFAR=S.classList.contains("pm-night")?293.229/450.549:960/1415;'
 'const sp=isSpread(),cw=V.clientWidth;let w=sp?cw/2-6:cw;if(!showTaf&&(!isLand()||sp)){let bot=window.innerHeight-(window.VBH||0)-safeB()-4;'
  'const top=Math.max(0,S.getBoundingClientRect().top-(parseFloat(getComputedStyle(V).getPropertyValue("--kft"))||0));const av=bot-top;const R0=1/KFAR,fh=av-44;w=Math.max(200,Math.floor(w));if(w*R0>fh)w=Math.max(200,Math.floor(fh*KFAR));const x=Math.max(0,Math.floor(fh-w*R0));V.style.setProperty("--kfx",x+"px");V.style.setProperty("--kft",Math.max(0,Math.floor((av-w*R0-x-44)/2))+"px")}else{V.style.setProperty("--kft","0px");V.style.setProperty("--kfx","0px")}V.style.setProperty("--kfw",Math.max(200,Math.floor(w))+"px")}'
 'function kfH(m,fs){const S=$("sheet");S.classList.remove("fitm");m.style.paddingTop="";const n2=m.querySelectorAll(".ln").length||15,H=m.clientHeight;'
 'if(H>0&&fs>0){let lh=H/(n2*fs);if(lh<1.5){m.style.setProperty("--fs",H/(n2*1.5)+"px");lh=1.5}lh=Math.min(lh,2.9);m.style.setProperty("--lh",lh.toFixed(3));const d=m.scrollHeight-m.clientHeight;if(d>0){lh=Math.max(1.3,lh-d/(n2*parseFloat(m.style.getPropertyValue("--fs")||fs)));m.style.setProperty("--lh",lh.toFixed(3))}}drawPartner()}')
old='function mLayout(){const B=document.body;B.classList.toggle("spread",isSpread());B.classList.toggle("lscape",tab==="mushaf"&&isLand())}'
h=rep(h,old,JS+old[:-1]+';kfLayout()}')
h=rep(h,'m.style.setProperty("--lh","1.9");if(isLand()){drawPartner();return}',
        'm.style.setProperty("--lh","1.9");if(isLand()&&kfOn()&&!showTaf){kfH(m,fs);return}if(isLand()){drawPartner();return}')
h=rep(h,'document.body.style.setProperty("--mres",res+"px");const fixed=',
        'document.body.style.setProperty("--mres",res+"px");if(kfOn()&&!showTaf){kfH(m,fs);return}const fixed=')


# 6) tafsir mode: each verse (official page font, unmodified glyphs) followed by its tafsir
KTJ=('function kfTaf(){const S=$("sheet"),m=$("msh"),T=S&&S.querySelector(".tafs");if(S)S.classList.remove("kvon");if(!S||!m||!T||!showTaf||!madani||tab!=="mushaf")return;'
 'const tf=[...T.querySelectorAll(".tf")],G=[];pageData.forEach(([s,a,,t])=>{const g=G[G.length-1];if(g&&g.s===s&&g.tf===t&&g.b===a-1)g.b=a;else G.push({s,a,b:a,tf:t})});if(!G.length||G.length!==tf.length)return;'
 'const keep=e=>{const c=getComputedStyle(e);e.style.fontFamily=c.fontFamily;e.style.fontSize=c.fontSize;e.style.lineHeight=c.lineHeight};tf.forEach(keep);const h3=T.querySelector("h3");if(h3)keep(h3);'
 'const W={};m.querySelectorAll(".w[data-v]").forEach(w=>{(W[w.dataset.v]=W[w.dataset.v]||[]).push(w)});'
 'const box=document.createElement("div");box.className="msh kvs";box.style.fontFamily=m.style.fontFamily;if(h3)box.appendChild(h3);'
 'G.forEach((g,i)=>{if(g.a===1){const h=m.querySelector(\'.ln.mh [data-about="\'+g.s+\'"]\');if(h){const L=h.closest(".ln");box.appendChild(L.cloneNode(true));const nb=L.nextElementSibling;if(nb&&nb.classList.contains("mb"))box.appendChild(nb.cloneNode(true))}}'
 'const v=document.createElement("div");v.className="kv";const sp=()=>{if(v.childNodes.length)v.appendChild(document.createTextNode(" "))};for(let a=g.a;a<=g.b;a++){const A=W[g.s+":"+a]||[],k=A.length;A.forEach((w,j)=>{if(k>1&&j===k-2)return;const c=w.cloneNode(true);sp();if(k>1&&j===k-1){const n=document.createElement("span");n.className="nw";n.appendChild(A[k-2].cloneNode(true));n.appendChild(c);v.appendChild(n)}else v.appendChild(c)})}if(v.childNodes.length)box.appendChild(v);box.appendChild(tf[i])});'
 'T.replaceWith(box);S.classList.add("kvon")}')
h=rep(h,'drawn=p+":"+showTaf;','drawn=p+":"+showTaf;try{kfTaf()}catch(e){}')
h=rep(h,'let KFAR=960/1415;','let KFAR=960/1415;'+KTJ)

# 2) CSS: official frame and surah band, mushaf pages only
K='html body.mus #v-mushaf :is(#sheet,#sheet2,.flip).sheet.kf.kf.kf'
K2=K+':not(.pm-night)'
CSS=('<style>/* v437: إطار صفحة مصحف المدينة النبوية وزخرفة أسماء السور من النسخة الرقمية لمجمع الملك فهد لطباعة المصحف الشريف (/m/)، '
 'تُعرض كما هي دون تعديل (المقاس بنسبة ثابتة، بلا تلوين ولا تمديد؛ ولملء شاشة الجوال تتكرر وحدة الزخرفة الجانبية كاملةً دون مطّ، والصفحة بعرض الشاشة كاملًا، ويُوزَّع فرق الارتفاع بالتساوي على وحدات الزخرفة الجانبية (أقل من ٧٪))، وفي صفحات المصحف فقط */'
 f'{K}{{width:var(--kfw)!important;max-width:none!important;height:calc(var(--kfw)/0.650812 + var(--kfx,0px) + 44px)!important;isolation:isolate!important;position:relative!important;min-height:0!important;margin:var(--kft,0px) auto 0!important;box-sizing:border-box!important;'
 'padding:calc(22px + var(--kfw)*.06778) calc(var(--kfw)*.06628) calc(22px + var(--kfw)*.0693) calc(var(--kfw)*.06365)!important;'
 'background:linear-gradient(var(--page),var(--page)) center/calc(var(--kfw)*.8735) calc(var(--kfw)*1.4025 + var(--kfx,0px)) no-repeat!important;'
 'box-shadow:none!important;border:0!important;border-radius:0!important;display:flex!important;flex-direction:column!important;overflow:visible!important}'
 f'{K}::before{{content:"";position:absolute;left:0;right:0;top:22px;bottom:calc(22px + var(--kfw)*48.149/293.229);z-index:-1;pointer-events:none;border:0 solid transparent;border-image-source:url(/m/frame.svg);border-image-slice:25 0 378.374 0 fill;border-image-width:calc(var(--kfw)*25/293.229) 0 0 0;border-image-repeat:stretch round}}'
 f'{K}::after{{content:"";position:absolute;left:0;right:0;bottom:22px;height:calc(var(--kfw)*48.149/293.229);z-index:-1;pointer-events:none;background:url(/m/frame.svg) center bottom/var(--kfw) auto no-repeat}}'
 f'{K}>.pg{{flex:1 1 auto!important;min-height:0!important;height:auto!important;margin:0!important;padding:calc(var(--kfw)*.012) calc(var(--kfw)*.011)!important;border:0!important;box-shadow:none!important;border-radius:0!important;background:transparent!important;display:flex!important;flex-direction:column!important}}'
 f'{K}>.pg>.msh{{flex:1 1 auto!important;min-height:0!important;padding-top:0!important}}'
 f'{K}>.fc{{display:none!important}}'
 f'{K}>.fhd{{top:3px!important;left:calc(var(--kfw)*.07)!important;right:calc(var(--kfw)*.07)!important}}'
 f'{K}>.fpn{{bottom:3px!important}}'
 f'{K}>.fhd span,{K}>.fpn span{{background:none!important;border:0!important;box-shadow:none!important;padding:0 4px!important;height:16px!important;line-height:16px!important;color:var(--ink)!important}}'
 f'{K} .ln.mh span{{display:flex!important;align-items:center!important;justify-content:center!important;width:min(calc(var(--kfw)*.84886),calc(var(--fs,20px)*var(--lh,1.9)*8.3))!important;max-width:100%!important;height:auto!important;aspect-ratio:248.913/27.816;margin:0 auto!important;padding:0!important;border:0!important;border-radius:0!important;'
 'background:url(/m/band.svg) center/100% 100% no-repeat!important;font-size:calc(var(--kfw)*.036)!important;line-height:1!important}'
 f'{K} .ln.mh span b{{background:none!important;padding:0!important;border-radius:0!important;line-height:1!important}}'
 f'{K} .ln.mh .snb .snf{{font-size:1.45em!important}}'
 f'{K2}{{height:calc(var(--kfw)*1.473958 + var(--kfx,0px) + 44px)!important;padding:calc(22px + var(--kfw)*.07) calc(var(--kfw)*.071) calc(22px + var(--kfw)*.071) calc(var(--kfw)*.07)!important;background:none!important}}'
 f'{K2}::before{{bottom:calc(22px + var(--kfw)*225/960);border-image-source:url(/m/frame.webp);border-image-slice:153 0 1113.857 0 fill;border-image-width:calc(var(--kfw)*153/960) 0 0 0}}'
 f'{K2}::after{{height:calc(var(--kfw)*225/960);background:url(/m/frame.webp) center bottom/var(--kfw) auto no-repeat}}'
 f'{K2}>.fpn{{bottom:calc(22px + var(--kfw)*36/960)!important;transform:translateY(50%)!important}}'
 f'{K2}>.fpn span{{height:calc(var(--kfw)*26/960)!important;min-width:0!important;padding:0 2px!important;line-height:1!important;font-size:max(9px,calc(var(--kfw)*.024))!important;color:#2F6E2A!important}}'
 f'{K2} .ln.mh span{{aspect-ratio:444/45;width:min(calc(var(--kfw)*.86),calc(var(--fs,20px)*var(--lh,1.9)*9.6))!important;background:url(/m/band.webp) center/100% 100% no-repeat!important;font-size:calc(var(--kfw)*.034)!important}}'
 '</style>')
i=h.rindex('</style>')+len('</style>')
h=h[:i]+CSS+h[i:]

# 4) reading bar colours matched to the mushaf frame (mushaf view with the Complex frame only)
PL='html body.mus:has(#sheet.kf)'
PLD='html body.mus:has(#sheet.kf.pm-night)'
PLC='html body.mus:has(#sheet.kf.pm-cream)'
CSS2=('<style>/* v440: ألوان شريط القراءة مأخوذة من ألوان إطار المصحف */'
 f'{PL}{{padding-left:0!important;padding-right:0!important}}'
 f'{PL} #player#player{{--accent:#3E8C38;--line:rgba(80,168,72,.28);background:linear-gradient(#F4F9F1,#EAF3E5)!important;border:0!important;border-top:2px solid #B9D8AA!important;box-shadow:0 -3px 12px rgba(62,140,56,.10)!important;color:#20331F!important}}'
 f'{PL} #player#player :is(#plGear,#plTaf,#plHome){{background:rgba(80,168,72,.13)!important;color:#3E8C38!important}}'
 f'{PL} #player#player :is(#plPrev,#plNext){{color:#3E8C38!important}}'
 f'{PL} #player#player :is(#plBtn2,.plb){{background:linear-gradient(#55A64C,#3B8835)!important;color:#fff!important;box-shadow:0 0 0 3px #DCEAD7,0 2px 8px rgba(62,140,56,.35)!important}}'
 f'{PL} #player#player .pli{{background:#fff!important;border:1.5px solid #A9CF9A!important;color:#20331F!important}}'
 f'{PL} #player#player .pli small{{color:#5E7A58!important}}'
 f'{PL} #player#player .pli.canreci b::after{{color:#D9719F!important}}'
 f'{PLC} #player#player{{background:linear-gradient(#FBF5E6,#F3EBD3)!important;border-top-color:#C9DDB5!important}}'
 f'{PLD} #player#player{{--accent:#A8D9A6;--line:rgba(191,231,193,.22);background:#121719!important;border-top:2px solid rgba(191,231,193,.45)!important;box-shadow:0 -3px 12px rgba(0,0,0,.4)!important;color:#E7E5DF!important}}'
 f'{PLD} #player#player :is(#plGear,#plTaf,#plHome){{background:rgba(191,231,193,.12)!important;color:#BFE7C1!important}}'
 f'{PLD} #player#player :is(#plPrev,#plNext){{color:#BFE7C1!important}}'
 f'{PLD} #player#player :is(#plBtn2,.plb){{background:#BFE7C1!important;color:#122A16!important;box-shadow:0 0 0 3px rgba(191,231,193,.18)!important}}'
 f'{PLD} #player#player .pli{{background:#1A2124!important;border-color:rgba(191,231,193,.45)!important;color:#E7E5DF!important}}'
 f'{PLD} #player#player .pli small{{color:#9FB5A0!important}}'
 f'{PLD} #player#player .pli :is(b,span,small,strong){{color:inherit}}'
 f'html body.imm.mus:has(#sheet.kf) #player#player#player.player{{transform:translateY(calc(100% + 110px + env(safe-area-inset-bottom,0px)))!important;opacity:0!important;pointer-events:none!important}}'
 f'{PL} #player#player#player.player{{transition:transform .28s ease,opacity .28s ease!important}}'
 'html body.mus #v-mushaf #sheet.sheet.kf.kf.kf.kft{height:auto!important;min-height:0!important}'
 'html body.mus #v-mushaf #sheet.sheet.kf.kf.kf.kft:not(.pm-night){height:auto!important}'
 'html body.mus #v-mushaf #sheet.sheet.kf.kf.kf.kft>.pg{flex:none!important}'
 'html body.mus #v-mushaf #sheet.sheet.kf.kf.kf.kft.pm-night{background-size:calc(var(--kfw)*.8735) calc(100% - 44px - var(--kfw)*.17)!important}'
 'html body.mus #v-mushaf #sheet.sheet.kf.kf.kf.kft .tafs{align-self:stretch!important;border:0!important;background:transparent!important;box-shadow:none!important;margin:calc(var(--kfw)*.03) 0 0!important;padding:0 calc(var(--kfw)*.01)!important}'
 'html body.mus #v-mushaf #sheet.sheet.kf.kf.kf.kft .tafs h3{display:block!important;width:auto!important;align-self:stretch!important;text-align:center!important;margin:0 0 calc(var(--kfw)*.025)!important;padding:calc(var(--kfw)*.018) 0!important;border:0!important;border-top:1.5px solid #A9CF9A!important;border-bottom:1.5px solid #A9CF9A!important;border-radius:0!important;background:linear-gradient(#F4F9F1,#EAF3E5)!important;color:#2F6E2A!important;font-size:calc(var(--kfw)*.042)!important}'
 'html body.mus #v-mushaf #sheet.sheet.kf.kf.kf.kft.pm-night .tafs h3{background:#1A2124!important;color:#BFE7C1!important;border-color:rgba(191,231,193,.45)!important}'
 'html body.mus #v-mushaf #sheet.sheet.kf.kf.kf.kft.pm-night .tafs,html body.mus #v-mushaf #sheet.sheet.kf.kf.kf.kft.pm-night .tafs .tf{color:#E7E5DF!important}'
 'html body.mus #v-mushaf #sheet.sheet.kf.kf.kf.kft .tafs .tf{border-color:rgba(80,168,72,.25)!important}'
 'html body.mus #v-mushaf #sheet.sheet.kf.kf.kf.kft .tafs .tf>b,html body.mus #v-mushaf #sheet.sheet.kf.kf.kf.kft .tafs .tf b:first-child{color:#3E8C38!important}'
 'html body.mus #v-mushaf #sheet.sheet.kf.kf.kf.kft.pm-night .tafs .tf>b,html body.mus #v-mushaf #sheet.sheet.kf.kf.kf.kft.pm-night .tafs .tf b:first-child{color:#BFE7C1!important}'
 'html body.mus #v-mushaf #sheet.sheet.kf.kf.kf.kft.kvon #msh{height:0!important;min-height:0!important;flex:none!important;overflow:hidden!important;visibility:hidden!important;pointer-events:none!important}'
 'html body.mus #v-mushaf #sheet.sheet.kf.kf.kf.kft .kvs{display:block!important;margin:0!important;--fs:calc(var(--kfw)*.052);--lh:2.3;font-size:var(--fs)!important}'
 'html body.mus #v-mushaf #sheet.sheet.kf.kf.kf.kft .kvs .kv{text-align:center!important;line-height:2.2!important;padding:calc(var(--kfw)*.025) calc(var(--kfw)*.01) calc(var(--kfw)*.01)!important}'
 'html body.mus #v-mushaf #sheet.sheet.kf.kf.kf.kft .kvs .kv .w{display:inline!important}'
 'html body.mus #v-mushaf #sheet.sheet.kf.kf.kf.kft .kvs .kv .nw{white-space:nowrap!important}'
 'html body.mus #v-mushaf #sheet.sheet.kf.kf.kf.kft .kvs>.tf{margin:0 0 calc(var(--kfw)*.02)!important;padding:calc(var(--kfw)*.025) calc(var(--kfw)*.03)!important;border:0!important;border-radius:10px!important;background:rgba(80,168,72,.07)!important;border-inline-start:3px solid #A9CF9A!important;-webkit-user-select:text;user-select:text}'
 'html body.mus #v-mushaf #sheet.sheet.kf.kf.kf.kft.pm-cream .kvs>.tf{background:rgba(120,150,80,.08)!important}'
 'html body.mus #v-mushaf #sheet.sheet.kf.kf.kf.kft.pm-night .kvs>.tf{background:rgba(191,231,193,.07)!important;border-inline-start-color:rgba(191,231,193,.45)!important;color:#E7E5DF!important}'
 'html body.mus #v-mushaf #sheet.sheet.kf.kf.kf.kft .kvs>h3{display:block!important;text-align:center!important;margin:0 0 calc(var(--kfw)*.01)!important;padding:calc(var(--kfw)*.014) 0!important;border:0!important;border-top:1.5px solid #A9CF9A!important;border-bottom:1.5px solid #A9CF9A!important;background:linear-gradient(#F4F9F1,#EAF3E5)!important;color:#2F6E2A!important}'
 'html body.mus #v-mushaf #sheet.sheet.kf.kf.kf.kft.pm-night .kvs>h3{background:#1A2124!important;color:#BFE7C1!important;border-color:rgba(191,231,193,.45)!important}'
 'html body.mus #v-mushaf #sheet.sheet.kf.kf.kf.kft .kvs>.tf>b:first-child{color:#3E8C38!important}'
 'html body.mus #v-mushaf #sheet.sheet.kf.kf.kf.kft.pm-night .kvs>.tf>b:first-child{color:#BFE7C1!important}'
 f'{K}.flip.flip{{margin:0!important;position:absolute!important;filter:brightness(calc(1 - var(--p,0)*.28))}}'
 f'{K}.flip.flip::after{{opacity:1!important;transition:none!important;top:auto!important}}'
 f'{K} .ptop{{top:calc(2px - 22px - var(--kfw)*.082)!important;left:calc(6px - var(--kfw)*.081)!important;right:calc(6px - var(--kfw)*.081)!important;border-radius:14px!important;backdrop-filter:none!important;background:linear-gradient(#F4F9F1,#EAF3E5)!important;border:1.5px solid #B9D8AA!important;box-shadow:0 2px 10px rgba(62,140,56,.15)!important;color:#20331F!important}}'
 f'{K} .ptop .pi{{background:rgba(80,168,72,.13)!important;color:#3E8C38!important;border:0!important;box-shadow:none!important}}'
 f'{K} .ptop .pmeta .bn{{background:#fff!important;color:#2F6E2A!important;border:1.5px solid #A9CF9A!important;box-shadow:none!important}}'
 f'{K}.pm-cream .ptop{{background:linear-gradient(#FBF5E6,#F3EBD3)!important;border-color:#C9DDB5!important}}'
 f'{K}.pm-night .ptop{{background:#121719!important;border-color:rgba(191,231,193,.45)!important;box-shadow:0 2px 10px rgba(0,0,0,.4)!important;color:#E7E5DF!important}}'
 f'{K}.pm-night .ptop .pi{{background:rgba(191,231,193,.12)!important;color:#BFE7C1!important}}'
 f'{K}.pm-night .ptop .pmeta .bn{{background:#1A2124!important;color:#BFE7C1!important;border-color:rgba(191,231,193,.45)!important}}'
 '</style>')
i=h.rindex('</style>')+len('</style>')
h=h[:i]+CSS2+h[i:]

# 3) About
old_about='<p>مصحف المدينة برواية حفص بخطوط مجمع الملك فهد لطباعة المصحف الشريف. التفسير الميسر من مجمع الملك فهد،'
new_about=('<p>نص المصحف بخط مصحف المدينة النبوية برواية حفص عن عاصم، من إصدارات مجمع الملك فهد لطباعة المصحف الشريف. '
 'وإطار الصفحة المزخرف وزخرفة أسماء السور من برنامجَي «مصحف المدينة النبوية للنشر المكتبي» و«مصحف المدينة النبوية للنشر الحاسوبي»، وإطار الوضع الليلي من النسخة الرقمية لمصحف المدينة النبوية للطباعة، وكلها من إصدارات مجمع الملك فهد لطباعة المصحف الشريف المنشورة على موقعه الرسمي (qurancomplex.gov.sa)، '
 'منقولة كما هي دون أي تعديل عليها ولا على النص القرآني، وتُعرض في صفحات المصحف فقط.</p>'
 '<p>وِرد تطبيق مجاني بالكامل: بلا إعلانات، ولا اشتراكات، ولا مشتريات داخل التطبيق، ولا يُستخدم في أي غرض تجاري.</p>'
 '<p>التفسير الميسر من مجمع الملك فهد،')
h=rep(h,old_about,new_about)
h=rep(h,'<p class="credit">Quran fonts provided by Quran Foundation، خطوط المصحف وخط أسماء السور مقدَّمة من Quran Foundation</p>',
        '<p class="credit">Quran fonts provided by Quran Foundation، ملفات خطوط المصحف وخط أسماء السور يقدّمها Quran Foundation</p>')
h=rep(h,'<p class="credit" id="appVer">الإصدار ٤٣٥</p>','<p class="credit" id="appVer">الإصدار ٤٤٦</p>')
open(P+'index.html','w',encoding='utf-8').write(h)

s=open(P+'sw.js',encoding='utf-8').read()
s=rep(s,'// v10:','// v21: إصدار التطبيق ٤٤٦ — «التلاوات الأصلية» (بث مباشر من المصادر، بدون تخزين الصوت)\n// v20: إصدار التطبيق ٤٤٥ — تنظيف: حذف تنسيقات وأكواد غير مستخدمة (بدون أي تغيير في الشكل)\n// v19: إصدار التطبيق ٤٤٤ — رقم الصفحة داخل البيضاوي في أسفل الإطار\n// v18: إصدار التطبيق ٤٤٣ — في وضع التفسير تظهر كل آية وتحتها تفسيرها\n// v17: إصدار التطبيق ٤٤٢ — وضع التفسير بإطار المصحف وزخرفته وألوانه\n// v16: إصدار التطبيق ٤٤١ — صفحة المصحف بالشاشة كاملة، وشريط القراءة يظهر ويختفي باللمس مثل الشريط العلوي\n// v15: إصدار التطبيق ٤٤٠ — الشريط العلوي بألوان الإطار، وتقليب الصفحات بالإطار الجديد\n// v14: إصدار التطبيق ٤٣٩ — صفحة المصحف بعرض الشاشة وارتفاعها كاملين\n// v13: إصدار التطبيق ٤٣٨ — ألوان شريط القراءة متناسقة مع إطار المصحف\n// v12: إصدار التطبيق ٤٣٧ — صفحة المصحف تملأ الشاشة بتكرار وحدة زخرفة الإطار الجانبية كاملةً دون مطّ\n// v11: إصدار التطبيق ٤٣٦ — إطار صفحة المصحف وزخرفة أسماء السور من مجمع الملك فهد (/m/) بيتخزنوا للفتح بدون نت\n// v10:')
s=rep(s,'const V="werd-sw-3",PRE=["/",','const V="werd-sw-14",PRE=["/", "/m/frame.webp", "/m/band.webp", "/m/frame.svg", "/m/band.svg",')
open(P+'sw.js','w',encoding='utf-8').write(s)
print('patched')
