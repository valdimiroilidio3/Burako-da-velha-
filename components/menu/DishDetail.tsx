"use client";

import { useState } from "react";
import { Check, Minus, Plus, ShoppingCart } from "lucide-react";
import { SOURCE_LABEL, SOURCE_TONE, type MenuItem } from "@/types/menu";
import { MENU_CONFIRMED, getCategory } from "@/lib/menu";
import { formatMZN } from "@/lib/formatters";
import { Plate } from "@/components/ui/Plate";
import { Tag } from "@/components/ui/Tag";
import { Button } from "@/components/ui/Button";
import { Overlay } from "@/components/ui/Overlay";

interface DishDetailProps {
  item: MenuItem | null;
  onClose: () => void;
  onAdd: (item: MenuItem, qty: number, options: Record<string, string[]>) => void;
}

export function DishDetail({ item, onClose, onAdd }: DishDetailProps) {
  const [qty, setQty] = useState(1);
  const [options, setOptions] = useState<Record<string, string[]>>({});
  const [added, setAdded] = useState(false);

  const category = item ? getCategory(item.category) : undefined;
  const showPrice = item?.price != null && MENU_CONFIRMED;

  function toggle(groupId: string, choiceId: string, multiple: boolean) {
    setOptions((prev) => {
      const current = prev[groupId] ?? [];
      if (multiple) {
        return {
          ...prev,
          [groupId]: current.includes(choiceId)
            ? current.filter((c) => c !== choiceId)
            : [...current, choiceId],
        };
      }
      return { ...prev, [groupId]: [choiceId] };
    });
  }

  function handleAdd() {
    if (!item) return;
    onAdd(item, qty, options);
    setAdded(true);
    window.setTimeout(() => {
      setAdded(false);
      onClose();
      setQty(1);
      setOptions({});
    }, 900);
  }

  return (
    <Overlay open={Boolean(item)} onClose={onClose} title={item?.name ?? "Prato"}>
      {item && (
        <div className="grid sm:grid-cols-2">
          <Plate
            src={item.image}
            placeholder={item.imagePlaceholder}
            illustrative={item.imageIllustrative}
            alt={`${item.name} — ${category?.name ?? ""} do Burako da Velha`}
            className="h-56 w-full sm:h-full sm:min-h-[420px]"
            sizes="(min-width: 640px) 50vw, 100vw"
            aspect="auto"
          />

          <div className="flex flex-col p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 pr-10">
              {category && <Tag tone="ember">{category.name}</Tag>}
              {!item.available && <Tag tone="danger">Indisponível</Tag>}
              {!MENU_CONFIRMED && <Tag tone="warning">Dados por confirmar</Tag>}
            </div>

            <h2 className="display-serif mt-4 text-3xl leading-tight text-warmwhite sm:text-4xl">
              {item.name}
            </h2>

            <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
              {item.description}
            </p>

            {item.note && (
              <p className="mt-3 text-sm italic text-ember-300/85">{item.note}</p>
            )}

            <div className="mt-4 rounded-xl border border-warmwhite/10 bg-warmwhite/[0.03] p-4">
              <p className="flex flex-wrap items-center gap-2 text-[0.6rem] uppercase tracking-[0.18em] text-warmwhite/70">
                <Tag tone={SOURCE_TONE[item.source]}>{SOURCE_LABEL[item.source]}</Tag>
                {!item.exactName && (
                  <span className="text-faint">nome descritivo, não o nome do cartão</span>
                )}
              </p>
              {item.sourceNote && (
                <blockquote className="mt-2.5 border-l border-ember/40 pl-3 text-xs italic leading-relaxed text-muted">
                  {item.sourceNote}
                </blockquote>
              )}
            </div>

            <div className="mt-5 flex items-baseline gap-3 border-y border-warmwhite/10 py-4">
              {showPrice ? (
                <>
                  <span className="display-serif text-3xl text-ember">
                    {formatMZN(item.price as number)}
                  </span>
                  <span className="text-[0.6rem] uppercase tracking-[0.18em] text-faint">
                    por pessoa
                  </span>
                </>
              ) : (
                <span className="text-[0.7rem] uppercase tracking-[0.18em] text-faint">
                  Preço a confirmar com o restaurante
                </span>
              )}
            </div>

            {item.options && item.options.length > 0 && (
              <div className="mt-5 space-y-5">
                {item.options.map((group) => (
                  <fieldset key={group.id}>
                    <legend className="mb-2 text-[0.65rem] uppercase tracking-[0.18em] text-warmwhite/70">
                      {group.label}
                      {group.required && <span className="ml-1 text-ember">*</span>}
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {group.choices.map((choice) => {
                        const selected = (options[group.id] ?? []).includes(choice.id);
                        return (
                          <button
                            key={choice.id}
                            type="button"
                            onClick={() => toggle(group.id, choice.id, group.multiple)}
                            aria-pressed={selected}
                            className={[
                              "inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 text-xs transition-all duration-200",
                              selected
                                ? "border-ember bg-ember/15 text-ember"
                                : "border-warmwhite/15 text-warmwhite/70 hover:border-warmwhite/40",
                            ].join(" ")}
                          >
                            {selected && <Check size={13} aria-hidden="true" />}
                            {choice.label}
                            {choice.priceDelta ? (
                              <span className="text-[0.65rem] text-faint">
                                +{formatMZN(choice.priceDelta)}
                              </span>
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                ))}
              </div>
            )}

            <div className="mt-auto pt-7">
              <div className="flex items-center gap-3">
                <div
                  className="flex items-center rounded-full border border-warmwhite/15"
                  role="group"
                  aria-label="Quantidade"
                >
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="grid h-11 w-11 place-items-center text-warmwhite/70 transition hover:text-ember disabled:opacity-30"
                    disabled={qty <= 1}
                    aria-label="Diminuir quantidade"
                  >
                    <Minus size={15} aria-hidden="true" />
                  </button>
                  <span aria-live="polite" className="w-8 text-center text-sm tabular-nums">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(99, q + 1))}
                    className="grid h-11 w-11 place-items-center text-warmwhite/70 transition hover:text-ember"
                    aria-label="Aumentar quantidade"
                  >
                    <Plus size={15} aria-hidden="true" />
                  </button>
                </div>

                <Button
                  onClick={handleAdd}
                  disabled={!item.available}
                  loading={added}
                  className="flex-1"
                  size="md"
                >
                  {added ? (
                    "No pedido"
                  ) : (
                    <>
                      <ShoppingCart size={15} aria-hidden="true" />
                      Adicionar ao pedido
                    </>
                  )}
                </Button>
              </div>

              {!item.available && (
                <p className="mt-3 text-xs text-darkred-300">
                  Este prato não está disponível hoje. Fale connosco pelo WhatsApp
                  para alternativas.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </Overlay>
  );
}
