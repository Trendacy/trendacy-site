"use client";

import { useRef, useState } from "react";

export default function SubscribeForm({ ctx = "site" }: { ctx?: string }) {
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const ts = useRef(Date.now());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const fd = new FormData(e.currentTarget);
    try {
      const r = await fetch("/api/subscribe", { method: "POST", body: fd });
      const data = await r.json();
      setMsg({ ok: !!data.ok, text: data.message });
      if (data.ok) e.currentTarget.reset();
    } catch {
      setMsg({ ok: false, text: "Erreur réseau. Réessaie dans un instant." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="w-full max-w-[500px]">
      <div className="flex flex-wrap gap-3">
        <input
          type="email" name="email" required placeholder="ton@email.fr" autoComplete="email"
          className="min-w-0 flex-1 rounded-full border-2 border-white/25 bg-white/95 px-5 py-3 text-ink outline-none focus:border-glow"
        />
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        <input type="hidden" name="ts" value={ts.current} />
        <input type="hidden" name="ctx" value={ctx} />
        <button className="btn" disabled={busy}>{busy ? "Envoi…" : "📡 Recevoir le Radar"}</button>
      </div>
      <p className="mt-2 min-h-[1.4em] font-bold" style={{ color: msg ? (msg.ok ? "var(--glow)" : "#FFD0C2") : "transparent" }}>
        {msg?.text || "."}
      </p>
      <p className="text-sm text-white/65">Gratuit. Double confirmation par email. Désinscription en un clic.</p>
    </form>
  );
}
