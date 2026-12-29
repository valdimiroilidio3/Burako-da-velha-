/** Configuração central da marca e contactos (apenas dados confirmados). */

export const siteConfig = {
  name: "Burako da Velha",
  legalName: "Burako da Velha",
  tagline: "Restaurante · Padaria · Pastelaria",
  description:
    "Restaurante, padaria, pastelaria e esplanada na EN4, Matola, Moçambique. Sabores de matriz moçambicana, forno diário e hospitalidade de bairro.",
  // Localização confirmada pelo proprietário.
  address: {
    street: "EN4",
    city: "Matola",
    region: "Maputo",
    country: "Moçambique",
    countryCode: "MZ",
  },
  // Telefone publicado pelo proprietário. Confirmar ativação no WhatsApp.
  phone: "+258 84 378 9970",
  // Formato exigido por wa.me: apenas dígitos, sem "+" nem espaços.
  whatsappNumber: "258843789970",
  // Facebook partilhado pelo utilizador — ligação oficial a confirmar.
  facebook: "https://www.facebook.com/share/1Cxc7xEKqR/",
  // Waze (direções) partilhado pelo utilizador.
  waze: "https://www.waze.com/pt-PT/live-map/directions/mz/maputo-province/matola/restaurante-burako-da-velha?to=place.ChIJMVN6oFGP5h4RXFwzy7lOqT4",
  // Coordenadas aproximadas de Matola (a refinar com o restaurante).
  geo: {
    latitude: -25.9625,
    longitude: 32.4584,
  },
  email: null as string | null,
  hours: [
    { days: "Segunda a Sexta", open: "07:00", close: "22:00", note: "Padaria desde cedo" },
    { days: "Sábado", open: "07:00", close: "23:00", note: "" },
    { days: "Domingo", open: "08:00", close: "22:00", note: "" },
  ],
  // Número de WhatsApp confirmado como ativo? Mantém-se false até validação.
  whatsappConfirmed: false,
  // Serviço de entrega confirmado? Mantém-se false até validação.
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
