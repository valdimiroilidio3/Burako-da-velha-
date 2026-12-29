import type { MenuCategory, MenuItem } from "@/types/menu";

/**
 * ESTADO DOS DADOS DO MENU — 2.ª revisão (com verificação externa)
 * ---------------------------------------------------------------
 * Não existe carta oficial pública deste restaurante com preços: as páginas de
 * terceiros (menuweb, agregadores) só trazem etiquetas automáticas — pão,
 * cerveja, café — e o link do Facebook não é acessível sem sessão iniciada.
 *
 * Por isso este cartão NÃO é uma lista de pratos oficiais. Cada item traz um
 * campo `source` que diz de onde veio:
 *
 *   oficial     confirmado pela casa  → zero itens nesta versão
 *   avaliacoes  citado por clientes em avaliações públicas
 *   agregador   lista de terceiros, sem garantia
 *   a_confirmar estrutura inferida do negócio
 *
 * A estrutura segue a descrição OFICIAL da página do restaurante:
 * "O Burako da Velha é constituído por três salas, a sala de Padaria
 *  Pastelaria, a sala de restaurante e uma 'esplanada'".
 *
 * Para publicar a carta real é preciso do dono: nomes exactos, preços em MZN,
 * disponibilidade e fotografias (ver ASSETS-PENDENTES.md §2).
 */
export const MENU_CONFIRMED = false;

export const MENU_DATA_NOTE =
  "Cartão em construção: os itens abaixo vêm de fontes públicas e ainda não foram confirmados pela casa. Nomes, preços e disponibilidade podem mudar.";

/** As três salas são descrição oficial da página do restaurante. */
export const ROOMS_DESCRIPTION =
  "O Burako da Velha é constituído por três salas: a sala de Padaria Pastelaria, a sala de restaurante e uma esplanada.";

export const categories: MenuCategory[] = [
  {
    id: "padaria",
    name: "Padaria",
    tagline: "Sala 1 · forno diário",
    description:
      "A padaria é a sala que abre o dia. O pão fresco é o item mais citado por quem visita a casa.",
    room: "Padaria Pastelaria",
  },
  {
    id: "pastelaria",
    name: "Pastelaria",
    tagline: "Sala 1 · doces e bolos",
    description:
      "Bolos e docaria da casa, mostrados ao balcão e pedidos à sobremesa.",
    room: "Padaria Pastelaria",
  },
  {
    id: "restaurante",
    name: "Restaurante",
    tagline: "Sala 2 · cozinha portuguesa e mariscos",
    description:
      "A sala de mesa. As avaliações descrevem a cozinha como maioritariamente portuguesa, com variedade de pratos de marisco.",
    room: "Sala de restaurante",
  },
  {
    id: "bebidas",
    name: "Bebidas",
    tagline: "Sala 2 e esplanada",
    description:
      "Da cerveja bem fresca ao café da tarde, servidas na sala e na esplanada.",
    room: "Restaurante e esplanada",
  },
];

export const menuItems: MenuItem[] = [
  // ------------------------------- PADARIA -------------------------------
  {
    id: "padaria-pao-fresco",
    name: "Pão fresco do dia",
    category: "padaria",
    description:
      "Pão cozido na padaria da casa, vendido ao balcão ao longo do dia.",
    price: null,
    image: "/images/menu/pao-fresco.jpg",
    imagePlaceholder: false,
    imageIllustrative: true,
    source: "avaliacoes",
    sourceNote:
      "«Nice place to Eat ..specially fresh bread» e «the freshest bread ever» — avaliações públicas.",
    exactName: false,
    available: true,
    featured: true,
  },
  // ------------------------------ PASTELARIA ------------------------------
  {
    id: "pastelaria-bolos",
    name: "Bolos e docaria da casa",
    category: "pastelaria",
    description:
      "Bolos e doces feitos na pastelaria, expostos ao balcão para levar ou comer na mesa.",
    price: null,
    image: "/images/menu/bolos-casaria.jpg",
    imagePlaceholder: false,
    imageIllustrative: true,
    source: "avaliacoes",
    sourceNote:
      "«Very nice bakery excelent bread and cakes» — avaliação pública.",
    exactName: false,
    available: true,
    featured: true,
  },
  {
    id: "pastelaria-sobremesas",
    name: "Sobremesas",
    category: "pastelaria",
    description:
      "Fecho de refeição escolhido ao balcão; a equipa ajuda na escolha.",
    price: null,
    image: "/images/menu/sobremesas.jpg",
    imagePlaceholder: false,
    imageIllustrative: true,
    source: "avaliacoes",
    sourceNote:
      "«staff were very helpful in choosing deserts» — avaliação pública.",
    exactName: false,
    available: true,
  },
  // ------------------------------ RESTAURANTE ------------------------------
  {
    id: "restaurante-cozinha-portuguesa",
    name: "Cozinha portuguesa",
    category: "restaurante",
    description:
      "O núcleo do cartão da sala de restaurante: pratos de cozinha portuguesa servidos ao almoço e ao jantar.",
    price: null,
    image: "/images/menu/cozinha-portuguesa.jpg",
    imagePlaceholder: false,
    imageIllustrative: true,
    source: "avaliacoes",
    sourceNote:
      "«the menu is mostly Portuguese food», «Portuguese cuisine right by the N4 road» — avaliações públicas.",
    exactName: false,
    available: true,
    featured: true,
    note: "Pede-se ao restaurante a lista exacta dos pratos desta secção.",
  },
  {
    id: "restaurante-leitao",
    name: "Leitão",
    category: "restaurante",
    description:
      "O prato singled por um visitante como paragem obrigatória da casa.",
    price: null,
    image: "/images/menu/leitao.jpg",
    imagePlaceholder: false,
    imageIllustrative: true,
    source: "avaliacoes",
    sourceNote:
      "«if you go there you must try their leitao» — avaliação pública.",
    exactName: true,
    available: true,
  },
  {
    id: "restaurante-mariscos",
    name: "Peixe e mariscos",
    category: "restaurante",
    description:
      "Variedade de pratos de marisco e peixe, além da cozinha portuguesa.",
    price: null,
    image: "/images/menu/peixe-mariscos.jpg",
    imagePlaceholder: false,
    imageIllustrative: true,
    source: "avaliacoes",
    sourceNote:
      "«They also have a variety of seafood dishes too»; categorias públicas: Seafood.",
    exactName: false,
    available: true,
  },
  // ------------------------------- BEBIDAS -------------------------------
  {
    id: "bebidas-cerveja",
    name: "Cerveja ao pressão",
    category: "bebidas",
    description:
      "Cerveja fresca ao balcão e na esplanada — a mais referida nas visitas.",
    price: null,
    image: "/images/menu/cerveja-pressao.jpg",
    imagePlaceholder: false,
    imageIllustrative: true,
    source: "avaliacoes",
    sourceNote:
      "«love the cold beer» e «Nice cool draft 2M» — avaliações públicas.",
    exactName: false,
    available: true,
  },
  {
    id: "bebidas-cafe",
    name: "Café",
    category: "bebidas",
    description: "Café servido ao balcão da padaria e na esplanada.",
    price: null,
    image: "/images/menu/cafe.jpg",
    imagePlaceholder: false,
    imageIllustrative: true,
    source: "agregador",
    sourceNote: "Categoria 'Hot Drinks: Coffee' em lista de terceiros.",
    exactName: false,
    available: true,
  },
];

/** Legenda de proveniência mostrada no topo do cartão. */
export const SOURCE_LEGEND = [
  { label: "citado em avaliações", meaning: "clientes em listas públicas" },
  { label: "fonte de terceiros", meaning: "agregador, sem garantia" },
  { label: "a confirmar", meaning: "ainda sem confirmação da casa" },
  { label: "confirmado pela casa", meaning: "oficial" },
];

export function getCategory(id: string): MenuCategory | undefined {
  return categories.find((c) => c.id === id);
}

export function getItemsByCategory(categoryId: string): MenuItem[] {
  return menuItems.filter((item) => item.category === categoryId);
}

/** Itens já confirmados pela casa (hoje: nenhum). */
export function confirmedItems(): MenuItem[] {
  return menuItems.filter((i) => i.source === "oficial");
}

/** Contagem por proveniência, para o resumo de estado do cartão. */
export function sourceCounts(): Record<string, number> {
  return menuItems.reduce<Record<string, number>>((acc, i) => {
    acc[i.source] = (acc[i.source] ?? 0) + 1;
    return acc;
  }, {});
}
