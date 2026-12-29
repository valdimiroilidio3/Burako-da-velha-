"use client";

import { Plate } from "@/components/ui/Plate";

/** Personagem oficial, aplicada a partir do ficheiro da casa. */
export const MASCOT_SRC = "/images/brand/velha-prato.jpg";

export const MASCOT_ALT =
  "A Velha, personagem ilustrada do Burako da Velha: lenço azul de bolinhas vermelhas, avental azul sobre vestido branco e tamancos amarelos, a segurar um prato com arroz, matapa e peixe grelhado";

interface MascotFrameProps {
  src?: string;
  alt?: string;
  kicker?: string;
  caption?: string;
  priority?: boolean;
  className?: string;
  /** "poster" = cartaz com legenda; "bare" = só a imagem emoldurada. */
  variant?: "poster" | "bare";
  sizes?: string;
}

/**
 * A personagem apresentada como um cartaz impresso em papel cru — o fundo
 * original da ilustração é papel, por isso é tratado como material de marca
 * em vez de ser cortado contra o fundo escuro do site.
 */
export function MascotFrame({
  src = MASCOT_SRC,
  alt = MASCOT_ALT,
  kicker = "Personagem da marca",
  caption = "A Velha, com o prato na mão",
  priority = false,
  className = "",
  variant = "poster",
  sizes = "(min-width: 1024px) 40vw, 88vw",
}: MascotFrameProps) {
  return (
    <figure
      className={[
        "group relative overflow-hidden rounded-[1.75rem]",
        "border border-warmwhite/12 bg-[#e9e1cf]",
        "shadow-[0_40px_100px_-40px_rgba(0,0,0,0.85)]",
        className,
      ].join(" ")}
    >
      {/* Moldura interior, como passe-partout */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[10px] z-10 rounded-[1.3rem] border border-charcoal/12"
      />

      <Plate
        src={src}
        alt={alt}
        priority={priority}
        sizes={sizes}
        aspect="3 / 4"
        objectFit="contain"
        className="bg-[#e9e1cf]"
        imgClassName="p-2 transition-transform duration-[900ms] ease-editorial group-hover:scale-[1.015]"
      />

      {variant === "poster" && (
        <figcaption className="relative flex items-end justify-between gap-4 border-t border-charcoal/10 bg-[#e3dac6] px-5 py-4">
          <span>
            <span className="block text-[0.55rem] uppercase tracking-[0.24em] text-charcoal-600">
              {kicker}
            </span>
            <span className="display-serif mt-1 block text-lg leading-tight text-charcoal-900">
              {caption}
            </span>
          </span>
          <span className="shrink-0 text-[0.55rem] uppercase tracking-[0.22em] text-charcoal-500">
            Matola
          </span>
        </figcaption>
      )}
    </figure>
  );
}
