"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import Section from "@/components/Section";
import SubscribeForm from "@/components/SubscribeForm";
import { SceneDawn, SceneSpace, SceneLab, SceneAurora, SceneLaunch } from "@/components/Scenes";

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const RADAR = {
  numero: "001",
  titre: '"Riche de ma vie" — l\'anti-frime qui cartonne',
  resume:
    "Un carrousel photo de petits moments simples, légendé « riche de ma vie parce que… ». Zéro budget, et l'anti-bling est taillé pour la France. La version FR n'est pas encore prise.",
  score: 78,
  axes: [["Vélocité", 17], ["Fraîcheur FR", 15], ["Transposabilité", 18]] as const,
};

const steps = [
  { icon: "🛰️", k: "Phase 1 · Détection", h: "Trendy scrute le monde", p: "USA, Brésil, Corée, UK : signaux officiels et 50 comptes éclaireurs, chaque jour." },
  { icon: "🔬", k: "Phase 2 · Analyse", h: "L'anatomie complète", p: "Hook, durée, son, texte, CTA, hashtags — noté sur 100 par le Trendacy Score." },
  { icon: "🚀", k: "Phase 3 · Action", h: "Le mode d'emploi France", p: "Trois angles adaptés au public FR, un script, les pièges, la fenêtre de tir." },
];

export default function Home() {
  return (
    <main id="top">
      {/* 1 — AUBE */}
      <Section scene={<SceneDawn />} className="text-center">
        <div className="mx-auto max-w-[900px]" style={{ textShadow: "0 2px 24px rgba(36,19,36,.35)" }}>
          <Reveal>
            <span className="eyebrow mb-6 inline-flex rounded-full bg-white/15 px-4 py-2 text-white backdrop-blur">Veille mondiale · Terrain français</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="text-[clamp(2.6rem,7vw,5rem)] font-extrabold text-white">
              Détecte les tendances <span className="text-amber">avant</span> qu&apos;elles arrivent en France.
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-[40em] text-lg text-white/90">
              Trendy parcourt le monde, repère les formats qui explosent à l&apos;étranger, et te livre le mode d&apos;emploi pour les reproduire ici — pendant que la fenêtre est encore ouverte.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <a href="#inscription" className="btn">📡 Recevoir le Radar — gratuit</a>
              <a href="/radar/riche-de-ma-vie" className="btn btn-ghost">Voir un exemple</a>
            </div>
          </Reveal>
          <Reveal delay={0.32}>
            <p className="mono mt-7 flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm text-white/80">
              <span>⚡ <b className="text-white">1 tendance</b> par édition</span>
              <span>🎯 <b className="text-white">Trendacy Score</b> /100</span>
              <span>🔍 <b className="text-white">Track record</b> public</span>
            </p>
          </Reveal>
        </div>
      </Section>

      {/* 2 — ESPACE */}
      <Section id="principe" scene={<SceneSpace />}>
        <div className="w-full">
          <Reveal className="mx-auto mb-12 max-w-[46em] text-center">
            <p className="eyebrow justify-center text-glow">Le principe</p>
            <h2 className="mt-3 text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold text-white">
              Une tendance met des semaines à traverser les frontières.<br />Cette avance, c&apos;est ton arme.
            </h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.k} delay={i * 0.1}>
                <div className="h-full rounded-3xl border border-white/15 bg-white/[.06] p-7 backdrop-blur-sm transition hover:border-glow">
                  <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-glow/40 bg-glow/15 text-2xl">{s.icon}</div>
                  <p className="mono text-xs font-bold uppercase tracking-widest text-amber">{s.k}</p>
                  <h3 className="mt-2 text-xl font-bold text-white">{s.h}</h3>
                  <p className="mt-1 text-white/75">{s.p}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* 3 — LABO / SHOWCASE */}
      <Section id="showcase" scene={<SceneLab />}>
        <div className="grid w-full items-center gap-14 md:grid-cols-[1fr_340px]">
          <Reveal>
            <p className="eyebrow text-glow">Dernier signal · Radar #{RADAR.numero}</p>
            <h2 className="mt-3 text-[clamp(1.7rem,3.5vw,2.5rem)] font-extrabold text-white">{RADAR.titre}</h2>
            <p className="mt-4 max-w-[40em] text-lg text-white/80">{RADAR.resume}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[["0-2 sec", "Le hook", "Ce qui stoppe le pouce."], ["Format", "L'anatomie", "Durée, son, structure."], ["France", "Le mode d'emploi", "3 angles, un script."]].map((a, i) => (
                <Reveal key={a[1]} delay={i * 0.08}>
                  <div className="rounded-2xl border border-white/12 bg-white/[.05] p-4">
                    <p className="mono text-[.66rem] font-bold uppercase tracking-wider text-glow">{a[0]}</p>
                    <h4 className="mt-1 font-display text-base font-bold text-white">{a[1]}</h4>
                    <p className="text-sm text-white/65">{a[2]}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <a href="/radar/riche-de-ma-vie" className="btn mt-8">Lire l&apos;analyse complète</a>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="relative mx-auto w-[300px] rounded-[40px] border-2 border-white/15 p-3.5" style={{ background: "linear-gradient(160deg,#1d1330,#322046)", boxShadow: "0 40px 80px -30px rgba(0,0,0,.7),0 0 30px rgba(47,230,200,.4)" }}>
              <div className="absolute inset-x-0 -top-10 bottom-auto -z-10 h-40 rounded-[60px]" style={{ background: "radial-gradient(circle at 50% 40%,rgba(47,230,200,.4),transparent 70%)" }} />
              <span className="absolute left-1/2 top-[22px] z-10 h-[7px] w-[90px] -translate-x-1/2 rounded-full bg-white/25" />
              <div className="overflow-hidden rounded-[28px] bg-[#FFF4E8] px-4 pb-5 pt-7 text-ink">
                <p className="mono text-[.6rem] font-bold uppercase tracking-widest text-coral-deep">◉ Trendacy Radar #{RADAR.numero}</p>
                <p className="mt-1.5 font-display text-base font-extrabold leading-tight">{RADAR.titre}</p>
                <div className="my-3 flex items-baseline gap-1 rounded-2xl bg-ink px-3.5 py-2.5 text-[#FFF4E8]">
                  <b className="mono text-3xl text-amber">{RADAR.score}</b>
                  <small className="mono opacity-60">/100</small>
                  <span className="mono ml-auto text-[.55rem] uppercase tracking-widest opacity-70">Score</span>
                </div>
                {RADAR.axes.map((ax) => (
                  <div key={ax[0]} className="my-1.5 h-[7px] overflow-hidden rounded-full bg-ink/15">
                    <motion.div
                      className="h-full rounded-full" style={{ background: "linear-gradient(90deg,var(--coral),var(--amber))" }}
                      initial={{ width: 0 }} whileInView={{ width: `${ax[1] * 5}%` }} viewport={{ once: true }}
                      transition={{ duration: 1.1, ease: [0.3, 1, 0.4, 1] }}
                    />
                  </div>
                ))}
                <div className="mt-2 h-2 rounded bg-ink/10" />
                <div className="mt-2 h-2 w-3/5 rounded bg-ink/10" />
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 4 — AURORE / TRACK RECORD */}
      <Section id="track" scene={<SceneAurora />} className="text-center">
        <Reveal className="mx-auto max-w-[46em]">
          <p className="eyebrow justify-center text-glow">Transparence totale</p>
          <h2 className="mt-3 text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold text-white">
            On publie nos prédictions.<br />Et ce qu&apos;elles deviennent.
          </h2>
          <p className="mx-auto mt-4 max-w-[36em] text-lg text-white/80">
            Chaque tendance annoncée est suivie à J+30. Les réussites comme les ratés, datés et publics. Aucun autre service de veille n&apos;assume ça.
          </p>
          <a href="/track-record" className="btn btn-ghost mt-7">🔍 Voir le track record</a>
        </Reveal>
      </Section>

      {/* 5 — LANCEMENT / CTA */}
      <Section id="inscription" scene={<SceneLaunch />}>
        <Reveal className="mx-auto max-w-[640px] text-center">
          <h2 className="text-[clamp(2rem,5vw,3.2rem)] font-extrabold text-white" style={{ textShadow: "0 2px 24px rgba(36,19,36,.4)" }}>
            Deviens pionnier, pas suiveur.
          </h2>
          <p className="mx-auto mt-3 max-w-[34em] text-white/90">
            Le Radar arrive directement dans ta boîte mail. Gratuit pour commencer, sans spam. Créateurs de toutes plateformes bienvenus.
          </p>
          <div className="mt-7 flex justify-center">
            <SubscribeForm ctx="cta" />
          </div>
        </Reveal>
      </Section>
    </main>
  );
}
