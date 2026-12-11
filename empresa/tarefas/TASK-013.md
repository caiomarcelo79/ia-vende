# TASK-013: Construir Lote B dos Moldes v2 (`automotivo-ppf`, `portfolio-studio`, `pet-care`)

- **ID:** TASK-013
- **Título:** Implementar 3 moldes v2 distintos (estética automotiva, lookbook e boutique pet) em `src\templates_v2\`
- **Projeto:** `ia-vende-site`
- **Setor:** `desenvolvimento` (auditoria: `qualidade`)
- **Responsável:** `dev_fullstack`
- **Status:** `CONCLUIDO`
- **Dependências:** `TASK-011`
- **Criado em:** 2026-12-03

---

## Contexto
A arquitetura v2 foi aprovada pelo QA Engineer em `C:\Users\CAIO\OpenBot\Shared\empresa\tarefas\TASK-011.md` e detalhada em `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site\design\arquitetura_moldes_v2.md`. As 12 fotos editoriais reais já foram geradas e estão prontas em `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site\src\assets_v2_staged\`.

Esta tarefa implementa o **Lote B (3 novos moldes v2)** dentro de `src\templates_v2\` (sem alterar `src\templates\` v1 nem `src\gerador\`).

## Escopo e Entregáveis
Criar 3 moldes completos em `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site\src\templates_v2\`:

### 1. `automotivo-ppf` (`src\templates_v2\automotivo-ppf\`)
- **Direção:** estúdio dark técnico, estética automotiva de precisão (PPF, vitrificação cerâmica e polimento técnico).
- **Fotos locais (`assets\images\`):** copiar `hero-automotivo.jpg` e `detalhamento-box.jpg` de `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site\src\assets_v2_staged\automotivo-ppf\`.
- **Arquitetura obrigatória (`arquitetura_moldes_v2.md` §4.4):**
  - Google Fonts: `JetBrains Mono` (display técnico/telemetria) e `Plus Jakarta Sans` (corpo).
  - Paleta: `--obsidian: #0b0c10`, `--graphite: #14141a`, `--petroleum: #0f3d52`, `--tech-cyan: #00e5ff`, `--ink: #e8eaed`, `--muted: #8b93a1`, bordas `1px` sutis e painéis estilo console técnico (contraste `>= 4.5:1`).
  - **Geometria exclusiva:** barra superior de **telemetria/especificação técnica** (compacta e responsiva sem sobrepor conteúdo em `390×844`) → herói estúdio com `hero-automotivo.jpg` (vinheta lateral para legibilidade) → **comparador interativo de pacotes** lado a lado (`PPF` / `Vitrificação` / `Polimento Técnico` com abas/seleção destacando inclusos, durabilidade e garantia) → **timeline/etapas do box** (1 carro por vez, tempos estimados com `detalhamento-box.jpg`) → **orçamentador técnico por veículo** (marca/modelo/porte/serviço gera mensagem WhatsApp em tempo real) → depoimentos + FAQ técnico + rodapé com garantias.

### 2. `portfolio-studio` (`src\templates_v2\portfolio-studio\`)
- **Direção:** lookbook / revista editorial para arquitetura e interiores, estúdios de beleza/visagismo e óticas autorais.
- **Diretriz obrigatória do QA (`TASK-011`):** usar **`aspect-ratio: 16/9` ou `16/10`** (em vez de `3/4`) para `hero-portfolio.jpg`, respeitando suas dimensões paisagem reais (`1376x768`).
- **Fotos locais (`assets\images\`):** copiar `hero-portfolio.jpg` e `lookbook-destaque.jpg` de `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site\src\assets_v2_staged\portfolio-studio\`.
- **Arquitetura obrigatória (`arquitetura_moldes_v2.md` §4.5):**
  - Google Fonts: `Playfair Display` (editorial, regular + itálico) e `Inter`.
  - Paleta: `--paper: #fafaf9`, `--white: #ffffff`, `--ink: #0a0a0a`, `--gray: #6b7280`, `--accent: #8d4f3a`, raios `0–4px` e linhas divisórias finas de revista.
  - **Geometria exclusiva:** navbar minimal → herói estilo **capa de revista / lookbook** com edição/tema, headline editorial em serif sobre ou ao lado de `hero-portfolio.jpg` (`16:9`/`16:10`) → **galeria/mosaico filtrável** por categoria (`Todos`, `Interiores`, `Curadoria`, `Autoral`) com contador de projetos visíveis e `lookbook-destaque.jpg` → **modal lightbox interativo** completo (`role="dialog"`, `aria-modal="true"`, foco gerenciado, fecha com botão/Esc/backdrop, navegação Próximo/Anterior por clique e setas do teclado) → bloco de assinatura criativa → consulta personalizada WhatsApp + FAQ + rodapé editorial.

### 3. `pet-care` (`src\templates_v2\pet-care\`)
- **Direção:** boutique pet e clínica veterinária luminosa, acolhedora e confiável.
- **Fotos locais (`assets\images\`):** copiar `hero-pet.jpg` de `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site\src\assets_v2_staged\pet-care\`. *(Slot opcional `espaco-pet` não é necessário: estruturar as abas de universo pet, daycare e seletor usando `hero-pet.jpg` + ícones SVG vetoriais leves e blocos de cor amigáveis.)*
- **Arquitetura obrigatória (`arquitetura_moldes_v2.md` §4.6):**
  - Google Fonts: `Quicksand` (display arredondada/amigável) e `Plus Jakarta Sans`.
  - Paleta: `--cream: #fffbf6`, `--white: #ffffff`, `--ink: #2c3e50`, `--sage: #8fa98a`, `--terracota-soft: #d98c63`, `--sky: #a8d0e6`, raios `12–16px` e sombras suaves.
  - **Geometria exclusiva:** navbar acolhedora → herói luminoso com `hero-pet.jpg` e bolso de informação legível + 2 CTAs (Clínica / Banho & Tosa) → **abas de universo pet** (`Clínica Vet`, `Banho & Tosa`, `Daycare / Creche` com `role="tablist"` e painéis alternáveis) → **cards de planos de creche/pacotes** → **seletor rápido em cascata (Porte do pet → Serviço → Prévia WhatsApp em tempo real)** → depoimentos de tutores + FAQ + rodapé acolhedor.

## Requisitos Obrigatórios Comuns aos 3 Moldes
1. **Arquivos em cada pasta `<nicho>\`:** `index.html`, `styles.css`, `app.js`, `favicon.svg`, `site.webmanifest`, `robots.txt`, `sitemap.xml`, `README.md` (todos em **UTF-8 sem BOM**) + `assets\images\*.jpg`.
2. **Qualidade & Responsividade (`390×844` e desktop):**
   - HTML5 semântico (`skip-link`, ARIA em abas/modais/lightbox/drawer), `overflow-x: clip` em `html` e `body`, `@media (prefers-reduced-motion: reduce)`.
   - JS vanilla `'use strict'` + IIFE, zero erros no console, zero variáveis globais duplicadas, menu mobile drawer (`#menu-toggle` + `#mobile-drawer`) funcional em `390×844` sem cortar links nem sobrepor botões flutuantes ao rodapé/formulários.
   - Todas `<img>` com `alt` descritivo e `object-fit: cover`; `fetchpriority="high"` na hero e `loading="lazy"` nas demais.
3. **Contrato `EXEMPLO` intacto:** manter exatamente os literais padrões (`EXEMPLO`, `<span class="badge-exemplo">EXEMPLO</span>`, `5585900000000`, `(85) 90000-0000`, `https://exemplo.com.br`, `https://exemplo.com.br/agendar`, `Estética Automotiva Exemplo`, `Estúdio Exemplo`, `Boutique Pet Exemplo`) documentando novos campos em cada `README.md`.
4. **Proibições:** zero alterações em `src\templates\` (v1), `src\gerador\` ou CRM; zero menções a nomes de clientes reais; zero contatos externos.

## Critérios de Aceite e Autoverificação
1. Todos os arquivos nos 3 moldes existem em **UTF-8 sem BOM** (`BOM=False`), incluindo `README.md` e as 5 fotos `.jpg` copiadas nas subpastas `assets\images\`.
2. `node --check` passa com `exit 0` nos 3 `app.js`; parse JSON válido nos 3 `site.webmanifest` e em todos os blocos `<script type="application/ld+json">` de cada `index.html`.
3. Zero ocorrências de nomes de clientes reais nos 3 moldes; literais `EXEMPLO`, `5585900000000`, `(85) 90000-0000` e `https://exemplo.com.br` preservados.
4. `src\templates\` (v1) e `src\gerador\` permanecem intocados.
5. Ticket `TASK-013.md` atualizado para `Status: REVISAO_QA` com `## Resumo Técnico` (comandos reais de validação executados). Não marcar `CONCLUIDO`.

---

## Resumo Técnico

Lote B v2 implementado em `src\templates_v2\`, com os 8 arquivos obrigatórios por molde (todos em UTF-8 sem BOM) e as 5 fotos copiadas de `src\assets_v2_staged\`. Nenhum arquivo de `src\templates\` (v1), `src\gerador\` ou CRM foi alterado.

### Entregas
1. **`automotivo-ppf`** (`index.html`, `styles.css`, `app.js`, `favicon.svg`, `site.webmanifest`, `robots.txt`, `sitemap.xml`, `README.md` + `hero-automotivo.jpg`, `detalhamento-box.jpg`)
   - Barra de telemetria fixa com relógio `America/Fortaleza`, ocultando o 4º item em telas estreitas para não cortar texto.
   - Comparador PPF / Vitrificação / Polimento com `role="tablist"`, navegação por setas e painéis com inclusos, durabilidade e garantia.
   - Timeline do box com 5 etapas clicáveis e legenda sincronizada.
   - Orçamentador marca/modelo/porte/serviço que recalcula faixa e link `wa.me` em tempo real, mais depoimentos e FAQ técnico.
2. **`portfolio-studio`** (`index.html`, `styles.css`, `app.js`, `favicon.svg`, `site.webmanifest`, `robots.txt`, `sitemap.xml`, `README.md` + `hero-portfolio.jpg`, `lookbook-destaque.jpg`)
   - Capa editorial em `aspect-ratio: 16/9` (16/10 no mobile), respeitando a foto paisagem `1376×768` e o ajuste da TASK-011.
   - Galeria mosaico com filtros `Todos`, `Interiores`, `Curadoria` e `Autoral`, contador `aria-live` e ficha de projeto.
   - Lightbox com `role="dialog"`, `aria-modal="true"`, foco preso, restauração de foco, fechamento por botão/`Esc`/backdrop e navegação por setas.
   - Bloco de assinatura, consulta WhatsApp em tempo real e FAQ editorial.
3. **`pet-care`** (`index.html`, `styles.css`, `app.js`, `favicon.svg`, `site.webmanifest`, `robots.txt`, `sitemap.xml`, `README.md` + `hero-pet.jpg`)
   - Abas `role="tablist"` para Clínica Vet / Banho & Tosa / Daycare, com navegação por setas/Home/End.
   - Planos de daycare, depoimentos e FAQ sem depender da foto opcional `espaco-pet`.
   - Seletor em cascata porte → serviço → prévia da mensagem e link `wa.me` em tempo real.

### Validações executadas
- `node --check app.js` nos 3 moldes: **exit 0**.
- `JSON.parse` nos 3 `site.webmanifest` e em todos os blocos `application/ld+json`: **válidos**.
- Verificação de bytes iniciais: **UTF-8 sem BOM** em todos os arquivos de texto dos 3 moldes.
- Literais preservados: `EXEMPLO`, `badge-exemplo`, `5585900000000`, `(85) 90000-0000`, `https://exemplo.com.br`, `Estética Automotiva Exemplo`, `Estúdio Exemplo`, `Boutique Pet Exemplo`.
- Headless Chrome em `390×844`: `scrollWidth === clientWidth === 390` nos 3 (zero overflow horizontal); drawer abre com `aria-expanded="true"`, foco dentro do painel e `body { overflow: hidden }`; botão flutuante não sobrepõe o rodapé; lightbox do portfólio abre com foco interno e shell de 490 px dentro de 844 px.
- Interações: filtro `Autoral` retorna 2 projetos e contador "2 projetos"; abas do pet trocam de painel e o seletor atualiza a prévia/link do WhatsApp.
- Desktop 1280 px: sem overflow horizontal nos 3 moldes.

---

## Auditoria de QA
- **Auditor:** `qa_engineer` (`QA Engineer`)
- **Data:** 2026-12-03
- **Veredito:** **APROVADO**
- **Evidências executadas:**
  1. **Validação estática (`audit_task013.py`):** `TXT_COUNT=24` arquivos em UTF-8 sem BOM, `JPG_COUNT=5` fotos `.jpg` válidas, `node --check` OK nos 3 `app.js`, JSON/`ld+json` válidos, `ERRORS=0`, zero nomes de clientes reais (`Oss`/`Asttore`/`CIAA`), `aspect-ratio: 16/9` / `16/10` confirmado em `portfolio-studio`, `#0b0c10` em `automotivo-ppf` e `Quicksand` + `role="tablist"` em `pet-care`.
  2. **Auditoria em navegador (`openbot_browser` na porta temporária `8798`, encerrada ao final):**
     - `automotivo-ppf`: `imgs=2`, `badImgs=[]`, `overflow=false`, `tabCount=3`, `hasToggle=true`, `hasDrawer=true`.
     - `portfolio-studio`: `overflow=false`, `filterCount=4`, `hasToggle=true`, `hasDrawer=true` (imagens com `loading="lazy"` abaixo da dobra no carregamento inicial).
     - `pet-care`: `imgs=1`, `badImgs=[]`, `overflow=false`, `tabCount=3`, `hasToggle=true`, `hasDrawer=true`.
  3. **Integridade:** `src\templates\` (v1), `src\gerador\`, Lote A de `src\templates_v2\` e CRM compartilhado intactos; porta `8765` e aba do WhatsApp Business não tocadas.
