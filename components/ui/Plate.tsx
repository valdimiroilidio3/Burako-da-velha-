"use client";

import Image from "next/image";
import { useState } from "react";

const PLACEHOLDER_MAP: Record<string, string> = {
  entradas: "/images/placeholders/entradas.svg",
  principais: "/images/placeholders/principais.svg",
  padaria: "/images/placeholders/padaria.svg",
  pastelaria: "/images/placeholders/pastelaria.svg",
  bebidas: "/images/placeholders/bebidas.svg",
  hero: "/images/placeholders/hero.svg",
  fachada: "/images/placeholders/fachada.svg",
  interior: "/images/placeholders/interior.svg",
  esplanada: "/images/placeholders/esplanada.svg",
  marca: "/images/placeholders/marca.svg",
};

interface PlateProps {
  /** Caminho real (ex.: /images/menu/matapa.jpg) ou "placeholder:entradas". */
  src: string;
  alt: string;
  /** true quando é ilustração provisória da marca (SVG), não fotografia. */
  placeholder?: boolean;
  /** true quando é arte gerada e não fotografia do prato/espaço real. */
  illustrative?: boolean;
  /** Classes do contentor (controla a proporção). */
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  /** Proporção do contentor, ex. "4 / 5". */
  aspect?: string;
  /** Efeito de zoom suave no hover do pai. */
  hoverZoom?: boolean;
  /** cover preenche o contentor; contain preserva a ilustração por inteiro. */
  objectFit?: "cover" | "contain";
}

/**
 * Imagem do site. Resolve automaticamente placeholders de marca e usa
 * next/image para fotografias reais, com dimensões explícitas (sem CLS)
 * e tratamento de estado de carregamento/erro.
 */
export function Plate({
  src,
  alt,
  placeholder = false,
  illustrative = false,
  className = "",
  imgClassName = "",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
  aspect,
  hoverZoom = false,
  objectFit = "cover",
}: PlateProps) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  const placeholderKey = placeholder ? src.split(":")[1] ?? "marca" : null;
  const resolved = placeholder
    ? PLACEHOLDER_MAP[placeholderKey ?? "marca"] ?? "/images/placeholders/marca.svg"
    : src;

  const wrapper: React.CSSProperties = aspect ? { aspectRatio: aspect } : {};

  return (
    <div
      className={`relative overflow-hidden bg-charcoal-800 ${className}`}
      style={wrapper}
    >
      {status === "loading" && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-shimmer bg-[length:200%_100%]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(246,239,228,0.04) 0%, rgba(246,239,228,0.10) 45%, rgba(246,239,228,0.04) 90%)",
          }}
        />
      )}

      {status === "error" ? (
        <div
          className="absolute inset-0 grid place-items-center bg-charcoal-800 p-6 text-center"
          role="img"
          aria-label={alt}
        >
          <span className="eyebrow text-faint">Imagem indisponível</span>
        </div>
      ) : placeholder ? (
        <img
          src={resolved}
          alt={alt}
          width={1200}
          height={1200}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setStatus("ready")}
          onError={() => setStatus("error")}
          className={`h-full w-full ${objectFit} transition-[transform,opacity] duration-[900ms] ease-editorial ${
            status === "ready" ? "opacity-100" : "opacity-0"
          } ${hoverZoom ? "group-hover:scale-[1.03]" : ""} ${imgClassName}`}
        />
      ) : (
        <Image
          src={resolved}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          onLoad={() => setStatus("ready")}
          onError={() => setStatus("error")}
          className={`${objectFit} transition-[transform,opacity] duration-[900ms] ease-editorial ${
            status === "ready" ? "opacity-100" : "opacity-0"
          } ${hoverZoom ? "group-hover:scale-[1.05]" : ""} ${imgClassName}`}
        />
      )}

      {(placeholder || illustrative) && (
        <span className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-full border border-warmwhite/15 bg-charcoal-950/70 px-2.5 py-1 text-[0.55rem] uppercase tracking-[0.2em] text-warmwhite/55">
          {placeholder ? "Imagem provisória" : "Imagem ilustrativa"}
        </span>
      )}
    </div>
  );
}
