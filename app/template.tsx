"use client";

import { useEffect, useState } from "react";

/**
 * Transição suave entre páginas.
 *
 * Só anima `opacity` — evita transform num ancestral, que criaria um novo
 * containing block e partiria os elementos `fixed`/`sticky` dentro da página
 * (por exemplo a barra de filtros do menu).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setShown(true);
      return;
    }
    const id = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div
      style={{
        opacity: shown ? 1 : 0,
        transition: "opacity 0.45s ease-out",
      }}
    >
      {children}
    </div>
  );
}
