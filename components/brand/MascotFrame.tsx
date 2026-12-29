"use client";

import { ImageOff } from "lucide-react";

/**
 * Moldura reservada à personagem ilustrada oficial da marca.
 *
 * A personagem NÃO foi redesenhada nem substituída por uma ilustração
 * genérica: até recebermos o ficheiro oficial, mostra-se um espaço
 * claramente identificado. Para ativar, coloque o original em
 * /public/images/brand/velha.svg (ou .png) e passe `src` para esse caminho.
 */
export function MascotFrame({
  src = null,
  alt = "Personagem ilustrada do Burako da Velha",
}: {
  src?: string | null;
  alt?: string;
}) {
  return (
    <figure className="group relative overflow-hidden rounded-[1.75rem] border border-warmwhite/12 bg-charcoal-900">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 0%, rgba(207,90,30,0.16) 0%, rgba(22,35,63,0.18) 45%, rgba(12,10,8,0) 78%)",
        }}
      />
      <span className="grain-overlay" aria-hidden="true" />

      <div className="relative flex aspect-[4/5] flex-col items-center justify-center gap-5 p-8 text-center">
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={alt}
            className="h-full w-full object-contain transition-transform duration-700 ease-editorial group-hover:scale-[1.02]"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <>
            <span className="grid h-20 w-20 place-items-center rounded-full border border-dashed border-ember/45 text-ember/70">
              <ImageOff size={26} aria-hidden="true" />
            </span>
            <div>
              <p className="eyebrow text-[0.55rem]">Espaço reservado</p>
              <p className="display-serif mt-2 text-2xl leading-tight text-warmwhite">
                Personagem
                <br />
                da marca
              </p>
            </div>
            <p className="max-w-[16rem] text-xs leading-relaxed text-faint">
              A ilustração original será aplicada aqui assim que recebermos o
              ficheiro oficial. Não foi redesenhada nem substituída.
            </p>
          </>
        )}
      </div>

      <figcaption className="relative border-t border-warmwhite/10 px-6 py-4">
        <p className="text-[0.62rem] uppercase tracking-[0.18em] text-faint">
          Burako da Velha · Matola
        </p>
      </figcaption>
    </figure>
  );
}
