# Especificação · Navegação Flutuante (`nav`)

Especificação técnica para implementação da barra de navegação flutuante da landing page conceitual **Super Mario Galaxy: O Filme**, alinhada ao `DESIGN.md` e aos tokens definidos em `style.css`[cite: 7, 8].

---

## 1. Objetivo

- Fornecer uma barra de navegação fixa no topo da viewport (`position: fixed`) que permanece oculta enquanto o usuário está no topo da abertura (`#hero`) e aparece suavemente após ultrapassar o limite de rolagem definido[cite: 6, 7].
- Permitir salto rápido por âncoras internas para as seções principais da página: **Personagens** (`#personagens`), **Trailers** (`#trailers`) e **Estreia** (`#estreia`), além de retorno ao topo/abertura pelo identificador de marca **SMG** (`#hero` ou `#top`)[cite: 6, 7].
- Preservar a composição limpa da abertura no carregamento inicial (conforme os frames de referência) sem perder acesso rápido às seções durante a leitura[cite: 7].

---

## 2. Estrutura HTML

### Árvore semântica recomendada

- `<header class="site-header">` (contêiner estrutural de topo; pode agrupar o skip link e a navegação)
  - `<a class="skip-link" href="#main-content">Pular para o conteúdo principal</a>` (recomendado pelo `DESIGN.md` para acessibilidade por teclado[cite: 7])
  - `<nav id="floating-nav" class="floating-nav" aria-label="Navegação principal" inert>`
    - `<a class="floating-nav__brand" href="#hero" aria-label="Super Mario Galaxy — Voltar ao topo">SMG</a>`
    - `<span class="floating-nav__divider" aria-hidden="true"></span>`
    - `<ul class="floating-nav__list">`
      - `<li class="floating-nav__item"><a class="floating-nav__link" href="#personagens">Personagens</a></li>`
      - `<li class="floating-nav__item"><a class="floating-nav__link" href="#trailers">Trailers</a></li>`
      - `<li class="floating-nav__item"><a class="floating-nav__link" href="#estreia">Estreia</a></li>`

### Identificadores, classes e atributos

| Elemento | ID / Classe | Atributos obrigatórios | Observações |
| --- | --- | --- | --- |
| `<nav>` | `#floating-nav` / `.floating-nav` | `aria-label="Navegação principal"` | Recebe `.visible` via JS após o threshold; inicia oculta e inacessível ao foco (`inert` ou `visibility: hidden`). |
| Marca | `.floating-nav__brand` | `href="#hero"` (ou `#top`) | Exibe `SMG` em caixa alta e cor `--accent-star`[cite: 6, 8]. |
| Divisor | `.floating-nav__divider` | `aria-hidden="true"` | Linha vertical de separação entre a marca e os links de seção[cite: 6, 7]. |
| Lista | `.floating-nav__list` | — | Estrutura semântica de lista sem marcadores (`list-style: none`). |
| Links | `.floating-nav__link` | `href="#personagens"`, `#trailers`, `#estreia` | Texto transformado em caixa alta (`text-transform: uppercase`) conforme o print[cite: 6]. |

**Suposições documentadas:**
1. O print (`image_652da1.png`) exibe apenas a cápsula flutuante com `SMG | PERSONAGENS TRAILERS ESTREIA`[cite: 6]. O comportamento de ocultação no topo e revelação via `.visible` após scroll vem do requisito funcional deste documento[cite: 6, 7].
2. O alvo do link `SMG` não aparece explícito no print; assume-se `#hero` (ou `#top`) para retorno suave ao início da página.
3. A presença de `aria-current="location"` ou destaque de seção ativa durante o scroll não aparece no print (todos os três links estão no mesmo tom neutro) e fica fora do escopo mínimo obrigatório[cite: 6].

---

## 3. Estados Visuais

| Estado | Classe / Condição | Comportamento visual | Interatividade e acessibilidade |
| --- | --- | --- | --- |
| **Oculta (topo)** | `.floating-nav` (sem `.visible`) | `opacity: var(--opacity-hidden)` (`0`), deslocamento sutil para cima (ex.: `translate(-50%, calc(-1 * var(--motion-enter-distance)))`), `visibility: hidden`[cite: 8]. | `pointer-events: none` e atributo `inert` aplicado via JS para impedir foco por `Tab` enquanto invisível. |
| **Visível (após threshold)** | `.floating-nav.visible` | `opacity: var(--opacity-visible)` (`1`), posição final assentada (`translate(-50%, 0)`), `visibility: visible`[cite: 8]. | `pointer-events: auto`, atributo `inert` removido; links focáveis e clicáveis. |
| **Hover (link)** | `.floating-nav__link:hover` | Transição de cor de `--text-muted` para `--text-primary` usando `--transition-color`[cite: 8]. | Cursor `pointer`; sem deslocamento de layout. |
| **Hover (marca SMG)** | `.floating-nav__brand:hover` | Mantém `--accent-star` com leve ajuste de opacidade via `--transition-opacity`[cite: 8]. | Cursor `pointer`. |
| **Foco visível** | `:focus-visible` em marca e links | Contorno externo de `--focus-width` (`2px`) sólido em `--focus-color` (`--ring-focus` / `#5ce0d8`) com `--focus-offset` (`4px`)[cite: 8]. | Contraste garantido sobre `--bg-nav` e `--bg-deep`[cite: 7, 8]. |

---

## 4. Estilos por Bloco Mapeados a Tokens

Todos os valores abaixo utilizam exclusivamente tokens já existentes em `style.css` e no `DESIGN.md`[cite: 7, 8].

### 4.1 Contêiner flutuante (`.floating-nav`)

| Propriedade CSS | Token / Valor mapeado | Origem |
| --- | --- | --- |
| `position` | `fixed` | Requisito de navegação fixa. |
| `top` | `var(--nav-top)` (`1.25rem` / `20px`) | Extraído do Figma (`5:1803`)[cite: 7, 8]. |
| `left` | `50%` | Centralização horizontal[cite: 7]. |
| `z-index` | `var(--z-navigation)` (`100`) | Definido na escala de camadas do `style.css`[cite: 8]. |
| `display` / `align-items` | `inline-flex` / `center` | Alinhamento horizontal da cápsula. |
| `gap` | `var(--nav-gap)` (`1.5rem` / `24px`) | Extraído do Figma (`5:1803`)[cite: 7, 8]. |
| `padding` | `var(--nav-padding-y) var(--nav-padding-x)` (`0.6rem 1.8rem`) | Extraído do Figma (`9,6 × 28,8 px`)[cite: 7, 8]. |
| `background-color` | `var(--bg-nav)` (`rgb(12 11 46 / 70%)`) | Extraído / tokenizado em `style.css`[cite: 7, 8]. |
| `backdrop-filter` | `blur(var(--blur-nav))` (`blur(20px)`) | Extraído (`blur de 20`)[cite: 7, 8]. |
| `border` | `var(--border-style-nav)` (`1px solid var(--border-nav)`) | Extraído (`contorno ciano a 8%`)[cite: 7, 8]. |
| `border-radius` | `var(--radius-pill)` (`9999px`) | Extraído (`cápsula`)[cite: 7, 8]. |
| `transition` | `opacity var(--duration-normal) var(--ease-enter), transform var(--duration-normal) var(--ease-enter), visibility var(--duration-normal)` | Proposto usando durações e easing do `:root`[cite: 8]. |

**Suposição documentada (sombra):** No levantamento técnico original, mencionou-se sombra escura em `Y = 8` com raio `32`, mas nenhum token `--shadow-nav` foi incluído no `:root` do `style.css`[cite: 8]. Para respeitar a regra de não introduzir valores fora do `:root`, aplica-se `box-shadow: var(--shadow-none)` (ou omite-se `box-shadow`, dependendo apenas da borda `--border-style-nav` e do contraste de `--bg-nav` sobre `--bg-deep`)[cite: 8].

### 4.2 Marca (`SMG` — `.floating-nav__brand`)

| Propriedade CSS | Token / Valor mapeado | Origem |
| --- | --- | --- |
| `font-family` | `var(--font-body)` (`"Outfit", system-ui, sans-serif`) | `DESIGN.md` / `style.css`[cite: 7, 8]. |
| `font-size` | `var(--type-nav-brand)` (`0.85rem` / `13,6px`) | Extraído (`13,6px`)[cite: 7, 8]. |
| `font-weight` | `var(--fw-extrabold)` (`800`) | Extraído (`800`)[cite: 7, 8]. |
| `letter-spacing` | `var(--tracking-nav-brand)` (`-0.02em`) | Extraído (`−0,272px`)[cite: 7, 8]. |
| `text-transform` | `uppercase` | Verificado no print (`SMG`)[cite: 6]. |
| `color` | `var(--accent-star)` (`#ffd23f`) | Verificado no print (`SMG` em amarelo)[cite: 6, 8]. |
| `text-decoration` | `none` | Padrão de navegação. |

### 4.3 Divisor vertical (`.floating-nav__divider`)

| Propriedade CSS | Token / Valor mapeado | Origem |
| --- | --- | --- |
| `width` | `var(--divider-height)` (`1px`) | Extraído (`1 × 14 px`)[cite: 7, 8]. |
| `height` | `var(--nav-divider-height)` (`0.875rem` / `14px`) | Extraído (`14px`)[cite: 7, 8]. |
| `background-color` | `var(--border-panel)` (`rgb(255 255 255 / 8%)`) ou `var(--border-nav)` (`rgb(92 224 216 / 8%)`) | **Suposição:** o print mostra um filete sutil de baixa opacidade[cite: 6], sem token exclusivo para o divisor da nav; reutilizar `--border-panel` ou `--border-nav` mantém fidelidade visual sem criar cor nova[cite: 8]. |
| `flex-shrink` | `0` | Impede compressão do divisor. |

### 4.4 Lista e links de navegação (`.floating-nav__list` e `.floating-nav__link`)

| Propriedade CSS | Token / Valor mapeado | Origem |
| --- | --- | --- |
| `display` / `gap` (lista) | `flex` / `var(--nav-gap)` (`1.5rem`) | Mesmo espaçamento interno de `24px` entre itens da barra[cite: 7, 8]. |
| `font-family` | `var(--font-body)` | `DESIGN.md` / `style.css`[cite: 7, 8]. |
| `font-size` | `var(--type-nav-link)` (`0.8rem` / `12,8px`) | Extraído (`12,8px`)[cite: 7, 8]. |
| `font-weight` | `var(--fw-semibold)` (`600`) | Extraído (`600`)[cite: 7, 8]. |
| `letter-spacing` | `var(--tracking-nav-link)` (`0.06em`) | Extraído (`0,768px`)[cite: 7, 8]. |
| `text-transform` | `uppercase` | Verificado no print (`PERSONAGENS`, `TRAILERS`, `ESTREIA`)[cite: 6]. |
| `color` | `var(--text-muted)` (`rgb(245 240 232 / 72%)`) | Extraído (`links da navegação`)[cite: 7, 8]. |
| `color:hover` / `:focus-visible` | `var(--text-primary)` (`#f5f0e8`) | Realce de leitura ao interagir[cite: 8]. |
| `transition` | `var(--transition-color)` | Token de transição de cor[cite: 8]. |

---

## 5. Comportamento JS: Threshold e Reveal

### Regra de cálculo do threshold

- **Referência principal:** localizar o elemento `#hero` (`document.getElementById('hero')`) e calcular o limite de disparo como `hero.offsetHeight * 0.6` (60% da altura renderizada da seção de abertura).
- **Fallback obrigatório:** caso `#hero` não exista no DOM ou retorne altura `0`, utilizar `window.innerHeight * 0.6` como limite substituto para evitar que a navegação fique permanentemente oculta ou dispare imediatamente em `scrollY === 0`.

### Ciclo de atualização

1. **Avaliação inicial:** executar a verificação assim que o script inicializar (não depender apenas do primeiro evento `scroll`), garantindo que páginas recarregadas já roladas exibam a barra imediatamente.
2. **Condição de alternância:**
   - Quando `window.scrollY >= threshold`: adicionar `.visible` em `#floating-nav` e remover o atributo `inert`.
   - Quando `window.scrollY < threshold`: remover `.visible` de `#floating-nav` e aplicar o atributo `inert`.
3. **Recálculo responsivo:** recalcular a altura de `#hero` em eventos de `resize` (ou via `ResizeObserver` no `#hero`) para manter o limiar de `0.6` preciso quando a altura da abertura mudar entre mobile, tablet e desktop.
4. **Performance:** utilizar `requestAnimationFrame` (ou listener passivo `{ passive: true }`) para evitar bloqueio da thread principal durante a rolagem.
5. **Navegação por âncoras:** ao clicar nos links `#personagens`, `#trailers`, `#estreia` ou `#hero`, realizar rolagem suave (`behavior: 'smooth'`) apenas quando `prefers-reduced-motion: reduce` **não** estiver ativo; caso contrário, usar salto instantâneo (`behavior: 'auto'`).

---

## 6. Responsividade e Foco (`focus-visible`)

### Comportamento por largura de tela

- **Mobile (`< 768px` / abaixo de `--breakpoint-navigation`):**
  - Conforme o `DESIGN.md` (§4.1 e §5), o frame mobile de referência (`390px`) não exibe a barra flutuante[cite: 7].
  - A navegação flutuante pode permanecer oculta (`display: none`) abaixo de `768px`, mantendo o `.skip-link` funcional para navegação por teclado, **ou** caso seja exibida em larguras intermediárias próximas a `768px`, deve respeitar largura máxima `calc(100vw - (var(--gutter) * 2))` sem quebra de linha nem overflow horizontal[cite: 7, 8].
- **Tablet e Desktop (`>= 768px` / `--breakpoint-navigation` em diante):**
  - A barra flutuante opera em cápsula centralizada (`left: 50%`, `transform: translateX(-50%)`) com largura intrínseca ao conteúdo (`width: max-content`), reproduzindo exatamente a proporção visual do print (`image_652da1.png`)[cite: 6, 7].

### Alvos de toque e acessibilidade de foco

- **Área clicável / toque (`--touch-target-min: 44px`):**
  - Embora a altura visual compacta da cápsula seja próxima de `39–40px` no Figma, cada link (`SMG`, `Personagens`, `Trailers`, `Estreia`) deve expandir sua área interativa vertical/horizontal para atingir pelo menos `44px × 44px` (via `min-height: var(--touch-target-min)` e `display: inline-flex; align-items: center`), sem alterar a altura visual percebida da cápsula[cite: 7, 8].
- **Indicador `:focus-visible`:**
  - Aplicar `outline: var(--focus-width) solid var(--focus-color)` (`2px solid #5ce0d8`) e `outline-offset: var(--focus-offset)` (`4px`) em `.floating-nav__brand:focus-visible` e `.floating-nav__link:focus-visible`, acompanhado de `border-radius: var(--radius-pill)`[cite: 8].
  - Remover `outline` padrão apenas quando `:focus:not(:focus-visible)` estiver ativo, garantindo foco visível obrigatório via teclado[cite: 7].
- **Movimento reduzido (`@media (prefers-reduced-motion: reduce)`):**
  - Zerar transições de deslocamento (`transform: none`) e duração (`transition-duration: var(--reduced-motion-duration)`), fazendo `.floating-nav` alternar visibilidade sem deslizar verticalmente[cite: 8].

---

## 7. Checklist de Implementação

- [ ] Criar a marcação semântica `<header>` + `<nav id="floating-nav" class="floating-nav" aria-label="Navegação principal" inert>` contendo `SMG`, divisor decorativo e os três links de âncora (`#personagens`, `#trailers`, `#estreia`)[cite: 6, 7].
- [ ] Garantir que as seções alvo (`#hero`, `#personagens`, `#trailers`, `#estreia`) existam no HTML com `scroll-margin-top` suficiente para que a barra fixa não cubra os sobretítulos ao navegar por âncora[cite: 6, 7].
- [ ] Estilizar `.floating-nav` usando exclusivamente tokens de `style.css` (`--bg-nav`, `--blur-nav`, `--border-style-nav`, `--radius-pill`, `--nav-gap`, `--nav-padding-x`, `--nav-padding-y`, `--z-navigation`)[cite: 8].
- [ ] Aplicar tipografia `Outfit` e tokens exatos para marca (`--type-nav-brand`, `--fw-extrabold`, `--accent-star`) e links (`--type-nav-link`, `--fw-semibold`, `--text-muted`) com `text-transform: uppercase`[cite: 6, 8].
- [ ] Implementar o estado oculto inicial (`opacity: 0`, `visibility: hidden`, `inert`) e o estado `.visible` (`opacity: 1`, `visibility: visible`, sem `inert`)[cite: 8].
- [ ] Implementar o script de scroll com cálculo `altura do #hero * 0.6`, fallback `window.innerHeight * 0.6`, verificação no `DOMContentLoaded` e atualização em `resize`[cite: 7].
- [ ] Configurar `:focus-visible` com `--focus-width`, `--focus-color` e `--focus-offset`, além de `@media (prefers-reduced-motion: reduce)`[cite: 8].

---

## 8. Critérios de Aceitação Visuais

1. **Fidelidade ao print (`image_652da1.png`):** No estado `.visible` em desktop, a barra apresenta formato de pílula arredondada (`--radius-pill`), fundo azul-índigo translúcido com desfoque de fundo visível sobre elementos rolados por baixo, contorno ciano sutil, `SMG` em amarelo à esquerda, divisor vertical discreto e os três rótulos em caixa alta (`PERSONAGENS`, `TRAILERS`, `ESTREIA`) perfeitamente alinhados na mesma linha[cite: 6, 7, 8].
2. **Invisibilidade limpa no topo:** Ao carregar a página no topo (`scrollY = 0`), a barra não aparece sobre a composição da hero e não recebe foco ao pressionar `Tab`[cite: 7].
3. **Transição no limiar correto:** Ao rolar além de 60% da altura de `#hero`, a barra surge suavemente centralizada a `20px` do topo da janela; ao voltar acima desse ponto, recolhe-se sem deixar área clicável fantasma[cite: 7, 8].
4. **Legibilidade e contraste:** Os rótulos em `--text-muted` e a marca em `--accent-star` mantêm leitura nítida sobre `--bg-nav` tanto sobre o fundo preto (`#000000`) quanto ao passar sobre os gradientes das seções de elenco e trailers[cite: 7, 8].
5. **Teclado e movimento reduzido:** Navegar com `Tab` exibe o anel de foco ciano (`2px`) em cada item sem cortes; com `prefers-reduced-motion` ativado no sistema, a barra aparece e desaparece instantaneamente sem animação de deslocamento[cite: 7, 8].