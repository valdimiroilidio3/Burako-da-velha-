"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { Overlay } from "@/components/ui/Overlay";
import { Reveal } from "@/components/motion/Reveal";

export interface GalleryShot {
  id: string;
  src: string;
  /** true quando é ilustração provisória da marca. */
  placeholder: boolean;
  caption: string;
  /** Crédito/contexto da imagem. */
  kicker: string;
}

interface GalleryProps {
  shots: GalleryShot[];
  id?: string;
}

export function Gallery({ shots, id }: GalleryProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [active, setActivity] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);

  const scrollTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      const clamped = Math.max(0, Math.min(shots.length - 1, index));
      const child = track.children[clamped] as HTMLElement | undefined;
      if (child) {
        track.scrollTo({
          left: child.offsetLeft - track.offsetLeft,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
        });
      }
    },
    [shots.length]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const max = track.scrollWidth - track.clientWidth;
        setProgress(max > 0 ? track.scrollLeft / max : 0);
        const center = track.scrollLeft + track.clientWidth / 2;
        let best = 0;
        let bestDist = Infinity;
        Array.from(track.children).forEach((c, i) => {
          const el = c as HTMLElement;
          const mid = el.offsetLeft - track.offsetLeft + el.offsetWidth / 2;
          const d = Math.abs(mid - center);
          if (d < bestDist) {
            bestDist = d;
            best = i;
          }
        });
        setActivity((prev) => (prev === null ? prev : best));
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      track.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div id={id} className="relative">
      <div
        ref={trackRef}
        tabIndex={0}
        role="region"
        aria-label="Galeria de fotografias do restaurante"
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 outline-offset-8 sm:gap-6"
      >
        {shots.map((shot, i) => (
          <figure
            key={shot.id}
            className="group relative w-[82vw] shrink-0 snap-center sm:w-[52vw] lg:w-[34rem]"
          >
            <button
              type="button"
              onClick={() => setActivity(i)}
              className="block w-full overflow-hidden rounded-2xl border border-warmwhite/12 text-left transition-[border-color,transform] duration-500 ease-editorial hover:-translate-y-1 hover:border-ember/45"
              aria-label={`Ampliar: ${shot.caption}`}
            >
              <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[3/2]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={shot.src}
                  alt={shot.caption}
                  width={1600}
                  height={1000}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[1100ms] ease-editorial group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/85 via-charcoal-950/10 to-transparent" />
                <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-warmwhite/25 bg-charcoal-950/55 text-warmwhite/80 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <Expand size={15} aria-hidden="true" />
                </span>
                <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="eyebrow text-[0.55rem]">{shot.kicker}</p>
                  <p className="display-serif mt-1.5 text-xl text-warmwhite sm:text-2xl">
                    {shot.caption}
                  </p>
                </figcaption>
                {shot.placeholder && (
                  <span className="absolute left-4 top-4 rounded-full border border-warmwhite/20 bg-charcoal-950/75 px-2.5 py-1 text-[0.55rem] uppercase tracking-[0.18em] text-warmwhite/60">
                    Ilustração provisória
                  </span>
                )}
              </div>
            </button>
          </figure>
        ))}
      </div>

      {/* Controlos */}
      <div className="mt-6 flex items-center gap-4">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scrollTo((active ?? 0) - 1)}
            aria-label="Fotografia anterior"
            className="grid h-11 w-11 place-items-center rounded-full border border-warmwhite/15 text-warmwhite/70 transition hover:border-ember hover:text-ember disabled:opacity-30"
            disabled={progress <= 0.001}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollTo((active ?? 0) + 1)}
            aria-label="Fotografia seguinte"
            className="grid h-11 w-11 place-items-center rounded-full border border-warmwhite/15 text-warmwhite/70 transition hover:border-ember hover:text-ember disabled:opacity-30"
            disabled={progress >= 0.999}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="relative h-px flex-1 bg-warmwhite/12" aria-hidden="true">
          <span
            className="absolute inset-y-0 left-0 bg-ember transition-[width] duration-200"
            style={{ width: `${Math.max(6, progress * 100)}%` }}
          />
        </div>

        <span className="text-[0.62rem] tabular-nums tracking-[0.18em] text-faint">
          {String((active ?? 0) + 1).padStart(2, "0")} / {String(shots.length).padStart(2, "0")}
        </span>
      </div>

      <Overlay
        open={active !== null}
        onClose={() => setActivity(null)}
        title={active !== null ? shots[active].caption : "Fotografia"}
      >
        {active !== null && (
          <Reveal>
            <div className="p-4 sm:p-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={shots[active].src}
                alt={shots[active].caption}
                className="max-h-[70vh] w-full rounded-xl object-contain"
              />
              <p className="eyebrow mt-5">{shots[active].kicker}</p>
              <p className="display-serif mt-1.5 text-2xl text-warmwhite">
                {shots[active].caption}
              </p>
              <div className="mt-5 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActivity((v) => (v! - 1 + shots.length) % shots.length)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-warmwhite/15 px-5 text-[0.62rem] uppercase tracking-[0.18em] text-warmwhite/70 transition hover:border-ember hover:text-ember"
                >
                  <ChevronLeft size={15} aria-hidden="true" />
                  Anterior
                </button>
                <button
                  type="button"
                  onClick={() => setActivity((v) => (v! + 1) % shots.length)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ember/45 bg-ember/12 px-5 text-[0.62rem] uppercase tracking-[0.18em] text-ember transition hover:bg-ember hover:text-warmwhite"
                >
                  Seguinte
                  <ChevronRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          </Reveal>
        )}
      </Overlay>
    </div>
  );
}
