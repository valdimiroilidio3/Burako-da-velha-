# Burako da Velha® — Website

Experiência digital cinematográfica e mobile-first para o restaurante
**Burako da Velha** — EN4, Matola, Moçambique.
Restaurante · Padaria · Pastelaria · Esplanada.

## Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript** (strict)
- **Tailwind CSS** (paleta e tipografia próprias)
- **Framer Motion** (transições de interface) · **lucide-react** (ícones)
- Tipografia **self-hosted** via Fontsource: *Cormorant Garamond* (editorial) e
  *Inter Variable* (interface) — sem pedidos externos a Google Fonts

## Comandos

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção (todas as rotas estáticas)
npm start        # serve o build
```

## Estrutura

```
app/
  layout.tsx          # fontes, metadata, JSON-LD, providers, header/footer
  page.tsx            # home: entrada, hero, identidade, destaques, experiência
  menu/page.tsx       # menu interativo (filtros, pesquisa, detalhe)
  sobre/page.tsx      # factos confirmados + espaço da personagem
  contactos/page.tsx  # canais, horários, mapa
  privacidade/page.tsx
  not-found.tsx  sitemap.ts  robots.ts  icon.svg
components/
  layout/    Header, Footer, Intro, PageHeader, nav-items
  hero/      Hero
  sections/  Identity, Highlights, Experience, CtaBand
  menu/      MenuBrowser, MenuCard, DishDetail
  cart/      CartProvider, CartDrawer
  gallery/   Gallery
  brand/     MascotFrame, DevNotice
  motion/    Reveal, RevealLines, Parallax, ScrollProgress
  ui/        Button, Overlay, Plate, Tag, Field, Toast
lib/         menu, whatsapp, formatters, site
types/       menu.ts
public/images/{brand,restaurant,menu,gallery,placeholders}
```

## Funcionalidade

**Menu digital** — categorias navegáveis, pesquisa ignorante de acentos, filtro
de disponíveis, detalhe do prato em modal com opções e quantidade.

**Carrinho** — adicionar/remover, quantidades, subtotal, validação de
indisponíveis, persistência em `localStorage`, limpeza. O estado é lido só no
cliente para evitar erros de hidratação.

**Pedidos por WhatsApp** — o checkout compõe a mensagem a partir dos dados reais
do carrinho, mostra-a para revisão e só abre `wa.me` depois de o cliente
confirmar. Não simula pagamentos nem encomendas confirmadas.

**Entrada cinematográfica** — ~2s, uma vez por sessão (`sessionStorage`), com
botão *Saltar*, desligada em `prefers-reduced-motion` e sem áudio automático.

## Acessibilidade e performance

Mobile-first, alvos de toque ≥44px, navegação por teclado, foco visível,
`aria-*` em diálogos (ESC, armadilha de foco, foco devolvido), `alt` em todas as
imagens, `prefers-reduced-motion` respeitado, dimensões explícitas nas imagens
(sem layout shift), lazy loading abaixo do hero, todas as rotas pré-renderizadas.

> ⚠️ As metas numéricas de Lighthouse **não foram medidas** — este ambiente não
> tem browser. Ver pendentes em `ASSETS-PENDENTES.md`.

## Nota sobre desenvolvimento vs. produção

`next dev` e `next build` partilham a pasta `.next/`. **Correr `npm run build`
com o dev server a servir faz o dev server responder 500 em algumas rotas**
(`MODULE_NOT_FOUND`) — não é um bug do código. Resolver com:

```bash
pkill -f "next dev" && rm -rf .next && npm run dev
```

Para validar o resultado real de deploy, use `npm run build && npm start`
num processo separado do dev.

## Antes de publicar

`ASSETS-PENDENTES.md` lista os ficheiros reais em falta (logótipo, personagem,
fotografias), os dados por confirmar (preços, horários, WhatsApp, entrega) e o
passo a passo para ligar cada um.
