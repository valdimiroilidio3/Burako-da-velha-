"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BadgeCheck, Plus, Quote } from "lucide-react";
import { SOURCE_LABEL, SOURCE_TONE, type MenuItem } from "@/types/menu";
import { MENU_CONFIRMED } from "@/lib/menu";
import { formatMZN } from "@/lib/formatters";
import { Plate } from "@/components/ui/Plate";
import { Tag } from "@/components/ui/Tag";

interface MenuCardProps {
  item: MenuItem;
  categoryName: string;
  onOpen: (item: MenuItem) => void;
  onAdd: (item: MenuItem) => void;
}

export function MenuCard({ item, categoryName, onOpen, onAdd }: MenuCardProps) {
  const reduce = useReducedMotion();
  const showPrice = item.price != null && MENU_CONFIRMED;
  const isUnavailable = !item.available;

  return (
    <motion.article
      layout={!reduce}
      initial={reduce ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="group surface relative flex flex-col overflow-hidden rounded-2xl transition-[border-color,transform,box-shadow] duration-500 ease-editorial hover:-translate-y-1 hover:border-ember/40 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]"
    >
      <button
        type="button"
        onClick={() => onOpen(item)}
        className="absolute inset-0 z-10 text-[0.5px] text-transparent"
        aria-label={`Ver detalhes de ${item.name}`}
      />

      <div className="relative">
        <Plate
          src={item.image}
          placeholder={item.imagePlaceholder}
          illustrative={item.imageIllustrative}
          alt={
            isUnavailable
              ? `${item.name} — temporariamente indisponível`
              : `${item.name}, ${categoryName} do Burako da Velha`
          }
          aspect="4 / 3"
          hoverZoom
          sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
        {isUnavailable && (
          <span className="absolute inset-0 z-[5] grid place-items-center bg-charcoal-950/72">
            <Tag tone="danger">Esgotado hoje</Tag>
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="display-serif text-xl leading-tight text-warmwhite sm:text-[1.35rem]">
            {item.name}
          </h3>
          <span className="shrink-0 text-right">
            {showPrice ? (
              <span className="display-serif text-lg text-ember">
                {formatMZN(item.price as number)}
              </span>
            ) : (
              <span className="text-[0.6rem] uppercase tracking-[0.16em] text-faint">
                Sob consulta
              </span>
            )}
          </span>
        </div>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
          {item.description}
        </p>

        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          <Tag
            tone={SOURCE_TONE[item.source]}
            icon={
              item.source === "oficial" ? (
                <BadgeCheck size={11} aria-hidden="true" />
              ) : (
                <Quote size={10} aria-hidden="true" />
              )
            }
          >
            {SOURCE_LABEL[item.source]}
          </Tag>
          {!item.exactName && (
            <span className="text-[0.58rem] uppercase tracking-[0.14em] text-faint">
              nome descritivo
            </span>
          )}
        </div>

        {item.note && (
          <p className="mt-3 text-xs italic text-ember-300/80">{item.note}</p>
        )}

        <div className="relative z-20 mt-5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onOpen(item)}
            className="text-[0.62rem] uppercase tracking-[0.2em] text-warmwhite/50 underline-offset-4 transition hover:text-ember hover:underline"
          >
            Detalhes
          </button>

          <button
            type="button"
            disabled={isUnavailable}
            onClick={() => onAdd(item)}
            className={[
              "inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-[0.62rem] uppercase tracking-[0.18em] transition-all duration-300",
              isUnavailable
                ? "cursor-not-allowed border border-warmwhite/10 text-warmwhite/25"
                : "border border-ember/45 bg-ember/12 text-ember hover:bg-ember hover:text-warmwhite active:scale-95",
            ].join(" ")}
            aria-label={`Adicionar ${item.name} ao pedido`}
          >
            <Plus size={14} aria-hidden="true" />
            Adicionar
          </button>
        </div>
      </div>
    </motion.article>
  );
}
