"use client";

import type { ReactNode } from "react";
import { Reveal, RevealLines } from "@/components/motion/Reveal";

export function PageHeader({
  eyebrow,
  titleLines,
  intro,
  actions,
}: {
  eyebrow: string;
  titleLines: string[];
  intro: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden border-b border-warmwhite/8 bg-charcoal-950 pb-14 pt-32 sm:pb-20 sm:pt-40">
      <span className="grain-overlay" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 h-[32rem] w-[32rem] rounded-full opacity-70 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(207,90,30,0.20) 0%, rgba(207,90,30,0) 68%)",
        }}
      />
      <div className="container-editorial relative">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
        </Reveal>
        <RevealLines
          className="mt-5 text-display-1 text-warmwhite"
          lines={titleLines}
          delay={80}
        />
        <Reveal delay={200}>
          <div className="mt-6 max-w-xl text-[0.98rem] leading-relaxed text-muted">
            {intro}
          </div>
        </Reveal>
        {actions && (
          <Reveal delay={280}>
            <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>
          </Reveal>
        )}
      </div>
    </header>
  );
}
