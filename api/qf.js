// وسيط Quran Foundation: بياخد توكن بمفاتيح السيرفر (QF_CLIENT_ID / QF_CLIENT_SECRET) ويجيب بيانات التلاوة
// المفاتيح عمرها ما بتوصل للموبايل. المسموح: بيانات التلاوة والقرّاء بس.
const ENVS = [
  { tok: "https://oauth2.quran.foundation/oauth2/token", api: "https://apis.quran.foundation/content/api/v4", n: "prod" },
  { tok: "https://prelive-oauth2.quran.foundation/oauth2/token", api: "https://apis-prelive.quran.foundation/content/api/v4", n: "prelive" }
];
const ALLOW = /^\/(resources\/recitations|resources\/chapter_reciters|recitations\/\d+\/by_(page|chapter|ayah)\/[\d:]+|chapter_recitations\/\d+(\/\d+)?|audio\/reciters\/\d+\/timestamp)(\?[\w=&%:,.-]*)?$/;
let TOK = null; // {t, exp, env}
async function token() {
  if (TOK && TOK.exp > Date.now() + 30000) return TOK;
  const id = String(process.env.QF_CLIENT_ID || "").trim(), sec = String(process.env.QF_CLIENT_SECRET || "").trim();
  if (!id || !sec) throw Object.assign(new Error("no_keys"), { code: "no_keys" });
  const auth = "Basic " + Buffer.from(id + ":" + sec).toString("base64");
  let last = "";
  for (const e of TOK && TOK.env ? [TOK.env] : ENVS) {
    for (const [scope, how] of [["content.audio.read content.metadata.read content.quran.read", "basic"], ["content.audio.read", "basic"], ["content", "basic"], ["content.audio.read", "post"], ["content", "post"]]) {
      const body = "grant_type=client_credentials&scope=" + encodeURIComponent(scope) + (how === "post" ? "&client_id=" + encodeURIComponent(id) + "&client_secret=" + encodeURIComponent(sec) : "");
      const hd = { "content-type": "application/x-www-form-urlencoded" }; if (how === "basic") hd.authorization = auth;
      const r = await fetch(e.tok, { method: "POST", headers: hd, body });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.access_token) { TOK = { t: j.access_token, exp: Date.now() + (j.expires_in || 3000) * 1000, env: e }; return TOK; }
      last += (last ? " | " : "") + e.n + ":" + how + ":" + scope.split(" ")[0] + ":" + r.status + ":" + (j.error || "");
    }
  }
  throw Object.assign(new Error("token " + last), { code: "token", detail: last + " | idlen:" + id.length + " seclen:" + sec.length });
}
module.exports = async (req, res) => {
  const p = String(req.query.p || "");
  if (!ALLOW.test(p)) { res.status(400).json({ code: "bad_path" }); return; }
  try {
    let k = await token();
    let r = await fetch(k.env.api + p, { headers: { "x-auth-token": k.t, "x-client-id": process.env.QF_CLIENT_ID, accept: "application/json" } });
    if (r.status === 401) { TOK = null; k = await token(); r = await fetch(k.env.api + p, { headers: { "x-auth-token": k.t, "x-client-id": process.env.QF_CLIENT_ID, accept: "application/json" } }); }
    const txt = await r.text();
    // بيانات التلاوة بتتخزن على الـCDN أسبوع بالكتير (حسب شروط Quran Foundation)
    res.setHeader("cache-control", r.ok ? "public, s-maxage=86400, max-age=3600" : "no-store");
    res.setHeader("x-qf-env", k.env.n);
    res.status(r.status).setHeader("content-type", "application/json; charset=utf-8");
    res.send(txt);
  } catch (e) {
    res.setHeader("cache-control", "no-store");
    res.status(502).json({ code: e.code || "err", detail: e.detail || "" });
  }
};
