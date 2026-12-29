"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

interface RevealProps {
  children: ReactNode;
  /** Atraso em ms para escalonar elementos de uma grelha. */
  delay?: number;
  /** Deslocamento vertical inicial em px. */
  y?: number;
  className?: string;
  /** Revela apenas quando entra no viewport (default true). */
  once?: boolean;
  as?: "div" | "section" | "li" | "article" | "header";
}

/**
 * Revelação por scroll com IntersectionObserver.
 * Mais leve que animar via biblioteca: zero JS de animação por frame.
 */
export function Reveal({
  children,
  delay = 0,
  y = 26,
  className = "",
  once = true,
  as = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setVisible(false);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [once, reduced]);

  const Tag = as as "div";

  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement>}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible || reduced ? "none" : `translate3d(0, ${y}px, 0)`,
        transition: reduced
          ? undefined
          : `opacity 0.85s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.95s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
        willChange: visible ? undefined : "transform, opacity",
      }}
    >
      {children}
    </Tag>
  );
}

/** Revelação linha-a-linha para títulos editoriais (máscara + translateY). */
export function RevealLines({
  lines,
  className = "",
  lineClassName = "",
  delay = 0,
  asCormorant = true,
  as = "div",
  id,
  immediate = false,
}: {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  asCormorant?: boolean;
  /** Elemento a renderizar — use "h1" no título principal da página. */
  as?: "div" | "h1" | "h2" | "p";
  id?: string;
  /**
   * Conteúdo acima da dobra: anima com CSS puro desde a primeira pintura.
   * Evita esperar por hidratação + IntersectionObserver (melhora LCP e
   * mantém o texto visível caso o JS falhe).
   */
  immediate?: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (immediate) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    if (reduced || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate, reduced]);

  const Tag = as;
  return (
    <Tag
      id={id}
      ref={ref as React.Ref<HTMLDivElement>}
      className={`${className} ${asCormorant ? "display-serif" : ""}`}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          {immediate ? (
            <span
              className={`block ${lineClassName} ${
                reduced ? "" : "rise-line"
              }`}
              style={reduced ? undefined : { animationDelay: `${delay + i * 90}ms` }}
            >
              {line}
            </span>
          ) : (
            <span
              className={`block ${lineClassName}`}
              style={{
                transform:
                  visible || reduced ? "translateY(0)" : "translateY(110%)",
                opacity: visible ? 1 : 0,
                transition: reduced
                  ? undefined
                  : `transform 1s cubic-bezier(0.22,1,0.36,1) ${
                      delay + i * 90
                    }ms, opacity 0.8s ease ${delay + i * 90}ms`,
              }}
            >
              {line}
            </span>
          )}
        </span>
      ))}
    </Tag>
  );
}
