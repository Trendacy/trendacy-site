export default function Footer() {
  return (
    <footer className="relative z-10 bg-[#1a0f24] px-6 pb-8 pt-14 text-white/85">
      <div className="mx-auto grid max-w-[1120px] gap-8 sm:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="font-display text-lg font-extrabold text-white">Trendacy</p>
          <p className="text-sm text-white/65">Les tendances qui explosent à l&apos;étranger, décodées pour la France avant tout le monde.</p>
        </div>
        <nav className="grid content-start gap-2 text-sm">
          <a href="/radar" className="hover:text-amber">Le Radar</a>
          <a href="/track-record" className="hover:text-amber">Track record</a>
          <a href="/#inscription" className="hover:text-amber">S&apos;abonner</a>
        </nav>
        <nav className="grid content-start gap-2 text-sm">
          <a href="/mentions-legales" className="hover:text-amber">Mentions légales</a>
          <a href="/politique-confidentialite" className="hover:text-amber">Confidentialité</a>
          <a href="https://maxlinestudio.fr" className="text-glow hover:underline">MaxlineStudio</a>
        </nav>
      </div>
      <p className="mx-auto mt-10 max-w-[1120px] text-xs text-white/45">© {new Date().getFullYear()} Trendacy — Fait à Maing, dans le Nord. 🤖📡</p>
    </footer>
  );
}
