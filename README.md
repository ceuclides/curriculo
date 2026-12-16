# Portfólio — Carlos Euclides

Site de portfólio profissional de **Carlos Euclides** (Analista de Dados / Business Intelligence), desenvolvido com HTML5, CSS3 e JavaScript modular (ES Modules nativos), sem frameworks, bundlers ou etapa de build.

## Visão geral

- **Arquitetura estática e modular**: carregamento direto no navegador via `<script type="module">`.
- **Tema claro e escuro**: alternância persistida em `localStorage` (`dark` por padrão, via `data-theme` em `<html>`).
- **Internacionalização (i18n)**: suporte completo a **Português (`pt`)**, **Inglês (`en`)** e **Espanhol (`es`)**, com cortina de transição e persistência em `localStorage`.
- **Animações guiadas por rolagem e acessibilidade**: efeitos progressivos no scroll (`IntersectionObserver` e variáveis CSS), rolagem suave entre âncoras e suporte a `prefers-reduced-motion`.

---

## Estrutura de pastas e arquivos

```text
portfolio/
├── README.md                   # Documentação do portfólio
└── docs/                       # Fonte publicada pelo GitHub Pages
    ├── index.html              # Estrutura semântica e conteúdo base da página
    ├── css/
    │   ├── style.css           # Tokens de tema, tipografia, header fixo e hero
    │   └── sections.css        # Estilos das seções, animações, grid de projetos e responsividade
    ├── js/
    │   ├── main.js             # Controle de idioma, tema (dark/light) e vídeo do hero
    │   ├── sections.js         # Stack de tech, observers, acordeão, scroll e rolagem suave
    │   └── i18n.js             # Dicionário de traduções (pt, en, es) e selos HTML
    └── assets/
        ├── avatar.png          # Retrato exibido na seção Sobre
        ├── cadeg.png           # Capa do projeto Mercado de Trabalho
        ├── epi.png             # Capa do projeto Empresa Varejista de EPIs
        ├── hero-video.mp4      # Vídeo de fundo da seção inicial
        ├── hero-video-poster.jpg # Imagem de pôster do vídeo inicial
        ├── logos/              # 7 logotipos em SVG de empresas e instituições de ensino
        └── projects/           # Currículo em PDF
```

---

## Seções da página (`docs/index.html`)

Além do cabeçalho fixo (`.topbar` com logo, e-mail, navegação, seletor de idioma e botão de tema) e da cortina de transição de idioma (`.lang-curtain`), o conteúdo principal (`<main>`) é dividido em 7 seções:

1. **Início (`#inicio` / `.hero`)**: vídeo de fundo em tela cheia, apresentação pessoal, resumo da stack (`excel · power bi · python · sql`) e botões de ação para `#projetos` e download do currículo em PDF.
2. **Sobre (`#sobre` / `.about`)**: retrato fixo (`docs/assets/avatar.png`) ao lado da biografia, com selos das empresas/instituições e destaque palavra por palavra conforme a rolagem.
3. **Serviços (`#servicos` / `.services`)**: 3 cards em formato de acordeão (`BI e Análise de Dados`, `Planejamento e Gestão de Negócios` e `Processos, Automação e Eficiência Operacional`), com descrição, competências e tags de ferramentas.
4. **Carreira & Formação (`#carreira` / `.career`)**: linha do tempo animada com 5 experiências profissionais (Senac/RN, Gentil Negócios, Nordestão, Sam's Club e Alpargatas) e 4 formações acadêmicas (ADS no Senac, MBA e Pós-graduação na Faculdade Iguaçu e Ciências Contábeis na UnP).
5. **Projetos (`#projetos` / `.projects`)**: título centralizado (`.mix-title.projects-title`) e grid de 2 colunas (`.projects-grid`) com capas visuais clicáveis (`.pthumb-media-wrap`) e link direto para os painéis interativos públicos no Power BI (`Abrir painel`):
   - **01 · Power BI — Empresa Varejista de EPIs**: capa `docs/assets/epi.png` e painel de Business Intelligence sobre gestão comercial, vendas, faturamento, estoque e performance operacional (`powerbi`, `sql`, `excel`).
   - **02 · Power BI — Mercado de Trabalho**: capa `docs/assets/cadeg.png` e observatório de análise socioeconômica com indicadores de empregabilidade, ocupações, evolução salarial e tendências regionais (`powerbi`, `python`, `sql`, `excel`).
6. **Tecnologias (`#tecnologias` / `.stack-section`)**: grid 2×2 organizado em 4 categorias:
   - *Linguagens & Dados*: `python`, `sql`, `java`, `c`, `cpp`, `javascript`, `vba`
   - *Bancos & Cloud*: `aws`, `gcloud`, `postgresql`, `mysql`, `sqlite`
   - *Análise & BI*: `pandas`, `numpy`, `sklearn`, `powerbi`, `excel`
   - *Dev & Automação*: `powerautomate`, `git`, `github`, `vscode`, `postman`, `linux`
7. **Contato (`#contato` / `.contact`)**: título centralizado (`.mix-title.contact-title`) e card centralizado (`.contact-card`) com selo de disponibilidade destacado (`.contact-status`), e-mail de contato, link direto para WhatsApp (`+55 (84) 8861-8300`), localização (`Parnamirim/RN, Brasil`), barra de ações centralizada (botão para copiar e-mail, link para enviar e-mail e link para baixar o currículo em PDF) e rodapé `© 2026 Carlos Euclides`.

---

## Arquitetura CSS

- **`docs/css/style.css`**:
  - Define os tokens de cor e superfície em `:root` (tema `dark` padrão) e `:root[data-theme="light"]` (`--bg`, `--bg-deep`, `--text`, `--muted`, `--accent`, `--on-accent`, `--pill-bg`, `--pill-border`, `--glow`, `--topbar-height`).
  - Configura reset global, gradiente de fundo, tipografia (`Outfit`, `Archivo`, `Kalam`, `Space Mono` via Google Fonts, além de `DM Sans` em `.greet`/`.stack`), barra superior fixa (`.topbar`) e seção `.hero` (`100svh`).
- **`docs/css/sections.css`**:
  - Estiliza o estado `.scrolled .topbar` (efeito de blur), animações de revelação (`.reveal` / `.reveal.in`), destaque textual em `.about` (`.word.near` / `.word.lit`), acordeão em `.services` (`clip-path` + `grid-template-rows`), linha do tempo em `.career` (`--grow`), grid de 2 colunas de `.projects` (`.projects-title` centralizado, `.projects-grid`, `.pthumb-media-wrap` em `aspect-ratio: 16 / 9`, `.pthumb-media` e `.pthumb-badge`), ícones com tooltip `.tech-bubble` em `.stack-section`, card de contato (`.contact-card`, `.contact-status`, `.contact-meta`, `.contact-actions`) e `.lang-curtain`.
  - Contém breakpoints responsivos em `1180px`, `1100px`, `900px` e `860px` (colapsa grids para uma coluna, incluindo `.projects-grid` e `.contact-meta`, e oculta `.nav` e `.scroll-hint` em telas menores), além de regras para `@media (prefers-reduced-motion: reduce)`.

---

## Scripts JS e sistema i18n

- **`docs/js/main.js`**:
  - `applyLang(lang)` e `setLang(lang)`: aplicam traduções em `[data-i18n]` (`textContent`) e `[data-i18n-html]` (`innerHTML`), atualizam `document.documentElement.lang`, disparam o evento `langchange` na `window`, salvam a preferência em `localStorage` e animam `.lang-curtain` (ou trocam diretamente quando `prefers-reduced-motion: reduce` está ativo).
  - `setTheme(theme)`: alterna `data-theme` entre `dark` e `light` e salva em `localStorage`.
  - `syncHeroVideoMotion()`: pausa ou reproduz `.hero-video` conforme a preferência de movimento reduzido do sistema.
- **`docs/js/sections.js`**:
  - Injeta o e-mail de contato (`CONTACT_EMAIL`) nos elementos `[data-email]` e `[data-email-link]` e gerencia a cópia para a área de transferência no botão `[data-copy-email]` (com feedback traduzido via `contact.copied`).
  - Renderiza dinamicamente 37 tecnologias (`TECH`): 29 ícones via CDN **Devicon v2.16.0** e 8 SVGs inline (`gemini`, `rfid`, `ai`, `sql`, `powerbi`, `vba`, `powerautomate`, `excel`).
  - Gerencia `IntersectionObserver` para animações de entrada (`.reveal`, `.svc-list`, `.tech-grid`).
  - Controla o acordeão de `.svc` (hover com mouse e clique em `.svc-head`), a segmentação de palavras em `[data-words]` (`.about`), a atualização de estado ativo no scroll (`body.scrolled`, `.hero`, `.about`, `.timeline`, `.nav a`) e a rolagem suave de âncoras via `requestAnimationFrame`.
- **`docs/js/i18n.js`**:
  - Exporta o objeto `I18N` com as chaves completas para `pt`, `en` e `es`, além de snippets HTML reutilizáveis para os selos das empresas e instituições (`docs/assets/logos/*.svg`).

---

## Assets e dependências externas

- **Assets locais (`docs/assets/`)**:
  - Raiz: `avatar.png`, `cadeg.png`, `epi.png`, `hero-video.mp4`, `hero-video-poster.jpg`.
  - `docs/assets/logos/`: `alpargatas.svg`, `faculde iguaçu.svg`, `Gentil.svg`, `logo-unp.svg`, `nordestao.svg`, `sams.svg`, `Senac_logo.svg`.
  - `docs/assets/projects/`: `CV_Carlos_Euclides_de_Souza-2026.pdf`.
- **Dependências externas (CDN)**:
  - **Google Fonts**: `Archivo`, `Kalam`, `Outfit` e `Space Mono`.
  - **Devicon (`v2.16.0`)** via `cdn.jsdelivr.net`: ícones de tecnologias em `docs/js/sections.js`.

---

## Como rodar localmente

Por utilizar **ES Modules** (`<script type="module">`), os arquivos JavaScript precisam ser servidos por um servidor HTTP local (abrir o `index.html` diretamente via `file://` pode ser bloqueado por CORS no navegador).

Na raiz do projeto, execute um servidor estático simples para a pasta publicada:

```bash
# Opção 1: Python 3
python3 -m http.server 8000 --directory docs

# Opção 2: Node.js (npx)
npx serve docs
```

Em seguida, acesse `http://localhost:8000` (ou a porta exibida no terminal). No VS Code, também é possível usar a extensão **Live Server** diretamente no arquivo `docs/index.html`.
