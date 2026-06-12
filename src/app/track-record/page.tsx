import type { Metadata } from "next";
import rows from "@/content/track-record.json";
import { dateFr } from "@/lib/radars";
import PageScene from "@/components/PageScene";
import { SceneAurora } from "@/components/Scenes";

export const metadata: Metadata = {
  title: "Track record — Trendacy",
  description: "Toutes les prédictions du Trendacy Radar, datées, avec leur statut à J+30. Les réussites comme les ratés.",
};

const LABELS: Record<string, string> = { hit: "✓ Confirmée", miss: "✗ Ratée", encours: "◌ En cours" };
const COLORS: Record<string, string> = { hit: "text-glow", miss: "text-coral", encours: "text-amber" };

export default function TrackRecord() {
  const stats = { hit: 0, miss: 0, encours: 0 } as Record<string, number>;
  rows.forEach((r) => { stats[r.statut] = (stats[r.statut] || 0) + 1; });
  const done = stats.hit + stats.miss;
  const taux = done > 0 ? Math.round((stats.hit / done) * 100) : null;

  return (
    <PageScene scene={<SceneAurora />} wide>
      <div className="mb-8 max-w-[46em]">
        <p className="eyebrow text-glow">Transparence totale</p>
        <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.2rem)] font-extrabold text-white">Le track record</h1>
        <p className="mt-3 text-lg text-white/80">Chaque tendance annoncée est listée ici le jour de sa publication, puis son statut est mis à jour à J+30 : confirmée en France, ou ratée. Pas de tri, pas de suppression. C&apos;est notre contrat de confiance.</p>
        {taux !== null && (
          <p className="mt-4"><span className="rounded-full bg-amber px-3.5 py-1.5 text-sm font-bold text-[#5b3a06]">Taux de réussite : {taux}% sur {done} prédictions évaluées</span></p>
        )}
      </div>

      <div className="overflow-x-auto rounded-3xl border border-white/10 bg-[#160a22]/70 backdrop-blur">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="mono text-[.72rem] uppercase tracking-wider text-white/60">
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Tendance annoncée</th>
              <th className="px-4 py-3">Score</th>
              <th className="px-4 py-3">Statut J+30</th>
              <th className="px-4 py-3">Note</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-white/10 align-top">
                <td className="whitespace-nowrap px-4 py-3 text-white/80">{dateFr(r.date)}</td>
                <td className="px-4 py-3">
                  {r.slug ? <a href={`/radar/${r.slug}`} className="text-glow hover:underline">{r.titre}</a> : <span className="text-white/90">{r.titre}</span>}
                </td>
                <td className="px-4 py-3"><span className="rounded-full bg-amber px-2.5 py-1 text-xs font-bold text-[#5b3a06]">{r.score}</span></td>
                <td className={`mono whitespace-nowrap px-4 py-3 font-bold ${COLORS[r.statut] || "text-white"}`}>{LABELS[r.statut] || r.statut}</td>
                <td className="px-4 py-3 text-white/70">{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-8"><a href="/radar" className="text-glow hover:underline">← Voir les analyses</a></p>
    </PageScene>
  );
}
