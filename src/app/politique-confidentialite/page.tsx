import type { Metadata } from "next";
import PageScene from "@/components/PageScene";
import { SceneSpace } from "@/components/Scenes";

export const metadata: Metadata = {
  title: "Politique de confidentialité — Trendacy",
  description: "Comment Trendacy collecte, utilise et protège tes données personnelles (RGPD).",
};

export default function Confidentialite() {
  return (
    <PageScene scene={<SceneSpace />}>
      <h1 className="text-[clamp(2rem,5vw,2.8rem)] font-extrabold text-white">Politique de confidentialité</h1>
      <p className="mt-3 text-white/80">Comment Trendacy collecte, utilise et protège tes données personnelles, conformément au RGPD.</p>

      <div className="prose-trendacy mt-7 rounded-3xl border border-white/10 bg-[#160a22]/70 p-6 backdrop-blur sm:p-9">
        <h2>Responsable du traitement</h2>
        <p>Le responsable du traitement est Maxence Chopin, éditeur du site trendacy.fr (voir les <a href="/mentions-legales">mentions légales</a>). Contact : contact@trendacy.fr</p>
        <h2>Données collectées</h2>
        <p>Lors de l&apos;inscription au Trendacy Radar, nous collectons uniquement votre <strong>adresse email</strong>, sur la base de votre <strong>consentement explicite</strong> (double confirmation par email). Si vous nous répondez pour indiquer votre niche, cette information est conservée pour personnaliser nos analyses.</p>
        <h2>Finalité</h2>
        <p>Votre adresse sert exclusivement à l&apos;envoi des éditions du Radar et des informations liées au service Trendacy. Elle n&apos;est ni vendue, ni louée, ni partagée à des fins publicitaires.</p>
        <h2>Sous-traitants</h2>
        <p>L&apos;envoi des emails et l&apos;hébergement de la liste de contacts sont assurés par <strong>Resend</strong> (Resend, Inc. — resend.com). L&apos;hébergement du site est assuré par <strong>Vercel Inc.</strong> Ces prestataires agissent comme sous-traitants au sens du RGPD.</p>
        <h2>Durée de conservation</h2>
        <p>Votre adresse est conservée tant que vous êtes inscrit. Chaque email contient un lien de désinscription : la désinscription retire votre adresse des envois immédiatement.</p>
        <h2>Vos droits</h2>
        <p>Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de rectification, de suppression, de limitation et d&apos;opposition. Pour les exercer : <strong>contact@trendacy.fr</strong>. Vous pouvez également saisir la CNIL (cnil.fr).</p>
        <h2>Cookies</h2>
        <p>Le site n&apos;utilise aucun cookie de suivi publicitaire. Seuls des éléments techniques strictement nécessaires (et le stockage local lié au fonctionnement du site) peuvent être utilisés.</p>
      </div>
    </PageScene>
  );
}
