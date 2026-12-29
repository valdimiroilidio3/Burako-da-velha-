"use client";

import { Reveal, RevealLines } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { LinkButton } from "@/components/ui/Button";
import { MascotFrame } from "@/components/brand/MascotFrame";

const pillars = [
  {
    kicker: "01 · Padaria",
    title: "Forno de manhã cedo",
    body: "Pão e bolos saídos do forno logo ao início do dia, junto à EN4.",
  },
  {
    kicker: "02 · Cozinha",
    title: "Sabores de casa",
    body: "Pratos de matriz moçambicana, cozinhados devagar e servidos sem pressa.",
  },
  {
    kicker: "03 · Esplanada",
    title: "Lugar de estar",
    body: "Mesa fora, conversa demorada e café que acompanha a tarde.",
  },
];

export function Identity() {
  return (
    <section
      aria-labelledby="identidade-title"
      className="relative overflow-hidden border-t border-warmwhite/8 bg-charcoal-950 py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-[34rem] w-[34rem] rounded-full opacity-60 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(22,35,63,0.55) 0%, rgba(22,35,63,0) 68%)",
        }}
      />

      <div className="container-editorial relative grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow">A casa</p>
          </Reveal>

          <RevealLines
            className="mt-5 text-display-2 text-warmwhite"
            lines={["Um buraco no chão,", "o calor que fica", "e a mesa posta."]}
          />

          <Reveal delay={140}>
            <p className="mt-7 max-w-xl text-[1.02rem] leading-relaxed text-muted">
              Há sabores que começam num fogo baixo, perto da terra, e cheiram a
              casa de família. É esse registo que o Burako da Velha procura: padaria,
              pastelaria, restaurante e esplanada no mesmo endereço da Matola — um
              lugar de passagem que quer ser lugar de paragem.
            </p>
          </Reveal>

          <Reveal delay={220}>
            <p id="identidade-title" className="sr-only">
              Identidade do restaurante
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <LinkButton href="/sobre" variant="ghost" size="sm">
                A nossa história
              </LinkButton>
              <LinkButton href="/#experiencia" variant="ghost" size="sm">
                Ver o espaço
              </LinkButton>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <Parallax strength={26}>
            <MascotFrame />
          </Parallax>
        </div>
      </div>

      <div className="container-editorial relative mt-16 grid gap-px overflow-hidden rounded-2xl border border-warmwhite/10 bg-warmwhite/8 sm:grid-cols-3">
        {pillars.map((p, i) => (
          <Reveal key={p.kicker} delay={i * 90} className="bg-charcoal-950 p-7">
            <p className="eyebrow text-[0.55rem]">{p.kicker}</p>
            <h3 className="display-serif mt-3 text-2xl text-warmwhite">{p.title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">{p.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
