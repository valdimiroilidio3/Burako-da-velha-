"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu as MenuIcon, ShoppingBag, X } from "lucide-react";
import { navItems } from "@/components/layout/nav-items";
import { contactLinks, siteConfig } from "@/lib/site";
import { useCart } from "@/components/cart/CartProvider";
import { Button, LinkButton } from "@/components/ui/Button";

function BrandMark() {
  return (
    <Link
      href="/"
      className="group flex items-center gap-3"
      aria-label={`${siteConfig.name} — página inicial`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/brand/logo-mark.svg"
        alt=""
        width={40}
        height={40}
        className="h-9 w-9 shrink-0 transition-transform duration-500 ease-editorial group-hover:rotate-[8deg]"
      />
      <span className="flex flex-col leading-none">
        <span className="display-serif text-[1.06rem] tracking-[0.14em] text-warmwhite">
          BURAKO
        </span>
        <span className="mt-[3px] text-[0.55rem] uppercase tracking-[0.3em] text-ember">
          da Velha
        </span>
      </span>
    </Link>
  );
}

function isActive(pathname: string, href: string): boolean {
  const path = href.split("#")[0] || "/";
  if (path === "/") return pathname === "/";
  return pathname === path || pathname.startsWith(`${path}/`);
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { count, open, hydrated } = useCart();
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-ember focus:px-5 focus:py-3 focus:text-sm focus:text-warmwhite"
      >
        Saltar para o conteúdo
      </a>

      <header
        className={[
          "fixed inset-x-0 top-0 z-[80] transition-[background-color,backdrop-filter,border-color,padding] duration-500 ease-editorial",
          scrolled || mobileOpen
            ? "border-b border-warmwhite/10 bg-charcoal-950/85 py-3 backdrop-blur-md"
            : "border-b border-transparent py-5",
        ].join(" ")}
      >
        <div className="container-editorial flex items-center justify-between gap-6">
          <BrandMark />

          <nav aria-label="Navegação principal" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="group relative inline-flex min-h-[44px] items-center px-3.5 text-[0.7rem] uppercase tracking-[0.18em] text-warmwhite/70 transition-colors hover:text-warmwhite"
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={[
                          "absolute bottom-1.5 left-3.5 right-3.5 h-px origin-left bg-ember transition-transform duration-400 ease-editorial",
                          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                        ].join(" ")}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={open}
              className="relative inline-flex min-h-[44px] items-center gap-2 rounded-full border border-warmwhite/15 px-3.5 text-[0.68rem] uppercase tracking-[0.16em] text-warmwhite/80 transition hover:border-ember hover:text-ember"
              aria-label={`Abrir pedido${count ? ` (${count} artigos)` : ""}`}
            >
              <ShoppingBag size={16} aria-hidden="true" />
              <span className="hidden sm:inline">Pedido</span>
              {hydrated && count > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-ember px-1 text-[0.62rem] font-semibold text-warmwhite">
                  {count}
                </span>
              )}
            </button>

            <LinkButton
              href="/contactos"
              size="sm"
              className="hidden md:inline-flex"
              variant="primary"
            >
              Reservar
            </LinkButton>

            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden min-h-[44px] min-w-[44px] px-3"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="nav-mobile"
              aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            >
              {mobileOpen ? (
                <X size={20} aria-hidden="true" />
              ) : (
                <MenuIcon size={20} aria-hidden="true" />
              )}
            </Button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="nav-mobile"
            aria-label="Navegação móvel"
            initial={{ opacity: 0, clipPath: reduce ? "inset(0 0 0 0)" : "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: reduce ? "inset(0 0 0 0)" : "inset(0 0 100% 0)" }}
            transition={{ duration: reduce ? 0.001 : 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-0 z-[75] bg-charcoal-950 lg:hidden"
          >
            <span className="grain-overlay" aria-hidden="true" />
            <div className="relative flex h-full flex-col justify-between px-[var(--gutter)] pb-10 pt-28">
              <ul className="space-y-1">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: reduce ? 0 : 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: reduce ? 0 : 0.08 + i * 0.06, duration: 0.5 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-baseline justify-between border-b border-warmwhite/10 py-4"
                    >
                      <span className="display-serif text-3xl text-warmwhite">
                        {item.label}
                      </span>
                      <span className="text-[0.6rem] tracking-[0.2em] text-faint">
                        0{i + 1}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: reduce ? 0 : 0.4, duration: 0.5 }}
                className="space-y-4"
              >
                <LinkButton href={contactLinks.tel} external variant="secondary" size="sm" fullWidth>
                  {siteConfig.phone}
                </LinkButton>
                <p className="text-center text-xs text-faint">
                  {siteConfig.address.street} · {siteConfig.address.city},{" "}
                  {siteConfig.address.country}
                </p>
              </motion.div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
