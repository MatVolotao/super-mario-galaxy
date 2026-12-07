# Especificação de Seção: Trailers (`#trailers`)

Especificação técnica para implementação da seção de trailers e carrossel de vídeos da landing page conceitual **Super Mario Galaxy: O Filme** (`pt-BR`), alinhada estritamente ao mapeamento visual do print (`desktop-print-trailers.jpg`), ao `DESIGN.md` e aos tokens do `:root` em `style.css`.

## 1. Objetivo

- Apresentar a seção `#trailers` como destino da âncora da navegação flutuante (`#trailers`) e do CTA da abertura (`Assistir Trailer`), exibindo o cabeçalho centralizado, a moldura iridescente de vídeo em proporção `16:9` e a linha de controles manuais do carrossel (setas anterior/próximo e 4 indicadores).
- Carregar o vídeo sob demanda (`loading="lazy"` no `<iframe>`, ativado após o acionamento explícito do botão central de reprodução), exibindo inicialmente a capa/miniatura correspondente ao slide atual e encerrando a reprodução anterior ao navegar entre slides.
- Garantir acessibilidade completa por teclado e leitores de tela (`aria-current`, botões nativos com nomes acessíveis, gerenciamento de foco e ocultação da marca d'água decorativa), utilizando exclusivamente tokens declarados no `:root`.

## 2. Inventário Visual (Contrato do Print)

Lista fechada de todos os elementos mapeados no print (`desktop-print-trailers.jpg`). Nenhum elemento fora desta lista pode ser adicionado ao HTML da seção:

1. **Fundo atmosférico da seção (1 camada composta):**
   - Gradiente vertical azul/índigo profundo (`--gradient-trailers`), manchas luminosas radiais em ciano/azul à esquerda e violeta/rosa à direita (`--cosmic-light-blue`, `--cosmic-light-cyan`, `--cosmic-light-violet`, `--cosmic-light-pink`), vinheta vertical nas bordas superior e inferior (`--gradient-trailers-vignette`) e filete luminoso superior.
2. **Cabeçalho centralizado da seção (3 textos):**
   - **Sobretítulo (1):** `ASSISTA AGORA` — caixa alta, cor amarela (`--accent-star`), alinhado ao centro.
   - **Título principal `H2` (1):** `Trailers oficiais` — capitalização mista exata (`Trailers oficiais`), peso `900`, cor off-white (`--text-primary`), alinhado ao centro.
   - **Subtítulo (1):** `CLIPES DA AVENTURA NO ESPAÇO` — caixa alta, cor secundária clara (`--text-muted`), alinhado ao centro.
3. **Marca d'água tipográfica decorativa (1 elemento):**
   - Texto em grande escala `TRAILERS` (visível parcialmente como `LERS` na borda direita do print, confirmado pelo `DESIGN.md` §3 e §4.4), em branco a 3% de opacidade (`--text-watermark`), posicionado à direita atrás/parcialmente sobreposto à lateral direita do player.
4. **Moldura externa iridescente e palco do player `16:9` (1 conjunto principal):**
   - Contêiner externo arredondado (`--player-max`: `960px` no desktop) com borda iridescente de `3px` (`--gradient-iridescent`), sombra profunda (`--shadow-player`) e halos luminosos externos (`--glow-player`).
   - **Estado inicial de capa (fachada/miniatura do vídeo):**
     - Imagem de capa `16:9` (`video-cover` no `DESIGN.md` §6; exibe a cena com Mario, Peach e Toad, logotipo `SUPER MARIO BROS. MOVIE` no canto superior esquerdo e texto `OFFICIAL TRAILER` no canto superior direito).
     - Barra superior interna da capa com ícone circular à esquerda e o título literal do vídeo: `The Super Mario Bros. Movie | Official Trailer`.
     - Botão central de reprodução (*play*) sobreposto ao centro geométrico da capa.
     - Botão/ícone circular de link no canto inferior esquerdo da capa.
     - Selo/link no canto inferior direito da capa com o texto literal `Assista no YouTube` e ícone de reprodução.
   - **Estado ativo de reprodução:**
     - `<iframe>` em proporção `16:9` (`loading="lazy"` e `title` descritivo) carregando a fonte correspondente (`[TRAILER_URL_1]`, `[TRAILER_URL_2]`, `[TRAILER_URL_3]`, `[TRAILER_URL_4]`).
5. **Faixa de controles do carrossel abaixo do player (1 linha horizontal centralizada):**
   - **1 botão de slide anterior** (seta para a esquerda `‹`) à esquerda dos indicadores (no print aparece apagado/desabilitado no 1º slide).
   - **4 botões indicadores de slide** centralizados em linha horizontal: o 1º em estado ativo (maior/mais largo e iluminado em ciano) e o 2º, 3º e 4º em estado inativo (pontos menores e discretos).
   - **1 botão de próximo slide** (seta para a direita `›`) dentro de círculo com contorno sutil à direita dos indicadores.

## 3. Estrutura HTML (Árvore e Classes)

Espelhando estritamente o inventário visual do item 2 e as exigências de acessibilidade do `DESIGN.md` (§4.4):

- `<section id="trailers" class="trailers" aria-labelledby="trailers-title">`
  - `<div class="trailers__backdrop" aria-hidden="true"></div>` *(gradiente base, manchas radiais e vinhetas)*
  - `<p class="trailers__watermark" aria-hidden="true">TRAILERS</p>`
  - `<div class="trailers__container">`
    - `<header class="trailers__header">`
      - `<p class="trailers__eyebrow">ASSISTA AGORA</p>`
      - `<h2 id="trailers-title" class="trailers__title">Trailers oficiais</h2>`
      - `<p class="trailers__subtitle">CLIPES DA AVENTURA NO ESPAÇO</p>`
    - `</header>`
    - `<div class="trailers__carousel" role="region" aria-roledescription="carrossel" aria-label="Trailers oficiais">`
      - `<div class="trailers__frame">` *(camada externa com raio `--radius-player-outer` e sombra/halos)*
        - `<div class="trailers__ring">` *(faixa iridescente de `3px` com raio `--radius-player-ring`)*
          - `<div class="trailers__viewport">` *(palco `16:9` com raio `--radius-player-inner` e `overflow: hidden`)*
            - **Estado de capa (antes de clicar em assistir):**
              - `<div class="trailers__poster">`
                - `<img class="trailers__poster-img" src="..." alt="The Super Mario Bros. Movie | Official Trailer" loading="lazy">`
                - `<div class="trailers__poster-top">`
                  - `<span class="trailers__poster-avatar" aria-hidden="true"></span>`
                  - `<span class="trailers__poster-title">The Super Mario Bros. Movie | Official Trailer</span>`
                - `</div>`
                - `<button type="button" class="trailers__play-btn" aria-label="Reproduzir The Super Mario Bros. Movie | Official Trailer">`
                  - `<span class="trailers__play-icon" aria-hidden="true"></span>`
                - `</button>`
                - `<div class="trailers__poster-bottom">`
                  - `<button type="button" class="trailers__copy-link" aria-label="Copiar link do trailer">`
                    - `<span aria-hidden="true"></span>`
                  - `</button>`
                  - `<a class="trailers__external-link" href="[TRAILER_URL_1]" target="_blank" rel="noopener noreferrer">Assista no YouTube</a>`
                - `</div>`
              - `</div>`
            - **Estado ativo (após acionar `.trailers__play-btn`):**
              - `<iframe class="trailers__iframe" src="[TRAILER_URL_1]" title="The Super Mario Bros. Movie | Official Trailer" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`
          - `</div>`
        - `</div>`
      - `</div>`
      - `<div class="trailers__controls">`
        - `<button type="button" class="trailers__arrow trailers__arrow--prev" aria-label="Trailer anterior" disabled>`
          - `<span class="trailers__arrow-icon" aria-hidden="true"></span>`
        - `</button>`
        - `<div class="trailers__dots" role="group" aria-label="Selecionar trailer">`
          - `<button type="button" class="trailers__dot is-active" aria-label="Trailer 1 de 4" aria-current="true" data-slide="0"></button>`
          - `<button type="button" class="trailers__dot" aria-label="Trailer 2 de 4" data-slide="1"></button>`
          - `<button type="button" class="trailers__dot" aria-label="Trailer 3 de 4" data-slide="2"></button>`
          - `<button type="button" class="trailers__dot" aria-label="Trailer 4 de 4" data-slide="3"></button>`
        - `</div>`
        - `<button type="button" class="trailers__arrow trailers__arrow--next" aria-label="Próximo trailer">`
          - `<span class="trailers__arrow-icon" aria-hidden="true"></span>`
        - `</button>`
      - `</div>`
    - `</div>`
  - `</div>`
- `</section>`

### Fontes e URLs de Embed (Placeholders Obrigatórios)

| Slide | Placeholder de URL (`src` do `<iframe>` / fallback) | Atributo `loading` | Atributo `title` |
| --- | --- | --- | --- |
| Slide 1 (ativo no print) | `[TRAILER_URL_1]` | `loading="lazy"` | `The Super Mario Bros. Movie | Official Trailer` |
| Slide 2 | `[TRAILER_URL_2]` | `loading="lazy"` | `[Título descritivo do Trailer 2 — a confirmar]` |
| Slide 3 | `[TRAILER_URL_3]` | `loading="lazy"` | `[Título descritivo do Trailer 3 — a confirmar]` |
| Slide 4 | `[TRAILER_URL_4]` | `loading="lazy"` | `[Título descritivo do Trailer 4 — a confirmar]` |

## 4. Camadas Visuais

| Ordem (baixo → cima) | Camada / Seletor | `z-index` (`style.css`) | Composição visual |
| --- | --- | --- | --- |
| **1. Fundo e vinhetas** | `.trailers`, `.trailers__backdrop` | `var(--z-content)` (`10`, acima do `#starfield` fixo) / `var(--z-background)` (`0` local) | Gradiente vertical `--gradient-trailers`, luzes radiais ciano/azul/violeta/rosa e vinheta superior/inferior `--gradient-trailers-vignette`. |
| **2. Marca d'água** | `.trailers__watermark` | `var(--z-decoration)` (`2` local) | Texto `TRAILERS` gigante à direita em `--text-watermark` (`3%` de opacidade), com `pointer-events: none` e `user-select: none`. |
| **3. Cabeçalho e moldura do player** | `.trailers__header`, `.trailers__frame`, `.trailers__ring`, `.trailers__viewport` | `var(--z-media)` (`3`) / `var(--z-content)` (`10`) | Cabeçalho centralizado acima do player; camadas aninhadas com raios progressivos (`outer` → `ring` de `3px` → `inner`), `--shadow-player` e `--glow-player`. |
| **4. Controles interativos** | `.trailers__play-btn`, `.trailers__controls`, `.trailers__arrow`, `.trailers__dot` | `var(--z-controls)` (`30`) | Botão central de reprodução sobre a capa e barra inferior de navegação a `32px` (`--trailers-controls-gap`) abaixo da moldura. |

## 5. Tokens (`:root` / `DESIGN.md`)

Todos os valores visuais referenciam exclusivamente os tokens já definidos no `:root` de `style.css` e no `DESIGN.md`:

### 5.1 Cores, Gradientes e Efeitos de Luz

| Papel | Token `:root` | Valor de referência |
| --- | --- | --- |
| Fundo linear da seção | `var(--gradient-trailers)` | `180deg`: `--cosmic-blue-deep` (`#090421`) → `--cosmic-blue-mid` (`#10183d`) → `--cosmic-blue-light` (`#171f4f`) → `--cosmic-blue-mid` → `--cosmic-blue-deep` |
| Luzes radiais de fundo | `var(--cosmic-light-blue)`, `var(--cosmic-light-cyan)`, `var(--cosmic-light-violet)`, `var(--cosmic-light-pink)` | `#00b4ff` (26%), `#00e4ff` (38%), `#7a57ff` (34%), `#ff5cbe` (34%) em transição para transparente |
| Vinheta vertical da seção | `var(--gradient-trailers-vignette)` | `180deg`: `rgb(5 6 20 / 76%)` em `0%`, transparente em `12%`–`88%`, `rgb(5 6 20 / 82%)` em `100%` |
| Moldura iridescente (`3px`) | `var(--gradient-iridescent)` | `135deg`: `--accent-star` → `--accent-orange` → `--accent-rose` → `--accent-violet` → `--accent-cyan` → `--accent-star` |
| Sombra externa do player | `var(--shadow-player)` | `0 20px 60px rgb(6 5 26 / 50%)` |
| Halos externos do player | `var(--glow-player)` | `--glow-player-star` (`72px`), `--glow-player-cyan` (`48px`), `--glow-player-violet` (`24px`) |
| Marca d'água `TRAILERS` | `var(--text-watermark)` | `rgb(255 255 255 / 3%)` |
| Eyebrow (`ASSISTA AGORA`) | `var(--accent-star)` | `#ffd23f` |
| Título `H2` (`Trailers oficiais`) | `var(--text-primary)` | `#f5f0e8` |
| Subtítulo | `var(--text-muted)` | `rgb(245 240 232 / 72%)` |
| Setas (fundo e borda) | `var(--action-control-bg)`, `var(--border-style-control)` | `rgb(92 224 216 / 4%)`, `1px solid rgb(92 224 216 / 12%)` |
| Indicador ativo | `var(--accent-cyan)` | `#5ce0d8` |
| Foco visível (`:focus-visible`) | `var(--focus-width)`, `var(--focus-color)`, `var(--focus-offset)` | `2px solid #5ce0d8`, `offset: 4px` |

### 5.2 Tipografia

| Elemento | Família | Tamanho | Peso | Entrelinha | Tracking | Transformação |
| --- | --- | --- | --- | --- | --- | --- |
| `.trailers__eyebrow` | `var(--font-body)` | `var(--type-eyebrow)` (`0.6rem` / `9,6px`) | `var(--fw-bold)` (`700`) | `var(--lh-default)` | `var(--tracking-eyebrow)` (`0.25em`) | `uppercase` |
| `.trailers__title` (`H2`) | `var(--font-body)` | `var(--type-section)` (`35,2px` → `64px`) | `var(--fw-black)` (`900`) | `var(--lh-default)` | `var(--tracking-section)` (`-0.03em`) | Natural (`Trailers oficiais`) |
| `.trailers__subtitle` | `var(--font-body)` | `var(--type-subtitle)` (`0.75rem` / `12px`) | `var(--fw-semibold)` (`600`) | `var(--lh-default)` | `var(--tracking-section-subtitle)` (`0.2em`) | `uppercase` |
| `.trailers__watermark` | `var(--font-body)` | `var(--type-watermark)` (`70,2px` → `224px`) | `var(--fw-black)` (`900`) | `var(--lh-default)` | `var(--tracking-watermark)` (`-0.04em`) | `uppercase` |

### 5.3 Dimensões, Raios e Espaçamentos

| Papel | Token `:root` | Valor |
| --- | --- | --- |
| Largura máxima do player | `var(--player-max)` | `60rem` (`960px`) |
| Proporção do vídeo | `var(--player-aspect-ratio)` | `16 / 9` |
| Espessura da borda iridescente | `var(--player-ring-width)` | `3px` |
| Raios do player (Mobile `< 1024px`) | `var(--radius-player-outer-mobile)`, `var(--radius-player-ring)`, `var(--radius-player-inner-mobile)` | `22px` / `24px` / `18px` |
| Raios do player (Desktop `>= 1024px`) | `var(--radius-player-outer-desktop)`, `var(--radius-player-ring)`, `var(--radius-player-inner-desktop)` | `28px` / `24px` / `22px` |
| Margem lateral da seção | `var(--trailers-gutter)` | `var(--gutter)` (`16px` → `24px`) |
| Padding superior / inferior | `var(--trailers-padding-top)` / `var(--trailers-padding-bottom)` | `64px → 96px` / `80px → 96px` |
| Gap entre cabeçalho e player | `var(--section-gap)` | `3rem` (`48px`) |
| Distância entre player e controles | `var(--trailers-controls-gap)` | `2rem` (`32px`) |
| Alvo mínimo de clique/toque | `var(--control-min-target)` / `var(--touch-target-min)` | `2.75rem` (`44px`) |
| Tamanho do ícone da seta | `var(--control-icon-size)` | `1.125rem` (`18px`) |

## 6. Suposições a Confirmar

1. **Palavra completa da marca d'água (`TRAILERS`):** No print (`desktop-print-trailers.jpg`), apenas as letras finais `LERS` estão visíveis na margem direita. A palavra completa `TRAILERS` é confirmada pelo `DESIGN.md` (§3 e §4.4).
2. **Elementos internos da capa (`Assista no YouTube`, ícone de link, título superior e botão vermelho de play):** No print, esses elementos reproduzem a interface visual padrão de um embed do YouTube em estado de capa. Confirmar se a implementação deve renderizar essa fachada HTML leve (padrão *lite-youtube-embed*, carregando o `<iframe>` real apenas no clique para ganho de desempenho e respeitando `loading="lazy"`) ou exibir diretamente o `<iframe>` com `loading="lazy"`. Em ambos os casos, os placeholders `[TRAILER_URL_1..4]` e o link direto de fallback (`Assista no YouTube`) ficam preservados.
3. **Catálogo dos slides 2, 3 e 4:** O print e o `DESIGN.md` (§4.4) confirmam 4 indicadores visíveis, mas apenas a capa e o título do slide 1 (`The Super Mario Bros. Movie | Official Trailer`) estão capturados no frame. Os títulos, capas e URLs dos slides 2, 3 e 4 permanecem marcados como `[TRAILER_URL_2..4]` / `[a confirmar]` até definição do catálogo real; caso existam menos trailers confirmados, a quantidade de indicadores deve refletir a lista real.
4. **Aparência da seta anterior desabilitada:** No print, a seta esquerda (`‹`) está no 1º slide e aparece com baixa opacidade e sem contorno visível, enquanto a seta direita (`›`) exibe o círculo completo. Isso corresponde ao estado `disabled` do botão anterior (`opacity: var(--opacity-disabled)` / `0.4`) previsto no `DESIGN.md` (§4.4).

## 7. Responsividade

- **Mobile (`390px` / `< 600px`):**
  - O player ocupa 100% da largura útil dentro de `--trailers-gutter` (`1rem` / `16px`), mantendo estritamente `aspect-ratio: 16 / 9` (`--player-aspect-ratio`) e utilizando os raios mobile (`22px` externo, `18px` interno).
  - Padding inferior da seção em `5rem` (`80px`, conforme `--trailers-padding-bottom`), mantendo `--trailers-controls-gap` (`2rem` / `32px`) até os controles.
  - Setas e indicadores preservam área de toque mínima de `44 × 44px` (`--touch-target-min`), mesmo quando o círculo visual da seta for de `40px` ou o ponto indicador for menor.
- **Tablet (`600px` a `1023px`):**
  - O player escala fluidamente até o limite de `--player-max` (`60rem` / `960px`), mantendo proporção `16:9` e sem overflow horizontal da marca d'água (`overflow-x: clip` na seção).
- **Desktop (`>= 1024px` até `1905px`):**
  - Ativa os raios desktop (`--radius-player-outer-desktop: 28px` e `--radius-player-inner-desktop: 22px`), centraliza o bloco em `max-width: var(--player-max)` (`960px`) e exibe a marca d'água `TRAILERS` à direita em escala fluida (`--type-watermark`).

## 8. Estados e Comportamento Interativo

| Controle / Elemento | Estado | Comportamento visual e funcional |
| --- | --- | --- |
| **Palco do vídeo** | Capa (inicial / ao trocar slide) | Exibe miniatura `16:9`, título do slide e botão central de reprodução. Nenhum `<iframe>` ativo em segundo plano. |
| **Palco do vídeo** | Reproduzindo (após clique em Play) | Substitui a capa pelo `<iframe loading="lazy" title="...">` apontando para `[TRAILER_URL_n]`, preservando exatamente `16:9` e `--radius-player-inner`. Ao trocar de slide, destrói/desmonta o `<iframe>` anterior para encerrar áudio e vídeo imediatamente. |
| **Seta anterior (`‹`)** | Desabilitada (`slide === 0`) | Atributo `disabled`, `opacity: var(--opacity-disabled)` (`0.4`), `cursor: not-allowed`, sem hover. |
| **Seta anterior / próxima** | Habilitada | Fundo `var(--action-control-bg)`, borda `var(--border-style-control)`, transição em `--duration-fast` (`160ms`). Ao clicar, avança ou recua 1 slide manualmente (sem autoplay automático de carrossel). |
| **Indicadores (4 pontos)** | Ativo (`is-active`) | Recebe `aria-current="true"`, largura expandida em pílula (`--radius-pill`) e preenchimento em `var(--accent-cyan)` (`#5ce0d8`). |
| **Indicadores (4 pontos)** | Inativo | Ponto circular discreto em `--text-muted` / `--border-control`, com alvo clicável de `44 × 44px`. |
| **Gerenciamento de foco** | Troca de slide por teclado | Mantém o foco no botão acionado (seta ou indicador) enquanto ele permanecer habilitado; se uma seta ficar `disabled` ao atingir o primeiro ou último slide, move o foco programaticamente para o indicador ativo (`[aria-current="true"]`). |
| **Movimento reduzido** | `prefers-reduced-motion: reduce` | Elimina transições de escala/deslocamento (`transition-duration: var(--reduced-motion-duration)`), mantendo a troca manual de slides imediata e funcional. |

## 9. Checklist de Implementação

- [ ] Criar `<section id="trailers" class="trailers" aria-labelledby="trailers-title">` com os textos exatos do print (`ASSISTA AGORA`, `Trailers oficiais`, `CLIPES DA AVENTURA NO ESPAÇO`) e a marca d'água `TRAILERS` marcada com `aria-hidden="true"`.
- [ ] Estruturar a moldura do player em três camadas aninhadas com `aspect-ratio: 16 / 9`, `max-width: var(--player-max)` (`960px`), borda de `3px` com `--gradient-iridescent`, `--shadow-player` e `--glow-player`, alternando os raios entre `< 1024px` (`22px`/`18px`) e `>= 1024px` (`28px`/`22px`).
- [ ] Configurar os embeds com os placeholders `[TRAILER_URL_1]`, `[TRAILER_URL_2]`, `[TRAILER_URL_3]` e `[TRAILER_URL_4]`, garantindo `loading="lazy"` e `title` descritivo em todo `<iframe>`, além do link direto de fallback (`Assista no YouTube`).
- [ ] Implementar a barra de controles manual a `32px` (`--trailers-controls-gap`) abaixo da moldura com seta anterior, 4 botões indicadores (`aria-current="true"` no ativo) e seta próxima, todos com alvo mínimo de `44 × 44px` e `:focus-visible` em `--focus-color`.
- [ ] Garantir que trocar de slide encerre imediatamente qualquer vídeo em reprodução, desabilite a seta anterior no slide 1 e a próxima no slide 4, e transfira o foco para o indicador ativo caso a seta acionada torne-se `disabled`.
- [ ] Mapear todas as cores, gradientes, fontes e espaçamentos exclusivamente aos tokens do `:root` em `style.css`.

## 10. Critérios de Aceitação Visuais

1. **Fidelidade ao print (`desktop-print-trailers.jpg`):** O cabeçalho centralizado exibe o eyebrow amarelo, o título `Trailers oficiais` em off-white e o subtítulo em caixa alta; ao centro, o player `16:9` exibe a borda fina iridescente com halos luminosos suaves sobre o fundo azul/violeta radial; à direita, a marca d'água `TRAILERS` aparece sutil a 3% de opacidade sem cortar a tela horizontalmente.
2. **Controles do carrossel:** Abaixo do player, os 4 indicadores (com o 1º ativo em ciano e os 3 seguintes inativos) e as setas anterior (apagada no 1º slide) e próxima (circular) alinham-se horizontalmente ao centro sem quebrar linha.
3. **Ciclo de vídeo e foco:** Clicar no botão central inicia o trailer correspondente (`[TRAILER_URL_n]`) mantendo a proporção `16:9` e os cantos arredondados; navegar entre os 4 slides interrompe o vídeo em execução, atualiza o indicador ativo e preserva um foco de teclado visível (`2px` ciano) em todos os estados.
4. **Responsividade e acessibilidade:** Em `320px`, `390px`, `768px`, `1024px`, `1440px` e `1905px`, não há rolagem horizontal, todos os botões possuem área mínima de `44 × 44px` e o modo `prefers-reduced-motion: reduce` opera sem animações de transição.