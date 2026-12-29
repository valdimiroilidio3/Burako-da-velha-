"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, Trash2, TriangleAlert } from "lucide-react";
import { Overlay } from "@/components/ui/Overlay";
import { useCart } from "@/components/cart/CartProvider";
import { formatMZN } from "@/lib/formatters";
import { MENU_CONFIRMED } from "@/lib/menu";
import { siteConfig } from "@/lib/site";
import {
  buildOrderMessage,
  buildWhatsappUrl,
  computeLineTotals,
  type OrderDetails,
  type OrderType,
} from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { RadioCards, TextArea, TextField } from "@/components/ui/Field";
import { Tag } from "@/components/ui/Tag";
import { useToast } from "@/components/ui/Toast";

type Step = "cart" | "checkout";

/** Serviços confirmados pelo restaurante (ver ASSETS-NECESSARIOS.md). */
const DELIVERY_CONFIRMED = siteConfig.deliveryConfirmed;

interface FormErrors {
  customerName?: string;
  contact?: string;
  address?: string;
}

const emptyOrder: OrderDetails = {
  customerName: "",
  contact: "",
  orderType: "levantar",
  address: "",
  notes: "",
};

export function CartDrawer() {
  const { lines, isOpen, close, updateQuantity, removeLine, clear, subtotal, valid } =
    useCart();
  const [step, setStep] = useState<Step>("cart");
  const [order, setOrder] = useState<OrderDetails>(emptyOrder);
  const [errors, setErrors] = useState<FormErrors>({});
  const [sending, setSending] = useState(false);
  const [ready, setReady] = useState(false);
  const toast = useToast();

  const totals = useMemo(() => computeLineTotals(lines), [lines]);
  const hasUnconfirmedPrice = totals.some((t) => t.unitPrice === 0);
  const message = useMemo(
    () => (lines.length ? buildOrderMessage(lines, order) : ""),
    [lines, order]
  );

  const unavailable = lines.filter((l) => !l.item.available);

  function validate(): boolean {
    const next: FormErrors = {};
    if (order.customerName.trim().length < 2) {
      next.customerName = "Indique o nome para o pedido.";
    }
    const contact = order.contact.trim();
    if (contact.length < 8) {
      next.contact = "Indique um telefone ou e-mail de contacto.";
    } else if (!/^[+\d][\d\s-]{6,}$/.test(contact) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) {
      next.contact = "Contacto inválido — use um telefone ou e-mail.";
    }
    if (order.orderType === "entrega" && (order.address ?? "").trim().length < 6) {
      next.address = "Indique a morada de entrega.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSend() {
    if (!validate()) {
      toast("Revise os campos assinalados antes de enviar.");
      return;
    }
    setSending(true);
    // O envio acontece fora do site: abrimos o WhatsApp com a mensagem revista.
    window.setTimeout(() => {
      window.open(buildWhatsappUrl(message), "_blank", "noopener,noreferrer");
      setSending(false);
      setReady(true);
    }, 450);
  }

  function handleClose() {
    close();
    window.setTimeout(() => {
      setStep("cart");
      setReady(false);
    }, 350);
  }

  return (
    <Overlay
      open={isOpen}
      onClose={handleClose}
      placement="right"
      title={step === "cart" ? "O seu pedido" : "Finalizar pedido"}
      describedById="cart-desc"
    >
      <p id="cart-desc" className="sr-only">
        Revise os artigos do pedido e envie-os para o WhatsApp do restaurante.
      </p>

      <div className="flex min-h-full flex-col">
        {/* Cabeçalho */}
        <div className="border-b border-warmwhite/10 px-6 pb-5 pt-6">
          {step === "checkout" ? (
            <button
              type="button"
              onClick={() => setStep("cart")}
              className="mb-3 inline-flex min-h-[44px] items-center gap-2 text-[0.62rem] uppercase tracking-[0.18em] text-faint transition hover:text-ember"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              Voltar ao pedido
            </button>
          ) : null}
          <h2 className="display-serif text-2xl text-warmwhite">
            {step === "cart" ? "O seu pedido" : "Dados do pedido"}
          </h2>
          <p className="mt-1 text-xs text-faint">
            {step === "cart"
              ? `${lines.length} ${lines.length === 1 ? "artigo" : "artigos"} · guardado neste dispositivo`
              : "Enviamos por WhatsApp — sem pagamentos no site."}
          </p>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 py-16 text-center">
            <div className="w-[74px] overflow-hidden rounded-xl border border-warmwhite/15 bg-[#e9e1cf] p-1 rotate-[-3deg]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/brand/velha-prato-420.jpg"
                alt=""
                aria-hidden="true"
                width={68}
                height={121}
                className="w-full rounded-lg"
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="display-serif text-xl text-warmwhite">Ainda sem artigos</p>
            <p className="text-sm text-muted">
              Junte pratos do menu e envie o pedido para o WhatsApp do restaurante.
            </p>
            <Button variant="secondary" size="sm" onClick={handleClose}>
              Continuar a ver
            </Button>
          </div>
        ) : (
          <>
            {unavailable.length > 0 && (
              <div className="mx-6 mt-5 flex items-start gap-3 rounded-xl border border-darkred-300/40 bg-darkred/15 p-4">
                <TriangleAlert size={16} className="mt-0.5 shrink-0 text-darkred-300" aria-hidden="true" />
                <div className="text-xs leading-relaxed text-warmwhite/85">
                  <p className="font-medium text-darkred-300">
                    Artigos indisponíveis no pedido
                  </p>
                  <p className="mt-1 text-faint">
                    {unavailable.map((l) => l.item.name).join(", ")} — remova ou
                    pergunte alternativas no WhatsApp.
                  </p>
                </div>
              </div>
            )}

            {step === "cart" ? (
              <ul className="flex-1 divide-y divide-warmwhite/8 px-6 py-2">
                {lines.map((line) => {
                  const key = `${line.item.id}::${Object.keys(line.selectedOptions)
                    .sort()
                    .map((k) => `${k}:${line.selectedOptions[k].join("+")}`)
                    .join("|")}`;
                  const total = totals.find((t) => t.line === line)?.total ?? 0;
                  return (
                    <li key={key} className="flex gap-4 py-4">
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium leading-snug text-warmwhite">
                          {line.item.name}
                        </p>
                        {Object.values(line.selectedOptions).flat().length > 0 && (
                          <p className="mt-1 text-[0.7rem] text-faint">
                            {Object.values(line.selectedOptions).flat().length} opção(ões)
                          </p>
                        )}
                        <div className="mt-2.5 flex items-center gap-3">
                          <div className="flex items-center rounded-full border border-warmwhite/15">
                            <button
                              type="button"
                              onClick={() => updateQuantity(key, line.quantity - 1)}
                              aria-label={`Diminuir ${line.item.name}`}
                              className="grid h-9 w-9 place-items-center text-warmwhite/70 transition hover:text-ember"
                            >
                              −
                            </button>
                            <span className="w-7 text-center text-xs tabular-nums">
                              {line.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(key, line.quantity + 1)}
                              aria-label={`Aumentar ${line.item.name}`}
                              className="grid h-9 w-9 place-items-center text-warmwhite/70 transition hover:text-ember"
                            >
                              +
                            </button>
                          </div>
                          <span className="text-xs text-faint">
                            {line.item.price != null && MENU_CONFIRMED
                              ? formatMZN(total)
                              : "Sob consulta"}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeLine(key)}
                            className="ml-auto inline-flex min-h-[44px] items-center gap-1 text-[0.6rem] uppercase tracking-[0.16em] text-warmwhite/40 transition hover:text-darkred-300"
                          >
                            <Trash2 size={13} aria-hidden="true" />
                            Remover
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="flex-1 space-y-5 px-6 py-6">
                <TextField
                  label="Nome"
                  requiredMark
                  autoComplete="name"
                  value={order.customerName}
                  onChange={(e) => setOrder({ ...order, customerName: e.target.value })}
                  error={errors.customerName}
                  placeholder="O seu nome"
                />
                <TextField
                  label="Contacto"
                  requiredMark
                  type="tel"
                  autoComplete="tel"
                  value={order.contact}
                  onChange={(e) => setOrder({ ...order, contact: e.target.value })}
                  error={errors.contact}
                  placeholder="+258 …"
                  hint="Telefone ou e-mail para o restaurante responder."
                />
                <RadioCards<OrderType>
                  legend="Tipo de pedido"
                  name="order-type"
                  value={order.orderType}
                  onChange={(v) => setOrder({ ...order, orderType: v })}
                  options={[
                    {
                      value: "levantar",
                      label: "Levantar / comer no espaço",
                      description: "Mesa no interior ou na esplanada (EN4, Matola).",
                    },
                    {
                      value: "entrega",
                      label: "Entrega",
                      description: DELIVERY_CONFIRMED
                        ? "Entregamos na zona da Matola."
                        : "Serviço ainda não confirmado pelo restaurante.",
                      disabled: !DELIVERY_CONFIRMED,
                    },
                  ]}
                />
                {order.orderType === "entrega" && (
                  <TextField
                    label="Morada"
                    requiredMark
                    value={order.address ?? ""}
                    onChange={(e) => setOrder({ ...order, address: e.target.value })}
                    error={errors.address}
                    placeholder="Bairro, rua, ponto de referência"
                  />
                )}
                <TextArea
                  label="Observações"
                  value={order.notes ?? ""}
                  onChange={(e) => setOrder({ ...order, notes: e.target.value })}
                  placeholder="Horário pretendido, alergias, quantidade de pessoas…"
                />

                <div className="surface rounded-xl p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[0.62rem] uppercase tracking-[0.18em] text-warmwhite/70">
                      Mensagem a enviar
                    </p>
                    <Tag tone={ready ? "ember" : "warning"}>
                      {ready ? "Aberto no WhatsApp" : "Preparado para envio"}
                    </Tag>
                  </div>
                  <pre className="mt-3 max-h-56 overflow-auto whitespace-pre-wrap break-words font-sans text-[0.75rem] leading-relaxed text-muted">
                    {message || "Adicione artigos ao pedido."}
                  </pre>
                </div>

                <p className="text-[0.7rem] leading-relaxed text-faint">
                  Enviar pelo WhatsApp não confirma a encomenda. O restaurante
                  responde a confirmar disponibilidade, total e horário.
                </p>
              </div>
            )}

            {/* Rodapé fixo */}
            <div className="sticky bottom-0 border-t border-warmwhite/10 bg-charcoal-900/97 px-6 py-5 backdrop-blur-md">
              <div className="flex items-baseline justify-between">
                <span className="text-[0.62rem] uppercase tracking-[0.18em] text-faint">
                  Subtotal
                </span>
                <span className="display-serif text-2xl text-warmwhite">
                  {subtotal > 0 && MENU_CONFIRMED
                    ? formatMZN(subtotal)
                    : hasUnconfirmedPrice
                    ? "Sob consulta"
                    : formatMZN(subtotal)}
                </span>
              </div>

              {step === "cart" ? (
                <div className="mt-4 flex flex-col gap-2.5">
                  <Button
                    onClick={() => setStep("checkout")}
                    disabled={!valid}
                    fullWidth
                    size="md"
                  >
                    Continuar para o pedido
                  </Button>
                  <button
                    type="button"
                    onClick={() => {
                      clear();
                      toast("Pedido limpo.");
                    }}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 text-[0.62rem] uppercase tracking-[0.18em] text-warmwhite/45 transition hover:text-darkred-300"
                  >
                    <Trash2 size={13} aria-hidden="true" />
                    Limpar pedido
                  </button>
                </div>
              ) : (
                <Button
                  onClick={handleSend}
                  loading={sending}
                  disabled={!valid}
                  fullWidth
                  size="md"
                >
                  {ready ? "Reabrir WhatsApp" : "Confirmar e enviar por WhatsApp"}
                </Button>
              )}

              <p className="mt-3 text-center text-[0.62rem] text-faint">
                {siteConfig.phone}
              </p>
            </div>
          </>
        )}
      </div>
    </Overlay>
  );
}
