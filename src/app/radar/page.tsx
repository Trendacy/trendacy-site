import type { Metadata } from "next";
import { allRadars, dateFr } from "@/lib/radars";
import PageScene from "@/components/PageScene";
import { SceneSpace } from "@/components/Scenes";

export const metadata: Metadata = {
  title: "Toutes les analyses — Trendacy Radar",
  description: "L'archive complète du Trendacy Radar : chaque tendance détectée, analysée et scorée.",
};

export default function RadarArchive() {
  const radars = allRadars();
  return (
    <PageScene scene={<SceneSpace />} wide>
      <div className="mb-10 max-w-[46em]">
        <p className="eyebrow text-glow">L&apos;archive du Radar</p>
        <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.2rem)] font-extrabold text-white">Toutes les analyses</h1>
        <p className="mt-3 text-lg text-white/80">Chaque tendance détectée à l&apos;étranger, décortiquée et notée. Les plus récentes sont en lecture libre.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {radars.map((r) => (
          <a key={r.slug} href={`/radar/${r.slug}`} className="group flex flex-col rounded-3xl border border-white/12 bg-[#160a22]/70 p-6 backdrop-blur transition hover:-translate-y-1.5 hover:border-coral">
            <p className="mono text-[.7rem] font-bold uppercase tracking-widest text-glow">Radar #{r.numero} · {dateFr(r.date)}</p>
            <h2 className="mt-2 font-display text-lg font-extrabold text-white group-hover:text-amber">{r.titre}</h2>
            <p className="mt-2 flex-1 text-sm text-white/70">{r.resume}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-amber px-2.5 py-1 text-xs font-bold text-[#5b3a06]">{r.scoreTotal}/100</span>
              {r.plateformes && <span className="rounded-full border border-white/15 px-2.5 py-1 text-xs font-semibold text-white/80">{r.plateformes.split(",")[0]}</span>}
              <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${r.locked ? "bg-white/10 text-white/70" : "bg-glow/15 text-glow"}`}>{r.locked ? "🔒 Abonnés" : "Lecture libre"}</span>
            </div>
          </a>
        ))}
      </div>
    </PageScene>
  );
}
