export type MenuCategoryId =
  | "entradas"
  | "principais"
  | "padaria"
  | "pastelaria"
  | "bebidas";

export interface MenuCategory {
  id: MenuCategoryId;
  name: string;
  /** Subtítulo editorial curto. */
  tagline: string;
  description: string;
}

export interface MenuOptionChoice {
  id: string;
  label: string;
  /** Ajuste de preço em MZN, se aplicável. 0 = sem acréscimo. */
  priceDelta?: number;
}

export interface MenuOptionGroup {
  id: string;
  label: string;
  required: boolean;
  multiple: boolean;
  choices: MenuOptionChoice[];
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  description: string;
  /**
   * Preço em MZN. `null` quando ainda não confirmado pelo restaurante —
   * neste caso o frontend mostra "Sob consulta" e não publica valor fictício.
   */
  price: number | null;
  /** Caminho da fotografia. Placeholder quando o asset real ainda não existe. */
  image: string;
  /** Indica que a fotografia é um placeholder de marca, não foto real. */
  imagePlaceholder: boolean;
  available: boolean;
  featured?: boolean;
  options?: MenuOptionGroup[];
  /** Observação editorial opcional (ex.: sugestão de acompanhamento). */
  note?: string;
}

export interface CartLine {
  item: MenuItem;
  quantity: number;
  selectedOptions: Record<string, string[]>;
}
