# وِرد: يضيف «التلاوات الأصلية» (بث مباشر من المصادر). الاستخدام: python3 -I patch_lsn.py <index.html> [preview|prod] [ids المؤكدة بفاصلة]
import sys,json
P=sys.argv[1];MODE=sys.argv[2] if len(sys.argv)>2 else "preview";OKS=[x for x in (sys.argv[3] if len(sys.argv)>3 else "").split(",") if x]
D=__file__.rsplit("/",1)[0]
h=open(P,encoding="utf-8").read();js=open(D+"/lsn.js",encoding="utf-8").read()
js=js.replace("/*LSN_OK*/[]",json.dumps(OKS)).replace("/*LSN_ALL*/true","true" if MODE=="preview" else "false")
def one(a,b):
    global h
    assert h.count(a)==1,(a[:60],h.count(a));h=h.replace(a,b)
CSS="""<style id="lsnCss">
#lsn{position:fixed;inset:0;z-index:2100;background:var(--surface);color:var(--ink);display:flex;flex-direction:column;font-family:var(--display),system-ui,sans-serif}
#lsn[hidden]{display:none}
body.lsnon{overflow:hidden}
#lsn .lsh{display:flex;align-items:center;gap:10px;padding:calc(12px + env(safe-area-inset-top,0px)) 14px 12px;background:var(--hero);color:var(--on-hero)}
#lsn .lsh b{display:block;font-size:18px}#lsn .lsh small{display:block;font-size:12px;opacity:.85;margin-top:2px}
#lsn .lsx{width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:inherit;font-size:26px;line-height:1;cursor:pointer;transform:scaleX(-1)}
#lsn .lsb{flex:1;overflow:auto;padding:12px 14px 16px;-webkit-overflow-scrolling:touch}
#lsn .lsrow{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px;scrollbar-width:none}#lsn .lsrow::-webkit-scrollbar{display:none}
#lsn .lsc,#lsn .lsm{flex:none;border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:999px;padding:8px 14px;font:inherit;font-size:14px;font-weight:600;cursor:pointer;white-space:nowrap}
#lsn .lsc.on{background:var(--accent);border-color:var(--accent);color:#fff}
#lsn .lsmr{margin-top:8px}#lsn .lsm{border-radius:10px;font-size:13px;padding:7px 12px}
#lsn .lsm.on{background:var(--accent-soft);border-color:var(--accent);color:var(--accent)}
#lsn .lssrc{margin:8px 2px 10px;font-size:12px;color:var(--muted)}
#lsn .lsbad{display:inline-block;margin-inline-start:6px;padding:1px 8px;border-radius:999px;background:var(--gold-soft);color:var(--gold);font-weight:700}
#lsn .lsw{border:1px solid var(--line);border-radius:14px;padding:10px;margin-bottom:12px;background:var(--c-ts)}
#lsn .lswh{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;margin-bottom:6px}#lsn .lswh b{font-size:15px;color:var(--c-t)}#lsn .lswh small{color:var(--muted);font-size:12px;flex:1}
#lsn .lswp{border:0;border-radius:10px;background:var(--c-t);color:#fff;font:inherit;font-size:13px;font-weight:700;padding:7px 12px;cursor:pointer}
#lsn .lsf{width:100%;box-sizing:border-box;border:1px solid var(--line);border-radius:12px;padding:10px 12px;font:inherit;font-size:14px;background:var(--surface);color:var(--ink);margin-bottom:8px}
#lsn .lsr{display:flex;align-items:center;gap:10px;width:100%;border:0;border-bottom:1px solid var(--line);background:none;color:var(--ink);font:inherit;font-size:15px;padding:10px 4px;cursor:pointer;text-align:start}
#lsn .lsw .lsr:last-child{border-bottom:0}
#lsn .lsr i{font-style:normal;min-width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:var(--accent-soft);color:var(--accent);font-size:12px;font-weight:700}
#lsn .lsr.on{color:var(--accent);font-weight:700}#lsn .lsr.on i{background:var(--accent);color:#fff}
#lsn .lsp{border-top:1px solid var(--line);padding:10px 14px calc(10px + env(safe-area-inset-bottom,0px));background:var(--surface);box-shadow:0 -6px 18px rgba(0,0,0,.06)}
#lsn .lspt{display:flex;align-items:center;justify-content:space-between;gap:10px}#lsn .lspt b{display:block;font-size:15px}#lsn .lspt small{display:block;font-size:12px;color:var(--muted)}#lsn #lsnT{font-size:12px;color:var(--muted);white-space:nowrap}
#lsn input[type=range]{width:100%;accent-color:var(--accent);margin:8px 0 4px;direction:rtl}
#lsn .lspc svg{transform:scaleX(-1)}
#lsn .lspc{display:flex;justify-content:center;align-items:center;gap:26px}
#lsn .lspc button{border:0;background:none;color:var(--accent);cursor:pointer;width:44px;height:44px;display:grid;place-items:center;border-radius:50%}
#lsn .lspc .lspp{width:56px;height:56px;background:var(--accent);color:#fff}
html.dk #lsn .lsw{background:var(--accent-soft)}html.dk #lsn .lswh b{color:#C9B6EA}html.dk #lsn .lsbad{background:#3A3020;color:#E3C27A}
#lsnRc .rcsel{display:flex;align-items:center;gap:10px}#lsnRc .lsrcp{flex:none;color:var(--c-t)}#lsnRc .rcsec{margin-top:10px}
#lsn .lsi{margin:6px 0 0;font-size:12px;color:var(--gold);text-align:center}
</style>"""
one("</head>",CSS+"</head>")
one("</body>","<script>"+js+"</script></body>")
# صف في الإعدادات تحت «القرّاء والتلاوة»
k=h.index("<b>القرّاء والتلاوة</b>");e=h.index("</button>",k)+len("</button>")
h=h[:e]+'<button class="shrow" data-lsn="1" data-ic="reci" style="--c:#7656A6"><i class="shic" aria-hidden="true"></i><span class="sht"><b>التلاوات الأصلية</b><small>المنشاوي والحصري وعبد الباسط ومصطفى إسماعيل والبنا</small></span><em class="shv"></em><i class="shch" aria-hidden="true">‹</i></button>'+h[e:]
# زر في بطاقة «التلاوة» بورد اليوم: يفتح سور جزء اليوم
one('${extra||""}</div>`;const bar=','${t.rng&&/,ورد التلاوة$/.test(t.rng)?`<button class="ab" data-lsn="${t.rng}">${ICON.play(15)}تلاوة أصلية</button>`:""}${extra||""}</div>`;const bar=')
# النسبة في «عن التطبيق»
one("وتوقيت آيات تلاوة المنشاوي في نسخة Claude من Quran.com.</p>","وتوقيت آيات تلاوة المنشاوي في نسخة Claude من Quran.com.</p><p>«التلاوات الأصلية» تُشغَّل بالبث المباشر من مصادرها العامة دون أي نسخة على خوادم وِرد: QuranicAudio (Quran.com)، وmp3quran، وIslamic Network (AlQuran Cloud)، وأرشيف الإنترنت (archive.org).</p>")
open(P,"w",encoding="utf-8").write(h);print("lsn patched",MODE,OKS)
