import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allRadars, getRadar, dateFr } from "@/lib/radars";
import PageScene from "@/components/PageScene";
import RadarScore from "@/components/RadarScore";
import SubscribeForm from "@/components/SubscribeForm";
import { SceneLab } from "@/components/Scenes";

export function generateStaticParams() {
  return allRadars().map((r) => ({ slug: r.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const r = getRadar(params.slug);
  if (!r) return { title: "Analyse introuvable — Trendacy" };
  return { title: `${r.titre} — Trendacy Radar`, description: r.resume };
}

export default function RadarArticle({ params }: { params: { slug: string } }) {
  const r = getRadar(params.slug);
  if (!r) notFound();

  return (
    <PageScene scene={<SceneLab />}>
      <article>
        <p className="eyebrow text-glow">Radar #{r.numero} · {dateFr(r.date)} · Signal détecté</p>
        <h1 className="mt-3 text-[clamp(2rem,5vw,3rem)] font-extrabold text-white">{r.titre}</h1>

        <div className="mt-5 flex flex-wrap gap-2">
          {r.plateformes && <span className="rounded-full border border-white/15 bg-white/[.06] px-3 py-1 text-xs font-semibold text-white/85">{r.plateformes}</span>}
          {r.niches && <span className="rounded-full border border-white/15 bg-white/[.06] px-3 py-1 text-xs font-semibold text-white/85">{r.niches}</span>}
          {r.fenetre && <span className="rounded-full bg-amber px-3 py-1 text-xs font-bold text-[#5b3a06]">Fenêtre : {r.fenetre}</span>}
        </div>

        <div className="mt-7">
          <RadarScore total={r.scoreTotal} axes={r.axes} />
        </div>

        {r.locked ? (
          <div className="mt-8 rounded-3xl border-2 border-dashed border-coral bg-[#160a22]/70 p-8 text-center backdrop-blur">
            <h3 className="font-display text-xl font-extrabold text-white">La suite est réservée aux membres du Radar</h3>
            <p className="mx-auto mt-2 max-w-md text-white/75">Anatomie complète, mode d&apos;emploi France, script de départ et fenêtre de tir : inscris-toi gratuitement pour débloquer les analyses.</p>
            <div className="mt-5 flex justify-center"><SubscribeForm ctx={`article-${r.slug}`} /></div>
          </div>
        ) : (
          <>
            <div className="prose-trendacy mt-8 rounded-3xl border border-white/10 bg-[#160a22]/70 p-6 backdrop-blur sm:p-9" dangerouslySetInnerHTML={{ __html: r.bodyHtml }} />
            <div className="mt-8 rounded-3xl border border-white/10 bg-[#160a22]/70 p-7 text-center backdrop-blur">
              <h3 className="font-display text-xl font-extrabold text-white">Cette analyse t&apos;a donné une longueur d&apos;avance ?</h3>
              <p className="mt-2 text-white/75">La prochaine arrive bientôt. Reçois-la avant que la tendance ne soit partout.</p>
              <div className="mt-5 flex justify-center"><SubscribeForm ctx={`fin-${r.slug}`} /></div>
            </div>
          </>
        )}

        <p className="mt-8 text-center"><a href="/radar" className="text-glow hover:underline">← Toutes les analyses</a></p>
      </article>
    </PageScene>
  );
}
