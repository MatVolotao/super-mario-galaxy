# Especificação · Campo Estelar (`<canvas id="starfield">`)

Especificação de design e comportamento para o fundo animado de estrelas do projeto **Super Mario Galaxy: O Filme**, alinhada ao `DESIGN.md` e aos tokens do `:root` em `style.css`[cite: 7, 8].

---

## 1. Objetivo

- Fornecer um fundo cósmico contínuo em ecrã inteiro (`100vw × 100vh` / `inset: 0`) que dê profundidade espacial ao longo da sequência vertical da página sem competir com a legibilidade dos textos, títulos ou controlos[cite: 7, 8].
- Manter o elemento puramente decorativo e não interativo (`pointer-events: none`), oculto para tecnologias de assistência (`aria-hidden="true"`), preservando a ordem de foco e o fluxo de leitura do documento[cite: 7, 8].
- Respeitar as diretrizes de movimento e desempenho do `DESIGN.md`, incluindo suspensão/redução sob `prefers-reduced-motion` e quando o documento estiver oculto ou fora da área visível[cite: 7, 8].

---

## 2. HTML — Posição do `<canvas>`

- **Elemento:** `<canvas id="starfield" aria-hidden="true"></canvas>`[cite: 7, 8].
- **Localização no `index.html`:** inserir no início do `<body>`, imediatamente antes do `<header>` / `.skip-link` e do `<main>` (no mesmo nível estrutural dos blocos principais da página, tal como o `<canvas id="ds-starfield" aria-hidden="true">` em `design-system.html`)[cite: 7, 10].
- **Justificativa estrutural:** colocar o `<canvas>` no topo do `<body>` com posicionamento fixo e camada inferior (`--z-starfield`) garante cobertura visual contínua em todas as secções sem alterar o fluxo semântico de `<header>`, `<main>` e `<footer>`[cite: 7, 8].
- **Suposição documentada:** o `DESIGN.md` e o `style.css` referem o plano `--z-starfield` (`1`) e o reaproveitamento de `estrela-min.webp` / efeitos estelares, mas o `index.html` da landing page não consta nos ficheiros anexados[cite: 7, 8]. A posição exata no `<body>` segue o padrão já presente em `design-system.html`[cite: 10].

---

## 3. CSS — `#starfield`

Estilos aplicáveis ao seletor `#starfield` usando exclusivamente tokens definidos no `:root` do `style.css`[cite: 8]:

| Propriedade CSS    | Token / Valor mapeado      | Observação                                                                                                                                            |
| ------------------ | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `position`         | `fixed`                    | Mantém o campo estelar ancorado à viewport durante a rolagem[cite: 8].                                                                                |
| `inset`            | `var(--space-0)` (`0`)     | Cobre topo, direita, base e esquerda (`top: 0; right: 0; bottom: 0; left: 0`) sem gerar overflow horizontal[cite: 7, 8].                              |
| `width` / `height` | `100%`                     | Preenche integralmente a área fixa da viewport[cite: 8].                                                                                              |
| `z-index`          | `var(--z-starfield)` (`1`) | Fica acima de `--z-background` (`0`) e abaixo de `--z-decoration` (`2`), `--z-media` (`3`), `--z-content` (`10`) e `--z-navigation` (`100`)[cite: 8]. |
| `pointer-events`   | `none`                     | Garante que cliques, toques e arrastos passem diretamente para o conteúdo e controlos por cima[cite: 7, 8].                                           |
| `display`          | `block`                    | Evita espaço de linha inferior de elementos inline[cite: 8].                                                                                          |

**Suposição documentada:** caso seja necessário esmaecer ou ocultar o canvas em `prefers-reduced-motion: reduce` quando optares por uma apresentação estática do fundo, utiliza-se `--opacity-hidden` (`0`) ou `--opacity-visible` (`1`) do `:root` sem introduzir novos tokens[cite: 8].

---

## 4. JS — Contrato de `initStarfield()`

O módulo/função `initStarfield()` deve seguir o contrato abaixo para integrar-se ao ciclo de vida da página e às regras do `DESIGN.md`[cite: 7, 8]:

1. **Resolução e validação do alvo:**
    - Localizar `#starfield` (e o contexto `2d`). Se o elemento ou contexto não existir, encerrar com segurança sem lançar erro.
2. **Dimensionamento e `devicePixelRatio`:**
    - Ler as dimensões da viewport/contêiner e escalar o buffer interno do `<canvas>` por `window.devicePixelRatio || 1` (limitando o teto caso necessário para desempenho em ecrãs de alta densidade), normalizando a escala do contexto `2d` para que coordenadas fiquem nítidas sem borrões.
    - Atualizar o tamanho sempre que ocorrer `resize` (de preferência reagendado via `requestAnimationFrame`).
3. **Ciclo de animação (`loop`):**
    - Agendar quadros com `requestAnimationFrame`.
    - Consultar `window.matchMedia('(prefers-reduced-motion: reduce)')` e `document.hidden`:
        - Se `prefers-reduced-motion: reduce` estiver ativo, renderizar o campo estelar estático (estado final legível, sem movimento contínuo) e não manter loop animado contínuo[cite: 7, 8].
        - Se `document.hidden` for verdadeiro, pausar o avanço dos quadros até a aba voltar a ficar visível[cite: 7].
    - Utilizar apenas operações leves de desenho e transformações/opacidade coerentes com o orçamento de desempenho do `DESIGN.md`[cite: 7, 8].
4. **Limpeza (`cleanup`):**
    - `initStarfield()` deve retornar uma função de limpeza (ou expor método equivalente) que cancele qualquer `requestAnimationFrame` pendente, remova listeners de `resize` e `visibilitychange` / `matchMedia` e limpe o canvas se necessário — evitando fugas de memória ou loops duplicados em recarregamentos/testes.

---

## 5. Parâmetros Visuais (Alinhados ao `DESIGN.md` e `:root`)

- **Paleta estelar e cósmica permitida:** utilizar exclusivamente as cores já declaradas no `:root` do `style.css` — em especial `--star-white` (`#ffffff`), `--star-blue` (`#b4c8ff`), `--star-violet` (`#c8b4ff`), `--accent-star` (`#ffd23f`), `--accent-cyan` (`#5ce0d8`), `--accent-violet` (`#6a3cbc`), `--cosmic-violet-soft` (`#6428b4`), `--cosmic-violet-deep` (`#3c1ea0`), `--cosmic-violet-glow` (`#581cb4`) e `--bg-space` (`#050510`) / `--bg-deep` (`#000000`)[cite: 7, 8]. **Proibido** introduzir cores hexadecimais ou RGB fora do `:root`[cite: 7, 8].
- **Densidade:** manter densidade moderada e equilibrada (coerente com a atmosfera de densidade equilibrada do `DESIGN.md`), com variação de tamanhos e opacidades para não criar ruído visual atrás de parágrafos, biografias, contador ou botões[cite: 7, 8].
- **Nebulosas e meteoros / estrelas cadentes:**
    - **Nebulosas / manchas de luz:** quando desenhadas no canvas ou combinadas às camadas da secção, usar gradientes radiais suaves com as cores cósmicas e violetas/cianas do `:root` em baixa opacidade, preservando o contraste do texto e mantendo o centro escuro nas áreas de leitura (como a secção da estreia)[cite: 7, 8].
    - **Meteoros / traços estelares:** se incluídos, devem ser discretos, espaçados e em baixa intensidade, usando apenas os acentos estelares/azulados/violetas do `:root` e nunca disparando em `prefers-reduced-motion: reduce`[cite: 7, 8].
    - **Suposição documentada:** o `DESIGN.md` cita o asset `estrela-min.webp`, gradientes radiais de ambientação e halos estelares (`--glow-star`), mas não fixa valores numéricos exatos de quantidade de partículas, velocidade de deriva ou frequência de meteoros; esses parâmetros ficam como escolhas de implementação a calibrar visualmente nos frames de `390px` e `1905px`[cite: 7, 8].

---

## 6. Checklist e Critérios de Aceitação

### Checklist de implementação

- [ ] `<canvas id="starfield" aria-hidden="true"></canvas>` inserido no `index.html` antes do conteúdo principal[cite: 7, 8, 10].
- [ ] Regra `#starfield` aplicada com `position: fixed`, `inset: 0`, `width: 100%`, `height: 100%`, `z-index: var(--z-starfield)` e `pointer-events: none`[cite: 7, 8].
- [ ] Todas as cores e opacidades do desenho vêm exclusivamente de variáveis CSS do `:root` / `DESIGN.md`[cite: 7, 8].
- [ ] `initStarfield()` ajusta a resolução ao `devicePixelRatio`, reage a `resize`, respeita `prefers-reduced-motion: reduce` e `document.hidden`, e devolve função de `cleanup`[cite: 7, 8].

### Critérios de aceitação visuais

1. **Cobertura sem overflow:** em `390px` e `1905px` (e larguras intermediárias até `1440px`), o campo estelar cobre toda a janela sem criar barra de rolagem horizontal nem deslocar secções[cite: 7, 8].
2. **Camada de fundo limpa:** o canvas permanece atrás do conteúdo (`--z-content`), controlos (`--z-controls`) e navegação (`--z-navigation`) e nunca intercepta cliques ou foco de teclado[cite: 7, 8].
3. **Legibilidade preservada:** nenhuma estrela ou brilho impede a leitura do H1, biografias, player de trailers, contador ou rodapé[cite: 7, 8].
4. **Movimento reduzido e limpeza:** com `prefers-reduced-motion: reduce` ativo, o fundo não anima continuamente; ao chamar a função de `cleanup`, o loop para e os listeners são removidos sem erros no console[cite: 7, 8].
