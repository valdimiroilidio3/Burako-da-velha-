/**
 * Configuração central da marca e contactos.
 *
 * Cada campo marcado com [confirmado] veio do dono do site ou da página
 * oficial. Os campos [terceiros] vêm de listagens públicas e têm a fonte e a
 * data de consulta: são úteis para revisão, mas não são afirmados como oficiais.
 */

export const siteConfig = {
  name: "Burako da Velha",
  legalName: "Burako da Velha",
  tagline: "Restaurante · Padaria · Pastelaria",
  // [confirmado] estrutura das três salas, da página oficial do restaurante.
  roomsDescription:
    "O Burako da Velha é constituído por três salas: a sala de Padaria Pastelaria, a sala de restaurante e uma esplanada.",
  description:
    "Restaurante, padaria, pastelaria e esplanada na EN4, Matola, Moçambique. Três salas no mesmo endereço: o forno que abre o dia, a mesa de cozinha portuguesa e mariscos, e a esplanada para ficar.",
  // [confirmado] EN4 / N4, Matola.
  address: {
    street: "EN4",
    city: "Matola",
    region: "Maputo",
    country: "Moçambique",
    countryCode: "MZ",
    postal: "800",
  },
  // [terceiros] código Plus (Google) reportado por listagens públicas.
  // As fontes divergem entre si — guardado para que a casa confirme o pin.
  plusCodes: ["3F43+M53", "3F43+M4Q", "3F43+VC5"],
  // [terceiros] coordenadas publicadas por listagem pública de 2026.
  geo: {
    latitude: -25.94262,
    longitude: 32.45332,
    confirmed: false,
  },
  // [confirmado] telefone publicado pelo dono do site.
  phone: "+258 84 378 9970",
  // Formato exigido por wa.me: apenas dígitos, sem "+" nem espaços.
  whatsappNumber: "258843789970",
  // [confirmado] número igual ao publicado — reforça a sua autenticidade.
  phoneCorroborated: true,
  // [terceiros] página com a descrição oficial das três salas.
  facebook: "https://www.facebook.com/Burako-da-Velha-586512694784217/",
  // [confirmado] link partilhado pelo dono do site.
  facebookShare: "https://www.facebook.com/share/1Cxc7xEKqR/",
  waze: "https://www.waze.com/pt-PT/live-map/directions/mz/maputo-province/matola/restaurante-burako-da-velha?to=place.ChIJMVN6oFGP5h4RXFwzy7lOqT4",
  email: null as string | null,
  /**
   * HORÁRIOS — as fontes públicas divergem, por isso não são afirmados.
   *  listagem A (agregador, 2026): seg–qui 11:00–22:00, sex–sáb 11:00–23:00, dom 11:00–22:00
   *  listagem B (diretório, 2026): seg–qui 06:00–23:00, sex 06:00–00:30, sáb/dom 06:00–00:00
   *  listagem C (guia de viagem, 2026): todos os dias 06:00–23:00
   * O padrão comum: abre de madrugada (padaria) e fecha tarde, mais tarde à
   * sexta e sábado. Apresenta-se por serviço, não por hora exacta.
   */
  hours: [
    {
      label: "Padaria e pastelaria",
      value: "abre de madrugada",
      note: "Fontes indicam abertura por volta das 06:00.",
    },
    {
      label: "Restaurante",
      value: "a partir das 11:00",
      note: "Almoço e jantar, na sala e na esplanada.",
    },
    {
      label: "Encerramento",
      value: "entre as 22:00 e a 01:00",
      note: "Mais tarde à sexta e ao sábado. Datas divergem entre fontes.",
    },
  ],
  // [terceiros] faixa de preço reportada publicamente — estimativa de terceiros.
  priceBand: {
    level: "$$",
    perPerson: "500 – 1500 MZN",
    source: "listagem pública, consulta de dez/2026",
  },
  // [terceiros] serviços citados em avaliações públicas.
  extras: [
    { label: "Música ao vivo e karaoke", note: "Citado aos fins de semana." },
    { label: "Esplanada", note: "Uma das três salas da casa." },
    { label: "Estacionamento", note: "Descrito como limitado." },
    { label: "Zona de crianças", note: "Balancé citado em avaliação." },
  ],
  // Validações ainda pendentes junto do dono do site.
  whatsappConfirmed: false,
  deliveryConfirmed: false,
  locale: "pt-MZ",
  url: "https://burako-da-velha.vercel.app",
} as const;

export const contactLinks = {
  tel: `tel:${siteConfig.phone.replace(/\s+/g, "")}`,
  whatsapp: `https://wa.me/${siteConfig.whatsappNumber}`,
  waze: siteConfig.waze,
  facebook: siteConfig.facebook,
  maps: `https://www.google.com/maps/search/?api=1&query=${siteConfig.geo.latitude},${siteConfig.geo.longitude}`,
};
