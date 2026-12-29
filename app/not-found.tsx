import Link from "next/link";
import { Home, UtensilsCrossed } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden bg-charcoal-950 pt-24">
      <span className="grain-overlay" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full opacity-60 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(207,90,30,0.22) 0%, rgba(207,90,30,0) 68%)",
        }}
      />
      <div className="container-editorial relative text-center">
        <p className="eyebrow justify-center">Página não encontrada</p>
        <p className="display-serif mt-6 text-[clamp(5rem,18vw,12rem)] leading-none text-ember/25">
          404
        </p>
        <h1 className="display-serif mt-2 text-display-2 text-warmwhite">
          Este prato não está na carta
        </h1>
        <p className="mx-auto mt-5 max-w-md text-[0.95rem] leading-relaxed text-muted">
          O endereço que procura não existe ou mudou de lugar. Volte à página
          inicial ou espreite o menu.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <LinkButton href="/" variant="primary" size="lg">
            <Home size={16} aria-hidden="true" />
            Início
          </LinkButton>
          <LinkButton href="/menu" variant="secondary" size="lg">
            <UtensilsCrossed size={16} aria-hidden="true" />
            Ver menu
          </LinkButton>
        </div>
        <Link
          href="/contactos"
          className="mt-8 inline-flex min-h-[44px] items-center text-[0.68rem] uppercase tracking-[0.18em] text-faint underline-offset-4 transition hover:text-ember hover:underline"
        >
          Contactar o restaurante
        </Link>
      </div>
    </section>
  );
}
