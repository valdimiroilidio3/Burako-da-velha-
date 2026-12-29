# Assets e dados pendentes — Burako da Velha

O site está funcional, mas **não foi publicado nenhum facto inventado**. Este
ficheiro lista exatamente o que falta e onde cada ficheiro deve entrar.

Os links de referência fornecidos (`share.google/...`, `facebook.com/share/...`)
exigem autenticação e **não permitem descarregar os originais**. Por isso os
pontos abaixo têm de ser resolvidos com os ficheiros reais.

---

## 0. O que foi apurado (menu real, dez/2026)

Pesquisa externa feita para substituir o cartão ilustrativo por dados reais:

| Fonte | O que dá a conhecer |
|---|---|
| Página oficial (Facebook, trecho indexado) | **As três salas**: “a sala de Padaria Pastelaria, a sala de restaurante e uma esplanada”. Usado como estrutura do cartão. |
| Agregador de ementas (menuweb) | Apenas categorias automáticas — pão, cerveja, café. **Sem pratos nem preços.** |
| Listagens (TripTap, WorldPlaces, Mindtrip) | GPS `-25.94262, 32.45332`; cozinha **portuguesa** + mariscos; faixa **500–1500 MZN/pessoa**; horários divergentes |
| Avaliações públicas | Pão fresco, bolos, **leitão**, peixe/mariscos, cerveja 2M ao pressão, café, música ao vivo e karaoke ao fim de semana, esplanada, estacionamento limitado, balancé para crianças |

**Conclusão: não existe carta oficial pública com preços.** Por isso os itens do
site têm proveniência explícita e os preços continuam “Sob consulta”. Ver §6.

---

## 1. Estado atual (o que é provisório)

| Elemento | Estado | Como está assinalado no site |
|---|---|---|
| Logótipo oficial | ❌ em falta | Marca provisória abstracta (forno/lume) em `public/images/brand/logo-mark.svg` |
| Versão da personagem com microfone | 🟡 arquivada | `velha-original.jpeg` guardado; trocar o `MASCOT_SRC` para a usar |
| Personagem ilustrada | ✅ **entregue e aplicada** | `public/images/brand/velha-prato.jpg` — usada na entrada, no hero, em Sobre e no carrinho vazio |
| Fotografias dos **pratos** | 🟡 **direção de arte gerada (8)** | JPEG próprios em `public/images/menu/`, com o selo **“Imagem ilustrativa”** |
| Hero e fundo do CTA | 🟡 **gerados** | `public/images/restaurant/hero-mesa.jpg`, `hero-prato.jpg` |
| Fotografias do **espaço** (fachada, salas, esplanada) | ❌ **em falta — não geradas de propósito** | Gallery com **“Imagem provisória”** + aviso na secção |
| Nomes de pratos | 🟡 **reconstruídos de fontes públicas** | Chip de proveniência em cada item (“Citado em avaliações” / “Fonte de terceiros”) + legenda no topo do menu |
| Preços | ❌ por confirmar | Mostram-se sempre como **“Sob consulta”** (nunca valores fictícios) |
| Horários | ⚠️ indicativos | Nota “a confirmar com o restaurante”; JSON-LD inclui-os marcado como indicativo |
| WhatsApp `+258 84 378 9970` | ⚠️ por validar | Etiqueta **“a validar”** na página de contactos |
| Entrega ao domicílio | ❌ não confirmada | Opção **desativada** no checkout |
| Domínio canónico | ❌ por definir | `siteConfig.url` aponta para placeholder |

---

## 2. Ficheiros a entregar (nomes exactos)

Colocar no repositório e depois trocar os caminhos indicados.

### Marca — `public/images/brand/`
- ~~personagem ilustrada~~ → **entregue**: `velha-prato.jpg` (768×1365, 103 KB) +
  `velha-prato-420.jpg` (29 KB, entrada e estados pequenos) + `velha-original.jpeg`
  (fotografia da ilustração de partida, com microfone)
- `logo-oficial.svg` — **ainda em falta** (o site usa a marca provisória)
- vetor/transparente da personagem — **recomendado**: permite colocá-la diretamente
  sobre os fundos escuros, sem o retângulo de papel
- `og-cover.png` → **1200 × 630** (imagem de partilha social)

### Restaurante — `public/images/restaurant/`  ← PRIORIDADE, não é substituível por IA
- `fachada-1.jpg` (exterior, luz de fim de tarde ideal)
- `interior-1.jpg`, `interior-2.jpg`
- `esplanada-1.jpg`
- `padaria-1.jpg`, `pastelaria-1.jpg`

### Menu — `public/images/menu/`
Um ficheiro por prato, quadrado, mínimo **1200 × 1200**, JPG/WebP:
`matapa.jpg`, `frango-zambeziano.jpg`, `camarao-grelhado.jpg`,
`pao-caseiro.jpg`, `bolo-fuba.jpg`, `bolo-casa.jpg`, `sumos.jpg`, `cafe.jpg`

### Galeria — `public/images/gallery/`
- 5 a 8 imagens de ambiente (1600 × 1000)

---

## 3. Como ligar os ficheiros reais (passo a passo)

1. **Pratos** — em `lib/menu.ts`, substituir:
   ```ts
   image: "placeholder:principais",  // antes
   image: "/images/menu/matapa.jpg", // depois
   imagePlaceholder: true,           // antes
   imagePlaceholder: false,          // depois
   ```
2. **Galeria** — em `components/sections/Experience.tsx`, mudar `src` para
   `/images/gallery/*.jpg` e `placeholder: false`.
3. **Hero** — `components/hero/Hero.tsx` (fundo e cartão lateral).
4. **Personagem** — já aplicada. Para mudar de versão, alterar `MASCOT_SRC` em
   `components/brand/MascotFrame.tsx` (todas as ocorrências seguem essa constante).
5. **Logótipo** — substituir `logo-mark.svg` pelo oficial e atualizar `app/icon.svg`.
6. **Open Graph** — criar `app/opengraph-image.png` (1200 × 630) com a marca real.
7. **Preços** — preencher `price:` em `lib/menu.ts` e passar `MENU_CONFIRMED = true`.
8. **Confirmações de serviço** — em `lib/site.ts`:
   `whatsappConfirmed`, `deliveryConfirmed` → `true` quando validadas.
9. **Domínio** — atualizar `siteConfig.url` (afeta canonical, sitemap, robots, JSON-LD).

---

## 4. Regras que foram respeitadas

- Nenhuma fotografia de concorrentes foi usada como se fosse do Burako da Velha.
- Nenhum preço fictício é apresentado como oficial.
- Nenhum prato específico foi inventado a partir de imagens genéricas — os nomes
  correntes são explícita e visivelmente ilustrativos e rotativos.
- A personagem da marca não foi redesenhada nem substituída.
- Sem avaliações, prémios ou testemunhos fabricados.
- Sem processamento de pagamentos.

---

## 5. Decisão de marca registada — personagem com prato

A pedido da casa, a Velha aparece **a segurar um prato servido** em vez do
microfone da ilustração original. O que foi preservado e o que mudou:

**Preservado:** registo de cartaz antigo, traço, paleta, rosto e nariz comprido,
lenço azul de bolinhas vermelhas com laço, touca branca, vestido branco com avental
azul e bib, fita vermelha ondulada, mão direita na anca, perna cruzada com a sola
verde à mostra, tamancos amarelos, meias de rendas cruzadas, fundo de papel cru.

**Alterado:** apenas o objeto na mão esquerda — microfone → prato de arroz, matapa,
peixe grelhado e tomate.

A ilustração de partida está guardada em `velha-original.jpeg`. Se a preferência da
casa voltar ao microfone, basta trocar `MASCOT_SRC`.

**A confirmar pela casa:**
- se a versão com prato é a oficial (ou se coexistem, ex.: microfone no logótipo,
  prato no site);
- se os elementos do prato devem corresponder a um prato realmente servido;
- se existe uma versão vetorial/transparente para composições sobre fundo escuro.

---

## 6. Para fechar o menu real — o que a casa precisa de enviar

A forma mais rápida: **fotografar o cartão impresso ou o quadro de preços**
(enviar a foto; é legível e extraio tudo daí). Alternativas: lista escrita no
WhatsApp, ou PDF/planilha.

Para cada prato, preciso de:

1. **Nome exacto** como aparece no cartão (agora vários são descritivos — a
   interface marca “nome descritivo” enquanto não for o nome oficial);
2. **Preço em MZN**;
3. **Categoria** real (as salas são: Padaria Pastelaria · Restaurante · Esplanada);
4. **Disponibilidade** (fixo, só alguns dias, ou do dia);
5. **Opções** (tamanho, acompanhamento, sem acréscimo ou com);
6. **Fotografia** do prato, se existir.

Também falta confirmar:
- horários exactos (as três fontes públicas divergem — o site mostra por
  serviço em vez de afirmar horas);
- se a **entrega ao domicílio** existe;
- se **500–1500 MZN por pessoa** é uma descrição honesta da casa (é estimativa
  de terceiros, não tabela oficial);
- se podemos publicar a avaliação média pública (4,1★/~1,8k no Google; 4,4★/10
  noutro agregador) — por agora **não publicamos**, para não dar como nosso um
  número que não verificámos;
- o **pin exacto** no mapa (os códigos Plus das fontes são três diferentes).

Quando os dados chegarem: `lib/menu.ts` passa `MENU_CONFIRMED = true`, cada item
recebe `source: "oficial"` e `exactName: true`, e os chips de proveniência
desaparecem sozinhos — o desenho já está preparado para isso.

---

## 7. Estado das imagens (implementação de dez/2026)

**Já implementadas — direção de arte gerada (1.26 MB, 10 ficheiros):**

| Uso | Ficheiro | Estado |
|---|---|---|
| 8 itens do cartão | `public/images/menu/*.jpg` (1200×900, q78) | “Imagem ilustrativa” |
| Fundo do hero + banda de CTA | `restaurant/hero-mesa.jpg` (1600×1000) | “Imagem ilustrativa” |
| Cartão lateral do hero | `restaurant/hero-prato.jpg` (900×1125) | “Imagem ilustrativa” |

Direção de arte: luz lateral quente, fundo carvão, brasa, madeira gasta,
vapor — coerente com a paleta laranja queimado/charcoal e com cozinha de
forno e carvão. Todas via `next/image` (AVIF/WebP, `srcset`, `sizes`).

**Deliberadamente NÃO geradas:** fachada e salas interiores. Uma imagem gerada
fingiria ser o teu espaço real; o cliente chegaria e não reconheceria o lugar.
A secção Experiência mantém placeholders com aviso explícito. **Estas são as
fotos a tirar no local** — telemóvel recente basta:

1. Fachada com a rua visível, fim de tarde (luz oblíqua);
2. Balcão da padaria com pão exposto;
3. Sala de jantar ampla;
4. Esplanada com mesas postas;
5. Balcão/vitrine da pastelaria;
6. 2 a 3 pratos realmente servidos, fotografados de cima e de lado.

Ao entrarem, cada `placeholder: true` passa a `false` e o selo desaparece.
