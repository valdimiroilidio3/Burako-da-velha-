import type { Metadata } from "next";
import {
  ArrowUpRight,
  Clock,
  Facebook,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { contactLinks, siteConfig } from "@/lib/site";
import { buildWhatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contactos",
  description: `Telefone e WhatsApp ${siteConfig.phone}, localização na EN4, Matola, e horários do Burako da Velha.`,
  alternates: { canonical: "/contactos" },
};

const greetingMessage =
  "Olá, Burako da Velha! Vi o vosso site e gostaria de mais informações.";

export default function ContactosPage() {
  const channels = [
    {
      icon: Phone,
      label: "Telefone",
      value: siteConfig.phone,
      note: "Chamada direta",
      href: contactLinks.tel,
      external: false,
      tag: null as string | null,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Enviar mensagem",
      note: "Pedidos e reservas",
      href: buildWhatsappUrl(greetingMessage),
      external: true,
      tag: "a validar",
    },
    {
      icon: Facebook,
      label: "Facebook",
      value: "Página do restaurante",
      note: "Rede oficial partilhada",
      href: contactLinks.facebook,
      external: true,
      tag: "a confirmar",
    },
    {
      icon: MapPin,
      label: "Localização",
      value: `${siteConfig.address.street}, ${siteConfig.address.city}`,
      note: "Abrir indicações no Waze",
      href: contactLinks.waze,
      external: true,
      tag: null,
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Falar connosco"
        titleLines={["Contactos", "e reservas"]}
        intro="Ligue, escreva no WhatsApp ou passe pela EN4, na Matola. Para encomendas, monte o pedido no menu e envie-o pronto a partir do site."
        actions={
          <>
            <LinkButton
              href={buildWhatsappUrl(greetingMessage)}
              external
              variant="primary"
              size="lg"
            >
              <MessageCircle size={16} aria-hidden="true" />
              WhatsApp
            </LinkButton>
            <LinkButton href="/menu" variant="secondary" size="lg">
              Montar pedido
            </LinkButton>
          </>
        }
      />

      {/* Canais */}
      <section
        aria-labelledby="canais-title"
        className="border-b border-warmwhite/8 bg-charcoal py-16 sm:py-24"
      >
        <div className="container-editorial">
          <h2 id="canais-title" className="sr-only">
            Canais de contacto
          </h2>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-warmwhite/10 bg-warmwhite/8 sm:grid-cols-2">
            {channels.map((c, i) => (
              <Reveal key={c.label} delay={i * 80} as="div" className="bg-charcoal-950">
                <a
                  href={c.href}
                  {...(c.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group flex min-h-[10rem] flex-col justify-between gap-6 p-7 transition-colors duration-300 hover:bg-charcoal-800/60"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-ember/35 text-ember">
                      <c.icon size={18} aria-hidden="true" />
                    </span>
                    <div className="flex items-center gap-2">
                      {c.tag && <Tag tone="warning">{c.tag}</Tag>}
                      <ArrowUpRight
                        size={17}
                        className="text-faint transition group-hover:text-ember"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                  <div>
                    <p className="text-[0.6rem] uppercase tracking-[0.2em] text-faint">
                      {c.label}
                    </p>
                    <p className="display-serif mt-2 text-2xl leading-tight text-warmwhite">
                      {c.value}
                    </p>
                    <p className="mt-1.5 text-sm text-muted">{c.note}</p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal delay={140}>
            <p className="mt-6 text-xs leading-relaxed text-faint">
              O número {siteConfig.phone} é o contacto publicado pelo restaurante e
              está a ser validado para WhatsApp. Um pedido enviado pelo WhatsApp não
              é uma encomenda confirmada — aguarde a resposta do Burako da Velha.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Horários + localização */}
      <section className="bg-charcoal-950 py-16 sm:py-24">
        <div className="container-editorial grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Horários</p>
            <h3 className="display-serif mt-4 text-display-3 text-warmwhite">
              Quando nos encontra abertos
            </h3>
            <ul className="mt-8 divide-y divide-warmwhite/10 border-y border-warmwhite/10">
              {siteConfig.hours.map((h) => (
                <li key={h.label} className="py-4">
                  <div className="flex items-baseline justify-between gap-6">
                    <span className="text-sm text-warmwhite/80">{h.label}</span>
                    <span className="display-serif text-xl leading-tight text-warmwhite">
                      {h.value}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-faint">{h.note}</p>
                </li>
              ))}
            </ul>
            <p className="mt-5 flex items-start gap-2.5 text-xs leading-relaxed text-faint">
              <Clock size={14} className="mt-px shrink-0 text-ember" aria-hidden="true" />
              As fontes públicas divergem sobre as horas exactas de abertura e
              fecho, por isso apresentam-se aqui por serviço. Confirmar com a casa
              antes de publicar horários fixos.
            </p>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-12">
            <div className="grid gap-px overflow-hidden rounded-2xl border border-warmwhite/10 bg-warmwhite/8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-charcoal-950 p-6">
                <p className="text-[0.6rem] uppercase tracking-[0.2em] text-faint">
                  Faixa de preço
                </p>
                <p className="display-serif mt-2 text-2xl text-warmwhite">
                  {siteConfig.priceBand.perPerson}
                </p>
                <p className="mt-1.5 text-xs text-faint">
                  Estimativa de terceiros ({siteConfig.priceBand.source}), não
                  tabela oficial.
                </p>
              </div>
              {siteConfig.extras.map((e) => (
                <div key={e.label} className="bg-charcoal-950 p-6">
                  <p className="text-[0.6rem] uppercase tracking-[0.2em] text-faint">
                    A casa tem
                  </p>
                  <p className="display-serif mt-2 text-2xl leading-tight text-warmwhite">
                    {e.label}
                  </p>
                  <p className="mt-1.5 text-xs text-faint">{e.note}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <div className="surface overflow-hidden rounded-2xl">
              <iframe
                title="Mapa da localização do Burako da Velha, EN4, Matola"
                src="https://www.openstreetmap.org/export/embed.html?bbox=%32.4333%2C-25.9626%2C32.4733%2C-25.9226&layer=mapnik&marker=-25.94262%2C32.45332"
                className="h-[22rem] w-full border-0 grayscale-[35%] invert-[92%] contrast-[92%] sepia-[18%] sm:h-[26rem]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="flex flex-wrap items-center justify-between gap-4 p-6">
                <div>
                  <p className="display-serif text-xl text-warmwhite">
                    {siteConfig.address.street}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {siteConfig.address.city}, {siteConfig.address.region},{" "}
                    {siteConfig.address.country}
                  </p>
                </div>
                <div className="flex gap-2.5">
                  <LinkButton href={contactLinks.waze} external variant="primary" size="sm">
                    Waze
                  </LinkButton>
                  <LinkButton href={contactLinks.maps} external variant="secondary" size="sm">
                    Google Maps
                  </LinkButton>
                </div>
              </div>
            </div>
            <p className="mt-4 text-xs text-faint">
              Coordenadas retiradas de listagens públicas (que divergem entre si:{" "}
              {siteConfig.plusCodes.join(", ")}). O pin exacto tem de ser confirmado
              pela casa.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
