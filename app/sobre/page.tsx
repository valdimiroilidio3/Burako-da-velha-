import type { Metadata } from "next";
import { CircleAlert, Facebook, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { MascotFrame } from "@/components/brand/MascotFrame";
import { LinkButton } from "@/components/ui/Button";
import { contactLinks, siteConfig } from "@/lib/site";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "O Burako da Velha é um restaurante, padaria, pastelaria e esplanada na EN4, Matola, Moçambique.",
  alternates: { canonical: "/sobre" },
};

const confirmed = [
  {
    label: "Endereço",
    value: `${siteConfig.address.street}, ${siteConfig.address.city}`,
    detail: siteConfig.address.country,
  },
  {
    label: "Conceito oficial",
    value: "Três salas",
    detail: "Padaria Pastelaria · Restaurante · Esplanada",
  },
  {
    label: "Telefone publicado",
    value: siteConfig.phone,
    detail: "Chamada e WhatsApp",
  },
];

export default function SobrePage() {
  return (
    <>
      <PageHeader
        eyebrow="A casa"
        titleLines={["Burako", "da Velha"]}
        intro="Um endereço na EN4, na Matola, em três salas: a padaria e pastelaria, a sala de restaurante e a esplanada. A cozinha é descrita como maioritariamente portuguesa, com peixe e mariscos."
        actions={
          <>
            <LinkButton href="/menu" variant="primary" size="md">
              Ver menu
            </LinkButton>
            <LinkButton href="/contactos" variant="secondary" size="md">
              Contactos e localização
            </LinkButton>
          </>
        }
      />

      {/* Factos confirmados */}
      <section
        aria-labelledby="factos-title"
        className="border-b border-warmwhite/8 bg-charcoal py-16 sm:py-24"
      >
        <div className="container-editorial">
          <Reveal>
            <p className="eyebrow">Informação confirmada</p>
            <h2 id="factos-title" className="sr-only">
              Factos confirmados sobre o restaurante
            </h2>
          </Reveal>
          <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-warmwhite/10 bg-warmwhite/8 sm:grid-cols-3">
            {confirmed.map((f, i) => (
              <Reveal key={f.label} delay={i * 90} className="bg-charcoal-950 p-7">
                <dt className="text-[0.6rem] uppercase tracking-[0.2em] text-faint">
                  {f.label}
                </dt>
                <dd className="display-serif mt-3 text-2xl leading-tight text-warmwhite">
                  {f.value}
                </dd>
                <dd className="mt-2 text-sm text-muted">{f.detail}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Narrativa + personagem */}
      <section className="relative overflow-hidden bg-charcoal-950 py-16 sm:py-24">
        <div className="container-editorial grid items-start gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow">A personagem</p>
              <h3 className="display-serif mt-4 text-display-3 text-warmwhite">
                Uma figura que pertence à marca
              </h3>
              <p className="mt-5 text-[0.98rem] leading-relaxed text-muted">
                A Velha é a cara do Burako: lenço azul de bolinhas vermelhas,
                avental de casa e tamancos de madeira, desenhada num registo de
                cartaz antigo. Mantivemos a ilustração original — rosto, pose, cor
                e proporções — e aplicámo-la sem redesenho nem substituição por uma figura
                genérica.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-faint">
                Por decisão da casa, apresenta-se aqui a segurar um prato servido
                (arroz, matapa e peixe grelhado) em vez do microfone. A ilustração
                de partida está arquivada no repositório como
                <span className="text-warmwhite/70"> velha-original.jpeg</span>,
                pronta a ser usada sempre que a versão com microfone seja
                preferida.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-8 rounded-2xl border border-ember/30 bg-ember/8 p-6">
                <p className="flex items-start gap-3 text-sm leading-relaxed text-warmwhite/85">
                  <CircleAlert size={17} className="mt-0.5 shrink-0 text-ember" aria-hidden="true" />
                  <span>
                    A origem do nome, o ano de abertura e o percurso da casa ainda
                    têm de ser confirmados pela casa. A narrativa deste site só usa
                    informação oficial ou citada publicamente.
                  </span>
                </p>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-warmwhite/10 bg-warmwhite/8 sm:grid-cols-2">
                {siteConfig.extras.map((e) => (
                  <div key={e.label} className="bg-charcoal-950 p-5">
                    <p className="text-sm font-medium text-warmwhite">{e.label}</p>
                    <p className="mt-1 text-xs leading-relaxed text-faint">{e.note}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <LinkButton
                  href={contactLinks.whatsapp}
                  external
                  variant="secondary"
                  size="sm"
                >
                  <Phone size={15} aria-hidden="true" />
                  Enviar informação
                </LinkButton>
                <LinkButton
                  href={contactLinks.facebook}
                  external
                  variant="ghost"
                  size="sm"
                >
                  <Facebook size={15} aria-hidden="true" />
                  Facebook
                </LinkButton>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:pl-8">
            <Reveal delay={100}>
              <MascotFrame />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Onde estamos */}
      <section className="border-t border-warmwhite/8 bg-charcoal py-16 sm:py-24">
        <div className="container-editorial grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow">No mapa</p>
            <h3 className="display-serif mt-4 text-display-3 text-warmwhite">
              EN4, Matola
            </h3>
            <p className="mt-5 text-[0.98rem] leading-relaxed text-muted">
              Fica na estrada nacional que liga Maputo ao interior, o que faz do
              Burako da Velha uma paragem natural de quem passa — e um ponto de
              encontro de quem mora por perto.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <LinkButton href={contactLinks.waze} external variant="primary" size="md">
                <MapPin size={16} aria-hidden="true" />
                Abrir indicações (Waze)
              </LinkButton>
              <LinkButton href={contactLinks.maps} external variant="secondary" size="md">
                Google Maps
              </LinkButton>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-6">
            <div className="surface overflow-hidden rounded-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/placeholders/fachada.svg"
                alt="Fachada do restaurante Burako da Velha na EN4, Matola — fotografia provisória"
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
                decoding="async"
                width={1600}
                height={1000}
              />
              <div className="p-6">
                <p className="text-[0.62rem] uppercase tracking-[0.18em] text-faint">
                  Fotografia da fachada a substituir pela imagem real
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
