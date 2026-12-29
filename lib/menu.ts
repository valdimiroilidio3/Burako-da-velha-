import type { MenuCategory, MenuItem } from "@/types/menu";

/**
 * ESTADO DOS DADOS DO MENU
 * ------------------------
 * Os dados abaixo são ILUSTRATIVOS e servem para demonstrar a experiência
 * digital. NÃO são preços nem pratos oficiais do Burako da Velha.
 *
 * Antes de publicar, o restaurante deve confirmar:
 *  - lista real de pratos e respetivas categorias;
 *  - preços em MZN;
 *  - disponibilidade;
 *  - opções adicionais (ex.: tamanho, acompanhamentos);
 *  - fotografias reais de cada prato.
 *
 * Enquanto `MENU_CONFIRMED` for `false`, a interface apresenta avisos claros
 * e usa "Sob consulta" em vez de valores fictícios.
 */
export const MENU_CONFIRMED = false;

export const MENU_DATA_NOTE =
  "Dados ilustrativos — aguarda confirmação oficial do restaurante.";

export const categories: MenuCategory[] = [
  {
    id: "entradas",
    name: "Entradas",
    tagline: "Para partilhar",
    description:
      "Aberturas lentas e sabores que preparam a mesa para o que vem a seguir.",
  },
  {
    id: "principais",
    name: "Pratos Principais",
    tagline: "Cozinha de matriz moçambicana",
    description:
      "Receitas de conforto, tempero presente e técnica de fogo e forno.",
  },
  {
    id: "padaria",
    name: "Padaria & Pão",
    tagline: "Forno diário",
    description:
      "Pão de cada dia, feito com tempo e farinha de qualidade.",
  },
  {
    id: "pastelaria",
    name: "Pastelaria",
    tagline: "Doce da casa",
    description:
      "Doçaria portuguesa e moçambicana, com o toque da pastelaria da velha.",
  },
  {
    id: "bebidas",
    name: "Bebidas",
    tagline: "Refresca e aquece",
    description: "Da refrescante à reconfortante, para cada hora do dia.",
  },
];

/**
 * Caminhos de imagem usam o sistema de placeholders de marca.
 * Quando as fotografias reais chegarem, basta substituir o valor de `image`
 * pelo caminho em /public/images/menu/ e mudar `imagePlaceholder` para false.
 */
export const menuItems: MenuItem[] = [
  // ----------------------------- ENTRADAS -----------------------------
  {
    id: "entrada-couve",
    name: "Couve à moda da casa",
    category: "entradas",
    description:
      "Couve refogada lentamente com alho e azeite, sobre um fundo de batata doce.",
    price: null,
    image: "placeholder:entradas",
    imagePlaceholder: true,
    available: true,
    featured: true,
    note: "Ideal para partilhar à mesa.",
  },
  {
    id: "entrada-camaron",
    name: "Camarão grelhado",
    category: "entradas",
    description:
      "Camarão fresco grelhado no carvão, com limão e piri-piri da casa.",
    price: null,
    image: "placeholder:entradas",
    imagePlaceholder: true,
    available: true,
  },
  // -------------------------- PRATOS PRINCIPAIS --------------------------
  {
    id: "principal-matapa",
    name: "Matapa",
    category: "principais",
    description:
      "Folhas de mandioca cozidas em leite de coco e amendoim, com peixe ou carne.",
    price: null,
    image: "placeholder:principais",
    imagePlaceholder: true,
    available: true,
    featured: true,
  },
  {
    id: "principal-frango",
    name: "Frango à zambeziana",
    category: "principais",
    description:
      "Frango marinado em limão e especiarias, grelhado e servido com arroz.",
    price: null,
    image: "placeholder:principais",
    imagePlaceholder: true,
    available: true,
  },
  {
    id: "principal-peixe",
    name: "Peixe fresco grelhado",
    category: "principais",
    description:
      "Peixe do dia grelhado no carvão, acompanhado de salada da estação.",
    price: null,
    image: "placeholder:principais",
    imagePlaceholder: true,
    available: false,
  },
  // --------------------------- PADARIA & PÃO ---------------------------
  {
    id: "padaria-pao-caseiro",
    name: "Pão caseiro",
    category: "padaria",
    description: "Pão de forma ou redondo, fornado diariamente na padaria.",
    price: null,
    image: "placeholder:padaria",
    imagePlaceholder: true,
    available: true,
    featured: true,
  },
  {
    id: "padaria-bolo-fuba",
    name: "Bolo de fuba",
    category: "padaria",
    description: "Bolo tradicional de farinha de milho, húmido e reconfortante.",
    price: null,
    image: "placeholder:padaria",
    imagePlaceholder: true,
    available: true,
  },
  // ----------------------------- PASTELARIA -----------------------------
  {
    id: "pastelaria-bolo-bolo",
    name: "Bolo da casa",
    category: "pastelaria",
    description: "Bolo de massa leve, recheio à escolha, feito na pastelaria.",
    price: null,
    image: "placeholder:pastelaria",
    imagePlaceholder: true,
    available: true,
    featured: true,
  },
  {
    id: "pastelaria-pao-doce",
    name: "Pão doce",
    category: "pastelaria",
    description: "Pequeno doce de massa fermentada, polvilhado com açúcar.",
    price: null,
    image: "placeholder:pastelaria",
    imagePlaceholder: true,
    available: true,
  },
  // ------------------------------ BEBIDAS ------------------------------
  {
    id: "bebida-sumos",
    name: "Sumos naturais",
    category: "bebidas",
    description: "Sumos da estação, espremidos no momento.",
    price: null,
    image: "placeholder:bebidas",
    imagePlaceholder: true,
    available: true,
  },
  {
    id: "bebida-cafe",
    name: "Café da casa",
    category: "bebidas",
    description: "Café moído e servido quente, com o ritual da esplanada.",
    price: null,
    image: "placeholder:bebidas",
    imagePlaceholder: true,
    available: true,
  },
];

export function getCategory(id: string): MenuCategory | undefined {
  return categories.find((c) => c.id === id);
}

export function getItemsByCategory(categoryId: string): MenuItem[] {
  return menuItems.filter((item) => item.category === categoryId);
}
