import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { MenuBrowser } from "@/components/menu/MenuBrowser";
import { MENU_DATA_NOTE } from "@/lib/menu";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Menu digital do Burako da Velha — entradas, pratos principais, padaria, pastelaria e bebidas. Monte o pedido e envie por WhatsApp.",
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return (
    <>
      <PageHeader
        eyebrow="Menu digital"
        titleLines={["Cartão", "da casa"]}
        intro={
          <>
            Filtre por categoria, procure um prato e junte-o ao pedido. Ao terminar,
            enviamos tudo organizadamente para o WhatsApp do restaurante —{" "}
            {siteConfig.phone}.
          </>
        }
      />

      <div className="border-b border-ember/25 bg-ember/8">
        <div className="container-editorial py-3.5">
          <p className="text-[0.72rem] leading-relaxed text-ember-200">
            <strong className="font-semibold uppercase tracking-[0.14em]">
              Nota
            </strong>{" "}
            — {MENU_DATA_NOTE} Enquanto não confirmados, os preços surgem como
            “Sob consulta”.
          </p>
        </div>
      </div>

      <section className="bg-charcoal py-14 sm:py-20">
        <div className="container-editorial">
          <MenuBrowser />
        </div>
      </section>
    </>
  );
}
