import { createHmac } from "node:crypto";

export const runtime = "nodejs";

const hits = new Map<string, number[]>();
function rateOk(key: string, max: number, windowMs: number) {
  const now = Date.now();
  const arr = (hits.get(key) || []).filter((t) => t > now - windowMs);
  const ok = arr.length < max;
  if (ok) arr.push(now);
  hits.set(key, arr);
  return ok;
}

function json(ok: boolean, message: string, status = 200) {
  return Response.json({ ok, message }, { status });
}

export async function POST(req: Request) {
  const form = await req.formData().catch(() => null);
  if (!form) return json(false, "Requête invalide.", 400);

  if ((form.get("website") as string)?.length) return json(true, "Merci ! Vérifie ta boîte mail."); // honeypot
  const ts = Number(form.get("ts") || 0);
  if (ts > 0 && Date.now() - ts < 3000) return json(false, "Trop rapide ! Réessaie.", 429);

  const email = String(form.get("email") || "").trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json(false, "Cette adresse email ne semble pas valide.", 422);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!rateOk("ip:" + ip, 6, 600_000) || !rateOk("mail:" + email, 2, 86_400_000))
    return json(false, "Trop de tentatives. Réessaie dans quelques minutes.", 429);

  const KEY = process.env.RESEND_API_KEY;
  const SECRET = process.env.APP_SECRET || "dev-secret-change-me";
  const FROM = process.env.MAIL_FROM || "Trendy de Trendacy <onboarding@resend.dev>";
  const REPLY = process.env.MAIL_REPLY_TO || "maxence.chopin@gmail.com";
  const origin = process.env.SITE_URL || new URL(req.url).origin;

  if (!KEY) return json(false, "Service d'envoi non configuré (RESEND_API_KEY manquante).", 503);

  const token = createHmac("sha256", SECRET).update(email).digest("hex");
  const confirm = `${origin}/api/confirm?e=${encodeURIComponent(Buffer.from(email).toString("base64"))}&t=${token}`;

  const html = `
  <div style="font-family:Verdana,sans-serif;max-width:520px;margin:0 auto;background:#FFF4E8;border-radius:18px;padding:32px;color:#241324">
    <p style="font-size:13px;letter-spacing:2px;text-transform:uppercase;color:#E24B22;font-weight:bold;margin:0 0 12px">◉ Trendacy Radar</p>
    <h1 style="font-size:22px;margin:0 0 16px">Une dernière étape, et Trendy part en mission pour toi 🤖📡</h1>
    <p style="line-height:1.6">Tu viens de demander à recevoir le Radar. Confirme que c'est bien toi :</p>
    <p style="text-align:center;margin:28px 0">
      <a href="${confirm}" style="background:#FF6B3D;color:#fff;text-decoration:none;font-weight:bold;padding:14px 28px;border-radius:999px;display:inline-block">Confirmer mon inscription</a>
    </p>
    <p style="font-size:12px;color:#8a7a70;line-height:1.5">Si tu n'es pas à l'origine de cette demande, ignore cet email : sans clic, aucune inscription.<br>Trendacy · trendacy.fr</p>
  </div>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: FROM, to: [email], reply_to: REPLY, subject: "Confirme ton inscription au Trendacy Radar", html }),
  }).catch(() => null);

  if (res && res.ok) return json(true, "Presque fini ! Ouvre ta boîte mail et clique sur le lien de confirmation. 📬");
  return json(false, "L'envoi a échoué de notre côté. Réessaie dans quelques minutes.", 502);
}
