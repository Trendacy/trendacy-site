import type { ReactNode } from "react";

export default function PageScene({ scene, children, wide = false }: { scene: ReactNode; children: ReactNode; wide?: boolean }) {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-10">{scene}</div>
      <main className={`relative mx-auto px-6 pb-28 pt-28 ${wide ? "max-w-[1120px]" : "max-w-[860px]"}`}>{children}</main>
    </>
  );
}
