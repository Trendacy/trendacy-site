import type { ReactNode } from "react";

export default function Section({
  id,
  scene,
  children,
  className = "",
  min = true,
}: {
  id?: string;
  scene: ReactNode;
  children: ReactNode;
  className?: string;
  min?: boolean;
}) {
  return (
    <section
      id={id}
      className={`relative isolate overflow-hidden ${min ? "min-h-[100svh]" : ""} flex items-center ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 -z-10">{scene}</div>
      <div className="mx-auto w-full max-w-[1120px] px-6 py-24">{children}</div>
    </section>
  );
}
