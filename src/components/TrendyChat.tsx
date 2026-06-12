"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Trendy from "./Trendy";

type Chip = { label: string; intent: string };
type Msg = { from: "trendy" | "user"; text: string; chips?: Chip[] };

const HELLO: Msg = {
  from: "trendy",
  text: "Salut ! 👋 Je suis Trendy, ton éclaireur. Je peux te montrer la tendance du moment, t'expliquer Trendacy ou t'emmener où tu veux. Qu'est-ce qui t'amène ?",
  chips: [
    { label: "🔥 La tendance du moment", intent: "trend" },
    { label: "❓ C'est quoi Trendacy", intent: "what" },
    { label: "🧭 Naviguer", intent: "nav" },
    { label: "📡 M'abonner", intent: "subscribe" },
  ],
};

function go(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  else window.location.href = "/#" + id;
}
function nav(url: string) {
  window.location.href = url;
}

function answer(intent: string): Msg {
  switch (intent) {
    case "trend":
      return { from: "trendy", text: "En ce moment je surveille « Riche de ma vie » 🔥 — un carrousel photo de petits moments simples, légendé « riche de ma vie parce que… ». Ça explose dans le monde anglophone, la version FR n'est pas encore prise. Score Trendacy : 78/100.", chips: [{ label: "📄 Voir l'analyse", intent: "article" }, { label: "📡 Recevoir les prochaines", intent: "subscribe" }] };
    case "what":
      return { from: "trendy", text: "Trendacy détecte les formats qui cartonnent à l'étranger et te donne le mode d'emploi pour les reproduire en France — avant tout le monde. Une tendance décortiquée par édition, avec un score et un plan d'action.", chips: [{ label: "🛰️ Comment ça marche", intent: "go-principe" }, { label: "🔍 Vous êtes fiables ?", intent: "track" }] };
    case "nav":
      return { from: "trendy", text: "Où veux-tu aller ? Je t'y emmène 🛸", chips: [{ label: "🛰️ Le principe", intent: "go-principe" }, { label: "📄 Le Radar", intent: "radar" }, { label: "🔍 Track record", intent: "go-track" }, { label: "📡 M'abonner", intent: "subscribe" }] };
    case "track":
      return { from: "trendy", text: "On publie chaque prédiction, datée, et son résultat à J+30 — réussites comme ratés. Aucun autre service de veille n'assume ça. C'est notre contrat de confiance.", chips: [{ label: "🔍 Voir le track record", intent: "go-track" }] };
    case "price":
      return { from: "trendy", text: "Le Radar est gratuit pour commencer (et sans spam). Une offre Pro viendra plus tard pour le quotidien et l'archive. Tu peux t'abonner gratuitement tout de suite.", chips: [{ label: "📡 M'abonner", intent: "subscribe" }] };
    case "subscribe":
      go("inscription");
      return { from: "trendy", text: "Parfait, embarque 🚀 — je t'ai amené au formulaire. Laisse ton email et je t'envoie la prochaine tendance avant qu'elle soit partout." };
    case "contact":
      return { from: "trendy", text: "Pour un humain : contact@trendacy.fr ✉️. Moi je suis là 24/7 pour le reste !" };
    case "go-principe": go("principe"); return { from: "trendy", text: "C'est par ici 👆 — détection, analyse, action." };
    case "article": nav("/radar/riche-de-ma-vie"); return { from: "trendy", text: "Je t'emmène lire l'analyse complète 📄" };
    case "radar": nav("/radar"); return { from: "trendy", text: "Toutes mes trouvailles, par ici 📡" };
    case "go-showcase": go("showcase"); return { from: "trendy", text: "Voilà la dernière édition 👆" };
    case "go-track": nav("/track-record"); return { from: "trendy", text: "Le journal de mission, drapeaux plantés compris 🚩" };
    default:
      return { from: "trendy", text: "Je débute encore — pour l'instant je réponds surtout à ça 👇 (bientôt je discuterai de tout, librement).", chips: HELLO.chips };
  }
}

function matchText(t: string): string {
  const s = t.toLowerCase();
  if (/(tendance|trend|moment|radar|riche)/.test(s)) return "trend";
  if (/(abonn|inscri|newsletter|email|mail|recevoir)/.test(s)) return "subscribe";
  if (/(prix|tarif|gratuit|co[ûu]t|payer|combien)/.test(s)) return "price";
  if (/(princip|comment|marche|fonctionne)/.test(s)) return "go-principe";
  if (/(track|record|preuve|fiable|confiance|r[ée]sultat)/.test(s)) return "track";
  if (/(contact|humain|support|aide|parler)/.test(s)) return "contact";
  if (/(c'est quoi|qui es|trendacy|sert)/.test(s)) return "what";
  if (/(bonjour|salut|hello|coucou|hey|yo)/.test(s)) return "nav";
  return "fallback";
}

export default function TrendyChat({ open, from, onClose }: { open: boolean; from?: { x: number; y: number }; onClose: () => void }) {
  const [msgs, setMsgs] = useState<Msg[]>([HELLO]);
  const [input, setInput] = useState("");
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [msgs, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  function send(userText: string, intent?: string) {
    const it = intent ?? matchText(userText);
    setMsgs((m) => [...m, { from: "user", text: userText }]);
    setTimeout(() => setMsgs((m) => [...m, answer(it)]), 280);
  }

  // Point de départ du morphing : d'où Trendy a été cliqué → vers le poste de projection (bas-centre)
  const vw = typeof window !== "undefined" ? window.innerWidth : 0;
  const vh = typeof window !== "undefined" ? window.innerHeight : 0;
  const anchorX = vw / 2;
  const anchorCenterY = vh - 94;
  const initX = from ? from.x - anchorX : 0;
  const initY = from ? from.y - anchorCenterY : 40;

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[120]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          {/* Voile sombre cliquable */}
          <motion.button aria-label="Fermer" onClick={onClose} className="absolute inset-0 cursor-default bg-[#0c0614]/72 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />

          {/* HOLOGRAMME projeté */}
          <div className="fixed bottom-[140px] left-1/2 z-10 h-[min(58vh,540px)] w-[min(440px,calc(100vw-1.5rem))] -translate-x-1/2 sm:bottom-[184px]">
          <motion.div
            role="dialog" aria-label="Discuter avec Trendy"
            className="relative flex h-full w-full flex-col overflow-hidden rounded-[26px]"
            style={{
              background: "linear-gradient(165deg,rgba(22,30,48,.96),rgba(16,20,40,.96))",
              border: "1.5px solid rgba(47,230,200,.55)",
              boxShadow: "0 0 0 1px rgba(47,230,200,.15), 0 30px 90px -20px rgba(0,0,0,.8), 0 0 60px -10px rgba(47,230,200,.5)",
            }}
            initial={{ opacity: 0, y: 50, scaleY: 0.25, scaleX: 0.85 }}
            animate={{ opacity: [0, 1, 0.6, 1], y: 0, scaleY: 1, scaleX: 1 }}
            exit={{ opacity: 0, y: 50, scaleY: 0.2, scaleX: 0.8 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.2, 0.9, 0.3, 1], opacity: { times: [0, 0.4, 0.6, 1], delay: 0.12 } }}
          >
            {/* scanlines + flicker hologramme */}
            <div className="pointer-events-none absolute inset-0 z-20 opacity-[.16]" style={{ background: "repeating-linear-gradient(0deg,rgba(47,230,200,.5) 0px,rgba(47,230,200,.5) 1px,transparent 1px,transparent 4px)" }} />
            <motion.div className="pointer-events-none absolute inset-0 z-20 bg-glow/5" animate={{ opacity: [0.03, 0.13, 0.05, 0.1, 0.03] }} transition={{ duration: 4, repeat: Infinity }} />
            {/* ligne de scan qui descend (instabilité de projection) */}
            <motion.div className="pointer-events-none absolute inset-x-0 z-20 h-10" style={{ background: "linear-gradient(to bottom,transparent,rgba(47,230,200,.16),transparent)" }} animate={{ top: ["-12%", "112%"] }} transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }} />
            {/* coins HUD */}
            {["left-2 top-2 border-l-2 border-t-2", "right-2 top-2 border-r-2 border-t-2", "left-2 bottom-2 border-l-2 border-b-2", "right-2 bottom-2 border-r-2 border-b-2"].map((c) => (
              <span key={c} className={`pointer-events-none absolute z-20 h-4 w-4 rounded-[3px] border-glow/70 ${c}`} />
            ))}

            {/* En-tête */}
            <div className="relative z-30 flex items-center gap-3 border-b border-glow/20 px-4 py-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#241324] ring-1 ring-glow/50"><span className="block w-6"><Trendy pose="wave" /></span></span>
              <div className="leading-tight">
                <p className="font-display text-[.98rem] font-extrabold text-white">Trendy</p>
                <p className="mono text-[.6rem] uppercase tracking-[.18em] text-glow">● Projection en direct</p>
              </div>
              <button onClick={onClose} aria-label="Fermer le chat" className="ml-auto grid h-8 w-8 place-items-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white">✕</button>
            </div>

            {/* Messages */}
            <div ref={scroller} className="relative z-30 flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {msgs.map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={m.from === "user" ? "flex justify-end" : "flex justify-start"}>
                  <div className={`max-w-[85%] ${m.from === "user" ? "" : "space-y-2"}`}>
                    <div className={`rounded-2xl px-3.5 py-2.5 text-[.9rem] leading-snug ${m.from === "user" ? "bg-coral text-white" : "border border-glow/25 bg-glow/10 text-white/95"}`}>{m.text}</div>
                    {m.chips && (
                      <div className="flex flex-wrap gap-2">
                        {m.chips.map((c) => (
                          <button key={c.intent + c.label} onClick={() => send(c.label, c.intent)} className="rounded-full border border-glow/45 bg-glow/10 px-3 py-1.5 text-[.8rem] font-semibold text-glow transition hover:bg-glow/25">{c.label}</button>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Saisie */}
            <form onSubmit={(e) => { e.preventDefault(); const v = input.trim(); if (!v) return; send(v); setInput(""); }} className="relative z-30 flex items-center gap-2 border-t border-glow/20 p-3">
              <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Écris à Trendy…" className="min-w-0 flex-1 rounded-full border border-glow/25 bg-white/[.06] px-4 py-2.5 text-sm text-white placeholder-white/40 outline-none focus:border-glow" />
              <button type="submit" aria-label="Envoyer" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-coral text-white transition hover:bg-coral-deep">➤</button>
            </form>
          </motion.div>
          </div>

          {/* FAISCEAU projeté (Trendy → hologramme) */}
          <div className="fixed bottom-[96px] left-1/2 z-10 h-12 w-40 -translate-x-1/2 sm:bottom-[120px] sm:h-16">
          <motion.div
            aria-hidden
            className="h-full w-full"
            style={{ clipPath: "polygon(36% 100%, 64% 100%, 100% 0, 0 0)", transformOrigin: "bottom center", background: "linear-gradient(to top,rgba(47,230,200,.55),rgba(47,230,200,0))" }}
            initial={{ opacity: 0, scaleY: 0 }} animate={{ opacity: [0, 0.95, 0.55], scaleY: 1 }} exit={{ opacity: 0, scaleY: 0 }}
            transition={{ duration: 0.4, delay: 0.18 }}
          >
            <motion.div className="h-full w-full" style={{ background: "linear-gradient(to top,rgba(180,255,241,.6),transparent)" }} animate={{ opacity: [0.3, 0.75, 0.3] }} transition={{ duration: 1.3, repeat: Infinity }} />
          </motion.div>
          </div>

          {/* Flash "bzzt" à l'allumage */}
          <div className="fixed bottom-[70px] left-1/2 z-10 h-24 w-24 -translate-x-1/2 rounded-full">
          <motion.div
            aria-hidden className="h-full w-full rounded-full"
            style={{ background: "radial-gradient(circle,rgba(220,255,250,.95),rgba(47,230,200,.5) 40%,transparent 70%)" }}
            initial={{ opacity: 0, scale: 0.3 }} animate={{ opacity: [0, 1, 0], scale: [0.3, 1.7, 2] }}
            transition={{ duration: 0.55, delay: 0.1, times: [0, 0.35, 1] }}
          />
          </div>

          {/* TRENDY projecteur (la source) — morphe depuis la position du clic */}
          <div className="fixed bottom-5 left-1/2 z-10 w-[96px] -translate-x-1/2 sm:w-[120px]">
            <motion.div
              initial={{ x: initX, y: initY, opacity: 0.6, scale: 0.85 }}
              animate={{ x: 0, y: 0, opacity: 1, scale: [0.85, 1.12, 1] }}
              exit={{ opacity: 0, y: 40, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 180, damping: 18, scale: { duration: 0.6, times: [0, 0.5, 1] } }}
            >
              <div className="absolute left-1/2 top-[58%] -z-10 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow/40 blur-2xl" />
              <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}>
                <Trendy pose="point" intense className="w-full drop-shadow-[0_10px_20px_rgba(0,0,0,.5)]" />
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
