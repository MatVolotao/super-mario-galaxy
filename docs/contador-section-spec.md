# Especificação de Seção: Hero (`#hero`)

Especificação técnica para implementação da seção de abertura (`#hero`) da landing page conceitual **Super Mario Galaxy: O Filme** (`pt-BR`), construída estritamente a partir do print anexado (`desktop-print-hero-section.jpg`), do `DESIGN.md` (`DESIGN_5.md`) e dos tokens do `:root` em `style.css` (`style_2.css`).

> **Nota sobre renderização no chat:** caso o card lateral não abra automaticamente na interface, copie o conteúdo deste bloco diretamente para `docs/hero-section-spec.md`.

## 1. Objetivo

* Renderizar a seção de abertura (`#hero`) como primeira dobra da página, servindo também como alvo de âncora (`#hero`) para o retorno ao topo pela navegação flutuante e como referência de altura (`hero.offsetHeight * 0.6`) para o disparo de visibilidade da `nav`.

* Reproduzir fielmente a composição espacial vista no print anexado (`desktop-print-hero-section.jpg`): planeta centralizado na metade inferior, duas figuras de astronautas flutuando nas laterais superiores, 3 lumas/estrelas decorativas na porção inferior e bloco tipográfico centralizado com selo, título em duas partes, subtítulo, botão de ação (`Assistir Trailer`) e pista de rolagem (`ROLE PARA EXPLORAR`).

* Manter a arquitetura em camadas independentes (fundo, mídias/vídeos, ornamentos e texto/controles) preparadas para parallax sutil sem bloquear a leitura, sem gerar rolagem horizontal e sem introduzir elementos ausentes no print.

## 2. Inventário Visual (Contrato dos Prints)

Lista exaustiva de **todos** os elementos visíveis no print anexado (`desktop-print-hero-section.jpg`). Nenhum elemento fora desta lista pode ser incluído no HTML da seção `#hero`:

1. **1 fundo espacial contínuo** da seção, em gradiente vertical muito escuro (integrado ao fundo raiz `--bg-space` / `--bg-deep`), com pequenos pontos estelares pontuais visíveis acima da curvatura esquerda do planeta.

2. **1 vídeo do Mario astronauta à esquerda** (`assets/images/mario-clip-alpha.webm` / `mario-clip-min.mp4`), posicionado no quadrante superior esquerdo, flutuando inclinado acima do horizonte esquerdo do planeta.

3. **1 vídeo do Yoshi astronauta à direita** (`assets/images/yoshi-video-alpha.webm` / `yoshi-video-min.mp4`), posicionado no quadrante superior direito, flutuando com braços abertos e espelhado horizontalmente via CSS. *(Observação: no print aparece um retângulo escuro/opaco ao redor da figura por falta de recorte alpha na captura estática — documentado na seção 7).*

4. **1 vídeo do planeta em 3D** (`assets/images/planet-3d-alpha.webm` / `planet-3d-min.mp4`), posicionado no centro horizontal e metade inferior da seção, parcialmente cortado pela borda inferior da dobra, servindo de base visual atrás do título, subtítulo, CTA e pista de rolagem.

5. **3 lumas/estrelas decorativas** (`assets/images/estrela-min.webp`), distribuídas na faixa inferior da seção:

   * **Luma 1 (esquerda):** posicionada no quadrante inferior esquerdo, sobre o fundo espacial escuro, à esquerda do planeta.

   * **Luma 2 (centro-inferior):** posicionada no centro horizontal, sobre a superfície do planeta, logo abaixo do texto `ROLE PARA EXPLORAR`.

   * **Luma 3 (direita):** posicionada no quadrante inferior direito, sobre o fundo espacial escuro, à direita do planeta.

6. **1 selo superior em cápsula** centralizado acima do título principal, com o texto exato em caixa alta: `NOS CINEMAS AGORA`.

7. **1 título principal (`<h1>`) centralizado em duas linhas:**

   * Primeira linha (off-white): `Super Mario`

   * Segunda linha (amarelo): `Galaxy: O Filme`

8. **1 subtítulo centralizado** logo abaixo do título, com o texto exato em caixa alta: `UMA AVENTURA EPICA PELO COSMOS` *(grafado sem acento agudo em `EPICA` no print — ver seção 7)*.

9. **1 botão/link de ação principal (CTA) centralizado** abaixo do subtítulo, em formato de cápsula violeta, contendo:

   * Rótulo textual: `Assistir Trailer`

   * 1 ícone circular translúcido à direita do texto com triângulo de reprodução (*play*) centralizado.

10. **1 pista de rolagem (`scroll cue`) centralizada** na parte inferior sobre o planeta, acima da Luma central, com o texto exato em caixa alta: `ROLE PARA EXPLORAR`.

*(Nota: na borda superior central do print aparece apenas a base recortada da cápsula da navegação flutuante `#floating-nav`, que pertence ao componente `<header>`/`<nav>` já especificado em `docs/nav-section-spec.md` e não faz parte da árvore interna de `#hero`.)*

## 3. Estrutura HTML (Árvore e Classes)

Espelhando estritamente os 10 itens inventariados na seção 2 (sem elementos extras):

* `<section id="hero" class="hero" aria-labelledby="hero-title">`

  * `<div class="hero__media" aria-hidden="true">` *(camada de vídeos e decorações não interativas)*

    * `<div class="hero__planet" data-parallax-speed="...">`

      * `<video class="hero__planet-video" autoplay loop muted playsinline>`

        * `<source src="assets/images/planet-3d-alpha.webm" type="video/webm">`

        * `<source src="assets/images/planet-3d-min.mp4" type="video/mp4">`

    * `<div class="hero__astronaut hero__astronaut--mario" data-parallax-speed="...">`

      * `<video class="hero__astronaut-video" autoplay loop muted playsinline>`

        * `<source src="assets/images/mario-clip-alpha.webm" type="video/webm">`

        * `<source src="assets/images/mario-clip-min.mp4" type="video/mp4">`

    * `<div class="hero__astronaut hero__astronaut--yoshi" data-parallax-speed="...">`

      * `<video class="hero__astronaut-video hero__astronaut-video--mirrored" autoplay loop muted playsinline>`

        * `<source src="assets/images/yoshi-video-alpha.webm" type="video/webm">`

        * `<source src="assets/images/yoshi-video-min.mp4" type="video/mp4">`

    * `<img class="hero__luma hero__luma--left" src="assets/images/estrela-min.webp" alt="" aria-hidden="true">`

    * `<img class="hero__luma hero__luma--center" src="assets/images/estrela-min.webp" alt="" aria-hidden="true">`

    * `<img class="hero__luma hero__luma--right" src="assets/images/estrela-min.webp" alt="" aria-hidden="true">`

  * `<div class="hero__content">` *(camada central de leitura e ação)*

    * `<span class="hero__badge">NOS CINEMAS AGORA</span>`

    * `<h1 id="hero-title" class="hero__title">`

      * `<span class="hero__title-line hero__title-line--primary">Super Mario</span>`

      * `<span class="hero__title-line hero__title-line--accent">Galaxy: O Filme</span>`

    * `<p class="hero__subtitle">UMA AVENTURA EPICA PELO COSMOS</p>`

    * `<a class="hero__cta" href="#trailers">`

      * `<span class="hero__cta-label">Assistir Trailer</span>`

      * `<span class="hero__cta-icon" aria-hidden="true">▶</span>` *(ícone vetorial inline de play `16×16` dentro do círculo de `34×34px`)*

  * `<p class="hero__scroll-hint" aria-hidden="true">ROLE PARA EXPLORAR</p>`

## 4. Camadas Visuais

| Ordem (baixo → cima) | Camada | Seletor | `z-index` (token) | Responsabilidade e comportamento | 
| ----- | ----- | ----- | ----- | ----- | 
| 1 | Fundo global e campo estelar | `body` + `#starfield` | `--z-background` (`0`) / `--z-starfield` (`1`) | Gradiente espacial raiz (`--bg-gradient`) e estrelas fixas ao fundo. `#hero` mantém fundo transparente para deixar o `#starfield` visível. | 
| 2 | Planeta 3D | `.hero__planet` | `--z-decoration` (`2`) | Vídeo circular do planeta centralizado na base da hero (`overflow: hidden` no contêiner `.hero` para conter o recorte inferior). | 
| 3 | Astronautas e Lumas | `.hero__astronaut`, `.hero__luma` | `--z-media` (`3`) | Vídeos de Mario (esquerda) e Yoshi (direita) e as 3 imagens `estrela-min.webp` posicionadas acima do plano do planeta. | 
| 4 | Conteúdo e Ação | `.hero__content`, `.hero__scroll-hint` | `--z-content` (`10`) | Bloco tipográfico central (`badge`, `h1`, `subtitle`), botão `#trailers` e pista `ROLE PARA EXPLORAR` sempre legíveis acima das artes. | 

## 5. Tokens Referenciando `:root` (`style.css` e `DESIGN.md`)

Todos os valores visuais utilizam exclusivamente tokens já declarados no `:root` de `style.css` e documentados no `DESIGN.md`:

| Bloco / Papel | Propriedade | Token(s) do `:root` | Valor resolvido / Referência | 
| ----- | ----- | ----- | ----- | 
| **Contêiner `#hero`** | Padding lateral | `var(--hero-gutter)` | `1rem` (`16px`) | 
| **Selo (`NOS CINEMAS AGORA`)** | Fundo / Borda / Raio | `var(--accent-star-dim)`, `var(--border-style-badge)`, `var(--radius-pill)` | `rgb(255 210 63 / 12%)`, `1px solid rgb(255 210 63 / 15%)`, `9999px` | 
| **Selo (tipografia)** | Cor / Tamanho / Peso / Tracking | `var(--accent-star)`, `var(--type-badge)`, `var(--fw-bold)`, `var(--tracking-badge)` | `#ffd23f`, `0.65rem` (`10,4px`), `700`, `0.2em` | 
| **Título `<h1>`** | Tamanho / Entrelinha / Peso / Tracking | `var(--type-hero)`, `var(--lh-hero)`, `var(--fw-black)`, `var(--tracking-hero)` | `clamp(2.4rem, ..., 5.5rem)` (`38,4px → 88px`), `0.95`, `900`, `-0.04em` | 
| **Título linha 1 (`Super Mario`)** | Cor | `var(--text-primary)` | `#f5f0e8` | 
| **Título linha 2 (`Galaxy: O Filme`)** | Cor | `var(--accent-star)` | `#ffd23f` *(no mobile Figma há parada `#FFCC00` a calibrar)* | 
| **Subtítulo** | Cor / Tamanho / Peso / Tracking | `var(--text-muted)` ou `var(--text-primary)`, `var(--type-subtitle)`, `var(--fw-bold)`, `var(--tracking-hero-subtitle)` | `0.75rem` (`12px`), `700`, `0.25em` | 
| **CTA (`Assistir Trailer`)** | Fundo / Borda / Raio / Brilho | `var(--action-primary)` ou `var(--gradient-cta)`, `var(--border-style-cta)`, `var(--radius-pill)`, `var(--glow-cta)` | `#6a3cbc`, `1px solid rgb(255 255 255 / 15%)`, `9999px` | 
| **CTA (dimensões e texto)** | Altura / Texto / Tamanho / Peso / Tracking | `var(--cta-min-height)`, `var(--action-primary-text)`, `var(--type-button)`, `var(--fw-bold)`, `var(--tracking-button)` | `3.75rem` (`60px`), `#ffffff`, `0.85rem` (`13,6px`), `700`, `0.04em` | 
| **CTA (círculo do ícone)** | Largura / Altura / Ícone | `var(--cta-icon-container)`, `var(--cta-icon-size)` | `2.125rem` (`34px`), `1rem` (`16px`) | 
| **Pista (`ROLE PARA EXPLORAR`)** | Cor / Tamanho / Peso / Tracking | `var(--text-muted)`, `var(--type-scroll-hint)`, `var(--fw-semibold)`, `var(--tracking-scroll-hint)` | `rgb(245 240 232 / 72%)`, `0.65rem` (`10,4px`), `600`, `0.2em` | 
| **Lumas (`estrela-min.webp`)** | Halo luminoso | `var(--glow-star)` | `drop-shadow(0 0 8px rgb(255 210 63 / 40%))` | 
| **Foco visível (CTA)** | Contorno / Offset | `var(--focus-width)`, `var(--focus-color)`, `var(--focus-offset)` | `2px solid #5ce0d8`, `4px` | 
| **Animação de entrada** | Duração / Curva / Distância | `var(--duration-enter)`, `var(--ease-enter)`, `var(--motion-enter-distance)` | `420ms`, `cubic-bezier(0.16, 1, 0.3, 1)`, `12px` | 

## 6. Assets Mapeados (Lista Obrigatória)

Nenhum outro arquivo ou caminho pode ser utilizado nesta seção:

| Elemento | Tag HTML | Arquivos obrigatórios (`public/images/` → `assets/images/`) | Posição e regras de renderização | 
| ----- | ----- | ----- | ----- | 
| **Mario astronauta** | `<video autoplay loop muted playsinline>` | 1. `assets/images/mario-clip-alpha.webm` (`type="video/webm"`)<br>2. `assets/images/mario-clip-min.mp4` (`type="video/mp4"`) | Quadrante superior esquerdo (`left: ~14%`, `top: ~11%` no desktop). Sem `controls`. Canal alpha via `.webm` prioritário e `.mp4` como fallback. | 
| **Yoshi astronauta** | `<video autoplay loop muted playsinline>` | 1. `assets/images/yoshi-video-alpha.webm` (`type="video/webm"`)<br>2. `assets/images/yoshi-video-min.mp4` (`type="video/mp4"`) | Quadrante superior direito (`right: ~16%`, `top: ~10%` no desktop). Sem `controls`. Espelhado horizontalmente via CSS (`transform: scaleX(-1)`). | 
| **Planeta 3D** | `<video autoplay loop muted playsinline>` | 1. `assets/images/planet-3d-alpha.webm` (`type="video/webm"`)<br>2. `assets/images/planet-3d-min.mp4` (`type="video/mp4"`) | Centralizado horizontalmente na metade inferior (`width: ~1024px` no desktop, `~400px` no mobile), sangrando na borda inferior do `#hero`. Sem `controls`. | 
| **Luma 1 (Esquerda)** | `<img alt="" aria-hidden="true">` | `assets/images/estrela-min.webp` | Quadrante inferior esquerdo (`left: ~9%`, `bottom: ~15%` no desktop), dimensão de referência `~90px` no Figma D. | 
| **Luma 2 (Centro)** | `<img alt="" aria-hidden="true">` | `assets/images/estrela-min.webp` | Centro horizontal na base (`left: 50%`, `bottom: ~7%`), logo abaixo de `ROLE PARA EXPLORAR` e sobre o planeta, dimensão `~50px` no Figma D. | 
| **Luma 3 (Direita)** | `<img alt="" aria-hidden="true">` | `assets/images/estrela-min.webp` | Quadrante inferior direito (`right: ~9%`, `bottom: ~16%` no desktop), dimensão de referência `~65px` no Figma D. | 

## 7. Suposições a Confirmar

1. **Ausência do print mobile dedicado neste turno:** Apenas o print desktop (`desktop-print-hero-section.jpg`) foi anexado neste prompt. As posições mobile (planeta `400×400px` em `x = -5, y = 156`, astronauta superior esquerdo e astronauta inferior direito abaixo do CTA) foram trazidas do `DESIGN.md` (§4.1) como referência provisória e **devem ser confirmadas contra o frame mobile `5:916`**.

2. **Fundo retangular escuro visível ao redor do Yoshi no print:** No print desktop anexado, o Yoshi astronauta aparece dentro de um quadrado preto ligeiramente distinto do fundo espacial (`#050510`). Assume-se que isso é um artefato da imagem estática do Figma e que o arquivo `assets/images/yoshi-video-alpha.webm` possui canal alpha transparente real; **confirmar visualmente no navegador** se o `.mp4` de fallback exige `mix-blend-mode: lighten` ou máscara radial caso não tenha transparência.

3. **Acentuação em `UMA AVENTURA EPICA PELO COSMOS`:** No print anexado, a palavra `EPICA` aparece sem acento agudo (`EPICA`), enquanto o `DESIGN.md` (§4.1 e §7) registra `ÉPICA` com acento na implementação em `pt-BR`. **Confirmar** se o copy final mantém `ÉPICA` acentuado conforme o `DESIGN.md` ou se preserva literalmente `EPICA` do print.

4. **Contraste do subtítulo e de `ROLE PARA EXPLORAR` sobre o planeta claro:** No print desktop, tanto o subtítulo (`UMA AVENTURA EPICA PELO COSMOS`) quanto a pista `ROLE PARA EXPLORAR` passam parcialmente sobre áreas claras de nuvens/continentes do planeta, reduzindo a legibilidade. **Suposição a confirmar:** avaliar necessidade de sombra de texto sutil (`text-shadow` escuro usando `--bg-deep` / `--bg-panel`) ou ajuste de posicionamento vertical para manter contraste mínimo de `4.5:1`.

5. **Estado dinâmico do selo (`NOS CINEMAS AGORA` vs `Estreia em breve`):** O print exibe literalmente `NOS CINEMAS AGORA`. O `DESIGN.md` (§4.5) vincula esse texto à configuração de data da estreia. **Confirmar** se o protótipo inicial fixa `NOS CINEMAS AGORA` (contrato literal do print) até que a data/hora oficial seja ativada.

## 8. Responsividade

* **Contenção de overflow:** O contêiner `#hero` deve aplicar `overflow-x: clip` (ou `overflow: hidden`) para que o planeta e as decorações posicionadas próximas às bordas nunca gerem barra de rolagem horizontal em nenhuma largura (`320px` a `1905px`).

* **Mobile (`< 600px` / referência `390px`):**

  * Bloco central (`.hero__content`) centralizado em coluna única com margem lateral `--hero-gutter` (`16px`).

  * Planeta reduzido (`~400px` de largura) posicionado atrás do conteúdo central.

  * Astronautas reposicionados para não cobrir o `<h1>` nem o CTA (Mario no canto superior esquerdo; Yoshi no quadrante inferior direito abaixo do CTA, conforme `DESIGN.md` §4.1).

  * Pista `ROLE PARA EXPLORAR` mantida apenas se houver espaçamento vertical suficiente antes da faixa tipográfica (marquee) sem colidir com o CTA ou com a Luma central.

* **Tablet (`600px` a `1023px`):**

  * Escala fluida de tipografia (`--type-hero`) e dimensionamento proporcional do planeta e dos astronautas entre as referências mobile e desktop.

* **Desktop (`>= 1024px` / referência `1905px`):**

  * Composição espacial fiel ao `desktop-print-hero-section.jpg`: altura mínima aproximada de `873px` (ou `100svh` limitada para manter a proporção da dobra), planeta de `~1024px` na base, Mario à esquerda, Yoshi espelhado à direita e as 3 Lumas distribuídas na faixa inferior.

## 9. Comportamentos (Estático + Pronto para Parallax)

1. **Renderização estática primeiro:** Toda a hierarquia (selo, `<h1>`, subtítulo, CTA e mídias) deve estar visível e legível imediatamente no carregamento, sem depender de JavaScript para aparecer.

2. **Vídeos ambientes (`autoplay loop muted playsinline`):**

   * Os 3 `<video>` (Mario, Yoshi e Planeta) iniciam automaticamente sem som e sem controles nativos, mantendo `pointer-events: none` e `aria-hidden="true"`.

   * **Movimento reduzido (`@media (prefers-reduced-motion: reduce)`):** pausar os vídeos decorativos via JS (`video.pause()`) após carregar o primeiro quadro e desativar qualquer entrada animada (`--duration-enter` → `0ms`, `--motion-enter-distance` → `0px`).

   * **Economia de recursos:** pausar os 3 vídeos quando a seção `#hero` sair totalmente da viewport (`IntersectionObserver`) ou quando a aba ficar oculta (`visibilitychange`).

3. **Estrutura pronta para parallax:**

   * Separar cada elemento flutuante (`.hero__planet`, `.hero__astronaut--mario`, `.hero__astronaut--yoshi` e `.hero__luma`) em camadas próprias com `will-change: transform` e atributos de profundidade (`data-parallax-speed`), permitindo aplicar deslocamento vertical suave via `transform: translate3d(0, var(--parallax-y, 0px), 0)` no scroll sem recalcular layout (`top`/`left`).

   * Manter o espelhamento do Yoshi isolado no elemento `<video>` interno (`transform: scaleX(-1)`), enquanto o wrapper `.hero__astronaut--yoshi` recebe o `translate3d` do parallax — evitando conflito entre as duas transformações CSS.

   * Limitar o deslocamento máximo de parallax (ex.: até `24px`, conforme `DESIGN.md`) e desativá-lo completamente sob `prefers-reduced-motion: reduce`.

4. **Navegação por CTA (`#trailers`):**

   * Clicar em `Assistir Trailer` rola suavemente até `#trailers` (ou salta instantaneamente se `prefers-reduced-motion: reduce` estiver ativo).

   * Foco por teclado (`:focus-visible`) exibe o anel de `2px` em `--focus-color` (`#5ce0d8`) com `outline-offset: 4px`.

## 10. Checklist de Implementação

* \[ \] **Confirmar caminhos dos `<source>` e existência física dos arquivos antes de testar:** verificar se `assets/images/mario-clip-alpha.webm`, `assets/images/mario-clip-min.mp4`, `assets/images/yoshi-video-alpha.webm`, `assets/images/yoshi-video-min.mp4`, `assets/images/planet-3d-alpha.webm`, `assets/images/planet-3d-min.mp4` e `assets/images/estrela-min.webp` estão no diretório esperado pelo servidor local (`public/images/` mapeado para `assets/images/`).

* \[ \] Estruturar `<section id="hero" class="hero" aria-labelledby="hero-title">` com exatamente os 10 itens do inventário visual (sem textos, selos ou links extras).

* \[ \] Configurar os 3 `<video>` com `autoplay`, `loop`, `muted`, `playsinline`, sem `controls`, com `<source type="video/webm">` em primeiro lugar e `<source type="video/mp4">` em segundo.

* \[ \] Aplicar espelhamento horizontal (`transform: scaleX(-1)`) no `<video>` do Yoshi, mantendo o wrapper externo livre para `translate3d` do parallax.

* \[ \] Inserir exatamente 3 tags `<img>` apontando para `assets/images/estrela-min.webp` com `alt=""` e `aria-hidden="true"`.

* \[ \] Mapear todas as cores, tamanhos tipográficos, raios, espaçamentos e curvas de animação aos tokens do `:root` em `style.css`.

* \[ \] Implementar pausa automática dos vídeos sob `prefers-reduced-motion: reduce` e quando `#hero` estiver fora da viewport.

* \[ \] Validar contraste do subtítulo e de `ROLE PARA EXPLORAR` sobre o planeta e testar ausência de rolagem horizontal de `320px` a `1905px`.

## 11. Critérios de Aceitação Visuais

1. **Fidelidade ao print (`desktop-print-hero-section.jpg`):** No desktop, a dobra exibe exatamente o selo `NOS CINEMAS AGORA`, o título em duas linhas (`Super Mario` em off-white e `Galaxy: O Filme` em amarelo), o subtítulo em caixa alta, a cápsula violeta `Assistir Trailer` com ícone circular à direita, a pista `ROLE PARA EXPLORAR`, o planeta centralizado na base, Mario à esquerda, Yoshi espelhado à direita e as 3 lumas na porção inferior.

2. **Transparência e fallback dos vídeos:** Em navegadores com suporte a WebM alpha, Mario, Yoshi e Planeta renderizam com fundo transparente integrado ao céu estrelado (`#starfield`), sem caixas pretas ao redor; em navegadores sem suporte, o `.mp4` carrega como fallback sem quebrar o layout.

3. **Zero elementos inventados:** Nenhum botão extra, logotipo de estúdio, contador regressivo ou texto fora do inventário visual aparece dentro de `#hero`.

4. **Legibilidade e acessibilidade:** O foco de teclado no CTA `Assistir Trailer` exibe o contorno ciano (`2px`) sem cortes, nenhum elemento decorativo captura foco ou leitura por leitor de tela, e não há barra de rolagem horizontal em nenhuma resolução.

5. **Parallax e movimento reduzido:** Ao rolar a página no desktop, as camadas de mídia respondem suavemente sem deslocar o bloco de texto; com `prefers-reduced-motion: reduce`, os vídeos ficam pausados e a composição permanece estática e íntegra.