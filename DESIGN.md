# Super Mario Galaxy: O Filme · DESIGN.md

Especificação de design e implementação para a landing page conceitual em português do Brasil. A sequência de leitura é abertura, faixa tipográfica, elenco, trailers, citação e estreia, rodapé. Comece pela composição estática e use os dois frames para avaliar o resultado.

| Referência | Nó | Dimensões |
| --- | --- | --- |
| [Figma Mobile](https://www.figma.com/design/vITt6IqFmxVAmWxHU7Q8IY/Super-Mario-Galaxy--Copy-?node-id=5-916&p=f) | `5:916` | 390 × 3424,16 px |
| [Figma Desktop](https://www.figma.com/design/vITt6IqFmxVAmWxHU7Q8IY/Super-Mario-Galaxy--Copy-?node-id=5-1334&p=f) | `5:1334` | 1905 × 4571 px |

**Extraído** identifica propriedades das camadas e observações dos frames. **Derivado** identifica relações calculadas a partir dessas propriedades. **Proposto** identifica escolhas para o navegador, como estados de interação, tamanhos intermediários e tempos de animação. Nas tabelas, D significa desktop e M significa mobile. As medidas dos frames estão em pixels e as coordenadas são relativas à caixa pai indicada.

## 1. Direção visual

O planeta e os astronautas dão escala à abertura. Off-white `#F5F0E8` sustenta a leitura, amarelo `#FFD23F` orienta o olhar e violeta `#6A3CBC` identifica o CTA e a faixa de transição. O elenco flutua em índigo, com escala variável no desktop e figuras de tamanho uniforme no mobile. Os trailers concentram a luz ciano e rosa. A nebulosa da estreia mantém o centro escuro para a citação e o contador.

Monte arte, texto e controles em camadas independentes. A decoração pode sangrar para as bordas dentro da seção. Reserve o brilho mais forte para a moldura dos trailers, mantenha a ação principal legível e confira o contraste com o fundo composto.

## 2. Tokens CSS

Valores de cor e medidas de referência vêm do Figma. A nomenclatura é por função. Os tokens fluidos são aproximações entre 390 e 1905 px, calculadas com raiz de 16 px. Use as margens específicas de cada seção quando elas diferirem do `--gutter`. Os tempos são propostas para o primeiro teste.

~~~css
:root {
  /* Fundos e Superfícies */
  --bg-deep: #000000;
  --bg-space: #050510;
  --bg-panel: rgb(6 5 26 / 75%);
  --bg-counter: rgb(6 5 26 / 50%);
  --bg-nav: rgb(12 11 46 / 70%);

  /* Texto */
  --text-primary: #f5f0e8;
  --text-muted: rgb(245 240 232 / 72%);
  --text-white: #ffffff;

  /* Acentos */
  --accent-star: #ffd23f;
  --accent-star-dim: rgb(255 210 63 / 12%);
  --accent-cyan: #5ce0d8;
  --accent-violet: #6a3cbc;
  --accent-rose: #c8508c;

  /* Tipografia */
  --font-body: "Outfit", system-ui, sans-serif;
  --type-hero: clamp(2.4rem, calc(1.602rem + 3.274vw), 5.5rem);      /* 38.4px -> 88px */
  --type-section: clamp(2.2rem, calc(1.737rem + 1.901vw), 4rem);      /* 35.2px -> 64px */
  --type-quote: clamp(1.8rem, calc(1.362rem + 1.795vw), 3.5rem);      /* 28.8px -> 56px */
  --type-cast-name: clamp(0.95rem, calc(0.859rem + 0.37vw), 1.3rem);  /* 15.2px -> 20.8px */
  --type-body: 0.95rem;                                               /* 15.2px */

  /* Layout e Raios */
  --gutter: clamp(1rem, calc(0.871rem + 0.528vw), 1.5rem);            /* 16px -> 24px */
  --section-space: clamp(4rem, calc(3.485rem + 2.112vw), 6rem);       /* 64px -> 96px */
  --section-gap: 3rem;                                                /* 48px */
  --cast-max: 68.75rem;                                               /* 1100px */
  --player-max: 60rem;                                                /* 960px */
  --radius-pill: 9999px;
  --radius-panel: 14px;
  --radius-player-outer: 22px;
  --radius-player-ring: 24px;
  --radius-player-inner: 18px;

  /* Movimento */
  --ease-enter: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --duration-fast: 160ms;
  --duration-enter: 420ms;
}

@media (min-width: 1024px) {
  :root {
    --radius-player-outer: 28px;
    --radius-player-inner: 22px;
  }
}
~~~

O gradiente do fundo raiz usa `--bg-space` (`#050510`) em `0%` e `--bg-deep` (`#000000`) em `50%` e `100%`. As superfícies semitransparentes da navegação, da biografia e do contador têm alfas próprios. Use os gradientes da seção 7 para a composição de cada fundo. Na primeira versão, aplique o amarelo da paleta à segunda linha do H1. A parada isolada no M é `#FFCC00` e pode orientar o ajuste visual nessa largura.

## 3. Tipografia

Use Outfit com `system-ui, sans-serif` de contingência. H1 com entrelinha `0.95` e tracking `-0.04em`. H2 e citação com tracking `-0.03em`, e citação com entrelinha `1.15`. Biografias com entrelinha `1.6`. Para texto corrido em área ampla, use aproximadamente 55–70 caracteres por linha como referência e deixe as biografias compactas quebrarem conforme o painel. Preserve o texto em fluxo quando houver ampliação.

A tabela contém medidas **extraídas** por papel. Tamanho, entrelinha e tracking são em px. `Auto` é o valor da camada no Figma. Os mínimos práticos do contador estão na seção 4.5.

| Papel | Peso | Tamanho D / M | Entrelinha D / M | Tracking D / M |
| --- | ---: | ---: | ---: | ---: |
| H1 da abertura, duas partes | 900 | 88 / 38,4 | 83,6 / 36,48 | −3,52 / −1,536 |
| H2 Personagens e Trailers | 900 | 64 / 35,2 | Auto | −1,92 / −1,056 |
| Citação da estreia | 900 | 56 / 28,8 | 64,4 / 33,12 | −1,68 / −0,864 |
| Nome do personagem | 800 | 20,8 / 15,2 | Auto | 0,208 / 0,152 |
| Descrição do personagem | 400, 600 nos destaques | 15,2 / 15,2 | 24,32 no corpo | 0 |
| Categoria do personagem | 700 | 10,4 / 10,4 | Auto | 2,6 |
| Selo da abertura | 700 | 10,4 / 10,4 | Auto | 2,08 |
| Subtítulo da abertura | 700 | 12 / 12 | Auto | 3 |
| Sobretítulo de Personagens e Trailers | 700 | 9,6 / 9,6 | Auto | 2,4 |
| Subtítulo de Personagens e Trailers | 600 | 12 / 12 | Auto | 2,4 |
| CTA Assistir Trailer | 700 | 13,6 / 13,6 | Auto | 0,544 |
| Pista de rolagem e crédito da citação | 600 | 10,4 / 10,4 | Auto | 2,08 |
| Marca SMG / links da navegação | 800 / 600 | 13,6 e 12,8 no D | Auto | −0,272 e 0,768 no D |
| Marquee | 700 | 16 / 12,8 | Auto | 3,2 / 2,56 |
| Marca d’água TRAILERS | 900 | 224 / 70,2 | Auto | −8,96 / −2,808 |
| Sobretítulo da estreia | 700 | 9,6 / 9,6 | Auto | 3,36 |
| Dígitos do contador | 900 | 88 / 32,8 | 88 / 32,8 | 0 |
| Dois-pontos do contador | 300 | 56 / 16 | Auto | 0 |
| Unidades do contador | 700 | 8,8 / 6,7 | Auto | 2,2 / 0,941 |
| Texto da data / trecho em destaque | 600 / 800 | 12 / 12 | Auto | 1,8 / 0 por trecho |
| Título do rodapé | 800 | 16 / 16 | Auto | −0,32 |
| Aviso do rodapé | 500 | 11,2 / 11,2 | Auto | 0,56 |

## 4. Composição e comportamento

### 4.1 Navegação e abertura

**Extraído.** Navegação D `5:1803` centralizada a 20 px do topo, caixa de 408,42 × 39,20. Ordem de leitura com marca SMG, divisor e os links Personagens, Trailers e Estreia. Gap de 24, padding de 9,6 × 28,8, blur de 20 e contorno ciano a 8%. O frame M não mostra barra equivalente. O grupo central da hero começa em Y = 349,19 / 296,39 na seção D / M. Planeta de 1024 × 1024 centrado horizontalmente em Y = 425 no D e de 400 × 400 em X = −5 e Y = 156 no M. No M, um astronauta aparece no alto à esquerda e o outro abaixo do CTA à direita.

**Implementação.** Usar anatomia de `header`, `nav`, `main` e um H1 em duas partes, “Super Mario” e “Galaxy: O Filme”. O selo herda o estado da estreia (§4.5), seguido do subtítulo “Uma aventura épica pelo cosmos” e do link “Assistir Trailer” para `#trailers`. A cápsula do CTA mede aproximadamente 199 × 60 px, com texto branco e ícone de 16 px dentro de círculo de 34 px. Cor base violeta, borda branca de 1 px a 15% e brilho contido. O selo mede 179,36 × 26,20 no Figma, com fundo amarelo a 12% e borda a 15%. Aplicar foco visível com contorno de `2px` e contraste mínimo de `3:1` em relação às cores adjacentes nos links da navegação, no link de salto e no CTA. Os links da navegação apontam para `#personagens`, `#trailers` e `#estreia`. Considerar a barra visível a partir de 768 px, conforme os links couberem, e oferecer um link de salto por teclado. Posicionar a pista “Role para explorar” apenas onde houver espaço para que ela permaneça legível antes da faixa.

### 4.2 Faixa tipográfica

**Extraído.** 102 / 98 px de altura e 40 px de padding vertical em ambos. Texto branco com separadores a 40%. A sequência visível D começa com “Super Mario Galaxy”, “Nos cinemas”, “Uma aventura pelo cosmos”, “Mario”, “Luigi”, “Rosalina” e “Peach”.

**Implementação.** Manter a faixa em fluxo abaixo da hero. Conter o recorte horizontal nela e expor a sequência uma vez para leitores de tela, com `aria-hidden="true"` nas cópias puramente visuais. Se houver movimento contínuo, oferecer pausa e apresentação estática para movimento reduzido.

### 4.3 Personagens

**Extraído.** Sobretítulo “Conheça o elenco”, H2 “Personagens” e subtítulo “Os heróis e vilões desta aventura galáctica”. O palco mede 1100 × 1100 no D (`5:1521`) e 358 × 1000 no M (`5:1052`). A tabela indica X, Y e largura da arte em relação ao palco. As alturas da arte correspondem à largura.

| Ordem e personagem | Categoria na referência | Nó D e x / y / largura | Nó M e x / y / largura |
| --- | --- | --- | --- |
| Mario | Herói | `5:1522` · 44 / 22 / 400 | `5:1053` · 17,89 / 0 / 140 |
| Luigi | Irmão e aliado | `5:1540` · 694 / 88 / 340 | `5:1070` · 200,11 / 120 / 140 |
| Peach | Princesa | `5:1553` · 352 / 330 / 280 | `5:1083` · 35,80 / 300 / 140 |
| Rosalina | Guardiã do cosmos | `5:1566` · 728 / 462 / 350 | `5:1101` · 200,11 / 450 / 140 |
| Yoshi | Companheiro fiel | `5:1584` · 22 / 638 / 400 | `5:1119` · 17,89 / 620 / 140 |
| Bowser Jr. | Herdeiro do caos | `5:1597` · 568 / 748 / 260 | `5:1137` · 182,20 / 780 / 140 |

Os painéis de descrição aparecem com opacidade zero no estado capturado. Largura de 280 / 234, raio 14, blur 20, preenchimento `--bg-panel` e borda branca de 1 px a 8%.

**Implementação.** Preservar a ordem de leitura da lista. Em 390 px, manter o zigue-zague com artes de aproximadamente 140 px. Em telas largas, usar a tabela de posições como ponto de partida para o palco. Acionar cada descrição com botão ligado ao nome, `aria-expanded` e `aria-controls`. Ao abrir em tela estreita, a descrição entra no fluxo e empurra os itens abaixo. Em desktop, ela pode ocupar o espaço lateral desde que o foco e os controles vizinhos fiquem livres. O hover pode realçar a figura. As descrições ficam disponíveis por acionamento explícito.

### 4.4 Trailers

**Extraído.** Cabeçalho “Assista agora”, H2 “Trailers oficiais” e subtítulo “Clipes da aventura no espaço”. Marca d’água TRAILERS em branco a 3%. O conjunto principal mede 960 × 624,75 / 358 × 280,37. Externo do player de 960 × 548,75 / 358 × 208,38 e iframe de 940 × 528,75 / 342 × 192,38, proporção de 16:9. A linha de controles fica a 32 px da moldura, com setas de 44 / 40 px, ícones de 18 px e quatro indicadores visíveis. A única miniatura confirmada na captura tem o título “The Super Mario Bros. Movie | Official Trailer”.

**Implementação.** Limitar o bloco a `--player-max`. Usar os três raios do CSS nas camadas respectivas e gradiente de 3 px na faixa iridescente. Ocultar a marca d’água de leitores de tela. Construir setas e indicadores como botões nativos com nomes acessíveis e `aria-current` no indicador ativo. Desabilitar a seta anterior no primeiro slide e a próxima no último. Conservar o foco no controle acionado enquanto ele estiver habilitado. Se ficar indisponível na troca, mover o foco para o indicador atual. Carregar o iframe após acionar o botão Assistir, manter a proporção mesmo durante o carregamento e encerrar a reprodução anterior ao trocar de slide. A lista de vídeos confirmados define a quantidade de indicadores. Oferecer link ao vídeo caso o embed falhe.

### 4.5 Citação, estreia e rodapé

**Extraído.** Ordem de leitura com citação, crédito ao filme, divisor amarelo de 40 × 1, chamada “Estreia nos cinemas em”, contador, data e rodapé. A citação tem a leitura “Cada estrela guarda uma história. A sua começa agora.”, com “estrela” e “agora.” destacadas. Contador `5:1640` / `5:1180` de 940,27 × 199,39 / 277,61 × 75,08, com raio 20 / 12, blur 16 e borda branca a 6%. Quatro unidades, DIAS, HORAS, MIN e SEG, separadas por dois-pontos. A data da referência é 25 de dezembro de 2026. O rodapé tem 64 px de padding vertical, 24 px nas laterais e 9,6 px entre título e nota sobre o projeto educacional.

**Implementação.** Usar `blockquote` e `time`, conservar o fundo escuro até o fim do rodapé e evitar que o contador corte os dígitos em tela estreita. Começar com rótulos do contador de pelo menos 11 px no M e permitir arranjo 2 × 2 se as quatro colunas ficarem apertadas. Reservar espaço para os dígitos de dias esperados. Usar uma data, hora e fuso compartilhados entre hero e estreia.

| Estado | Selo da hero | Bloco da estreia |
| --- | --- | --- |
| Instante pendente | Estreia em breve | Exibir a data em `time` quando confirmada. A data do Figma pode servir de exemplo no protótipo. |
| Contagem ativa | Estreia em breve | Exibir as quatro unidades. Calcular a diferença a partir da hora atual e reservar largura para os dígitos. |
| No instante configurado ou depois | Nos cinemas agora | Substituir a contagem por uma mensagem estável, inclusive se a página for aberta após a estreia. |

## 5. Responsividade e movimento

| Largura proposta | Composição |
| --- | --- |
| Abaixo de 600 px | Estrutura em coluna única, arte da hero atrás do texto, elenco em zigue-zague, player em toda a largura útil e rodapé com altura de conteúdo. |
| 600 a 1023 px | Elenco em duas colunas desencontradas com a mesma ordem de leitura. Player e tipos crescem até seus tetos. Navegação em cápsula a partir de 768 px se couber. |
| A partir de 1024 px | Palco amplo com posições relativas e escala variável. Adotar os raios D do player e aproximar a composição das medidas de 1905 px. |

Margens laterais **extraídas**, D / M em px. Hero 16 / 16, elenco 40 / 16, trailers 24 / 16, estreia 48 / 24 e rodapé 24 / 24. O elenco tem 96 px no topo, 64 na base e gap de 48. Trailers têm topo/base de 96/96 no D e 64/80 no M, com gap de 48. Tratar essas medidas como alvos de referência e permitir que o conteúdo aumente a altura. O mapa de caixas da seção 7 serve para calibrar as cenas. A sequência na página acompanha o fluxo do documento.

**Movimento proposto.** Começar com uma entrada da hero em 420 ms com `--ease-enter` e deslocamento de até 12 px. Usar 160 ms para transições dos controles e tratar a curva elástica como opção para decoração. O carrossel é manual. A faixa pode ficar estática ou mover-se com pausa. Usar principalmente `transform` e `opacity`, sem depender da animação para revelar conteúdo ou tornar ações acessíveis. Com `prefers-reduced-motion`, mostrar o estado final sem entrada animada, parallax, faixa em movimento nem rolagem de dígitos. Suspender efeitos decorativos fora da tela.

## 6. Acessibilidade, mídia e desempenho

- Medir contraste sobre a composição final. Usar pelo menos 4,5:1 para texto comum e 3:1 para texto grande e indicações essenciais de controles. Dar foco visível aos elementos interativos com contorno de 2 px e contraste suficiente. Projetar alvos de 44 × 44 px, inclusive quando a seta ou o indicador visível for menor. [WCAG 2.2 · contraste de texto](https://www.w3.org/TR/WCAG22/#contrast-minimum) · [WCAG 2.2 · contraste de interface](https://www.w3.org/TR/WCAG22/#non-text-contrast).
- Preservar a ordem do teclado e dar nome aos controles e ao player. Usar texto alternativo vazio para decoração e artes cujo nome adjacente já serve de identificação. Manter texto da citação em cor sólida no modo de cores forçadas. Expor data e unidades ao leitor de tela sem anunciar cada segundo.
- Dar prioridade ao planeta se a imagem for crítica na abertura. Reservar proporções, usar imagens responsivas e adiar a arte abaixo da dobra. Usar posters com o enquadramento previsto para cada largura e carregar os pesos da Outfit usados com fonte de contingência.
- Oferecer legendas quando disponíveis no vídeo e adiar embeds até o acionamento do controle. Confirmar catálogo, IDs e origem dos assets antes de publicar. Se houver mídia decorativa em movimento, fornecer poster estático equivalente.

| Mídia | Referência extraída |
| --- | --- |
| Planeta | `planet-poster.png`, `5:1339` / `5:920`, mesmo preenchimento em recortes diferentes. |
| Astronautas | Dois preenchimentos diferentes têm o nome `mario-poster.png`. D usa `26:2` e `5:1460`, M usa `26:4` e `26:6`. Identificar cada arquivo pela imagem. |
| Estrelas | `estrela-min.webp`, usada na abertura D e na estreia dos dois frames. |
| Elenco | Seis artes quadradas e nomes separados. As posições e IDs dos grupos estão na seção 4.3. |
| Nebulosa | `nebulosa-quad.webp`, `5:1612` / `5:1152`. A composição mobile mostra uma região mais central e escura. |
| Trailer | Miniatura `video-cover`, `5:1397` / `5:972`. O título e a miniatura visíveis servem como referência de composição. |

## 7. Valores de referência do Figma

### Caixas das seções

O Y parte do frame raiz. As alturas incluem recortes e excedentes presentes na captura.

| Seção | Nó D | Y / altura D | Nó M | Y / altura M |
| --- | --- | ---: | --- | ---: |
| Hero | `5:1336` | −33 / 873 | `5:918` | 0 / 780 |
| Marquee | `5:1461` | 912,05 / 102 | `5:1035` | 675 / 98 |
| Personagens | `5:1512` | 1014,05 / 1447,60 | `5:1043` | 773 / 1325,60 |
| Trailers | `5:1374` | 2461,64 / 1006,35 | `5:949` | 2098,59 / 576,98 |
| Citação e estreia | `5:1610` | 3467,98 / 873,02 | `5:1150` | 2675,56 / 780 |
| Rodapé | `5:1455` | 4340,98 / 172,60 | `5:1030` | 3455,56 / 200,60 |

A faixa M começa 105 px antes da base da caixa da hero e o rodapé começa 31,40 px abaixo da caixa raiz. No D também há camadas fora da área principal. Na implementação, a faixa sucede a hero em fluxo, o fundo acompanha o rodapé e os excedentes ficam limitados às artes. Essas correções evitam reproduzir recortes da captura como comportamento da página.

### Gradientes e efeitos

| Camada e nós D / M | Paradas e composição |
| --- | --- |
| Elenco, `5:1513` / `5:1044` | Base linear `#030312` 0%, `#08052A` 25%, `#0A0730` 50%, `#08052A` 75%, `#030312` 100%. Três radiais violetas `#6428B4` 8% → transparente em 60%, `#3C1EA0` 10% → transparente em 65% e `#581CB4` 15% → transparente em 70%. Cinco pontos radiais pequenos em branco, `#B4C8FF` ou `#C8B4FF`, com alfa inicial de 30–50%. |
| Trailers, `5:1374` / `5:949` | Base linear `#090421` 0%, `#10183D` 30%, `#171F4F` 55%, `#10183D` 80%, `#090421` 100%. Radiais `#00B4FF` 26% → 0 em 48%, `#7A57FF` 34% → 0 em 46%, `#FF5CBE` 34% → 0 em 42%, `#00E4FF` 38% → 0 em 44%. |
| Luzes e vinheta dos trailers, `5:1375`, `5:1378`, `5:1454` / `5:950`, `5:953`, `5:1029` | Vinheta vertical `#050614` com alfas 76%, 0%, 0% e 82% nas posições 0%, 12%, 88% e 100%. Luzes pontuais adicionais em camada a 82% de opacidade. Filete superior luminoso de 56 px em modo Screen, com `#AAECFF` a 24% no início e `#CFA6FF` a 14% em 34%, chegando a transparente. |
| Moldura do vídeo, `5:1391` / `5:966` | `#FFD23F` 0%, `#FF6B4A` 18%, `#C8508C` 35%, `#6A3CBC` 55%, `#5CE0D8` 75%, `#FFD23F` 100%. Espessura de 3 px no auto layout. |
| Destaques “estrela” e “agora.”, `5:1629`, `5:1633` / `5:1169`, `5:1173` | `#FFD23F` 0%, `#FF9A56` 60%, `#FF6B9D` 100%. |
| Estreia, `5:1613` / `5:1153` | Radial `#06051A` com alfa 0% em 35% e 35% em 75%. Vinhetas pretas nas bordas horizontais e verticais, com o centro transparente. |

- **Hero e faixa.** O preenchimento principal do CTA D mostra apenas `#6A3CBC`. No M, suas paradas em 0/30/50/70/100% são `#6A3CBC` a 90%, `#501EA0` a 95%, `#8C3CC8` a 90%, `#3C148C` a 95% e `#6A3CBC` a 90%. A faixa M usa as mesmas paradas com 85% no centro. A faixa D expõe apenas uma parada violeta. O CTA tem uma luz radial lilás e dois halos violetas de raios 40 e 24.
- **Moldura e controles.** A sombra externa tem raio 60, deslocamento vertical de 20 e `#06051A` a 50%. Na faixa iridescente, os halos têm raios de 72 em amarelo a 8%, 48 em ciano a 15% e 24 em violeta a 35%. As setas usam ciano a 4% no fundo e 12% no contorno de 1 px.
- **Estreia.** Divisor de 40 × 1, amarelo transparente nas bordas e opaco no centro. As cinco estrelas têm lados de 70, 48, 90, 40 e 60 px e halo amarelo de raio 8 a 40%. A vinheta mantém a região da citação escura.

As paradas são valores das camadas. Para converter posição, direção e tamanho dos efeitos em CSS, conferir a aparência nos dois enquadramentos. Quando uma camada expõe uma única parada, começar pela cor resolvida e calibrar com a captura.

## 8. Validação antes de fechar

1. Montar a página estática em 390 px. Verificar título, botão, elenco, largura do player, leitura do contador e fundo contínuo até a nota do rodapé. Comparar também em 1905 px.
2. Testar 320, 600, 768, 1024 e 1440 px, além de zoom de 200%. Conferir quebra de texto, biografia aberta em fluxo, ausência de rolagem lateral e controles íntegros.
3. Testar teclado e toque na navegação, biografias e carrossel. Conferir foco, troca e encerramento de vídeo, falha de carregamento do player e leitura das datas.
4. Ativar movimento por último. Testar movimento reduzido, conexão lenta e falha de mídia. A página estática serve de referência para o conteúdo que deve estar disponível em todos esses estados.

**Dados em aberto.** Confirmar a hora e o fuso da estreia, os IDs e as URLs reais dos trailers e a disponibilidade dos arquivos de mídia. A data do Figma serve de exemplo no protótipo. Manter a contagem desativada até confirmar o instante da estreia e usar somente destinos de vídeo confirmados. Os frames estáticos registram a composição da página e servem de referência para as decisões de movimento e interação descritas aqui.
