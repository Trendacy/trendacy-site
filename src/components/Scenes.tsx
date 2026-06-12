/* Décors animés (biomes) — SVG/CSS purs, sans hooks (compatibles SSR). */

function field(count: number, seed: number) {
  let s = seed;
  const rnd = () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
  return Array.from({ length: count }, () => ({
    left: +(rnd() * 100).toFixed(2),
    top: +(rnd() * 100).toFixed(2),
    size: +(rnd() * 2.2 + 1).toFixed(2),
    delay: +(rnd() * 3).toFixed(2),
  }));
}

function Stars({ count, seed, area = "top" }: { count: number; seed: number; area?: "top" | "all" }) {
  return (
    <>
      {field(count, seed).map((st, i) => (
        <span
          key={i}
          className="twinkle absolute rounded-full bg-white"
          style={{
            left: `${st.left}%`,
            top: area === "top" ? `${st.top * 0.6}%` : `${st.top}%`,
            width: st.size,
            height: st.size,
            animationDelay: `${st.delay}s`,
          }}
        />
      ))}
    </>
  );
}

/* 1 — AUBE (hero) : lever de soleil, on s'élève vers l'espace */
export function SceneDawn() {
  return (
    <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,#FFC24A 0%,#FF8A3D 24%,#E24B6A 50%,#7A2E6A 76%,#2A1B3D 100%)" }}>
      <Stars count={26} seed={7} />
      <div className="absolute left-1/2 top-[58%] h-[460px] w-[460px] -translate-x-1/2 rounded-full" style={{ background: "radial-gradient(circle,#FFE8A3 0%,rgba(255,180,80,.5) 35%,transparent 70%)" }} />
      <div className="float-slow absolute left-[12%] top-[30%] h-3 w-3 rounded-full bg-white/80" />
      <div className="float-med absolute right-[18%] top-[22%] h-2 w-2 rounded-full bg-white/70" />
      {/* nuages qui dérivent */}
      <svg className="drift absolute top-[26%]" width="200" height="48" style={{ opacity: 0.7 }}>
        <ellipse cx="60" cy="30" rx="60" ry="16" fill="#FFD9A8" />
        <ellipse cx="120" cy="24" rx="46" ry="14" fill="#FFE3BE" />
      </svg>
      <svg className="drift absolute top-[40%]" width="160" height="40" style={{ opacity: 0.5, animationDelay: "10s" }}>
        <ellipse cx="50" cy="24" rx="50" ry="13" fill="#FFD0B0" />
      </svg>
      {/* collines parallax */}
      <svg viewBox="0 0 1440 300" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full" style={{ height: "32%" }}>
        <path d="M0 180 Q360 80 720 150 T1440 130 V300 H0 Z" fill="#5A2A6E" opacity=".55" />
        <path d="M0 230 Q420 150 860 210 T1440 200 V300 H0 Z" fill="#3A1E5C" opacity=".8" />
      </svg>
    </div>
  );
}

/* 2 — ESPACE (principe) : Terre + balayage radar + satellites */
export function SceneSpace() {
  return (
    <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,#2A1B3D 0%,#1E1433 55%,#18102A 100%)" }}>
      <div className="absolute inset-0" style={{ background: "radial-gradient(700px 460px at 80% 12%,rgba(255,148,37,.28),transparent 60%),radial-gradient(620px 520px at 12% 110%,rgba(47,230,200,.22),transparent 60%)" }} />
      <Stars count={60} seed={21} area="all" />
      {/* Terre */}
      <div className="absolute -bottom-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2">
        <div className="absolute inset-0 rounded-full" style={{ background: "radial-gradient(circle at 38% 32%,#5FE0FF 0%,#2F8FD8 40%,#1B4E8A 75%,#10325E 100%)", boxShadow: "0 0 80px rgba(47,230,200,.35)" }} />
        <svg className="sweep absolute inset-0" viewBox="0 0 520 520">
          <defs>
            <linearGradient id="sw" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(47,230,200,0)" />
              <stop offset="100%" stopColor="rgba(47,230,200,.5)" />
            </linearGradient>
          </defs>
          <path d="M260 260 L260 0 A260 260 0 0 1 480 150 Z" fill="url(#sw)" />
        </svg>
      </div>
      {/* satellites en orbite */}
      <svg className="spin-slow absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" width="780" height="780" style={{ opacity: 0.4 }}>
        <ellipse cx="390" cy="390" rx="360" ry="150" fill="none" stroke="#FFB23E" strokeWidth="1.5" strokeDasharray="3 8" />
      </svg>
    </div>
  );
}

/* 3 — LABO / SALLE DE CONTRÔLE (showcase) : hologrammes + grille perspective */
export function SceneLab() {
  return (
    <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,#18102A 0%,#10243A 50%,#0C3A3A 100%)" }}>
      <div className="absolute inset-0" style={{ background: "radial-gradient(620px 420px at 70% 30%,rgba(47,230,200,.22),transparent 60%),radial-gradient(520px 420px at 18% 80%,rgba(77,168,255,.18),transparent 60%)" }} />
      <Stars count={28} seed={42} area="all" />
      {/* grille perspective (sol) */}
      <svg viewBox="0 0 1440 360" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full" style={{ height: "46%", opacity: 0.5 }}>
        {Array.from({ length: 11 }).map((_, i) => (
          <line key={`v${i}`} x1={720} y1={0} x2={i * 144} y2={360} stroke="#2FE6C8" strokeWidth="1" opacity="0.4" />
        ))}
        {Array.from({ length: 7 }).map((_, i) => (
          <line key={`h${i}`} x1={0} y1={120 + i * 40 + i * i * 4} x2={1440} y2={120 + i * 40 + i * i * 4} stroke="#2FE6C8" strokeWidth="1" opacity="0.35" />
        ))}
      </svg>
      {/* anneaux holographiques */}
      <svg className="spin-med absolute right-[12%] top-[24%]" width="180" height="180" style={{ opacity: 0.6 }}>
        <circle cx="90" cy="90" r="70" fill="none" stroke="#2FE6C8" strokeWidth="2" strokeDasharray="6 10" />
        <circle cx="90" cy="90" r="44" fill="none" stroke="#4DA8FF" strokeWidth="2" strokeDasharray="4 8" />
      </svg>
      <div className="rise absolute left-[20%] bottom-0 h-2 w-2 rounded-full bg-glow" />
      <div className="rise absolute left-[70%] bottom-0 h-2 w-2 rounded-full bg-sky" style={{ animationDelay: "3s" }} />
    </div>
  );
}

/* 4 — AURORE (track record) : rubans d'aurore + drapeaux plantés */
export function SceneAurora() {
  return (
    <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,#0C3A3A 0%,#10243A 42%,#241A47 100%)" }}>
      <Stars count={50} seed={63} area="all" />
      <svg className="absolute left-0 top-0 w-full" viewBox="0 0 1440 400" preserveAspectRatio="none" style={{ height: "60%" }}>
        <path className="float-slow" d="M0 140 Q360 40 720 120 T1440 90 V200 Q1080 130 720 180 T0 210 Z" fill="rgba(47,230,200,.28)" />
        <path className="float-med" d="M0 200 Q420 110 840 180 T1440 160 V250 Q1000 200 600 240 T0 270 Z" fill="rgba(123,201,80,.22)" />
        <path className="float-slow" d="M0 100 Q500 30 900 90 T1440 70 V150 Q900 110 500 150 T0 170 Z" fill="rgba(123,80,201,.2)" />
      </svg>
      {/* sol + drapeaux */}
      <svg viewBox="0 0 1440 220" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full" style={{ height: "30%" }}>
        <path d="M0 90 Q360 40 720 70 T1440 60 V220 H0 Z" fill="#1B1438" />
        <g stroke="#2FE6C8" strokeWidth="3">
          <line x1="300" y1="70" x2="300" y2="30" /><line x1="700" y1="62" x2="700" y2="22" /><line x1="1050" y1="64" x2="1050" y2="26" />
        </g>
        <path d="M302 30 L334 38 L302 48 Z" fill="#2FE6C8" /><path d="M702 22 L734 30 L702 40 Z" fill="#FFB23E" /><path d="M1052 26 L1084 34 L1052 44 Z" fill="#FF6B3D" />
      </svg>
    </div>
  );
}

/* 5 — LANCEMENT (cta) : retour au chaud, portail/étincelles qui montent */
export function SceneLaunch() {
  return (
    <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,#241A47 0%,#7A2E6A 38%,#E24B6A 70%,#FF8A3D 100%)" }}>
      <Stars count={22} seed={84} />
      <div className="absolute left-1/2 top-[40%] h-[420px] w-[420px] -translate-x-1/2 rounded-full" style={{ background: "radial-gradient(circle,rgba(255,226,163,.55) 0%,rgba(255,107,61,.35) 40%,transparent 70%)" }} />
      {field(16, 99).map((p, i) => (
        <span key={i} className="rise absolute h-1.5 w-1.5 rounded-full bg-amber" style={{ left: `${p.left}%`, bottom: 0, animationDelay: `${p.delay * 3}s` }} />
      ))}
    </div>
  );
}
