"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useMotionTemplate,
  useMotionValueEvent,
} from "framer-motion";
import Trendy, { type Pose } from "./Trendy";
import TrendyChat from "./TrendyChat";

export type Stop = { x: number; y: number; pose: Pose; msg: string };

// Positions volontairement basses et près des bords : Trendy ne couvre plus les titres.
const DEFAULT_STOPS: Stop[] = [
  { x: 13, y: 73, pose: "wave", msg: "J'ai fait le tour du monde cette nuit. Viens voir 👀" },
  { x: 87, y: 74, pose: "scout", msg: "Détection, analyse, action. C'est mon métier 🤖" },
  { x: 88, y: 78, pose: "point", msg: "Ça, c'est une vraie édition. Score 78 🔥" },
  { x: 13, y: 74, pose: "flag", msg: "Je plante un drapeau sur chaque prédiction 🚩" },
  { x: 87, y: 76, pose: "wave", msg: "Allez, embarque. Je t'emmène 🚀" },
];

export default function TrendyCompanion({ stops = DEFAULT_STOPS }: { stops?: Stop[] }) {
  const { scrollYProgress } = useScroll();
  const n = stops.length;
  const ts = stops.map((_, i) => (n === 1 ? 0 : i / (n - 1)));

  const spring = { stiffness: 38, damping: 18, mass: 1.15 };
  const xRaw = useTransform(scrollYProgress, ts, stops.map((s) => s.x));
  const yRaw = useTransform(scrollYProgress, ts, stops.map((s) => s.y));
  const x = useSpring(xRaw, spring);
  const y = useSpring(yRaw, spring);
  const left = useMotionTemplate`${x}vw`;
  const top = useMotionTemplate`${y}vh`;

  const [active, setActive] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [blink, setBlink] = useState(false);
  const [showBubble, setShowBubble] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [from, setFrom] = useState<{ x: number; y: number } | undefined>(undefined);
  const [hintSeen, setHintSeen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const bubbleTimer = useRef<ReturnType<typeof setTimeout>>();

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const idx = Math.min(n - 1, Math.max(0, Math.round(p * (n - 1))));
    setActive((prev) => {
      if (idx !== prev) {
        setShowBubble(true);
        clearTimeout(bubbleTimer.current);
        bubbleTimer.current = setTimeout(() => setShowBubble(false), 3200);
      }
      return idx;
    });
  });
  useEffect(() => {
    bubbleTimer.current = setTimeout(() => setShowBubble(false), 3600);
    return () => clearTimeout(bubbleTimer.current);
  }, []);

  // Yeux qui suivent la souris
  const pupilX = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const pupilY = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height * 0.42);
      const d = Math.hypot(dx, dy) || 1;
      pupilX.set((dx / d) * Math.min(3.4, d / 40));
      pupilY.set((dy / d) * Math.min(3.4, d / 40));
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [pupilX, pupilY]);

  // Clignement aléatoire
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const loop = () => {
      t = setTimeout(() => {
        setBlink(true);
        setTimeout(() => setBlink(false), 180);
        loop();
      }, 2600 + Math.random() * 3400);
    };
    loop();
    return () => clearTimeout(t);
  }, []);

  // Masquer près du footer
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => setHidden(e.isIntersecting)), { threshold: 0.15 });
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  const stop = stops[active];
  const onRight = stop.x > 50;
  const visible = !hidden && !chatOpen;

  function openChat() {
    const el = wrapRef.current;
    if (el) {
      const r = el.getBoundingClientRect();
      setFrom({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
    }
    setChatOpen(true);
    setHintSeen(true);
    setShowBubble(false);
  }

  return (
    <>
      <motion.div
        ref={wrapRef}
        style={{ left, top, position: "fixed", zIndex: 70, transform: "translate(-50%,-50%)", pointerEvents: "none" }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: chatOpen ? 0 : 0.4 }}
        className="w-[96px] sm:w-[116px]"
      >
        <motion.div
          animate={{ y: [0, -13, 0], rotate: [-2.5, 2.5, -2.5] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="relative"
        >
          {/* Bulle : z-30 pour passer DEVANT le robot, ancrée du bon côté, compacte */}
          {showBubble && (
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 8, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="absolute bottom-[96%] z-30 w-max max-w-[190px] rounded-2xl border-2 border-ink bg-[#FFFDF8] px-3 py-2 text-[.82rem] font-semibold leading-snug text-ink shadow-[0_18px_40px_-18px_rgba(36,19,36,.6)]"
              style={onRight ? { right: "4%" } : { left: "4%" }}
            >
              {stop.msg}
              <span className="absolute -bottom-[9px] h-0 w-0 border-[9px] border-transparent border-t-ink" style={onRight ? { right: "20px" } : { left: "20px" }} />
              <span className="absolute -bottom-[6px] h-0 w-0 border-[7px] border-transparent border-t-[#FFFDF8]" style={onRight ? { right: "22px" } : { left: "22px" }} />
            </motion.div>
          )}

          {/* Onde radar (derrière le robot) */}
          <span className="pointer-events-none absolute left-1/2 top-[30%] -ml-[36px] -mt-[36px] h-[72px] w-[72px] animate-ping rounded-full border-2 border-glow/50" />

          {/* Robot cliquable → chat */}
          <button
            type="button"
            onClick={openChat}
            aria-label="Discuter avec Trendy"
            className="relative z-10 block w-full cursor-pointer border-0 bg-transparent p-0 drop-shadow-[0_14px_18px_rgba(20,8,24,.45)]"
            style={{ pointerEvents: "auto", transform: onRight ? "scaleX(-1)" : "none" }}
          >
            <Trendy pose={stop.pose} pupilX={pupilX} pupilY={pupilY} blink={blink} className="w-full" />
          </button>

          {/* Pastille "parle-moi" */}
          {!hintSeen && !chatOpen && (
            <motion.span
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, type: "spring", stiffness: 300, damping: 16 }}
              className="absolute right-0 top-0 z-20 grid h-6 w-6 place-items-center rounded-full bg-coral text-[11px] shadow-lg"
              aria-hidden
            >
              💬
            </motion.span>
          )}
        </motion.div>
      </motion.div>

      <TrendyChat open={chatOpen} from={from} onClose={() => setChatOpen(false)} />
    </>
  );
}
