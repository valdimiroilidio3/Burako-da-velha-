"use client";

import { Reveal, RevealLines } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { LinkButton } from "@/components/ui/Button";
import { MascotFrame } from "@/components/brand/MascotFrame";
import { ROOMS_DESCRIPTION } from "@/lib/menu";

const pillars = [
  {
    kicker: "Sala 1",
    title: "Padaria e Pastelaria",
    body: "O pão fresco é o item mais citado por quem cá vem; os bolos ficam ao balcão.",
  },
  {
    kicker: "Sala 2",
    title: "Restaurante",
    body: "Cozinha maioritariamente portuguesa, com peixe e mariscos.",
  },
  {
    kicker: "Sala 3",
    title: "Esplanada",
    body: "Mesa ao ar livre, cerveja fresca e música ao vivo aos fins de semana.",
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
            lines={["Três salas,", "um forno,", "a mesa posta."]}
          />

          <Reveal delay={140}>
            <p className="mt-7 max-w-xl text-[1.02rem] leading-relaxed text-muted">
              Há sabores que cheiram a casa de família. É esse registo que o Burako
              da Velha procura, no mesmo endereço da EN4, em Matola — um lugar de
              passagem que quer ser lugar de paragem.
            </p>
            <p className="mt-4 max-w-xl border-l border-ember/45 pl-4 text-sm leading-relaxed text-faint">
              {ROOMS_DESCRIPTION}
              <span className="mt-1.5 block text-[0.58rem] uppercase tracking-[0.16em] text-ember/75">
                descrição oficial da página do restaurante
              </span>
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
