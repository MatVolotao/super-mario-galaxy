# Especificação · Faixa Tipográfica (`marquee`)

Especificação técnica para implementação da faixa tipográfica horizontal da landing page conceitual **Super Mario Galaxy: O Filme**, alinhada ao `DESIGN.md`, aos tokens de `style.css` e ao print de referência (`desktop-print-marquee.png`).

---

## 1. Objetivo

- Apresentar uma faixa horizontal de transição visual posicionada em fluxo normal logo abaixo da seção `#hero` e imediatamente acima da seção `#personagens`, reforçando o título do filme, o status de exibição, a premissa e os nomes do elenco.
- Exibir o conteúdo textual de forma contínua e legível sem gerar barra de rolagem horizontal na página (`overflow: hidden` no contêiner da seção).
- Garantir acessibilidade para leitores de tela (expondo a sequência de itens uma única vez, sem duplicação de cópias decorativas) e respeitar `prefers-reduced-motion: reduce` com apresentação estática ou controle de pausa.

---

## 2. Inventário Visual (Fonte de Verdade: Print `desktop-print-marquee.png` + `DESIGN.md`)

Elementos estritamente observados no recorte e na documentação de origem:

1. **1 faixa horizontal de largura total** com preenchimento em tom violeta/roxo (`--accent-violet` / `--gradient-marquee`), ocupando 100% da largura da viewport.
2. **Sequência de textos em caixa alta** distribuídos horizontalmente em uma única linha:
   - `SUPER MARIO GALAXY`
   - `NOS CINEMAS`
   - `UMA AVENTURA PELO COSMOS`
   - `MARIO`
   - `LUIGI`
   - `ROSALINA`
   - `PEACH` *(no print `desktop-print-marquee.png` aparece cortada apenas a letra inicial `P` na borda direita; o `DESIGN.md` §4.2 confirma a sequência completa com `Peach` na 7ª posição)*
3. **Barras separadoras verticais finas (`/`)** intercaladas entre cada termo (visíveis 6 barras completas entre os termos e 1 barra após `ROSALINA` antes do corte à direita), em tom claro translúcido (`--separator-marquee` / branco a 40% de opacidade).

*(Nota de contorno de recorte: na borda superior do print aparece uma faixa residual escura pertencente à seção anterior; na implementação em fluxo do documento, a faixa sucede a hero sem sobreposição negativa.)*

---

## 3. Estrutura HTML

### Árvore semântica recomendada

- `<section id="marquee" class="marquee" aria-label="Destaques do filme">` (ou `<div class="marquee" role="region" aria-label="Destaques do filme">`)
  - `<div class="marquee__viewport">`
    - `<ul class="marquee__track">` *(lista principal lida por leitores de tela, sem `aria-hidden`)*
      - `<li class="marquee__item">Super Mario Galaxy</li>`
      - `<li class="marquee__separator" aria-hidden="true">/</li>`
      - `<li class="marquee__item">Nos cinemas</li>`
      - `<li class="marquee__separator" aria-hidden="true">/</li>`
      - `<li class="marquee__item">Uma aventura pelo cosmos</li>`
      - `<li class="marquee__separator" aria-hidden="true">/</li>`
      - `<li class="marquee__item">Mario</li>`
      - `<li class="marquee__separator" aria-hidden="true">/</li>`
      - `<li class="marquee__item">Luigi</li>`
      - `<li class="marquee__separator" aria-hidden="true">/</li>`
      - `<li class="marquee__item">Rosalina</li>`
      - `<li class="marquee__separator" aria-hidden="true">/</li>`
      - `<li class="marquee__item">Peach</li>`
      - `<li class="marquee__separator" aria-hidden="true">/</li>`
    - `<ul class="marquee__track" aria-hidden="true">` *(cópia puramente visual utilizada apenas se houver loop contínuo horizontal; oculta de tecnologias assistivas)*

### Identificadores, classes e atributos

| Elemento | Classe / ID | Atributos obrigatórios | Papel |
| --- | --- | --- | --- |
| Contêiner da seção | `#marquee` / `.marquee` | `aria-label="Destaques do filme"` | Faixa violeta em fluxo entre `#hero` e `#personagens`; contém o recorte horizontal. |
| Janela de recorte | `.marquee__viewport` | — | Garante `overflow: hidden` e alinhamento vertical centralizado do trilho. |
| Trilho principal | `.marquee__track` | — | Expõe a lista de itens uma única vez na árvore de acessibilidade. |
| Trilho clone (se animado) | `.marquee__track` | `aria-hidden="true"` | Duplicação visual para preenchimento contínuo sem repetição de leitura. |
| Item textual | `.marquee__item` | — | Cada frase ou nome de personagem (`white-space: nowrap`, `text-transform: uppercase`). |
| Separador | `.marquee__separator` | `aria-hidden="true"` | Caractere `/` decorativo intercalado entre os itens. |

---

## 4. Camadas Visuais

| Camada | Elemento | Z-Index (`style.css`) | Composição visual |
| --- | --- | --- | --- |
| **1. Fundo da faixa** | `.marquee` | `var(--z-content)` (`10`) | Superfície contínua opaca/gradiente em violeta que isola a transição entre a abertura e a seção de personagens, cobrindo o fundo estelar (`#starfield`). |
| **2. Conteúdo tipográfico** | `.marquee__track`, `.marquee__item`, `.marquee__separator` | Relativo ao contêiner | Texto em branco (`--text-white`) e separadores translúcidos (`--separator-marquee`) em linha única centralizada verticalmente. |

---

## 5. Tokens Mapeados (`:root` / `DESIGN.md`)

Todos os estilos utilizam exclusivamente tokens já declarados em `style.css` e no `DESIGN.md`:

| Propriedade CSS | Token / Valor mapeado | Origem |
| --- | --- | --- |
| `background-color` / `background-image` | `var(--accent-violet)` (`#6a3cbc`) ou `var(--gradient-marquee)` | Extraído (`DESIGN.md` §4.2 e §7; `style.css` §03 e §06). |
| `padding-block` | `var(--marquee-padding-y)` (`2.5rem` / `40px`) | Extraído (`DESIGN.md` §4.2: `40 px de padding vertical em ambos`; `style.css` §12). |
| `padding-inline` | `var(--space-0)` (`0`) | Faixa sangra de borda a borda (`DESIGN.md` §1). |
| `overflow` | `hidden` (ou `clip`) | Evita rolagem horizontal na página (`DESIGN.md` §4.2). |
| `font-family` | `var(--font-body)` (`"Outfit", system-ui, sans-serif`) | `DESIGN.md` §3 / `style.css` §07. |
| `font-size` | `var(--type-marquee)` (`clamp(0.8rem, calc(0.749rem + 0.211vw), 1rem)` — `12,8px` M → `16px` D) | Extraído (`DESIGN.md` §3 / `style.css` §08). |
| `font-weight` | `var(--fw-bold)` (`700`) | Extraído (`DESIGN.md` §3 / `style.css` §07). |
| `letter-spacing` | `var(--tracking-marquee)` (`0.2em` — `2,56px` M / `3,2px` D) | Extraído (`DESIGN.md` §3 / `style.css` §10). |
| `line-height` | `var(--lh-default)` (`normal` / `Auto`) | Extraído (`DESIGN.md` §3 / `style.css` §09). |
| `text-transform` | `uppercase` | Verificado no print (`desktop-print-marquee.png`). |
| `color` (itens) | `var(--text-white)` (`#ffffff`) | Extraído (`DESIGN.md` §4.2: `Texto branco`; `style.css` §02). |
| `color` (separadores `/`) | `var(--separator-marquee)` (`rgb(255 255 255 / 40%)`) | Extraído (`DESIGN.md` §4.2: `separadores a 40%`; `style.css` §05). |
| `gap` (entre itens e `/`) | `var(--space-8)` (`2rem` / `32px`) ou `var(--space-9)` (`2.5rem` / `40px`) | **Suposição documentada:** o `DESIGN.md` informa a altura total (`102 / 98 px`) e o padding vertical (`40 px`), mas não registra o espaçamento horizontal exato entre texto e `/`; calibrar visualmente com `desktop-print-marquee.png`. |

---

## 6. Suposições Documentadas

1. **Sequência completa após o corte direito:** No print `desktop-print-marquee.png`, o último item visível à direita mostra apenas a letra `P` antes da borda do recorte. O `DESIGN.md` (§4.2) confirma que a sequência visível no desktop é `"Super Mario Galaxy"`, `"Nos cinemas"`, `"Uma aventura pelo cosmos"`, `"Mario"`, `"Luigi"`, `"Rosalina"` e `"Peach"`. Caso existam outros nomes do elenco na sequência estendida fora da captura (como `Yoshi` ou `Bowser Jr.`), isso deve ser confirmado antes de expandir a lista.
2. **Preenchimento desktop vs. mobile:** O `DESIGN.md` (§7) registra que a faixa mobile usa gradiente horizontal violeta (`--gradient-marquee`, com paradas de `#6A3CBC`, `#501EA0`, `#8C3CC8`, `#3C148C` e `#6A3CBC`), enquanto a captura desktop expõe uma única parada violeta (`--accent-violet` / `#6A3CBC`). A especificação aceita `--accent-violet` como base e `--gradient-marquee` como variação calibrada com os frames.
3. **Altura resultante:** Com `padding-block: var(--marquee-padding-y)` (`40px` topo + `40px` base = `80px`) somado à altura da linha tipográfica (`~22px` no desktop e `~18px` no mobile), a altura total renderizada aproxima-se naturalmente dos `102px` (D) e `98px` (M) extraídos do Figma sem precisar travar `height` fixa que corte o texto em zoom de 200%.
4. **Movimento opcional e pausa:** O `DESIGN.md` (§4.2 e §5) permite que a faixa fique estática na composição inicial ou tenha deslocamento horizontal contínuo com opção de pausa e apresentação estática sob `prefers-reduced-motion: reduce`.

---

## 7. Responsividade

- **Mobile (`390px` e abaixo de `600px`):**
  - Mantém o mesmo padding vertical (`--marquee-padding-y`: `2.5rem` / `40px`), altura resultante próxima a `98px` e fonte reduzida via `--type-marquee` (`12,8px` / `0.8rem`) com tracking `0.2em` (`2,56px`).
  - No `DESIGN.md` (§7), a captura mobile mostrava a faixa sobrepondo `-105px` da base da hero; conforme definido na mesma seção do `DESIGN.md`, na implementação responsiva a faixa sucede a `#hero` em fluxo normal do documento, sem margem negativa que corte conteúdo.
- **Larguras intermediárias (`600px` a `1023px`) e Desktop (`>= 1024px` até `1905px`):**
  - A tipografia escala suavemente até `1rem` (`16px`), atingindo altura visual próxima a `102px` em `1905px`.
  - Em zoom de `200%`, a ausência de `height` rígida evita corte vertical dos caracteres, mantendo `overflow-x: hidden` para impedir barra de rolagem horizontal.

---

## 8. Comportamento e Movimento

- **Composição estática inicial:** Conforme o roteiro do `DESIGN.md` (§1 e §8), implementar primeiro a faixa estática alinhada aos frames do Figma, garantindo legibilidade e alinhamento antes de ativar qualquer deslocamento contínuo.
- **Deslocamento contínuo (quando ativado):**
  - Utilizar exclusivamente `transform: translate3d(...)` para mover os trilhos `.marquee__track` suavemente sem causar reflow.
  - Pausar a animação ao passar o ponteiro (`:hover`) ou ao receber foco dentro da faixa (`:focus-within`), caso haja controle interativo de pausa.
  - Suspender a animação quando a faixa estiver fora da viewport (`IntersectionObserver`) ou quando a aba estiver oculta (`document.hidden`).
- **Movimento reduzido (`@media (prefers-reduced-motion: reduce)`):**
  - Desativar completamente a animação (`animation: none; transform: none;`), exibir apenas o trilho principal e ocultar a cópia visual (`display: none` no trilho clone) para manter uma leitura limpa e estática.

---

## 9. Checklist de Implementação

- [ ] Inserir a seção `#marquee` em fluxo normal imediatamente após `#hero` e antes de `#personagens`.
- [ ] Incluir os 7 itens confirmados (`Super Mario Galaxy`, `Nos cinemas`, `Uma aventura pelo cosmos`, `Mario`, `Luigi`, `Rosalina`, `Peach`) intercalados pelos separadores `/` marcados com `aria-hidden="true"`.
- [ ] Garantir que qualquer trilho duplicado para loop contínuo possua `aria-hidden="true"` para não repetir o conteúdo aos leitores de tela.
- [ ] Aplicar exclusivamente tokens de `style.css` (`--accent-violet` / `--gradient-marquee`, `--text-white`, `--separator-marquee`, `--type-marquee`, `--fw-bold`, `--tracking-marquee`, `--marquee-padding-y`).
- [ ] Conter o transbordo horizontal (`overflow-x: hidden