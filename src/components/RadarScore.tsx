"use client";

import { motion } from "framer-motion";

export default function RadarScore({ total, axes }: { total: number; axes: { label: string; value: number }[] }) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 p-6 sm:p-7" style={{ background: "linear-gradient(160deg,rgba(58,33,71,.85),rgba(24,16,42,.9))" }}>
      <div className="mb-4 flex items-baseline gap-1.5">
        <span className="mono text-4xl font-bold text-amber">{total}</span>
        <span className="mono text-white/50">/100</span>
        <span className="mono ml-auto text-[.7rem] uppercase tracking-[.16em] text-glow">Trendacy Score</span>
      </div>
      <div className="space-y-2.5">
        {axes.map((a, i) => (
          <div key={a.label} className="grid grid-cols-[8.5em_1fr_2.6em] items-center gap-3 sm:grid-cols-[9.5em_1fr_2.6em]">
            <span className="text-[.85rem] font-semibold text-white/90">{a.label}</span>
            <span className="h-2 overflow-hidden rounded-full bg-white/15">
              <motion.span
                className="block h-full rounded-full"
                style={{ background: "linear-gradient(90deg,var(--coral),var(--amber))" }}
                initial={{ width: 0 }}
                whileInView={{ width: `${Math.max(0, Math.min(100, a.value * 5))}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: i * 0.08, ease: [0.3, 1, 0.4, 1] }}
              />
            </span>
            <span className="mono text-right text-[.8rem] text-white/70">{a.value}/20</span>
          </div>
        ))}
      </div>
    </div>
  );
}
