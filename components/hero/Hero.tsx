"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, MapPin, Phone } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { RevealLines } from "@/components/motion/Reveal";
import { siteConfig } from "@/lib/site";
import { Plate } from "@/components/ui/Plate";
import { MASCOT_ALT, MASCOT_SRC } from "@/components/brand/MascotFrame";
import { contactLinks } from "@/lib/site";

export function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "14%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.1]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-8%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0.15]);

  return (
    <section
      ref={ref}
      id="inicio"
      aria-labelledby="hero-title"
      className="relative min-h-[100svh] overflow-hidden bg-charcoal-950 pt-24 sm:pt-28"
    >
      <span className="grain-overlay" aria-hidden="true" />

      {/* Fundo: fotografia gastronómica em grande escala */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-0"
        style={{ y: imgY, scale: imgScale }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/placeholders/hero.svg"
          alt=""
          className="h-full w-full object-cover opacity-45 sm:opacity-40"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          width={1600}
          height={1000}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/72 to-charcoal-950/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/88 via-charcoal-950/45 to-transparent" />
      </motion.div>

      {/* Fogo-de-artifício cromático discreto */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/4 h-[38rem] w-[38rem] rounded-full opacity-70 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(207,90,30,0.28) 0%, rgba(122,31,31,0.12) 45%, transparent 70%)",
        }}
      />

      <div className="container-editorial relative z-10">
        <div className="grid items-end gap-10 pb-16 lg:grid-cols-12 lg:gap-8 lg:pb-24">
          <motion.div
            style={{ y: textY, opacity: fade }}
            className="lg:col-span-7 xl:col-span-7"
          >
            <motion.p
              initial={{ opacity: 0, y: reduce ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="eyebrow mb-6 flex items-center gap-2.5 text-[0.6rem] sm:text-[0.68rem]"
            >
              <MapPin size={13} aria-hidden="true" />
              {siteConfig.address.street} · {siteConfig.address.city}
            </motion.p>

            <RevealLines
              as="h1"
              asCormorant
              id="hero-title"
              immediate
              className="max-w-3xl text-display-1 text-warmwhite"
              lines={["O sabor tem", "casa, forno", "e esplanada."]}
              delay={reduce ? 0 : 260}
            />

            <motion.p
              initial={{ opacity: 0, y: reduce ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: reduce ? 0 : 0.7 }}
              className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              Restaurante, padaria e pastelaria na Matola. Pão saído do forno de
              manhã, pratos de matriz moçambicana ao almoço e uma esplanada que
              pede tempo.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: reduce ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: reduce ? 0 : 0.85 }}
              className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <LinkButton href="/menu" size="lg" variant="primary">
                Explorar menu
                <ArrowRight size={16} aria-hidden="true" />
              </LinkButton>
              <LinkButton
                href={contactLinks.whatsapp}
                external
                size="lg"
                variant="secondary"
              >
                <Phone size={15} aria-hidden="true" />
                Reservar / contactar
              </LinkButton>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: reduce ? 0 : 1.1 }}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.68rem] uppercase tracking-[0.16em] text-faint"
            >
              <span>Três salas no mesmo endereço</span>
              <span className="hidden h-3 w-px bg-warmwhite/20 sm:block" />
              <span>Padaria · Restaurante · Esplanada</span>
              <span className="hidden h-3 w-px bg-warmwhite/20 sm:block" />
              <span>Pedidos por WhatsApp</span>
            </motion.p>
          </motion.div>

          {/* Composição assimétrica: prato em destaque no desktop */}
          <motion.div
            initial={{ opacity: 0, scale: reduce ? 1 : 0.95, y: reduce ? 0 : 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, delay: reduce ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:col-span-5 lg:block"
          >
            <div className="relative ml-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] border border-warmwhite/12 shadow-[0_50px_120px_-40px_rgba(0,0,0,0.9)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/placeholders/principais.svg"
                alt="Prato de matriz moçambicana servido no Burako da Velha"
                className="h-full w-full object-cover"
                loading="eager"
                decoding="async"
                width={1200}
                height={1200}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/70 to-transparent p-6">
                <p className="eyebrow text-[0.55rem]">Em destaque</p>
                <p className="display-serif mt-1.5 text-2xl text-warmwhite">
                  Cozinha de forno e carvão
                </p>
              </div>
            </div>

            {/* A Velha, como cartaz sobreposto ao prato */}
            <motion.div
              initial={{ opacity: 0, x: reduce ? 0 : -28, rotate: reduce ? 0 : -8 }}
              animate={{ opacity: 1, x: 0, rotate: reduce ? 0 : -4 }}
              transition={{ duration: 1.05, delay: reduce ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduce ? undefined : { rotate: 0, scale: 1.02 }}
              className="absolute -bottom-10 -left-8 z-20 w-[56%] max-w-[15rem]"
            >
              <div className="overflow-hidden rounded-[1.25rem] border border-warmwhite/25 bg-[#e9e1cf] shadow-[0_36px_80px_-28px_rgba(0,0,0,0.92)]">
                <Plate
                  src={MASCOT_SRC}
                  alt={MASCOT_ALT}
                  priority
                  objectFit="contain"
                  aspect="3 / 4"
                  sizes="(min-width: 1024px) 22vw, 320px"
                  className="bg-[#e9e1cf]"
                  imgClassName="p-1.5"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Indicador de scroll */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: reduce ? 0 : 1.3, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      >
        <span className="text-[0.55rem] uppercase tracking-[0.3em] text-faint">
          Descer
        </span>
        <motion.span
          animate={reduce ? {} : { y: [0, 8, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="grid h-9 w-9 place-items-center rounded-full border border-warmwhite/20 text-warmwhite/60"
        >
          <ArrowDown size={14} />
        </motion.span>
      </motion.div>
    </section>
  );
}
