"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { menuItems, getCategory } from "@/lib/menu";
import type { MenuItem } from "@/types/menu";
import { MenuCard } from "@/components/menu/MenuCard";
import { DishDetail } from "@/components/menu/DishDetail";
import { useCart } from "@/components/cart/CartProvider";
import { useToast } from "@/components/ui/Toast";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export function Highlights() {
  const featured = menuItems.filter((i) => i.featured).slice(0, 3);
  const [detail, setDetail] = useState<MenuItem | null>(null);
  const { addItem, open } = useCart();
  const toast = useToast();

  function quickAdd(item: MenuItem) {
    if (!item.available) return;
    addItem(item, 1, {});
    toast(`Adicionado: ${item.name}`, { actionLabel: "Ver pedido", onAction: open });
  }

  return (
    <section
      aria-labelledby="destaques-title"
      className="relative border-t border-warmwhite/8 bg-charcoal py-20 sm:py-28"
    >
      <div className="container-editorial">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow">Nesta semana</p>
            <h2
              id="destaques-title"
              className="display-serif mt-4 text-display-2 text-warmwhite"
            >
              O que sai do forno
            </h2>
            <p className="mt-4 max-w-lg text-[0.95rem] leading-relaxed text-muted">
              Uma seleção rotativa do que o Burako da Velha prepara todos os dias.
              Toque num prato para ver detalhes e juntá-lo ao pedido.
            </p>
          </div>
          <LinkButton href="/menu" variant="secondary" size="sm">
            Menu completo
            <ArrowUpRight size={15} aria-hidden="true" />
          </LinkButton>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((item, i) => (
            <Reveal key={item.id} delay={i * 110}>
              <MenuCard
                item={item}
                categoryName={getCategory(item.category)?.name ?? ""}
                onOpen={setDetail}
                onAdd={quickAdd}
              />
            </Reveal>
          ))}
        </div>
      </div>

      <DishDetail item={detail} onClose={() => setDetail(null)} onAdd={addItem} />
    </section>
  );
}
