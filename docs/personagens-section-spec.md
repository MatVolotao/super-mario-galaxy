# Especificação · Seção Personagens (`#personagens`)

Especificação técnica para implementação da seção de elenco da landing page conceitual **Super Mario Galaxy: O Filme**, baseada estritamente no print de referência (`desktop-print-personagens.jpg`), no `DESIGN.md` e nos tokens do `:root` em `style.css`.

---

## 1. Objetivo

- Apresentar os **6 personagens** principais da aventura em uma composição espacial livre (_freeform_ / anti-grid), simulando figuras flutuando no espaço sobre fundo índigo profundo com variação visível de escala, proporção e altura vertical.
- Exibir estritamente o cabeçalho da seção e as 6 composições de personagem (imagem `.webp` + rótulo de nome abaixo), sem cards, botões, abas, carrosséis ou blocos de texto ausentes do print.
- Garantir que `<section id="personagens">` possua altura suficiente (`min-height: 100vh` como piso mínimo; palco com proporção de referência para acomodar todo o espalhamento sem cortes) para atuar como alvo de `extendedEndSelector` do parallax da seção `#hero` e como destino da âncora `#personagens` na navegação.

---

## 2. Inventário Visual (Fonte de Verdade: `desktop-print-personagens.jpg`)

Lista exaustiva e fechada de todos os elementos visíveis no print anexado. Nenhum elemento fora desta lista pode existir no HTML da seção:

1. **Fundo da seção (1 camada):**
    - Superfície escura espacial em gradiente vertical índigo/violeta profundo (`--gradient-cast` / `--cosmic-indigo-deep` → `--cosmic-indigo-mid` → `--cosmic-indigo-light`) com brilhos radiais sutis e pontos estelares discretos ao fundo.
2. **Cabeçalho centralizado da seção (3 textos):**
    - **Eyebrow / Sobretítulo (1):** `CONHEÇA O ELENCO` — texto em caixa alta, fonte pequena, cor amarela de destaque (`--accent-star`), alinhado ao centro.
    - **Título principal `H2` (1):** `Personagens` — capitalização mista exata (`Personagens`), fonte de grande escala, peso `900`, cor off-white (`--text-primary`), alinhado ao centro.
    - **Subtítulo (1):** `OS HERÓIS E VILÕES DESTA AVENTURA GALÁCTICA` — texto em caixa alta, fonte pequena, espaçamento de letras amplo, cor secundária clara (`--text-muted`), alinhado ao centro.
3. **6 itens de personagem em espalhamento livre (cada item composto exclusivamente por 1 ilustração 3D + 1 rótulo de nome logo abaixo):**
    - **Item 1 — Mario:**
        - _Imagem:_ Mario com braços e pernas abertos em pose de voo/queda livre, posicionado no quadrante superior esquerdo.
        - _Rótulo:_ `Mario` (centralizado abaixo da figura).
    - **Item 2 — Luigi:**
        - _Imagem:_ Luigi de ponta-cabeça, caindo/flutuando com braços abertos, posicionado no quadrante superior direito (ligeiramente mais baixo que Mario).
        - _Rótulo:_ `Luigi` (centralizado abaixo da figura).
    - **Item 3 — Peach:**
        - _Imagem:_ Princesa Peach flutuando suavemente segurando um guarda-sol rosa aberto, posicionada na região central (entre Mario e Luigi, abaixo da linha deles e acima de Yoshi/Bowser Jr.).
        - _Rótulo:_ `Peach` (centralizado abaixo da figura).
    - **Item 4 — Rosalina:**
        - _Imagem:_ Rosalina em vestido azul-turquesa flutuando e segurando uma varinha com estrela amarela, posicionada no quadrante médio-inferior direito (abaixo de Luigi).
        - _Rótulo:_ `Rosalina` (centralizado abaixo da figura).
    - **Item 5 — Yoshi:**
        - _Imagem:_ Bowser montado nas costas de Yoshi em pose de ação/corrida flutuante, posicionado no quadrante inferior esquerdo (abaixo de Mario).
        - _Rótulo:_ `Yoshi` (centralizado abaixo da figura).
    - **Item 6 — Bowser Jr.:**
        - _Imagem:_ Bowser Jr. voando dentro do seu Koopa Clown Car segurando um pincel, posicionado na região inferior central-direita (abaixo de Peach e à esquerda de Rosalina).
        - _Rótulo:_ `Bowser Jr.` (centralizado abaixo da figura).

_(Nota de contorno de captura: na borda inferior do print aparece uma linha horizontal sutil de transição para a seção seguinte; na implementação em fluxo normal do documento, a seção `#personagens` encerra em seu próprio limite inferior antes de `#trailers`.)_

---

## 3. Estrutura HTML (Árvore e Classes)

A árvore abaixo espelha 1:1 o inventário do item 2, sem botões, painéis de biografia ocultos, badges de categoria, ícones decorativos extras ou estruturas de grid/cards:

- `<section id="personagens" class="cast" aria-labelledby="cast-title">`
    - `<div class="cast__backdrop" aria-hidden="true"></div>` _(camada decorativa de gradientes radiais e pontos luminosos da seção)_
    - `<div class="cast__container">`
        - `<header class="cast__header">`
            - `<p class="cast__eyebrow">CONHEÇA O ELENCO</p>`
            - `<h2 id="cast-title" class="cast__title">Personagens</h2>`
            - `<p class="cast__subtitle">OS HERÓIS E VILÕES DESTA AVENTURA GALÁCTICA</p>`
        - `</header>`
        - `<div class="cast__stage">` _(palco posicionado relativamente onde os 6 itens flutuam por coordenadas independentes)_
            - `<figure class="cast__item cast__item--mario">`
                - `<img class="cast__image" src="assets/images/mario-original.webp" alt="Mario" loading="lazy">`
                - `<figcaption class="cast__name">Mario</figcaption>`
            - `</figure>`
            - `<figure class="cast__item cast__item--luigi">`
                - `<img class="cast__image" src="assets/images/luigi.webp" alt="Luigi" loading="lazy">`
                - `<figcaption class="cast__name">Luigi</figcaption>`
            - `</figure>`
            - `<figure class="cast__item cast__item--peach">`
                - `<img class="cast__image" src="assets/images/peach.webp" alt="Peach" loading="lazy">`
                - `<figcaption class="cast__name">Peach</figcaption>`
            - `</figure>`
            - `<figure class="cast__item cast__item--rosalina">`
                - `<img class="cast__image" src="assets/images/rosalina.webp" alt="Rosalina" loading="lazy">`
                - `<figcaption class="cast__name">Rosalina</figcaption>`
            - `</figure>`
            - `<figure class="cast__item cast__item--yoshi">`
                - `<img class="cast__image" src="assets/images/yoshi-perso.webp" alt="Yoshi" loading="lazy">`
                - `<figcaption class="cast__name">Yoshi</figcaption>`
            - `</figure>`
            - `<figure class="cast__item cast__item--bowser-jr">`
                - `<img class="cast__image" src="assets/images/bowser-jr.webp" alt="Bowser Jr." loading="lazy">`
                - `<figcaption class="cast__name">Bowser Jr.</figcaption>`
            - `</figure>`
        - `</div>`
    - `</div>`
- `</section>`

### Assets Obrigatórios Mapeados

| Personagem | Arquivo obrigatório (`<img>`)       | Atributo `alt` | Carregamento     | Posição relativa no palco |
| ---------- | ----------------------------------- | -------------- | ---------------- | ------------------------- |
| Mario      | `assets/images/mario-original.webp` | `Mario`        | `loading="lazy"` | Superior esquerda         |
| Luigi      | `assets/images/luigi.webp`          | `Luigi`        | `loading="lazy"` | Superior direita          |
| Peach      | `assets/images/peach.webp`          | `Peach`        | `loading="lazy"` | Centro                    |
| Rosalina   | `assets/images/rosalina.webp`       | `Rosalina`     | `loading="lazy"` | Médio-inferior direita    |
| Yoshi      | `assets/images/yoshi-perso.webp`    | `Yoshi`        | `loading="lazy"` | Inferior esquerda         |
| Bowser Jr. | `assets/images/bowser-jr.webp`      | `Bowser Jr.`   | `loading="lazy"` | Inferior centro-direita   |

---

## 4. Camadas Visuais

| Ordem (baixo → cima)           | Camada / Seletor                 | `z-index` (`style.css`)                                 | Composição visual                                                                                                                                                                                        |
| ------------------------------ | -------------------------------- | ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. Fundo base da seção**     | `.cast`                          | `var(--z-content)` (`10`, acima do `#starfield` fixo)   | Gradiente linear vertical `--gradient-cast` cobrindo toda a extensão da seção.                                                                                                                           |
| **2. Ambientação cósmica**     | `.cast__backdrop`                | `var(--z-decoration)` (`2`, local ao contexto da seção) | Brilhos radiais suaves em `--cosmic-violet-soft`, `--cosmic-violet-deep` e `--cosmic-violet-glow` e pontos luminosos sutis (`--star-white`, `--star-blue`, `--star-violet`), com `pointer-events: none`. |
| **3. Cabeçalho e artes 3D**    | `.cast__header` e `.cast__image` | `var(--z-media)` (`3`) / `var(--z-content)` (`10`)      | Tipografia centralizada no topo e renders `.webp` flutuando em coordenadas independentes dentro de `.cast__stage` (`max-width: var(--cast-max)` / `1100px`).                                             |
| **4. Rótulos dos personagens** | `.cast__name`                    | `var(--z-content)` (`10`)                               | Nome em off-white centralizado imediatamente abaixo de cada render `.webp`, sem fundo de card, borda ou badge.                                                                                           |

---

## 5. Tokens (`:root` / `DESIGN.md`)

Todos os valores visuais referenciam exclusivamente os tokens definidos em `style.css` e no `DESIGN.md`:

### 5.1 Cores e Gradientes

| Papel                        | Token `:root`                                                                         | Valor de referência                                                                                                                                                     |
| ---------------------------- | ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fundo linear base            | `var(--gradient-cast)`                                                                | `180deg`: `--cosmic-indigo-deep` (`#030312`) → `--cosmic-indigo-mid` (`#08052a`) → `--cosmic-indigo-light` (`#0a0730`) → `--cosmic-indigo-mid` → `--cosmic-indigo-deep` |
| Brilhos radiais violetas     | `var(--cosmic-violet-soft)`, `var(--cosmic-violet-deep)`, `var(--cosmic-violet-glow)` | `#6428b4` (8%), `#3c1ea0` (10%), `#581cb4` (15%) em transição para transparente                                                                                         |
| Pontos estelares sutis       | `var(--star-white)`, `var(--star-blue)`, `var(--star-violet)`                         | `#ffffff`, `#b4c8ff`, `#c8b4ff` em baixa opacidade                                                                                                                      |
| Eyebrow (`CONHEÇA O ELENCO`) | `var(--accent-star)`                                                                  | `#ffd23f`                                                                                                                                                               |
| Título `H2` (`Personagens`)  | `var(--text-primary)`                                                                 | `#f5f0e8`                                                                                                                                                               |
| Subtítulo                    | `var(--text-muted)`                                                                   | `rgb(245 240 232 / 72%)`                                                                                                                                                |
| Nome do personagem           | `var(--text-primary)`                                                                 | `#f5f0e8`                                                                                                                                                               |

### 5.2 Tipografia

| Elemento              | Família            | Tamanho                                       | Peso                          | Entrelinha          | Tracking                                     | Transformação           |
| --------------------- | ------------------ | --------------------------------------------- | ----------------------------- | ------------------- | -------------------------------------------- | ----------------------- |
| `.cast__eyebrow`      | `var(--font-body)` | `var(--type-eyebrow)` (`0.6rem` / `9,6px`)    | `var(--fw-bold)` (`700`)      | `var(--lh-default)` | `var(--tracking-eyebrow)` (`0.25em`)         | `uppercase`             |
| `.cast__title` (`H2`) | `var(--font-body)` | `var(--type-section)` (`35,2px` → `64px`)     | `var(--fw-black)` (`900`)     | `var(--lh-default)` | `var(--tracking-section)` (`-0.03em`)        | Natural (`Personagens`) |
| `.cast__subtitle`     | `var(--font-body)` | `var(--type-subtitle)` (`0.75rem` / `12px`)   | `var(--fw-semibold)` (`600`)  | `var(--lh-default)` | `var(--tracking-section-subtitle)` (`0.2em`) | `uppercase`             |
| `.cast__name`         | `var(--font-body)` | `var(--type-cast-name)` (`15,2px` → `20,8px`) | `var(--fw-extrabold)` (`800`) | `var(--lh-default)` | `var(--tracking-cast-name)` (`0.01em`)       | Natural                 |

### 5.3 Espaçamentos, Larguras e Movimento

| Papel                           | Token `:root`                                            | Valor                                                             |
| ------------------------------- | -------------------------------------------------------- | ----------------------------------------------------------------- |
| Largura máxima do palco         | `var(--cast-max)`                                        | `68.75rem` (`1100px`)                                             |
| Margem lateral da seção         | `var(--cast-gutter)`                                     | `clamp(1rem, calc(0.614rem + 1.584vw), 2.5rem)` (`16px` → `40px`) |
| Padding superior / inferior     | `var(--cast-padding-top)` / `var(--cast-padding-bottom)` | `6rem` (`96px`) / `4rem` (`64px`)                                 |
| Gap entre cabeçalho e palco     | `var(--cast-gap)`                                        | `3rem` (`48px`)                                                   |
| Curvas de transição / movimento | `var(--ease-enter)`, `var(--ease-standard)`              | `cubic-bezier(0.16, 1, 0.3, 1)`, `cubic-bezier(0.4, 0, 0.2, 1)`   |
| Durações                        | `var(--duration-fast)`, `var(--duration-enter)`          | `160ms`, `420ms`                                                  |

### 5.4 Coordenadas e Escala Livre no Palco Desktop (`1100 × 1100 px`, `DESIGN.md` §4.3)

Cada `.cast__item` é posicionado de forma independente dentro de `.cast__stage` (`position: relative; aspect-ratio: 1 / 1` no desktop), utilizando porcentagens derivadas da matriz `1100 × 1100 px` do Figma para escalar proporcionalmente sem grid:

| Item           | Coordenada X (`left`)   | Coordenada Y (`top`)   | Largura da arte (`width`) | Escala relativa                       |
| -------------- | ----------------------- | ---------------------- | ------------------------- | ------------------------------------- |
| **Mario**      | `44 / 1100` (`4.0%`)    | `22 / 1100` (`2.0%`)   | `400 / 1100` (`36.36%`)   | Grande (destaque superior esquerdo)   |
| **Luigi**      | `694 / 1100` (`63.09%`) | `88 / 1100` (`8.0%`)   | `340 / 1100` (`30.91%`)   | Média-grande (superior direito)       |
| **Peach**      | `352 / 1100` (`32.0%`)  | `330 / 1100` (`30.0%`) | `280 / 1100` (`25.45%`)   | Média-menor (centro)                  |
| **Rosalina**   | `728 / 1100` (`66.18%`) | `462 / 1100` (`42.0%`) | `350 / 1100` (`31.82%`)   | Média-grande (médio-inferior direito) |
| **Yoshi**      | `22 / 1100` (`2.0%`)    | `638 / 1100` (`58.0%`) | `400 / 1100` (`36.36%`)   | Grande (inferior esquerdo)            |
| **Bowser Jr.** | `568 / 1100` (`51.64%`) | `748 / 1100` (`68.0%`) | `260 / 1100` (`23.64%`)   | Compacta (inferior centro-direita)    |

---

## 6. Suposições a Confirmar

1. **Divergência entre o `DESIGN.md` (§4.3) e o print anexado sobre biografias e categorias:** O `DESIGN.md` menciona categorias ("Herói", "Irmão e aliado", etc.) e painéis de descrição com opacidade zero no Figma acionados por botão. Entretanto, seguindo a restrição absoluta de que o print `desktop-print-personagens.jpg` é o único source-of-truth para os elementos visíveis desta seção, **nenhum painel de descrição, categoria ou botão foi incluído no HTML**. Caso a abertura de biografias interativas venha a ser solicitada posteriormente, será necessário um print do estado aberto do painel antes de adicionar marcação.
2. **Proporção intrínseca das imagens `.webp`:** O `DESIGN.md` indica que as caixas de arte no Figma têm altura correspondente à largura (quadradas `1:1`), mas a silhueta visual de personagens como Rosalina ou Luigi é mais verticalizada. As `.webp` devem usar `height: auto; object-fit: contain` com espaço inferior controlado para que `<figcaption>` fique próximo aos pés/base de cada personagem como no print.
3. **Alinhamento fino da posição vertical de Mario vs. Luigi:** Na tabela do Figma (`DESIGN.md` §4.3), Mario está em `Y = 22` e Luigi em `Y = 88`, o que bate visualmente com o print onde Luigi aparece mais baixo que Mario. Manter os valores percentuais da tabela como base e calibrar visualmente com `desktop-print-personagens.jpg`.

---

## 7. Responsividade

- **Mobile (`< 600px` / referência `390px`):**
    - Conforme o `DESIGN.md` (§4.3 e §5), o palco mobile (`358 × 1000 px`) mantém o espalhamento em zigue-zague assimétrico com coordenadas independentes derivadas da referência mobile (`Mario` à esquerda `Y: 0%`, `Luigi` à direita `Y: 12%`, `Peach` deslocada à esquerda `Y: 30%`, `Rosalina` à direita `Y: 45%`, `Yoshi` à esquerda `Y: 62%`, `Bowser Jr.` à direita `Y: 78%`), com largura base de `--cast-image-mobile` (`8.75rem` / `140px`) e leve variação de escala se necessário, sem transformar a seção em coluna empilhada uniforme ou grid.
    - Garantir que nenhum item ultrapasse as margens laterais (`--cast-gutter`: `1rem` / `16px`) nem provoque rolagem horizontal.
- **Tablet (`600px` a `1023px`):**
    - Manter o posicionamento livre por coordenadas percentuais dentro de `.cast__stage` (`position: relative`), ampliando gradualmente a altura do palco e as escalas dos personagens para evitar colisão de rótulos em larguras intermediárias.
- **Desktop (`>= 1024px` até `1905px`):**
    - Aplicar a matriz completa de coordenadas livres e escalas variadas (`23.64%` a `36.36%` de largura dentro de `--cast-max: 1100px`), reproduzindo fielmente o espalhamento espacial do print `desktop-print-personagens.jpg`.

---

## 8. Trilho de Scroll (Integração com Parallax da Hero)

- A `<section id="personagens">` atua como destino de âncora da navegação (`#personagens`) e como referência de encerramento estendido (`extendedEndSelector`) para o controle de scroll/parallax da seção `#hero`.
- **Requisito estrutural de altura:** definir `min-height: 100vh` (e `min-height: 100svh`) em `#personagens`. Na prática, o cabeçalho somado ao palco livre (`aspect-ratio: 1 / 1` em desktop, ~`1100px` de altura) já ultrapassa `100vh`, garantindo um trilho de rolagem contínuo e estável sem cortes abruptos entre `#hero`, `#marquee` e `#personagens`.
- Garantir `position: relative` e `overflow-x: clip` (evitando `overflow: hidden` no eixo vertical que possa interferir em medições de interseção ou cortar personagens próximos às bordas).

---

## 9. Comportamentos e Movimento

- **Composição estática primeiro:** implementar e validar todo o posicionamento livre, escalas e tipografia de forma estática antes de adicionar qualquer movimento.
- **Flutuação sutil e entrada (quando habilitados):**
    - Qualquer entrada ao rolar (`data-reveal` / `IntersectionObserver`) deve animar exclusivamente `transform` e `opacity` usando `--ease-enter` (`cubic-bezier(0.16, 1, 0.3, 1)`) e `--duration-enter` (`420ms`), sem jamais bloquear a visibilidade dos personagens caso o JS falhe.
    - Uma flutuação idle discreta (oscilação vertical mínima em `translateY` com fases defasadas por personagem) é opcional e decorativa; não pode deslocar os itens a ponto de colidir com rótulos vizinhos.
- **Movimento reduzido (`@media (prefers-reduced-motion: reduce)`):**
    - Desativar imediatamente qualquer flutuação idle, deslocamento de entrada ou parallax (`animation: none; transition-duration: var(--reduced-motion-duration); transform: none`), exibindo os 6 personagens diretamente em suas coordenadas finais.

---

## 10. Checklist de Implementação

- [ ] Criar `<section id="personagens" class="cast" aria-labelledby="cast-title">` com `min-height: 100vh` para servir como âncora e alvo de `extendedEndSelector` do parallax da Hero.
- [ ] Inserir apenas os 3 textos exatos do cabeçalho: `CONHEÇA O ELENCO`, `Personagens` e `OS HERÓIS E VILÕES DESTA AVENTURA GALÁCTICA`.
- [ ] Mapear cada um dos 6 personagens ao seu respectivo arquivo `.webp` obrigatório em `assets/images/` (`mario-original.webp`, `luigi.webp`, `peach.webp`, `yoshi-perso.webp`, `rosalina.webp`, `bowser-jr.webp`), com `alt` descritivo e `loading="lazy"`, sem reutilizar nenhum `.webm`/`.mp4` da Hero.
- [ ] Posicionar os 6 `.cast__item` com `position: absolute` dentro de `.cast__stage` (`position: relative`) usando coordenadas independentes (`top`/`left`), proibindo `display: grid`, `display: flex` em colunas regulares ou tamanhos idênticos entre todos os personagens.
- [ ] Aplicar exclusivamente cores, gradientes, tipografia (`Outfit`) e espaçamentos definidos no `:root` do `style.css` e no `DESIGN.md`.
- [ ] Testar a composição estática em `390px`, `768px`, `1024px`, `1440px` e `1905px`, além de `prefers-reduced-motion: reduce`.

---

## 11. Critérios de Aceitação Visuais

1. **Fidelidade ao print (`desktop-print-personagens.jpg`):** O cabeçalho centralizado no topo exibe o eyebrow em amarelo, o título `Personagens` em off-white e o subtítulo em caixa alta; abaixo, os 6 personagens flutuam espalhados com seus respectivos nomes centralizados logo abaixo de cada render, sobre fundo índigo escuro com pontos luminosos sutis.
2. **Ausência de elementos inventados:** Não existem cards, bordas ao redor dos personagens, botões, categorias, textos de biografia ou ícones extras que não constem no print.
3. **Integridade de assets e trilho de scroll:** Todas as 6 imagens `.webp` carregam com proporção preservada (`object-fit: contain`), sem distorção ou corte, e `#personagens` oferece altura superior a `100vh` sem overflow horizontal.

### Anti-regressão de layout (checks binários obrigatórios)

- [ ] Não está em grid/cards (`display: grid` ausente no posicionamento dos personagens; sem caixas de card).
- [ ] Personagens distribuídos em quadrantes diferentes da seção (superior esquerdo, superior direito, centro, médio-inferior direito, inferior esquerdo, inferior centro-direita).
- [ ] Há variação de escala (pelo menos 3 tamanhos perceptivelmente distintos: ex. Mario/Yoshi maiores, Luigi/Rosalina médios, Peach/Bowser Jr. menores).
- [ ] Há variação vertical (diferença clara de altura entre topo, meio e base do palco, sem alinhamento horizontal em linha).
- [ ] Composição geral bate com o print (mesma sensação de espalhamento espacial livre e leitura imediata dos 6 nomes).
