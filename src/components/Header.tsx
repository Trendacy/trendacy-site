"use client";

import { useEffect, useState } from "react";
import Trendy from "./Trendy";

export default function Header() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-[90] transition-colors duration-300 ${
        solid ? "bg-[#1a0f24]/80 backdrop-blur-md border-b border-white/10" : ""
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-[1120px] items-center justify-between px-6">
        <a href="/" className="flex items-center gap-2 font-display text-xl font-extrabold text-white">
          <span className="block h-9 w-9"><Trendy pose="wave" /></span>
          Trendacy
        </a>
        <div className="flex items-center gap-6 text-sm font-semibold text-white/90">
          <a href="/#principe" className="hidden hover:text-amber sm:block">Le principe</a>
          <a href="/radar" className="hidden hover:text-amber sm:block">Le Radar</a>
          <a href="/track-record" className="hidden hover:text-amber sm:block">Track record</a>
          <a href="/#inscription" className="btn !px-5 !py-2 !text-sm">S&apos;abonner</a>
        </div>
      </nav>
    </header>
  );
}
