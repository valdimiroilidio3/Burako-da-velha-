/** Formatação de valores e texto para a interface do Burako da Velha. */

const mznFormatter = new Intl.NumberFormat("pt-MZ", {
  style: "decimal",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Formata um valor em MZN sem símbolo de moeda (o símbolo é MZN). */
export function formatMZN(value: number): string {
  return `${mznFormatter.format(value)} MZN`;
}

/** Versão compacta, sem casas decimais, para botões e resumos. */
export function formatMZNShort(value: number): string {
  const rounded = Math.round(value);
  return `${new Intl.NumberFormat("pt-MZ").format(rounded)} MZN`;
}

/** Texto alternativo amigável para imagens. */
export function altText(label: string): string {
  return `${label} — Burako da Velha, Matola, Moçambique`;
}

/** Normaliza uma string para usar em âncoras/ids de secção. */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
