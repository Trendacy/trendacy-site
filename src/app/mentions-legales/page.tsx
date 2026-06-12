import type { Metadata } from "next";
import PageScene from "@/components/PageScene";
import { SceneSpace } from "@/components/Scenes";

export const metadata: Metadata = {
  title: "Mentions légales — Trendacy",
  description: "Informations légales de l'éditeur du site trendacy.fr.",
};

export default function MentionsLegales() {
  return (
    <PageScene scene={<SceneSpace />}>
      <h1 className="text-[clamp(2rem,5vw,2.8rem)] font-extrabold text-white">Mentions légales</h1>
      <p className="mt-3 text-white/80">Informations légales de l&apos;éditeur du site trendacy.fr, conformément à la loi n° 2004-575 du 21 juin 2004 (LCEN).</p>

      <div className="prose-trendacy mt-7 rounded-3xl border border-white/10 bg-[#160a22]/70 p-6 backdrop-blur sm:p-9">
        <p style={{ background: "rgba(255,178,62,.1)", border: "1px solid rgba(255,178,62,.3)", borderRadius: 12, padding: "12px 16px", fontSize: ".92rem" }}>
          ⚠️ <strong>Avant la première mise en ligne :</strong> renseigne ta <strong>forme juridique</strong> et ton <strong>numéro SIREN</strong> ci-dessous (les deux seuls éléments laissés en [crochet]). Le SIREN devient obligatoire dès le premier euro encaissé (lancement de Trendacy Pro). Crée aussi l&apos;adresse <strong>contact@trendacy.fr</strong>.
        </p>
        <h2>Éditeur du site</h2>
        <p>Le site <strong>trendacy.fr</strong> est édité par <strong>Maxence Chopin</strong>, [forme juridique : entrepreneur individuel / micro-entreprise], immatriculé sous le numéro SIREN [XXX XXX XXX], domicilié à Maing (59233), France.<br />Directeur de la publication : Maxence Chopin.<br />Contact : contact@trendacy.fr</p>
        <h2>Hébergement</h2>
        <p>Le site est hébergé par <strong>Vercel Inc.</strong>, 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis — vercel.com.</p>
        <h2>Propriété intellectuelle</h2>
        <p>L&apos;ensemble des contenus du site (textes, analyses, méthodologie Trendacy Score™, mascotte Trendy, éléments graphiques) est protégé par le droit d&apos;auteur. Toute reproduction sans autorisation écrite préalable est interdite.</p>
        <h2>Responsabilité</h2>
        <p>Les analyses publiées constituent des avis éditoriaux fondés sur des observations de contenus publics. Elles sont fournies à titre informatif et ne garantissent aucun résultat d&apos;audience ni de revenus.</p>
        <h2>Contact</h2>
        <p>Pour toute question : contact@trendacy.fr</p>
      </div>
    </PageScene>
  );
}
