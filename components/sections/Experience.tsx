"use client";

import { Gallery, type GalleryShot } from "@/components/gallery/Gallery";
import { Reveal } from "@/components/motion/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { contactLinks } from "@/lib/site";
import { CameraOff, Phone } from "lucide-react";

/**
 * As fotografias abaixo são placeholders de marca. Substituir por fotos reais
 * do espaço assim que chegarem (ver ASSETS-NECESSARIOS.md), mudando `src`
 * para /images/gallery/*.jpg e `placeholder` para false.
 */
// Substituir por fotografias reais (ver ASSETS-PENDENTES.md §2).
const shots: GalleryShot[] = [
  {
    id: "fachada",
    src: "/images/placeholders/fachada.svg",
    placeholder: true,
    kicker: "Chegada",
    caption: "Fachada na EN4",
  },
  {
    id: "padaria",
    src: "/images/placeholders/padaria.svg",
    placeholder: true,
    kicker: "Padaria",
    caption: "Pão do dia",
  },
  {
    id: "interior",
    src: "/images/placeholders/interior.svg",
    placeholder: true,
    kicker: "Interior",
    caption: "Sala do restaurante",
  },
  {
    id: "esplanada",
    src: "/images/placeholders/esplanada.svg",
    placeholder: true,
    kicker: "Esplanada",
    caption: "Mesas ao ar livre",
  },
  {
    id: "pastelaria",
    src: "/images/placeholders/pastelaria.svg",
    placeholder: true,
    kicker: "Pastelaria",
    caption: "Doçaria da casa",
  },
];

export function Experience() {
  return (
    <section
      id="experiencia"
      aria-labelledby="experiencia-title"
      className="relative scroll-mt-24 border-t border-warmwhite/8 bg-charcoal py-20 sm:py-28"
    >
      <div className="container-editorial">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">O espaço</p>
          <h2
            id="experiencia-title"
            className="display-serif mt-4 text-display-2 text-warmwhite"
          >
            Da padaria à esplanada
          </h2>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">
            A casa divide-se em três salas: padaria e pastelaria, restaurante e
            esplanada. Um percurso pelo que se vê ao entrar — arraste para o lado
            para percorrer a galeria.
          </p>
        </Reveal>

        <div className="mt-8 mb-6 flex items-start gap-3 rounded-xl border border-warmwhite/12 bg-warmwhite/[0.03] p-4">
          <CameraOff size={16} className="mt-0.5 shrink-0 text-ember" aria-hidden="true" />
          <p className="text-xs leading-relaxed text-muted">
            Estas imagens são{" "}
            <span className="text-warmwhite">placeholder de marca</span>, não
            fotografias do Burako da Velha. A fachada e as salas têm de ser
            fotografadas no local: publicar um espaço gerado por IA faria o
            cliente chegar e não reconhecer o lugar.
          </p>
        </div>

        <div>
          <Gallery shots={shots} />
        </div>

        <Reveal className="mt-12 flex flex-wrap items-center gap-3">
          <LinkButton href="/contactos" variant="primary" size="md">
            Ver contactos e horários
          </LinkButton>
          <LinkButton
            href={contactLinks.whatsapp}
            external
            variant="secondary"
            size="md"
          >
            <Phone size={15} aria-hidden="true" />
            Falar no WhatsApp
          </LinkButton>
        </Reveal>
      </div>
    </section>
  );
}
