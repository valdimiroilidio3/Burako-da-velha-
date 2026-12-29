"use client";

import { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { categories, getItemsByCategory, menuItems } from "@/lib/menu";
import type { MenuItem } from "@/types/menu";
import { MenuCard } from "@/components/menu/MenuCard";
import { DishDetail } from "@/components/menu/DishDetail";
import { useCart } from "@/components/cart/CartProvider";
import { useToast } from "@/components/ui/Toast";

const ALL = "todos";

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function MenuBrowser({ showFilters = true }: { showFilters?: boolean }) {
  const [category, setCategory] = useState<string>(ALL);
  const [query, setQuery] = useState("");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [detail, setDetail] = useState<MenuItem | null>(null);
  const { addItem, open } = useCart();
  const toast = useToast();

  const results = useMemo(() => {
    const base = category === ALL ? menuItems : getItemsByCategory(category);
    const q = normalize(query.trim());
    return base.filter((item) => {
      if (onlyAvailable && !item.available) return false;
      if (!q) return true;
      return (
        normalize(item.name).includes(q) ||
        normalize(item.description).includes(q)
      );
    });
  }, [category, query, onlyAvailable]);

  function quickAdd(item: MenuItem) {
    if (!item.available) return;
    addItem(item, 1, {});
    toast(`Adicionado: ${item.name}`, {
      actionLabel: "Ver pedido",
      onAction: open,
    });
  }

  const hasActiveFilters = query.trim() !== "" || onlyAvailable || category !== ALL;

  return (
    <div>
      {showFilters && (
        <div className="sticky top-[var(--header-h)] z-40 -mx-[var(--gutter)] mb-10 border-y border-warmwhite/10 bg-charcoal-950/88 px-[var(--gutter)] py-4 backdrop-blur-md">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Categorias do menu"
              className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1"
            >
              {[{ id: ALL, name: "Todos" }, ...categories].map((c) => {
                const active = category === c.id;
                const count =
                  c.id === ALL ? menuItems.length : getItemsByCategory(c.id).length;
                return (
                  <button
                    key={c.id}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setCategory(c.id)}
                    className={[
                      "inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-4 text-[0.66rem] uppercase tracking-[0.14em] transition-all duration-300",
                      active
                        ? "border-ember bg-ember text-warmwhite"
                        : "border-warmwhite/15 text-warmwhite/65 hover:border-warmwhite/40 hover:text-warmwhite",
                    ].join(" ")}
                  >
                    {c.name}
                    <span className={active ? "text-warmwhite/75" : "text-faint"}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5">
              <div className="relative flex-1 lg:w-64 lg:flex-none">
                <Search
                  size={16}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-faint"
                />
                <label htmlFor="menu-search" className="sr-only">
                  Pesquisar pratos
                </label>
                <input
                  id="menu-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Pesquisar prato…"
                  className="min-h-[44px] w-full rounded-full border border-warmwhite/15 bg-charcoal-900/70 pl-11 pr-4 text-sm text-warmwhite placeholder:text-warmwhite/30 outline-none transition focus:border-ember/70"
                />
              </div>

              <button
                type="button"
                onClick={() => setOnlyAvailable((v) => !v)}
                aria-pressed={onlyAvailable}
                className={[
                  "inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-4 text-[0.62rem] uppercase tracking-[0.14em] transition-all",
                  onlyAvailable
                    ? "border-ember/60 bg-ember/12 text-ember"
                    : "border-warmwhite/15 text-warmwhite/60 hover:text-warmwhite",
                ].join(" ")}
              >
                <SlidersHorizontal size={14} aria-hidden="true" />
                <span className="hidden sm:inline">Disponíveis</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <div aria-live="polite" className="sr-only">
        {results.length} {results.length === 1 ? "prato encontrado" : "pratos encontrados"}
      </div>

      {results.length === 0 ? (
        <div className="surface rounded-2xl px-6 py-16 text-center">
          <p className="display-serif text-2xl text-warmwhite">
            Nada encontrado por aqui
          </p>
          <p className="mx-auto mt-3 max-w-sm text-sm text-muted">
            Não há pratos que correspondam a esta combinação de categoria e
            pesquisa.
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory(ALL);
                setOnlyAvailable(false);
              }}
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ember/50 px-5 text-[0.65rem] uppercase tracking-[0.18em] text-ember transition hover:bg-ember hover:text-warmwhite"
            >
              <X size={14} aria-hidden="true" />
              Limpar filtros
            </button>
          )}
        </div>
      ) : (
        <AnimatePresence mode="popLayout">
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((item) => (
              <MenuCard
                key={item.id}
                item={item}
                categoryName={
                  categories.find((c) => c.id === item.category)?.name ?? ""
                }
                onOpen={setDetail}
                onAdd={quickAdd}
              />
            ))}
          </div>
        </AnimatePresence>
      )}

      <DishDetail item={detail} onClose={() => setDetail(null)} onAdd={addItem} />
    </div>
  );
}
