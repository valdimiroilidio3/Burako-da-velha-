"use client";

import Link from "next/link";
import { ArrowUpRight, Facebook, Clock, MapPin, Phone } from "lucide-react";
import { navItems } from "@/components/layout/nav-items";
import { contactLinks, siteConfig } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-warmwhite/10 bg-charcoal-950">
      <span className="grain-overlay" aria-hidden="true" />

      <div className="container-editorial relative py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Marca */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/brand/logo-mark.svg"
                alt=""
                width={44}
                height={44}
                className="h-11 w-11"
              />
              <div className="leading-none">
                <p className="display-serif text-xl tracking-[0.12em] text-warmwhite">
                  BURAKO DA VELHA
                </p>
                <p className="mt-1.5 text-[0.55rem] uppercase tracking-[0.3em] text-ember">
                  {siteConfig.tagline}
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
              {siteConfig.description}
            </p>
          </div>

          {/* Navegação */}
          <nav aria-label="Rodapé — navegação" className="lg:col-span-3">
            <h2 className="eyebrow text-[0.58rem]">Navegar</h2>
            <ul className="mt-5 space-y-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm text-warmwhite/70 transition hover:text-ember"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/privacidade"
                  className="inline-flex min-h-[44px] items-center text-sm text-warmwhite/70 transition hover:text-ember"
                >
                  Privacidade
                </Link>
              </li>
            </ul>
          </nav>

          {/* Contactos */}
          <div className="lg:col-span-5">
            <h2 className="eyebrow text-[0.58rem]">Contactos</h2>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li>
                <a
                  href={contactLinks.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[44px] items-center gap-3 text-warmwhite/75 transition hover:text-ember"
                >
                  <MapPin size={16} className="shrink-0 text-ember" aria-hidden="true" />
                  <span>
                    {siteConfig.address.street}, {siteConfig.address.city} —{" "}
                    {siteConfig.address.country}
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="opacity-0 transition group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li>
                <a
                  href={contactLinks.tel}
                  className="flex min-h-[44px] items-center gap-3 text-warmwhite/75 transition hover:text-ember"
                >
                  <Phone size={16} className="shrink-0 text-ember" aria-hidden="true" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={contactLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center gap-3 text-warmwhite/75 transition hover:text-ember"
                >
                  <Phone size={16} className="shrink-0 text-ember" aria-hidden="true" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={contactLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center gap-3 text-warmwhite/75 transition hover:text-ember"
                >
                  <Facebook size={16} className="shrink-0 text-ember" aria-hidden="true" />
                  Facebook
                </a>
              </li>
            </ul>

            <div className="mt-7 rounded-xl border border-warmwhite/10 bg-warmwhite/[0.03] p-5">
              <h3 className="flex items-center gap-2 text-[0.6rem] uppercase tracking-[0.2em] text-warmwhite/70">
                <Clock size={14} className="text-ember" aria-hidden="true" />
                Horários
              </h3>
              <ul className="mt-3 space-y-2">
                {siteConfig.hours.map((h) => (
                  <li key={h.days} className="flex items-baseline justify-between gap-4 text-sm">
                    <span className="text-warmwhite/65">{h.days}</span>
                    <span className="tabular-nums text-warmwhite">
                      {h.open} – {h.close}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[0.68rem] text-faint">
                A confirmar com o restaurante — podem variar em feriados.
              </p>
            </div>
          </div>
        </div>

        <hr className="rule-h mt-14" />

        <div className="flex flex-col gap-4 pt-7 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.legalName}. Todos os direitos reservados.
          </p>
          <p className="max-w-md sm:text-right">
            Site em pré-produção: menu, preços, fotografias e horários aguardam
            confirmação oficial.
          </p>
        </div>
      </div>
    </footer>
  );
}
