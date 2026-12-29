"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/site";

const SESSION_KEY = "buraco.intro.seen.v1";
const TOTAL_MS = 2100;
const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Entrada cinematográfica curta (~2s). Executa uma vez por sessão,
 * pode ser ignorada e é totalmente desligada em prefers-reduced-motion.
 * Não usa <h1> para não duplicar o título principal da página.
 */
export function Intro() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<"pending" | "playing" | "done">("pending");

  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      seen = false;
    }
    if (seen || reduce) {
      setPhase("done");
      return;
    }
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* modo privado: deixa repetir, sem falhar */
    }
    setPhase("playing");
    const t = window.setTimeout(() => setPhase("done"), TOTAL_MS);
    return () => window.clearTimeout(t);
  }, [reduce]);

  // Nunca capturar o ecrã para assistentes técnicos.
  if (phase === "pending") return null;

  return (
    <AnimatePresence>
      {phase === "playing" && (
        <motion.div
          key="intro"
          role="dialog"
          aria-label="Apresentação do Burako da Velha"
          className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-charcoal-950"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <span className="grain-overlay" aria-hidden="true" />

          <motion.div
            aria-hidden="true"
            className="absolute h-[46rem] w-[46rem] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(207,90,30,0.22) 0%, rgba(207,90,30,0) 62%)",
            }}
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.4, ease: EASE }}
          />

          <button
            type="button"
            onClick={() => setPhase("done")}
            aria-label="Saltar animação de entrada"
            className="absolute right-5 top-5 z-10 min-h-[44px] rounded-full border border-warmwhite/20 px-4 text-[0.6rem] uppercase tracking-[0.22em] text-warmwhite/60 transition hover:border-ember hover:text-ember"
          >
            Saltar
          </button>

          <div className="relative px-6 text-center">
            <motion.div
              className="mx-auto mb-7 w-[64px] sm:w-[80px]"
              initial={{ opacity: 0, y: 18, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, ease: EASE, delay: 0.1 }}
            >
              <div className="overflow-hidden rounded-2xl border border-warmwhite/20 bg-[#e9e1cf] p-1 shadow-[0_18px_50px_-18px_rgba(207,90,30,0.7)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/brand/velha-prato-420.jpg"
                  alt="A Velha, personagem do Burako da Velha, a segurar um prato"
                  width={72}
                  height={128}
                  className="w-full rounded-[10px]"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            </motion.div>

            <div className="overflow-hidden pb-1">
              <motion.p
                className="display-serif text-[clamp(1.75rem,7vw,5.25rem)] leading-[0.95] text-warmwhite"
                initial={{ y: "112%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.95, ease: EASE, delay: 0.28 }}
              >
                {siteConfig.name.toUpperCase()}
              </motion.p>
            </div>

            <motion.div
              className="mx-auto mt-6 flex items-center justify-center gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.95 }}
            >
              <span className="h-px w-8 bg-ember/50" />
              <span className="eyebrow text-[0.58rem] sm:text-[0.66rem]">
                Restaurante · Padaria · Pastelaria
              </span>
              <span className="h-px w-8 bg-ember/50" />
            </motion.div>

            <motion.p
              className="mx-auto mt-4 max-w-xs text-xs leading-relaxed text-warmwhite/40 sm:text-sm"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.15 }}
            >
              Matola, Moçambique
            </motion.p>
          </div>

          {/* Cortina de saída */}
          <motion.div
            className="pointer-events-none absolute inset-x-0 bottom-0 bg-charcoal-950"
            initial={{ height: "0%" }}
            animate={{ height: "102%" }}
            transition={{
              duration: 0.7,
              delay: (TOTAL_MS - 750) / 1000,
              ease: [0.76, 0, 0.24, 1],
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
