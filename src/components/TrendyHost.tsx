"use client";

import { usePathname } from "next/navigation";
import TrendyCompanion, { type Stop } from "./TrendyCompanion";

const ARTICLE: Stop[] = [
  { x: 13, y: 74, pose: "scout", msg: "Bienvenue dans l'analyse. Prends des notes 🔭" },
  { x: 87, y: 76, pose: "point", msg: "La fenêtre se referme vite. Embarque pour la suite 🚀" },
];
const ARCHIVE: Stop[] = [
  { x: 13, y: 74, pose: "wave", msg: "Toutes mes trouvailles sont là 📡" },
  { x: 87, y: 76, pose: "point", msg: "Clique sur une analyse pour la décortiquer 👆" },
];
const TRACK: Stop[] = [
  { x: 13, y: 74, pose: "flag", msg: "Mon journal de mission : les hits ET les ratés 🚩" },
  { x: 87, y: 76, pose: "wave", msg: "La transparence, c'est mon contrat 😏" },
];
const LEGAL: Stop[] = [
  { x: 87, y: 80, pose: "wave", msg: "La paperasse — mais en bonne et due forme 📄" },
];

export default function TrendyHost() {
  const p = usePathname();
  let stops: Stop[] | undefined;
  if (p === "/") stops = undefined;
  else if (p.startsWith("/radar/")) stops = ARTICLE;
  else if (p === "/radar") stops = ARCHIVE;
  else if (p === "/track-record") stops = TRACK;
  else stops = LEGAL;
  return <TrendyCompanion stops={stops} />;
}
