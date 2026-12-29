import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacidade",
  description:
    "Que dados o site do Burako da Velha recolhe, onde ficam guardados e como são usados.",
  alternates: { canonical: "/privacidade" },
};

const blocks = [
  {
    title: "Que dados são tratados",
    body: "Ao montar um pedido, o site pode guardar no seu próprio dispositivo o nome, o contacto telefónico ou e-mail, o tipo de pedido, a morada (se selecionar entrega) e as observações que escrever. Estes dados servem apenas para compor a mensagem de encomenda.",
  },
  {
    title: "Onde ficam guardados",
    body: "O carrinho e os dados do formulário ficam no armazenamento local do seu navegador (localStorage). Não existe base de dados nem servidor deste site a guardar informação de clientes. Ao fechar o navegador o carrinho mantém-se nesse dispositivo até ser limpo.",
  },
  {
    title: "Para onde vai o pedido",
    body: "Ao confirmar o envio, abre-se o WhatsApp com uma mensagem pré-preenchida, construída a partir dos artigos do carrinho. A partir desse momento a conversa passa a ser entre si e o restaurante, sujeita à política de privacidade do WhatsApp/Meta.",
  },
  {
    title: "O que não fazemos",
    body: "Não pedimos nem processamos pagamentos. Não criamos contas. Não usamos cookies de publicidade nem ferramentas de rastreamento de terceiros. Não enviamos os seus dados para listas de marketing.",
  },
  {
    title: "Como apagar",
    body: "Use o botão “Limpar pedido” no carrinho para remover os artigos. Para apagar os dados do formulário, limpe o armazenamento local do navegador (definições de privacidade) ou use uma janela privada.",
  },
  {
    title: "Contacto",
    body: `Pedidos sobre estes dados devem ser feitos pelo telefone publicado: ${siteConfig.phone}.`,
  },
];

export default function PrivacidadePage() {
  return (
    <>
      <PageHeader
        eyebrow="Transparência"
        titleLines={["Privacidade"]}
        intro="Este site é simples de propósito: monta o pedido no seu telefone e entrega-lo ao WhatsApp do restaurante."
      />

      <section className="bg-charcoal py-16 sm:py-24">
        <div className="container-editorial max-w-3xl">
          <Reveal>
            <p className="text-sm leading-relaxed text-muted">
              Este documento descreve o tratamento de dados neste site. Não é um
              aconselhamento jurídico; deve ser revisto pelo restaurante antes da
              publicação, nomeadamente quanto à legislação aplicável em Moçambique.
            </p>
          </Reveal>

          <div className="mt-12 divide-y divide-warmwhite/10 border-y border-warmwhite/10">
            {blocks.map((b, i) => (
              <Reveal key={b.title} delay={i * 60} className="py-8">
                <h2 className="display-serif text-2xl text-warmwhite">{b.title}</h2>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
                  {b.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
