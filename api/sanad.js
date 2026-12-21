// سَنَد على Vercel: بيستقبل المحادثة من التطبيق ويبعتها لـClaude عن طريق AI Gateway (مصادقة OIDC، من غير مفاتيح في الكود)
const crypto = require("crypto");
const MODEL = process.env.SANAD_MODEL || "google/gemini-2.5-flash";
const MAXU = 10, MAXI = 30, TRYU = 3, TRYI = 10, LIM = { day: "", m: new Map() };
const same = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };
module.exports = async (req, res) => {
  res.setHeader("cache-control", "no-store");
  if (req.method !== "POST") { res.status(405).json({ code: "method" }); return; }
  const pass = process.env.SANAD_PASS, given = String(req.headers["x-sanad-pass"] || "");
  // من غير رمز: تجربة مجانية محدودة. برمز غلط: رفض
  const trial = !given;
  if (!trial && (!pass || !same(given, pass))) { res.status(401).json({ code: "bad_pass" }); return; }
  // حد ١٠ أسئلة في اليوم لكل مستخدم (برقم الجهاز)، و٣٠ لكل عنوان IP (عشان لو أكتر من حد على نفس الشبكة)
  // العدّ بيحصل لما الطلب يكون سؤال جديد بس، مش خطوات البحث في المراجع اللي بعده
  const day = new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10);
  const uid = String(req.headers["x-sanad-uid"] || "").slice(0, 64) || "anon";
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "na";
  const isNew = req.headers["x-sanad-new"] !== "0";
  if (LIM.day !== day) { LIM.day = day; LIM.m = new Map(); }
  const ku = "u:" + uid, ki = "i:" + ip;
  const tu = (trial ? "t" : "") + ku, ti = (trial ? "t" : "") + ki, mu = trial ? TRYU : MAXU, mi = trial ? TRYI : MAXI;
  if (isNew && ((LIM.m.get(tu) || 0) >= mu || (LIM.m.get(ti) || 0) >= mi)) { res.status(429).json({ code: trial ? "trial_done" : "daily_limit" }); return; }
  if (isNew) { LIM.m.set(tu, (LIM.m.get(tu) || 0) + 1); LIM.m.set(ti, (LIM.m.get(ti) || 0) + 1); }
  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch (e) { body = null; } }
  const messages = body && Array.isArray(body.messages) ? body.messages : null;
  const tools = body && Array.isArray(body.tools) ? body.tools.slice(0, 30) : [];
  if (!messages || !messages.length || messages.length > 60 || JSON.stringify(body).length > 400000) { res.status(400).json({ code: "bad_request" }); return; }
  const token = req.headers["x-vercel-oidc-token"] || process.env.VERCEL_OIDC_TOKEN;
  if (!token) { res.status(500).json({ code: "no_oidc" }); return; }
  try {
    const r = await fetch("https://ai-gateway.vercel.sh/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: "Bearer " + token, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: MODEL, max_tokens: 4096, messages, ...(tools.length ? { tools } : {}) }),
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) {
      const t = (d && d.error && (d.error.type || d.error.code)) || "";
      const code = r.status === 402 || /quota|insufficient|budget|funds/i.test(t) ? "budget" : r.status === 429 ? "rate_limited" : "upstream_" + r.status;
      console.error("gateway", r.status, JSON.stringify(d).slice(0, 400));
      res.status(r.status === 402 ? 402 : 502).json({ code }); return;
    }
    res.status(200).json({ content: d.content || [], stop_reason: d.stop_reason, usage: d.usage });
  } catch (e) {
    console.error("sanad", e && e.message);
    res.status(502).json({ code: "upstream" });
  }
};
