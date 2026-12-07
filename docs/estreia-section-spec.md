# Especificação · Seção Estreia / Contador (`#estreia`)

Especificação técnica para a seção de citação e estreia da landing page conceitual **Super Mario Galaxy: O Filme** (`pt-BR`), baseada estritamente no mapeamento de `desktop-print-contador.png`, no `DESIGN.md` (§3, §4.5, §5–8) e nos tokens existentes no `:root` de `style.css`. Inclui a transição para o rodapé, visível no mesmo print, mantendo-o estruturalmente independente da seção.

**Escopo:** somente especificação. A árvore HTML e o contrato JS descrevem requisitos, não constituem código de implementação. O print determina o inventário visual; o `DESIGN.md` determina os valores de referência, a semântica e os estados funcionais; `style.css` fornece os tokens disponíveis. Medidas derivadas e decisões propostas são identificadas separadamente.

---

## 1. Objetivo

- Apresentar a citação final e a contagem regressiva para a estreia, em uma composição centralizada sobre fundo espacial escuro, com nebulosas, estrelas e galáxia nas extremidades.
- Preservar a hierarquia observada: citação, crédito ao filme, divisor, chamada de estreia, contador de quatro unidades e data.
- Servir como destino da âncora `#estreia`, imediatamente após `#trailers` e antes do rodapé.
- Manter uma única configuração de data, hora e fuso, compartilhada com o selo da hero, conforme o `DESIGN.md` §4.5.
- Garantir legibilidade, estabilidade dos dígitos e funcionamento responsivo sem introduzir novos elementos visuais.

---

## 2. Inventário Visual (Contrato do Print)

Fonte: `desktop-print-contador.png` (779 × 505 px). Inventário fechado do estado visual apresentado; wrappers estruturais e atributos de acessibilidade não representam novos elementos visíveis.

### 2.1 Seção Estreia

1. **Fundo espacial (1 composição):**
   - Centro predominantemente preto.
   - Nebulosa rosa no canto superior esquerdo; roxa no superior direito; roxa e azul no inferior esquerdo; roxa no inferior direito.
   - Galáxia espiral inclinada no canto inferior direito.
   - Pontos estelares pequenos e estrelas com brilho radial distribuídos pelo fundo.
   - Linhas verticais discretas próximas às laterais e transições escuras nas bordas superior e inferior.
2. **Estrelas decorativas (5 figuras amarelas com olhos):** uma superior esquerda, uma inferior esquerda, uma superior direita, uma intermediária direita e uma inferior direita. Escalas distintas, sem rótulos nem controles.
3. **Citação principal (1 bloco de texto):** `Cada estrela guarda uma história. A sua começa agora.` No desktop da captura, a primeira linha termina em `uma`; a segunda começa em `história.`. Somente `estrela` e `agora.` recebem o gradiente amarelo → pêssego → rosa. Restante em off-white.
4. **Crédito da citação (1 texto):** `SUPER MARIO GALAXY: O FILME` — caixa alta, pequeno e centralizado abaixo da citação.
5. **Divisor (1):** filete horizontal amarelo, centralizado e com extremidades transparentes.
6. **Chamada da estreia (1 texto):** `ESTREIA NOS CINEMAS EM` — caixa alta, pequena, amarela e centralizada.
7. **Container do contador (1 painel):** retangular, escuro, semitransparente, com cantos arredondados e borda discreta. Contém quatro grupos numéricos, quatro labels e três separadores de dois-pontos. Os números brancos e espessos possuem superfícies retangulares escuras atrás dos algarismos e linhas luminosas discretas abaixo deles. Esses efeitos pertencem aos grupos existentes, não a novos cards.
8. **Data da estreia (1 texto):** `Dia 25 de Dezembro, 2026` — transcrição aparente da captura, centralizada abaixo do painel. A data de referência (25/12/2026) é confirmada pelo `DESIGN.md` §4.5, mas não constitui um instante de lançamento confirmado.

### 2.2 Unidades do contador

| Ordem | Unidade | Label literal | Valor no print (referência visual) | Valor inicial obrigatório | Identificador `data-countdown` proposto |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Dias | `DIAS` | `244` | `00` | `days` |
| 2 | Horas | `HORAS` | `10` | `00` | `hours` |
| 3 | Minutos | `MIN` | `09` | `00` | `minutes` |
| 4 | Segundos | `SEG` | `09` | `00` | `seconds` |

- Ordem visual desktop: dias, dois-pontos, horas, dois-pontos, minutos, dois-pontos, segundos.
- Os labels ficam imediatamente abaixo dos respectivos valores; os separadores alinham-se à linha dos dígitos, não à dos labels.
- Os valores `244 : 10 : 09 : 09` documentam o print, não são dados iniciais nem valores fixos de produção.

### 2.3 Rodapé (limite inferior da captura)

- Fundo preto e linha horizontal de transição discreta.
- Título centralizado: `Super Mario Galaxy: O Filme`.
- Nota centralizada abaixo do título: `Projeto conceitual para fins educacionais. Nintendo, Mario e personagens relacionados são marcas registradas da Nintendo Co., Ltd.` (transcrição aparente; confirmar pontuação e grafia na camada textual original antes de publicar).
- O rodapé não pertence a `#estreia`; deve suceder o conteúdo principal em fluxo normal.

**Limite superior:** o gradiente e os controles de navegação parcialmente visíveis no topo do print pertencem a `#trailers`. Não devem ser reproduzidos na seção `#estreia`.

**Fora do escopo visual:** CTA, links adicionais, botões, carrossel, ícones extras, badges, títulos adicionais, novos cards ou textos promocionais não mapeados. A única substituição textual funcional admitida é a mensagem de estreia prevista expressamente no `DESIGN.md` §4.5, descrita no contrato JS.

---

## 3. Estrutura HTML (Árvore e Classes)

Árvore declarativa proposta, seguindo a nomenclatura BEM dos specs existentes. Não é uma implementação HTML.

- `section#estreia.estreia` — nome acessível associado à citação por `aria-labelledby="estreia-title"`.
  - `div.estreia__backdrop` — arte de fundo, vinhetas e ambientação estelar; decorativa, `aria-hidden="true"`.
  - `div.estreia__stars` — camada decorativa, `aria-hidden="true"`.
    - Cinco elementos `img.estreia__star`, com modificadores `--top-left`, `--bottom-left`, `--top-right`, `--middle-right` e `--bottom-right`; texto alternativo vazio.
  - `div.estreia__container` — eixo central do conteúdo, em fluxo vertical.
    - `figure.estreia__quote` — conjunto semântico de citação e crédito.
      - `blockquote#estreia-title.estreia__quote-text` — citação literal; dois `span.estreia__quote-highlight` abrangem exclusivamente `estrela` e `agora.`.
      - `figcaption.estreia__quote-credit` — crédito literal ao filme.
    - `div.estreia__divider` — divisor decorativo, `aria-hidden="true"`.
    - `div.estreia__countdown` — bloco da estreia; raiz do contrato com `data-target-date="[DATA_DA_ESTREIA]"`.
      - `p.estreia__eyebrow` — chamada literal, com identificador `estreia-countdown-label`.
      - `div.estreia__counter` — painel com semântica de grupo e nome acessível associado à chamada; `aria-live="off"` durante a contagem.
        - `div.estreia__unit` — dias: `span.estreia__value` com `data-countdown="days"` e conteúdo inicial `00`; `span.estreia__label` com `DIAS`.
        - `span.estreia__separator` — `:`, `aria-hidden="true"`.
        - `div.estreia__unit` — horas: `span.estreia__value` com `data-countdown="hours"` e conteúdo inicial `00`; `span.estreia__label` com `HORAS`.
        - `span.estreia__separator` — `:`, `aria-hidden="true"`.
        - `div.estreia__unit` — minutos: `span.estreia__value` com `data-countdown="minutes"` e conteúdo inicial `00`; `span.estreia__label` com `MIN`.
        - `span.estreia__separator` — `:`, `aria-hidden="true"`.
        - `div.estreia__unit` — segundos: `span.estreia__value` com `data-countdown="seconds"` e conteúdo inicial `00`; `span.estreia__label` com `SEG`.
      - `p.estreia__date` — texto da data, com `time` para a data/instante quando confirmado; destaque tipográfico no trecho da data sem mudar o texto literal.
- `footer.site-footer` — elemento irmão de `main`, não filho de `#estreia`.
  - `p.site-footer__title` — título literal.
  - `p.site-footer__note` — nota legal mapeada.

### 3.1 Assets de referência

| Elemento | Arquivo confirmado pelo `DESIGN.md` §6 | Uso |
| --- | --- | --- |
| Arte espacial | `nebulosa-quad.webp` | Fundo da seção; preservar enquadramento e centro escuro. Nós `5:1612` / `5:1152`. |
| Estrelas amarelas | `estrela-min.webp` | Reutilização da mesma referência nas cinco posições decorativas. |
| Pontos estelares, brilhos, galáxia e linhas laterais | Sem arquivo independente identificado | Preservar os elementos presentes na arte composta; complementar somente efeitos mapeados, se necessário, sem duplicar elementos já presentes no asset. |

O caminho `assets/images/` é uma convenção observada nos specs anteriores, não uma verificação da existência física destes arquivos. Confirmar os arquivos e sua composição no projeto. Adiar o carregamento de imagens abaixo da dobra quando aplicável e reservar suas proporções. Não criar um segundo canvas `#starfield`.

---

## 4. Camadas Visuais e Proporções

A seção estabelece seu próprio contexto de empilhamento, acima do `#starfield` global, sem cobrir a navegação. Os valores de `z-index` abaixo são locais ao contexto da seção, salvo a camada externa do conteúdo principal.

| Ordem (baixo → cima) | Camada / seletor | Token de camada | Composição |
| --- | --- | --- | --- |
| 1 | `#estreia` | `--z-content` (10, contexto global de `main`) | Fundo preto contínuo com o rodapé. |
| 2 | `.estreia__backdrop` | `--z-background` (0) | Arte de nebulosa e galáxia, pontos e brilhos já presentes na imagem. |
| 3 | Vinhetas e filetes laterais da ambientação | `--z-decoration` (2) | Escurecimento radial e das bordas, mantendo a área central livre para leitura. |
| 4 | `.estreia__stars` | `--z-media` (3) | Cinco estrelas amarelas em posições periféricas, com halo discreto. |
| 5 | `.estreia__container` | `--z-content` (10) | Citação, crédito, divisor, chamada, painel e data. |
| 6 | Superfícies internas, dígitos, labels e separadores | Dentro do contexto do painel | Superfícies atrás dos números e linhas luminosas abaixo; texto sempre à frente dos efeitos. |

Decoração sem interação, sem foco e com recorte restrito aos excedentes da arte. Conteúdo textual permanece em fluxo, sem corte vertical.

### 4.1 Medidas de referência

| Elemento | Print reduzido (aproximado) | Figma Desktop (extraído do `DESIGN.md`) | Figma Mobile (extraído do `DESIGN.md`) |
| --- | --- | --- | --- |
| Seção de estreia | 779 × 358 px | Altura 873,02 px (`5:1610`) | Altura 780 px (`5:1150`) |
| Citação | 302 × 48 px | 56 px de fonte | 28,8 px de fonte |
| Painel do contador | 388 × 83 px | 940,27 × 199,39 px (`5:1640`) | 277,61 × 75,08 px (`5:1180`) |
| Raio do painel | Não mensurado | 20 px | 12 px |
| Divisor | Pequeno filete | 40 × 1 px | 40 × 1 px |
| Rodapé | 779 × 91 px (área visível) | Altura 172,60 px (`5:1455`) | Altura 200,60 px (`5:1030`) |

Os frames raiz de referência são 1905 px (desktop) e 390 px (mobile). Não converter diretamente as medidas reduzidas do print em CSS nem fixar alturas que impeçam a expansão do conteúdo.

**Relações derivadas do print:** painel com cerca de 50% da largura da seção, citação com cerca de 39%, proporção do painel próxima de 4,7:1. A citação e o painel compartilham o eixo central. Os números são visualmente maiores que a citação; o grupo de dias reserva mais largura que os demais. A altura da seção e a largura do painel devem aproximar os alvos do Figma no desktop, sem impor proporção fixa no mobile.

### 4.2 Posicionamento das estrelas no desktop

| Figura | Região relativa à seção | Centro aproximado no print (X / Y local em %) |
| --- | --- | --- |
| Superior esquerda | Próxima à nebulosa rosa | 7% / 10% |
| Inferior esquerda | Próxima à nebulosa azul e roxa | 12% / 79% |
| Superior direita | Próxima à nebulosa roxa | 90% / 17% |
| Intermediária direita | Próxima à borda direita | 96% / 45% |
| Inferior direita | Próxima à galáxia | 93% / 88% |

Coordenadas aproximadas derivadas da captura, não coordenadas extraídas das camadas. O `DESIGN.md` §7 informa lados de 70, 48, 90, 40 e 60 px para as cinco estrelas, sem associar explicitamente cada tamanho à posição. Preservar a variação de escala e calibrar a correspondência pelo asset e pelos frames; não assumir medidas individuais definitivas.

---

## 5. Tokens (`:root` / `DESIGN.md`)

Utilizar os tokens já declarados em `style.css`, sem criar nova paleta, redefinir o design system ou reutilizar indevidamente os halos fortes do player.

### 5.1 Cores, superfícies e efeitos

| Papel | Token existente | Referência / observação |
| --- | --- | --- |
| Fundo base e rodapé | `--bg-deep` | `#000000` |
| Texto da citação e título do rodapé | `--text-primary` | `#f5f0e8` |
| Destaques da citação | `--gradient-quote` | 90°, amarelo `#ffd23f` → pêssego `#ff9a56` (60%) → rosa `#ff6b9d` |
| Crédito, labels e nota legal | `--text-muted` | Off-white a 72%; validar contraste na composição final |
| Chamada da estreia | `--accent-star` | `#ffd23f` |
| Divisor | `--gradient-divider` | Transparente → amarelo → transparente |
| Vinheta radial da estreia | `--gradient-counter-vignette` | `rgb(6 5 26 / 0%)` em 35% → `rgb(6 5 26 / 35%)` em 75%; aplicar na ambientação, não sobre o texto |
| Vinhetas de borda | `--bg-deep` | Transição para transparente, conforme §7 do `DESIGN.md`; extensão a calibrar |
| Fundo do painel | `--bg-counter` | `rgb(6 5 26 / 50%)`; não aplicar opacidade global adicional ao painel |
| Borda do painel | `--border-style-counter` / `--border-counter` | 1 px, branco a 6% |
| Raio do painel | `--radius-counter` | Fluido entre 12 e 20 px |
| Blur de superfície | `--blur-counter` | 16 px |
| Dígitos | `--text-white` | Branco |
| Separadores | `--accent-cyan`, `--opacity-separator` | Associação proposta para a tonalidade azul-esverdeada discreta; validar visibilidade |
| Superfícies dos dígitos | `--bg-space`, `--bg-panel` | Associação proposta; manter retângulos escuros discretos |
| Linhas luminosas dos dígitos | `--accent-cyan` | Associação proposta em baixa intensidade; extensão a calibrar |
| Data | `--text-muted`, `--text-primary` | Texto e destaque, respectivamente; associação proposta |
| Estrelas decorativas | `--glow-star` | Halo amarelo de 8 px a 40% |
| Pontos de luz | `--star-white`, `--star-blue`, `--star-violet` | Somente se necessário complementar a arte mapeada |
| Linha de transição do rodapé | `--border-counter` | Associação proposta para o filete discreto observado |

### 5.2 Tipografia

Família comum: `--font-body` (Outfit, system-ui, sans-serif). Valores em px abaixo consideram raiz de 16 px.

| Elemento | Tamanho (token) | Peso | Entrelinha | Tracking |
| --- | --- | --- | --- | --- |
| Citação | `--type-quote` (28,8 → 56 px) | `--fw-black` (900) | `--lh-quote` (1.15) | `--tracking-quote` (-0.03em) |
| Crédito | `--type-quote-credit` (10,4 px) | `--fw-semibold` (600) | `--lh-default` | `--tracking-quote-credit` (0.2em) |
| Chamada | `--type-eyebrow` (9,6 px) | `--fw-bold` (700) | `--lh-default` | `--tracking-countdown-eyebrow` (0.35em) |
| Dígitos | `--type-countdown` (32,8 → 88 px) | `--fw-black` (900) | `--lh-countdown` (1) | `--tracking-countdown` (0) |
| Dois-pontos | `--type-countdown-separator` (16 → 56 px) | `--fw-light` (300) | `--lh-default` | `--tracking-countdown` (0) |
| Labels | `--type-countdown-label` (11 px) | `--fw-bold` (700) | `--lh-default` | `--tracking-countdown-label` (0.14em) |
| Data | `--type-date` (12 px) | `--fw-semibold` (600); trecho em destaque `--fw-extrabold` (800) | `--lh-default` | `--tracking-date` (0.15em); destaque `--tracking-body` (0) |
| Título do rodapé | `--type-footer-title` (16 px) | `--fw-extrabold` (800) | `--lh-default` | `--tracking-footer-title` (-0.02em) |
| Nota legal | `--type-footer-note` (11,2 px) | `--fw-medium` (500) | `--lh-default` | `--tracking-footer-note` (0.05em) |

**Ajuste de legibilidade previsto no `DESIGN.md`:** os labels extraídos medem 8,8 px no D e 6,7 px no M. Usar o token prático existente de 11 px, especialmente no mobile, em vez de reproduzir os tamanhos reduzidos do Figma. O contador deve usar algarismos tabulares quando disponíveis na fonte e reservar largura suficiente para o maior valor de dias esperado. A citação deve manter cor sólida legível em modo de cores forçadas.

### 5.3 Layout e espaçamentos

| Papel | Token / referência |
| --- | --- |
| Margem lateral da estreia | `--countdown-gutter` (24 → 48 px) |
| Espaçamento vertical de seção | `--section-space` (64 → 96 px), ponto de partida proposto para a área de respiro; altura final guiada pelo frame |
| Espaçamentos internos entre os elementos | Escala existente `--space-*`; calibrar pelo print e pelas medidas de referência |
| Divisor | `--divider-width` (40 px) e `--divider-height` (1 px) |
| Margens do rodapé | `--footer-gutter` (24 px) |
| Padding vertical do rodapé | `--footer-padding-y` (64 px) |
| Gap do rodapé | `--footer-gap` (9,6 px) |

Não existe token específico para a largura máxima do contador no `:root` fornecido. Usar a referência de 940,27 px do `DESIGN.md` como limite de composição desktop, respeitando a largura disponível. Não reutilizar `--player-max` como se fosse um token do contador. O espaçamento interno exato do painel e dos grupos não foi extraído; utilizar a escala existente sem criar novos tokens nesta especificação.

---

## 6. Suposições a Confirmar

1. **Data real:** o Figma contém 25/12/2026 e o print contém uma contagem ilustrativa. Hora e fuso não foram confirmados. O atributo `data-target-date="[DATA_DA_ESTREIA]"` permanece um placeholder até confirmação; não inferir meia-noite, fuso do navegador ou data comercial real.
2. **Texto pequeno:** a pontuação, o ano na captura e a grafia da nota legal têm resolução limitada. O ano de referência 2026 é sustentado pelo `DESIGN.md`; a transcrição do aviso permanece aparente até verificação do texto original.
3. **Assets:** `nebulosa-quad.webp` e `estrela-min.webp` são nomes documentados; caminhos físicos, dimensões intrínsecas e quais detalhes já estão incorporados na imagem não foram verificados.
4. **Superfícies dos algarismos:** não é possível distinguir com segurança se os retângulos são individuais por dígito ou uma única superfície por unidade. Proposta inicial: tratar esses efeitos como decoração dos quatro grupos, sem dividir os valores em spans de atualização por dígito.
5. **Mobile:** nenhum print mobile foi anexado nesta conversa. As dimensões e orientações mobile vêm do `DESIGN.md`, não de inspeção visual do frame mobile; o recorte exato e as posições das cinco estrelas precisam de validação.
6. **Classes e integração JS:** nomes `.estreia__*`, `.site-footer__*`, `initCountdown()` e chaves `days`, `hours`, `minutes`, `seconds` são contratos propostos neste spec, pois o `index.html` e os módulos JS não foram anexados. Harmonizar eventual integração sem alterar o inventário visual nem os atributos obrigatórios.
7. **Animações:** a captura estática não comprova flutuação, rolagem de dígitos ou transições. A primeira entrega deve ser estática, exceto pela atualização funcional do contador após confirmação do instante.

---

## 7. Responsividade e Movimento

### Mobile (abaixo de 600 px; referência 390 px)

- Manter o fluxo vertical e a centralização da citação, crédito, divisor, chamada, contador e data.
- Margens laterais de referência de 24 px, conforme `--countdown-gutter`.
- Aproximar o painel de 277,61 × 75,08 px quando houver espaço e legibilidade; altura livre para acomodar o token de label de 11 px e dias com mais de dois dígitos.
- Priorizar as quatro unidades em linha se couberem integralmente. Quando a largura se mostrar insuficiente, admitir a organização 2 × 2 prevista no `DESIGN.md`, mantendo DIAS/HORAS na primeira linha e MIN/SEG na segunda.
- Na configuração 2 × 2, preservar os separadores entre unidades na mesma linha e ocultar somente o separador que ficaria entre as linhas; decisão de adaptação proposta, sem introduzir novos elementos.
- Usar a região mais central e escura da nebulosa, conforme a referência mobile documentada. Reposicionar/reduzir a decoração periférica sem sobrepor texto ou criar overflow.

### Tablet (600 a 1023 px)

- Ampliar gradualmente tipografia, painel, margens e áreas de respiro através dos tokens fluidos.
- Preservar as quatro unidades em uma linha sempre que couberem; usar a regra de espaço disponível, não uma largura arbitrária obrigatória, para o arranjo 2 × 2.
- Manter proporções da arte e continuidade escura nas transições da seção.

### Desktop (a partir de 1024 px; referência 1905 px)

- Reproduzir o eixo central da captura, citação em duas linhas quando a largura permitir, painel horizontal de quatro unidades e três separadores.
- Aproximar a altura de 873,02 px da seção e a largura de 940,27 px do painel na referência de 1905 px, sem travar a altura nem o aspecto do painel.
- Margens laterais de referência de 48 px; arte distribuída nas extremidades, centro predominantemente preto e rodapé em fluxo normal.

### Acessibilidade e movimento

- Não inserir quebras de linha rígidas que impeçam reflow com zoom ou em tela estreita.
- Testar contraste mínimo de 4,5:1 para textos comuns e 3:1 para textos grandes sobre a composição final. Não depender de gradiente, brilho ou cor para comunicar o estado do contador.
- Preservar a leitura dos labels e da data por tecnologias assistivas, sem anúncios a cada segundo. Expandir semanticamente MIN e SEG para minutos e segundos, sem alterar os textos visíveis.
- Nenhuma entrada animada é necessária para revelar os textos. Se efeitos decorativos existentes forem reutilizados, suspender fora da tela e em `prefers-reduced-motion: reduce`, mantendo os dígitos atualizados sem rolagem ou transição animada.
- Não adicionar navegação por teclado artificial ao painel, pois não há controles interativos mapeados.

---

## 8. JS — Contrato de `initCountdown()`

Contrato declarativo obrigatório para uma futura implementação. Não inclui algoritmo em código, scripts ou alterações nos arquivos existentes.

### 8.1 Seletores e dados

- Raiz: `.estreia__countdown` dentro de `#estreia`.
- Fonte do instante: `data-target-date="[DATA_DA_ESTREIA]"` na raiz. Na configuração definitiva, substituir o placeholder por data e hora completas no padrão ISO 8601 com fuso explícito (offset ou UTC). Não manter uma segunda constante independente na hero.
- Quatro spans atualizáveis: `data-countdown="days"`, `data-countdown="hours"`, `data-countdown="minutes"`, `data-countdown="seconds"`.
- Cada span deve começar literalmente com `00`, inclusive dias. Labels, separadores e estrutura permanecem estáveis; o JS altera apenas os valores durante a contagem ativa.
- Data visível representada por `time` com `datetime` válido, coerente com a mesma configuração após confirmação. No protótipo, a data de referência pode ser exibida como exemplo de calendário, sem ser usada automaticamente como instante alvo.

### 8.2 Estados funcionais

| Estado | Condição | Bloco da estreia | Selo da hero (contrato existente no `DESIGN.md`) |
| --- | --- | --- | --- |
| Inicial / pendente | Placeholder, valor vazio, ausente, inválido ou instante não confirmado | Manter os quatro valores iniciais `00` sem iniciar atualização. Exibir a data quando confirmada; o texto de exemplo do Figma é permitido no protótipo. Não adicionar aviso visual extra. | `Estreia em breve` |
| Contagem ativa | Instante confirmado, válido e futuro | Exibir as quatro unidades e atualizar a diferença real até a estreia. | `Estreia em breve` |
| Estreia atingida | Instante confirmado igual ou anterior à hora atual | Encerrar a contagem e substituir o conteúdo do painel por mensagem estável `Nos cinemas agora` (texto proposto a partir do estado definido no `DESIGN.md` §4.5). Não exibir valores negativos nem continuar atualizando. Preservar citação, crédito, divisor e data; retirar a chamada regressiva do estado ativo para evitar texto contraditório. | `Nos cinemas agora` |

O estado pós-estreia é a exceção funcional explicitamente prevista pelo `DESIGN.md`, não um elemento novo no estado visual de referência. A apresentação final desse estado não aparece no print; reutilizar o painel existente, sem criar CTA ou área adicional.

### 8.3 Regras de atualização

1. Resolver a raiz e validar os quatro spans antes de iniciar. Na ausência de alvo ou estrutura incompleta, encerrar com segurança, sem lançar erros nem criar elementos substitutos.
2. Validar o instante completo e explícito. Não iniciar timer com placeholder, data inválida ou valor sem fuso/horário confirmados.
3. Calcular o tempo restante a partir da diferença entre o instante configurado e a hora atual a cada atualização, sem decrementar uma variável acumulada. Arredondar os segundos restantes para cima enquanto a diferença for positiva, evitando mostrar todos os valores em zero antes da estreia.
4. Decompor a diferença em dias completos de 24 horas, horas restantes (00–23), minutos (00–59) e segundos (00–59). Dias têm mínimo de dois algarismos, sem truncar valores de três ou mais algarismos; as demais unidades sempre têm dois.
5. Atualizar imediatamente após inicialização válida e aproximadamente a cada segundo enquanto houver tempo restante. Não depender de animação ou frequência de quadros.
6. Reservar largura para os dígitos e usar atualização textual sem recriar o painel a cada ciclo. Manter labels e separadores intactos.
7. Ao chegar a zero ou abaixo, aplicar o estado pós-estreia uma única vez e cancelar o agendamento. O mesmo estado deve ser aplicado se a página já for aberta depois da estreia.
8. Sincronizar o estado da hero e da estreia a partir do mesmo instante e da mesma interpretação temporal.

### 8.4 Ciclo de vida, acessibilidade e falhas

- Inicialização idempotente: não criar intervalos ou listeners duplicados em novas chamadas.
- Ao ocultar a aba, permitir suspensão das atualizações periódicas; ao retornar, recalcular imediatamente pelo relógio atual para eliminar atraso acumulado.
- Expor limpeza do agendamento e dos listeners ao desmontar/reinicializar a seção.
- Manter a contagem silenciosa para leitores de tela durante a atualização. A mudança final de estado pode ser comunicada uma única vez, sem anúncio contínuo.
- Respeitar movimento reduzido sem interromper o cálculo do tempo restante.
- Sem JS, manter citação, arte, rodapé e data disponível legíveis, com o markup inicial de quatro valores `00`. Não apresentar a configuração de protótipo como contagem real.

---

## 9. Checklist de Implementação

- [ ] Inserir `#estreia` após `#trailers` e antes do rodapé, como destino válido da navegação.
- [ ] Reproduzir somente a composição espacial mapeada e as cinco estrelas decorativas, sem duplicar assets ou controles de trailers.
- [ ] Inserir citação com semântica de `blockquote`, crédito e destaques exclusivamente em `estrela` e `agora.`.
- [ ] Inserir divisor de 40 × 1 px, chamada literal, painel e data em ordem visual.
- [ ] Confirmar assets e textos pequenos no projeto antes da publicação.
- [ ] Utilizar exclusivamente tokens existentes e medidas de referência documentadas; não redefinir `:root`.
- [ ] Declarar `data-target-date="[DATA_DA_ESTREIA]"` e os quatro spans com `data-countdown` e valor inicial `00`.
- [ ] Manter os labels DIAS, HORAS, MIN e SEG, três separadores no desktop e reserva para dias com três ou mais algarismos.
- [ ] Compartilhar a configuração confirmada do instante com a hero; manter a contagem desativada até confirmação de data, hora e fuso.
- [ ] Implementar futuramente os estados pendente, ativo e pós-estreia e a limpeza do timer conforme §8.
- [ ] Manter o rodapé independente, com título e nota mapeados, fundo preto e espaçamentos existentes.
- [ ] Validar a composição estática em 390 e 1905 px antes de qualquer efeito animado.
- [ ] Testar também 320, 600, 768, 1024 e 1440 px, zoom de 200%, falhas de mídia/JS e movimento reduzido.

---

## 10. Critérios de Aceitação

### 10.1 Visuais

1. A seção apresenta a mesma sequência e hierarquia do print: citação central em off-white, gradiente restrito aos dois destaques, crédito, divisor amarelo, chamada, contador e data.
2. O fundo preserva nebulosas e galáxia nas bordas, cinco estrelas amarelas em escalas variadas e centro escuro. Nenhuma decoração prejudica a leitura.
3. O painel apresenta fundo escuro semitransparente, contorno discreto, quatro grupos numéricos brancos e labels abaixo; três dois-pontos no desktop e efeitos luminosos subordinados aos números.
4. O contador e a citação compartilham o mesmo eixo central, com proporções próximas às referências desktop. O rodapé sucede a seção sem corte de conteúdo e sem controles duplicados.
5. Não existem novos títulos, cards, botões, links, imagens decorativas adicionais ou textos promocionais além do inventário e da substituição de estado autorizada no §8.

### 10.2 Funcionais e responsivos

| Cenário de teste | Resultado esperado |
| --- | --- |
| HTML inicial | Quatro spans obrigatórios presentes, cada qual com `00`; labels literais e atributo de configuração correto. |
| Placeholder ou data inválida | Nenhum timer ativo, nenhuma contagem simulada, nenhum erro no console. |
| Instante futuro válido | Atualização imediata e periódica; valores coerentes com o tempo restante e o fuso explícito. |
| Restam 244 dias, 10 h, 9 min e 9 s | Exibição `244 : 10 : 09 : 09`; dias não truncados. Teste sintético, não data oficial. |
| Restam menos de dois dias | Dias com mínimo de dois algarismos; horas, minutos e segundos sempre com dois. |
| Atinge a estreia ou carrega após ela | Mensagem estável `Nos cinemas agora`, sem valores negativos e sem timer em execução; hero sincronizada. |
| Aba ocultada e reaberta | Contagem recalculada a partir da hora atual, sem deriva acumulada. |
| Inicialização repetida e limpeza | Sem timers/listeners duplicados ou erros. |
| 320–1905 px e zoom de 200% | Nenhum overflow horizontal, dígito ou label cortado; arranjo 2 × 2 permitido quando necessário. |
| Movimento reduzido e leitor de tela | Atualização sem rolagem animada de dígitos nem anúncios por segundo; data e unidades compreensíveis. |
| Falha de asset ou JS | Conteúdo textual legível e layout em fluxo; contador não inventa valores ou data alvo. |

**Limite de validação desta especificação:** os critérios são requisitos para a implementação futura. Não foram realizados testes no navegador nem inspeção dos frames originais do Figma; nenhuma alteração foi feita em `DESIGN.md`, `style.css`, HTML ou JS.
