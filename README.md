# Super Mario Galaxy: O Filme — Landing Page

<div align="center">

Landing page conceitual e interativa para **Super Mario Galaxy: O Filme**, desenvolvida com foco em fidelidade visual a partir de protótipo no Figma, animações baseadas em scroll, acessibilidade e boas práticas de performance no front-end.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Acessar_Site_no_Ar-6A3CBC?style=for-the-badge&logo=githubpages&logoColor=white)](https://matvolotao.github.io/super-mario-galaxy/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#tecnologias-utilizadas)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#tecnologias-utilizadas)
[![JavaScript](https://img.shields.io/badge/JavaScript_ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#tecnologias-utilizadas)
[![GSAP](https://img.shields.io/badge/GSAP_ScrollTrigger-88CE02?style=for-the-badge&logo=greensock&logoColor=black)](#tecnologias-utilizadas)

</div>

---

## 🌐 Demonstração Online (Deploy)

A aplicação está publicada via **GitHub Pages** e pode ser acessada diretamente no navegador:

👉 **[https://matvolotao.github.io/super-mario-galaxy/](https://matvolotao.github.io/super-mario-galaxy/)**

---

## 📸 Preview do Projeto

### Visão Desktop

| Hero Section | Elenco (Personagens) |
| :---: | :---: |
| ![Hero Section Desktop](images/desktop-print-hero-section.png) | ![Seção de Personagens Desktop](images/desktop-print-personagens.png) |

| Trailers Oficiais | Contagem Regressiva & Estreia |
| :---: | :---: |
| ![Seção de Trailers Desktop](images/desktop-print-trailers.png) | ![Contador de Estreia Desktop](images/desktop-print-contador.png) |

### Visão Mobile

<div align="center">
  <img src="images/mobile-print-hero.png" alt="Hero Mobile" width="22%" />
  <img src="images/mobile-print-personagens.png" alt="Personagens Mobile" width="22%" />
  <img src="images/mobile-print-trailers.png" alt="Trailers Mobile" width="22%" />
  <img src="images/mobile-print-contador.png" alt="Contador Mobile" width="22%" />
</div>

---

## ✨ Destaques Técnicos e Funcionalidades

Este projeto foi estruturado para ir além do visual estático, aplicando decisões de engenharia voltadas para experiência do usuário, manutenção e acessibilidade:

### 1. Design System e Fidelidade ao Figma
- **Tokens CSS semânticos** em `:root` (`css/style.css`), cobrindo paleta cósmica, superfícies translúcidas (`backdrop-filter`), tipografia fluida com `clamp()` e espaçamentos responsivos documentados em [`DESIGN.md`](DESIGN.md).
- **Arquitetura CSS com metodologia BEM**, facilitando legibilidade, isolamento de componentes e evolução do layout entre mobile (`< 600px`), tablet (`600px–1023px`) e desktop (`>= 1024px`).

### 2. Animações e Gráficos Interativos
- **Campo estelar em `<canvas>` (`initStarfield`)**: renderização customizada com estrelas cintilantes, controle de `devicePixelRatio` (limitado a `2` para preservar GPU), estrelas cadentes com gradiente linear e pausa automática quando a aba está oculta (`visibilitychange`).
- **Vídeos transparentes na Hero**: uso de `<video>` com canal alpha (`WebM` prioritário e `MP4` como fallback) controlados por `IntersectionObserver`, pausando automaticamente quando saem da viewport.
- **Parallax com GSAP + ScrollTrigger**: movimento sincronizado dos astronautas na abertura e camadas individuais dos 6 personagens na seção `#personagens` com `ScrollTrigger.matchMedia` ativo apenas em telas largas e quando o usuário não prefere movimento reduzido.
- **Constelação interativa (`particles.js`)**: partículas conectadas por linhas na seção de personagens com interação no hover (`grab`) e clique (`push` no desktop), também suspensas via `IntersectionObserver` fora da área visível.

### 3. Carrossel de Trailers com Padrão Facade (Performance)
- O player do YouTube (`youtube-nocookie.com`) **não é carregado no carregamento inicial da página** — apenas a miniatura é exibida até o usuário clicar em reproduzir (`playVideo`), evitando requisições pesadas desnecessárias.
- Suporte completo a **navegação por teclado** (`ArrowLeft`, `ArrowRight`, `Home`, `End`), gerenciamento de foco quando botões anterior/próximo são desabilitados, botão para copiar o link via `Clipboard API` e link externo de fallback.

### 4. Contador Regressivo Dinâmico
- Contagem em tempo real até a data configurada via atributo `data-target-date` (`25 de Dezembro de 2026`), sincronizando automaticamente o selo da Hero (`ESTREIA EM BREVE` / `NOS CINEMAS AGORA`) e pausando o `setInterval` quando a aba fica inativa.

### 5. Acessibilidade (a11y)
- **Skip link** para navegação direta ao conteúdo principal (`#main-content`).
- **Navegação flutuante com atributo `inert`**: evita que elementos ocultos recebam foco via teclado enquanto o usuário ainda está no topo da página.
- **Suporte a `prefers-reduced-motion: reduce`**: desativa animações contínuas, parallax, partículas e estrelas cadentes em todas as camadas (CSS, Canvas, Vídeos e GSAP).
- **Suporte a `forced-colors: active`** e uso de `aria-hidden="true"` em elementos puramente decorativos e na cópia visual do marquee.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5 Semântico** (`header`, `nav`, `main`, `section`, `figure`, `blockquote`, `footer`)
- **CSS3 Moderno** (Custom Properties, Flexbox, Grid, `clamp()`, `backdrop-filter`, Media Queries de acessibilidade e responsividade)
- **JavaScript Vanilla (ES6+)** (Canvas 2D API, IntersectionObserver API, Clipboard API, MatchMedia API)
- **[GSAP 3.12.5 + ScrollTrigger](https://gsap.com/)** (Animações e parallax sincronizados com o scroll)
- **[particles.js](https://vincentgarreau.com/particles.js/)** (Fundo interativo de partículas na seção de elenco)
- **[Google Fonts — Outfit](https://fonts.google.com/specimen/Outfit)** (Família tipográfica principal)

---

## 📁 Estrutura de Pastas

```text
super-mario-galaxy/
├── assets/
│   ├── images/          # Artes dos personagens, estrelas e nebulosa (.webp)
│   └── videos/          # Clipes da hero com canal alpha (.webm e .mp4)
├── css/
│   └── style.css        # Design tokens, estilos globais, componentes e responsividade
├── docs/                # Especificações técnicas detalhadas por seção
├── images/              # Capturas de tela (desktop/mobile) e referências do Figma
├── js/
│   ├── scripts.js       # Starfield, nav flutuante, GSAP, particles, trailers e contador
│   └── scroll-animations.js # Módulo reutilizável de parallax suavizado (LERP)
├── DESIGN.md            # Documentação completa de design tokens, tipografia e layout
├── index.html           # Estrutura HTML semântica da landing page
└── README.md            # Documentação do repositório
```

---

## 🚀 Como Executar Localmente

Por ser um projeto estático sem etapa de build obrigatória, basta servir os arquivos com um servidor local (recomendado para evitar restrições de `CORS`/mídia ao abrir via `file://`):

```bash
# 1. Clone o repositório
git clone https://github.com/MatVolotao/super-mario-galaxy.git

# 2. Acesse a pasta do projeto
cd super-mario-galaxy

# 3. Inicie um servidor local (exemplo com VS Code Live Server, Node ou Python)
npx serve .
# ou
python -m http.server 8000
```

Depois, abra `http://localhost:8000` (ou a porta exibida no terminal) no seu navegador.

---

## 👨‍💻 Autor

Desenvolvido por **Matheus S. Volotão**.

- GitHub: [@MatVolotao](https://github.com/MatVolotao)
- Projeto no ar: [https://matvolotao.github.io/super-mario-galaxy/](https://matvolotao.github.io/super-mario-galaxy/)

---

<p align="center">
  <sub>Projeto conceitual desenvolvido exclusivamente para fins educacionais e de portfólio. Nintendo, Super Mario e personagens relacionados são marcas registradas da Nintendo Co., Ltd.</sub>
</p>
