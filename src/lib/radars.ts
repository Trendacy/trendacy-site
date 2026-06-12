import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

export type Radar = {
  file: string;
  numero: string;
  titre: string;
  slug: string;
  date: string;
  plateformes: string;
  niches: string;
  statut: string;
  fenetre: string;
  resume: string;
  scoreTotal: number;
  axes: { label: string; value: number }[];
  bodyHtml: string;
  locked: boolean;
};

const DIR = path.join(process.cwd(), "src", "content", "radars");
const FREE_RECENT = 2;

marked.setOptions({ gfm: true, breaks: false });

function parseFile(file: string): Omit<Radar, "locked"> | null {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const m = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n([\s\S]*)$/);
  if (!m) return null;
  const meta: Record<string, string> = {};
  for (const line of m[1].split(/\r?\n/)) {
    const mm = line.match(/^([a-z_]+)\s*:\s*(.*)$/);
    if (mm) meta[mm[1]] = mm[2].trim();
  }
  const num = (k: string) => parseInt(meta[k] || "0", 10) || 0;
  return {
    file,
    numero: meta.numero || "0",
    titre: meta.titre || "Sans titre",
    slug: meta.slug || file.replace(/\.md$/, "").replace(/^\d{4}-\d{2}-\d{2}-/, ""),
    date: meta.date || "1970-01-01",
    plateformes: meta.plateformes || "",
    niches: meta.niches || "",
    statut: meta.statut || "publique",
    fenetre: meta.fenetre || "",
    resume: meta.resume || "",
    scoreTotal: num("score_total"),
    axes: [
      { label: "Vélocité", value: num("velocite") },
      { label: "Fraîcheur FR", value: num("fraicheur") },
      { label: "Transposabilité", value: num("transposabilite") },
      { label: "Accessibilité", value: num("accessibilite") },
      { label: "Durée de vie", value: num("duree_vie") },
    ],
    bodyHtml: marked.parse(m[2].trim()) as string,
  };
}

export function allRadars(): Radar[] {
  let files: string[] = [];
  try {
    files = fs.readdirSync(DIR).filter((f) => f.endsWith(".md"));
  } catch {
    return [];
  }
  const radars = files
    .map(parseFile)
    .filter((r): r is Omit<Radar, "locked"> => r !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  return radars.map((r, i) => ({
    ...r,
    locked: r.statut === "teaser" || (i >= FREE_RECENT && r.statut !== "publique_permanente"),
  }));
}

export function getRadar(slug: string): Radar | undefined {
  return allRadars().find((r) => r.slug === slug);
}

export function dateFr(iso: string): string {
  const mois = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return `${d.getDate()} ${mois[d.getMonth()]} ${d.getFullYear()}`;
}
