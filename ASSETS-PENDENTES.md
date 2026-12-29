# Assets e dados pendentes — Burako da Velha

O site está funcional, mas **não foi publicado nenhum facto inventado**. Este
ficheiro lista exatamente o que falta e onde cada ficheiro deve entrar.

Os links de referência fornecidos (`share.google/...`, `facebook.com/share/...`)
exigem autenticação e **não permitem descarregar os originais**. Por isso os
pontos abaixo têm de ser resolvidos com os ficheiros reais.

---

## 1. Estado atual (o que é provisório)

| Elemento | Estado | Como está assinalado no site |
|---|---|---|
| Logótipo oficial | ❌ em falta | Marca provisória abstracta (forno/lume) em `public/images/brand/logo-mark.svg` |
| Versão da personagem com microfone | 🟡 arquivada | `velha-original.jpeg` guardado; trocar o `MASCOT_SRC` para a usar |
| Personagem ilustrada | ✅ **entregue e aplicada** | `public/images/brand/velha-prato.jpg` — usada na entrada, no hero, em Sobre e no carrinho vazio |
| Fotografias (fachada, interior, pratos, padaria, esplanada) | ❌ em falta | Placeholders de marca com o selo **“Imagem provisória”** |
| Nomes de pratos | ⚠️ ilustrativos | Aviso no topo do menu + etiqueta **“Dados por confirmar”** |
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

### Restaurante — `public/images/restaurant/`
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
