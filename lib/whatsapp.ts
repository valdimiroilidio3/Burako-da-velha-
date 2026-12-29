import type { CartLine, MenuItem } from "@/types/menu";
import { formatMZN } from "@/lib/formatters";
import { siteConfig } from "@/lib/site";

export type OrderType = "levantar" | "entrega";

export interface OrderDetails {
  customerName: string;
  contact: string;
  orderType: OrderType;
  address?: string;
  notes?: string;
}

export interface LineTotal {
  line: CartLine;
  unitPrice: number; // 0 quando o preço não está confirmado
  total: number;
}

/** Calcula o preço unitário de uma linha (base + opções confirmadas). */
export function lineUnitPrice(line: CartLine): number {
  if (line.item.price == null) return 0;
  let total = line.item.price;
  if (line.item.options && line.selectedOptions) {
    for (const group of line.item.options) {
      const selected = line.selectedOptions[group.id] ?? [];
      for (const choiceId of selected) {
        const choice = group.choices.find((c) => c.id === choiceId);
        if (choice?.priceDelta) total += choice.priceDelta;
      }
    }
  }
  return total;
}

export function computeLineTotals(lines: CartLine[]): LineTotal[] {
  return lines.map((line) => {
    const unit = lineUnitPrice(line);
    return { line, unitPrice: unit, total: unit * line.quantity };
  });
}

export function cartSubtotal(lines: CartLine[]): number {
  return computeLineTotals(lines).reduce((sum, lt) => sum + lt.total, 0);
}

function formatOrderType(type: OrderType): string {
  return type === "levantar" ? "Levantar no restaurante" : "Entrega";
}

/**
 * Constrói a mensagem de encomenda a partir dos dados REAIS do carrinho.
 * Itens sem preço confirmado são apresentados como "Sob consulta".
 */
export function buildOrderMessage(
  lines: CartLine[],
  order: OrderDetails
): string {
  const totals = computeLineTotals(lines);
  const hasUnconfirmed = totals.some((t) => t.unitPrice === 0);
  const subtotal = totals.reduce((sum, t) => sum + t.total, 0);

  const header = "Olá, Burako da Velha! Gostaria de fazer o seguinte pedido:";
  const itemsBlock = totals
    .map((t) => {
      const priceLabel =
        t.unitPrice > 0 ? formatMZN(t.unitPrice) : "Sob consulta";
      let line = `• ${t.line.quantity}× ${t.line.item.name} — ${priceLabel}`;
      const opts = t.line.selectedOptions
        ? Object.entries(t.line.selectedOptions)
            .flatMap(([groupId, choiceIds]) => {
              const group = t.line.item.options?.find((g) => g.id === groupId);
              if (!group) return [];
              return choiceIds.map((cid) => {
                const c = group.choices.find((ch) => ch.id === cid);
                return c ? c.label : cid;
              });
            })
            .filter(Boolean)
        : [];
      if (opts.length) line += `\n   (${opts.join(", ")})`;
      return line;
    })
    .join("\n");

  const subtotalLine =
    `Subtotal: ${subtotal > 0 ? formatMZN(subtotal) : "Sob consulta"}` +
    (hasUnconfirmed ? " (parcial — itens por confirmar)" : "");

  const footerLines = [
    "",
    `Nome: ${order.customerName}`.trim(),
    `Contacto: ${order.contact}`.trim(),
    `Tipo de pedido: ${formatOrderType(order.orderType)}`,
  ];
  if (order.orderType === "entrega" && order.address) {
    footerLines.push(`Morada: ${order.address}`);
  }
  if (order.notes) {
    footerLines.push(`Observações: ${order.notes}`);
  }
  footerLines.push("Podem confirmar a disponibilidade, por favor?");

  return [header, "", itemsBlock, "", subtotalLine, ...footerLines].join("\n");
}

/**
 * Gera o link wa.me com a mensagem devidamente codificada.
 * O número é normalizado para dígitos — wa.me rejeita "+" e espaços.
 */
export function buildWhatsappUrl(message: string): string {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Texto curto para partilha/pré-visualização. */
export function cartSummaryText(lines: CartLine[]): string {
  const count = lines.reduce((n, l) => n + l.quantity, 0);
  return `${count} ${count === 1 ? "artigo" : "artigos"}`;
}

export function isCartValid(lines: CartLine[]): boolean {
  return lines.length > 0 && lines.every((l) => l.item.available);
}

export type { MenuItem };
