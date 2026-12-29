export type MenuCategoryId =
  | "padaria"
  | "pastelaria"
  | "restaurante"
  | "bebidas";

/**
 * De onde vem cada dado. Obrigatório porque o site não pode apresentar como
 * oficial aquilo que ainda não foi confirmado pela casa.
 *
 * oficial     — confirmado pelo restaurante (dono/editor do site)
 * avaliacoes  — citado por clientes em avaliações públicas
 * agregador   — lista de terceiros (menuweb/Google), sem garantia
 * a_confirmar — estrutura suposta do negócio, ainda sem confirmação
 */
export type ItemSource = "oficial" | "avaliacoes" | "agregador" | "a_confirmar";

/** Cor do marcador de proveniência na interface. */
export const SOURCE_TONE: Record<ItemSource, "ember" | "info" | "neutral" | "warning"> = {
  oficial: "ember",
  avaliacoes: "info",
  agregador: "neutral",
  a_confirmar: "warning",
};

export const SOURCE_LABEL: Record<ItemSource, string> = {
  oficial: "Confirmado pela casa",
  avaliacoes: "Citado em avaliações",
  agregador: "Fonte de terceiros",
  a_confirmar: "A confirmar",
};

export interface MenuCategory {
  id: MenuCategoryId;
  name: string;
  /** Subtítulo editorial curto. */
  tagline: string;
  description: string;
  /** As três salas são descrição oficial da página do restaurante. */
  room?: string;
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
   * Preço em MZN. `null` enquanto não confirmado — a interface mostra
   * "Sob consulta" e nunca publica valor fictício.
   */
  price: number | null;
  /** Caminho da fotografia. Placeholder quando o asset real ainda não existe. */
  image: string;
  /** true = ilustração provisória de marca (SVG), não ficheiro de imagem. */
  imagePlaceholder: boolean;
  /**
   * true = imagem de arte/direção (gerada), NÃO fotografia do prato da casa.
   * Mantém-se visível na interface até existir foto real.
   */
  imageIllustrative?: boolean;
  /** Proveniência do item — exibido na interface e usado na validação. */
  source: ItemSource;
  /** Citação/origem resumida, para transparência. */
  sourceNote?: string;
  /**
   * Nome exacto como aparece no cartão oficial. `false` significa que o nome
   * é descritivo (genérico), não o nome comercial real do prato.
   */
  exactName: boolean;
  available: boolean;
  featured?: boolean;
  options?: MenuOptionGroup[];
  note?: string;
}

export interface CartLine {
  item: MenuItem;
  quantity: number;
  selectedOptions: Record<string, string[]>;
}
