import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter/index.css";
import "@fontsource/cormorant-garamond/latin-400.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/cormorant-garamond/latin-700.css";
import "@fontsource/cormorant-garamond/latin-300-italic.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "./globals.css";
import { siteConfig } from "@/lib/site";
import { CartProvider } from "@/components/cart/CartProvider";
import { ToastProvider } from "@/components/ui/Toast";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Intro } from "@/components/layout/Intro";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { ScrollProgress } from "@/components/motion/Parallax";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline} · Matola, Moçambique`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  manifest: "/manifest.webmanifest",
  keywords: [
    "restaurante Matola",
    "Burako da Velha",
    "padaria Matola",
    "pastelaria Moçambique",
    "esplanada Maputo",
    "comida moçambicana",
  ],
  authors: [{ name: siteConfig.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_MZ",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/brand/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "A Velha, personagem do Burako da Velha, a segurar um prato servido — restaurante, padaria e pastelaria na Matola.",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: ["/images/brand/og-cover.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "restaurant",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/images/brand/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#14110e",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  colorScheme: "dark",
};

/** Dados estruturados Restaurant — apenas informação verdadeira/confirmada. */
function RestaurantJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["Restaurant", "Bakery"],
    name: siteConfig.legalName,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.phone,
    servesCuisine: ["Portuguesa", "Mariscos", "Padaria e Pastelaria"],
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.region,
      addressCountry: siteConfig.address.countryCode,
    },
    // geo de listagem pública (ainda não confirmado pela casa — ver nota abaixo)
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    amenitiesFeature: [
      "OutdoorSeating",
      "LiveMusic",
      "Takeout",
    ],
    sameAs: [siteConfig.facebook, siteConfig.facebookShare],
    hasMap: siteConfig.waze,
    // Nota deliberada: `openingHoursSpecification` NÃO é emitido.
    // Os horários atuais são indicativos e ainda não foram confirmados pelo
    // restaurante; publicá-los em dados estruturados seria afirmar ao Google
    // algo que ainda não é verdade. Ver ASSETS-PENDENTES.md — ao confirmar,
    // mover `hours` para `hoursConfirmed` e reintroduzir este bloco.
    // geo é aproximado (centro da Matola); refinar com o pin oficial.
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-MZ">
      <body className="min-h-screen bg-charcoal text-warmwhite antialiased">
        <RestaurantJsonLd />
        <CartProvider>
          <ToastProvider>
            <Intro />
            <ScrollProgress />
            <Header />
            <main id="conteudo" className="relative">
              {children}
            </main>
            <Footer />
            <CartDrawer />
          </ToastProvider>
        </CartProvider>
      </body>
    </html>
  );
}
