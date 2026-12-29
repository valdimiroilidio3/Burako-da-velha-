"use client";

import { ArrowRight, Phone } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { contactLinks, siteConfig } from "@/lib/site";

export function CtaBand() {
  return (
    <section
      aria-labelledby="cta-title"
      className="relative overflow-hidden border-t border-warmwhite/8 bg-charcoal-950 py-20 sm:py-28"
    >
      <Parallax strength={40} className="absolute inset-0 -z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/placeholders/hero.svg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          width={1600}
          height={1000}
          className="h-[120%] w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950 via-charcoal-950/85 to-charcoal-950" />
      </Parallax>

      <div className="container-editorial relative z-10 text-center">
        <Reveal>
          <p className="eyebrow justify-center">Reservas e pedidos</p>
          <h2
            id="cta-title"
            className="display-serif mx-auto mt-5 max-w-3xl text-display-2 text-warmwhite"
          >
            Diga-nos o que quer à mesa
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-[0.95rem] leading-relaxed text-muted">
            Monte o pedido no menu e envie-o pelo WhatsApp, ou ligue diretamente.
            O restaurante confirma disponibilidade, total e horário.
          </p>
        </Reveal>

        <Reveal delay={130}>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <LinkButton href="/menu" size="lg" variant="primary">
              Montar pedido
              <ArrowRight size={16} aria-hidden="true" />
            </LinkButton>
            <LinkButton
              href={contactLinks.tel}
              external
              size="lg"
              variant="secondary"
            >
              <Phone size={15} aria-hidden="true" />
              {siteConfig.phone}
            </LinkButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
