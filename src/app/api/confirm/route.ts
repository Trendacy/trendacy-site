import { createHmac, timingSafeEqual } from "node:crypto";

export const runtime = "nodejs";

function page(ok: boolean) {
  const body = ok
    ? `<p style="letter-spacing:2px;text-transform:uppercase;color:#19C2A8;font-weight:bold">Inscription confirmée</p>
       <h1>Bienvenue à bord ! 🎉</h1>
       <p>Trendy t'a ajouté à la liste du Radar. La prochaine analyse arrive dans ta boîte mail — pense à vérifier les spams la première fois.</p>
       <p><a class="btn" href="/">Retour à Trendacy</a></p>`
    : `<p style="letter-spacing:2px;text-transform:uppercase;color:#E24B22;font-weight:bold">Signal brouillé</p>
       <h1>Ce lien n'est pas valide</h1>
       <p>Le lien de confirmation est incomplet ou a été modifié. Refais une demande d'inscription, ça prend dix secondes.</p>
       <p><a class="btn" href="/#inscription">Réessayer</a></p>`;
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${ok ? "Bienvenue" : "Lien invalide"} — Trendacy</title>
  <style>body{margin:0;min-height:100vh;display:grid;place-items:center;font-family:system-ui,sans-serif;color:#FFF4E8;text-align:center;padding:24px;background:linear-gradient(180deg,#2A1B3D,#18102A)}
  .card{max-width:520px}h1{font-size:2rem;margin:.3em 0}p{line-height:1.6;color:rgba(255,244,232,.85)}
  .btn{display:inline-block;margin-top:1em;background:#FF6B3D;color:#fff;text-decoration:none;font-weight:800;padding:.9em 1.7em;border-radius:999px}</style>
  </head><body><div class="card">${body}</div></body></html>`;
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const e = url.searchParams.get("e") || "";
  const t = url.searchParams.get("t") || "";
  let email = "";
  try { email = Buffer.from(e, "base64").toString("utf8").trim().toLowerCase(); } catch {}

  const SECRET = process.env.APP_SECRET || "dev-secret-change-me";
  let valid = false;
  if (email && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    const expected = createHmac("sha256", SECRET).update(email).digest("hex");
    valid = expected.length === t.length && timingSafeEqual(Buffer.from(expected), Buffer.from(t));
  }

  let ok = false;
  const KEY = process.env.RESEND_API_KEY;
  const AUD = process.env.RESEND_AUDIENCE_ID;
  if (valid && KEY && AUD) {
    const res = await fetch(`https://api.resend.com/audiences/${encodeURIComponent(AUD)}/contacts`, {
      method: "POST",
      headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ email, unsubscribed: false }),
    }).catch(() => null);
    ok = !!res && (res.ok || res.status === 409 || res.status === 422);
  } else if (valid && !KEY) {
    ok = true; // dev sans Resend : on confirme visuellement
  }

  return new Response(page(ok), { headers: { "Content-Type": "text/html; charset=utf-8" }, status: ok ? 200 : 400 });
}
