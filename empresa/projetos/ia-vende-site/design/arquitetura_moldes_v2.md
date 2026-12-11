# Arquitetura v2 dos 6 Moldes Distintos — `ia-vende-site`

**Projeto:** `ia-vende-site`  
**Ticket:** `TASK-011` — Design System e Arquitetura v2 dos 6 Moldes Distintos  
**Setor:** `design` (auditoria: `qualidade`)  
**Responsável:** `ui_ux_designer`  
**Versão:** 2.0  
**Data:** 2026-12-03  
**Arquivo:** `design/arquitetura_moldes_v2.md` (UTF-8 sem BOM)  
**Referências obrigatórias:** `design/padrao_previas_por_nicho.md`, `sites/oss-barbeiros/` (código-fonte local), `src/gerador/gerar_previa.ps1`, `docs/checklist_qa_previas.md`

---

## 1. Visão geral e objetivo

Após a v1 (3 moldes com esqueleto repetido: hero, seções, cards e SVGs de ~1 KB mudando só a paleta), o Fundador aprovou a base técnica e pediu **6 moldes v2 com arquiteturas genuinamente distintas**, mapeados aos 6 perfis estéticos reais dos 40 leads do CRM compartilhado:

| Molde | Inspiração | Perfil / Leads |
| :--- | :--- | :--- |
| `barbearia-premium` | Oss Barbeiros | Barbearias premium (10) |
| `gastronomia-cafe` | Asttore Forneria | Cafeterias, confeitarias, restaurantes/eventos (6+) |
| `saude-performance` | CIAA | Odontologia, fisioterapia, osteopatia, pilates, bem-estar/recovery (11+) |
| `automotivo-ppf` | — (novo, dark técnico/telemetria) | PPF, vitrificação, detailing (5) |
| `portfolio-studio` | — (novo, lookbook/revista editorial) | Arquitetura, beleza/visagismo, óticas (4) |
| `pet-care` | — (novo, boutique pet/vet luminosa) | Clínicas vet, banho/tosa, daycare (3) |

**Regra de ouro da diferenciação:** proibido repetir o mesmo esqueleto entre moldes. Cada molde tem **herói de formato único, ordem de seções exclusiva e componente-chave próprio** (matriz na Seção 3). Nenhum molde reutiliza a sequência hero → tabela → clube → unidades → avaliações da Oss Barbeiros.

**Entregável desta tarefa:** especificação arquitetural acionável para a `Fábrica de Landing Pages` e o `Dev Fullstack`. **Não** escrever código HTML/CSS/JS final de produção. Não alterar `src\templates\`, não alterar o CRM compartilhado, não enviar mensagens externas.

---

## 2. Regras globais e stack (válidas para todos os 6 moldes)

### 2.1 Stack e empacotamento
- HTML5 semântico + CSS3 modular (`styles.css`) + JavaScript vanilla (`app.js`, `'use strict'` + IIFE). Sem build steps nem dependências pesadas.
- Pacote `<slug>.zip` com `index.html` na raiz, `styles.css`, `app.js`, `favicon.svg`, `site.webmanifest`, `robots.txt`, `sitemap.xml` e `assets/images/`. Sem `README.md` no pacote (removido pelo gerador).
- `index.html` com SEO, Open Graph, JSON-LD (`LocalBusiness` / tipo específico do nicho, endereço e horários reais), `skip-link`, ARIA.
- `overflow-x: clip` em `html` e `body`; mobile-first; `@media (prefers-reduced-motion: reduce)` desativa animações e transições.

### 2.2 Componentes obrigatórios de alta conversão (presentes em todos os moldes, com arranjo diferente por molde)
1. Topbar + Navbar sticky + menu mobile drawer (`#menu-toggle` + drawer acessível), sem cortes em `390×844` e sem sobrepor botões flutuantes ao rodapé/formulário.
2. Herói com proposta de valor local (bairro/Fortaleza), prova social imediata (★ + avaliações Google) e dois CTAs diretos.
3. Seção de serviços / catálogo interativo (abas ou filtros funcionais por categoria com ação direta ao agendador/WhatsApp).
4. Bloco de diferenciais / planos / unidades (endereço, horários exatos, status aberto/fechado em `America/Fortaleza` quando aplicável, links Maps e canais oficiais).
5. Provas sociais reais (trechos fiéis de elogios públicos do Google Maps).
6. Agendador / orçamentador rápido por chips + WhatsApp pré-preenchido (`https://wa.me/5585...?text=...` com 1 clique).
7. FAQ em acordeão + rodapé completo com todos os canais reais.

### 2.3 Contraste de dados EXEMPLO (contrato do gerador)
Todos os dados fictícios visíveis no HTML devem manter o padrão do `gerar_previa.ps1`:
- `EXEMPLO` (marcador `<span class="badge-exemplo">EXEMPLO</span>` e variantes)
- `5585900000000` (WhatsApp E.164 de exemplo)
- `(85) 90000-0000` (telefone formatado de exemplo)
- `https://exemplo.com.br` e `https://exemplo.com.br/agendar` (site de exemplo)
- `Fortaleza - CE` / `Fortaleza • CE` / `Fortaleza` (cidade de exemplo)
- Nenhum resíduo `EXEMPLO`, `5585900000000`, `(85) 90000-0000` ou `exemplo.com.br` pode permanecer no pacote gerado (validação do script). Nenhum placeholder `{{...}}` permitido.

### 2.4 Campos obrigatórios do JSON de config (`gerar_previa.ps1`)
Obrigatórios: `nome`, `bairro`, `cidade`, `uf`, `endereco`, `whatsapp_e164` (12–15 dígitos), `telefone_formatado`, `site_url` (http/https), `nota_google` (0–5), `qtd_avaliacoes` (inteiro), `horario_semana`.  
Opcionais: `horario_sabado`, `horario_domingo`, `endereco_completo`, `descricao`, `brand_mark`, `short_name`, `registro_profissional`, `link_agendamento_externo`, `link_maps`.  
Cada molde v2 declara abaixo os **novos campos por nicho** que o gerador deverá suportar.

---

## 3. Matriz de diferenciação estrutural (comprovada)

| Componente | barbearia-premium | gastronomia-cafe | saude-performance | automotivo-ppf | portfolio-studio | pet-care |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Formato do herói | Split urbano + mosaico bento | Full-bleed atmosférico | Editorial com `hero-stagger` | Estúdio obsidian + telemetria | Revista/lookbook tipográfico | Luminoso com abas de universo |
| Divisor entre seções | Listra barber-pole monocromática | — (transição suave de faixas) | — (seções assimétricas) | Barra de telemetria fixa | Linha editorial fina | Faixa creme com ícone de pata |
| Seção central | Tabela de parede com rail de abas | Cardápio visual filtrável | Seções assimétricas `[data-reveal]` | Comparador de pacotes lado a lado | Mosaico filtrável + lightbox | Abas universo pet + cards de planos |
| Componente exclusivo | Clube por assinatura (stark black) + status ao vivo | Faixa editorial processo artesanal + adega/eventos | Métricas animadas `[data-count]` + parallax | Orçamentador técnico por veículo | Lightbox interativo | Seletor porte → serviço → WhatsApp |
| Rodapé | Stark black com dados das unidades | Institucional com horários de funcionamento | Clínico com credenciais | Técnico com garantias de pacote | Editorial com coluna de assinatura | Acolhedor com links de universos |

Com isso, os 6 moldes têm **silhuetas, ritmos de página e estruturas HTML realmente diferentes entre si** — nenhum esqueleto é reutilizado.

---

## 4. Especificação por molde

### 4.1 Molde 1 — `barbearia-premium` (evolução Oss Barbeiros)

#### 4.1.1 Direção visual, Google Fonts e tokens CSS
- **Clima:** contraste urbano forte, superfícies alternadas cimento `#f3f3f0` / branco / carbono `#141417`, tipografia display marcada. Divisor listrado barber-pole (preto/branco) entre seções.
- **Google Fonts:** `Oswald` (wght 600;700, display), `Space Grotesk` (400;500;600;700, corpo), `JetBrains Mono` (500;600, mono/dados).
- **Tokens `:root` (exemplo de especificação):**
  - `--ink: #09090b; --cement: #f3f3f0; --cement-deep: #e4e4df; --white: #ffffff; --black: #09090b; --carbon: #141417`
  - `--muted: #52525b; --muted-light: #a1a1aa; --line: rgba(9,9,11,0.14); --line-dark: rgba(255,255,255,0.16)`
  - `--open-green: #16a34a; --accent-gold: #b08d3e (sóbrio, apenas em Clube)`
  - `--font-display: "Oswald", "Impact", "Arial Narrow", sans-serif; --font-sans: "Space Grotesk", system-ui, sans-serif; --font-mono: "JetBrains Mono", ui-monospace, monospace`
  - `--ease-snap: cubic-bezier(0.2, 0.8, 0.2, 1); --container: min(100% - clamp(2rem, 6vw, 5rem), 78rem)`
  - Textura CSS: grade de cimento sutil (`repeating-linear-grid` 48px) em seções cement-grid-bg.
- **Bordas/raios/sombras:** raios `3–4px` (precisão retangular), sombras deslocadas `5px 5px 0` (estilo carimbo) em cards, bordas `1.5px`.

#### 4.1.2 Geometria de layout exclusiva
- Herói: **split urbano** (texto à esquerda, mosaico bento de 3 fotos reais à direita) com stat line de 3 colunas (★, avaliações, ano).
- Ordem de seções: topbar → navbar sticky → herói split + bento → listra barber-pole → **tabela de parede de serviços** (rail de abas fixa à esquerda, ledger de linhas à direita) → **Clube Oss por assinatura** (stark black, cards VIP, 1 invertido) → **unidades com status ao vivo** (dossiês com live-dot em America/Fortaleza) → avaliações Google → agendador rápido por chips → FAQ acordeão → rodapé stark black.
- Densidade: alta (tabela densa de serviços, múltiplas unidades, clube com planos).

#### 4.1.3 Assinatura interativa, motion e acessibilidade
- JS vanilla: barra de progresso de leitura (requestAnimationFrame), drawer móvel acessível (`aria-expanded`, foco, Esc), filtro de serviços por categoria com `aria-live="polite"`, status ao vivo das unidades calculado em `America/Fortaleza`, agendador por chips com prévia da mensagem WhatsApp em tempo real, modal de reserva (abre/fecha por botão e Esc), FAQ acordeão exclusivo.
- Acessibilidade: `skip-link`, ARIA nos tabs do rail (`role="tablist"`), foco visível em `:focus-visible`, drawer não corta itens em `390×844`, botões flutuantes não sobrepõem rodapé/formulários.
- `@media (prefers-reduced-motion: reduce)`: sem scroll suave, sem transições nos botões/cards.

#### 4.1.4 Mapa de fotos editoriais locais (`assets/images/`)
| Foto | Enquadramento | Especificação |
| :--- | :--- | :--- |
| `hero-barbearia.jpg` | Split herói (lado direito do bento, tall) | Garantida em `src\assets_v2_staged\`. `aspect-ratio: 16/9`, `object-fit: cover`, `object-position: center 20%`, borda preta 1.5px, sombra deslocada |
| `corte-barba.jpg` | Card do bento (compacto) e galeria de serviços | Garantida em `src\assets_v2_staged\`. `aspect-ratio: 4/3` (P&B editorial), `object-fit: cover`, tag sobreposta legível (fundo rgba preto 0.88, mono 0.63rem) |
| `salao-ambiente.jpg` | Clube e unidades | **Opcional** (slot atingiu cota temporária do gerador). Não depender desta foto: fechar a seção de unidade/ambiente com grid cimento + tipografia/mapa/dados. Se disponível, `aspect-ratio: 4/3`, `object-fit: cover`. |
- Todas com `alt` descritivo, `loading="lazy"` exceto a do herói (`fetchpriority="high"`), vinheta sutil apenas quando texto sobreposto.
- Nenhuma foto real de cliente (ex.: `oss-barbeiros`) deve ser usada nos moldes genéricos.

#### 4.1.5 Contrato de dados EXEMPLO para `gerar_previa.ps1`
- Herda todos os campos obrigatórios do gerador.
- **Novos campos por nicho:** `planos_clube` (array: nome, preco, recorrencia, descricao, link), `unidades` (array: nome, endereco, bairro, whatsapp, horario_semana, horario_sabado, status_ao_vivo, maps_link), `servicos` (array: codigo, categoria, nome, badge, descricao — substitui lista hardcoded), `marca_clube` (ex.: `OSS-CLUB`), `rede_outras_unidades` (texto).
- **Placeholders de molde a substituir:** `EXEMPLO`, `5585900000000`, `(85) 90000-0000`, `https://exemplo.com.br`, `https://exemplo.com.br/agendar`, `OSS-CLUB // 01/02/03`, `Registro Exemplo 0000` (se houver).
- **JSON EXEMPLO:** usar `nome: "Barbearia Exemplo"`, `whatsapp_e164: "5585900000000"`, `telefone_formatado: "(85) 90000-0000"`, `site_url: "https://exemplo.com.br"`, `nota_google: "4,9"`, `qtd_avaliacoes: "320"`.

---

### 4.2 Molde 2 — `gastronomia-cafe` (inspirado Asttore Forneria)

#### 4.2.1 Direção visual, Google Fonts e tokens CSS
- **Clima:** acolhedor e apetitoso, fotografia full-bleed atmosférica, tons de creme, terracota, marrom café, verde sálvia. Muito respiro, leveza editorial.
- **Google Fonts:** `Cormorant Garamond` (itálico, display editorial), `Plus Jakarta Sans` (corpo).
- **Tokens `:root`:**
  - `--ink: #3e2f23; --paper: #fbf8f4; --cream: #fff7ee; --terracotta: #c96a3a; --coffee: #6f4e37; --sage: #8a9a83; --white: #ffffff; --line: rgba(62,47,35,0.10)`
  - `--font-display: "Cormorant Garamond", ui-serif, Georgia, serif; --font-sans: "Plus Jakarta Sans", system-ui, sans-serif`
  - `--ease-soft: cubic-bezier(0.4, 0, 0.2, 1)`
- **Bordas/raios/sombras:** raios macios `8–12px`, sombras suaves e difusas, sem sombras deslocadas duras.

#### 4.2.2 Geometria de layout exclusiva
- Herói: **full-bleed fotográfico atmosférico** com overline itálico grande, headline em serif e dois CTAs sobrepostos com vinheta de leitura.
- Ordem de seções: navbar (transparente que opaca no scroll) → herói full-bleed → **faixa editorial de processo artesanal/ingredientes** (etapas em linha horizontal com fotos pequenas) → **cardápio visual filtrável** por categorias (abas/tags, cards com foto, preço, tag de destaque) → bloco de **encomendas e eventos** (adesão por data) → adega/eventos (se aplicável) → avaliações → agendador/WhatsApp pré-preenchido → FAQ → rodapé.
- Densidade: média-baixa, foco em fotografia e leitura.

#### 4.2.3 Assinatura interativa, motion e acessibilidade
- JS vanilla: filtro de cardápio por categoria com animação de entrada dos cards, prévia de mensagem do WhatsApp por item (prato + observação), modal de reserva de evento/mesa, FAQ acordeão, drawer acessível.
- Acessibilidade: textos sobrepostos no herói com contraste verificado (sombra/vinheta), `skip-link`, foco visível, `390×844` sem overflow horizontal, botões flutuantes acima do rodapé.
- `@media (prefers-reduced-motion: reduce)`: entrada dos cards sem animação.

#### 4.2.4 Mapa de fotos editoriais locais (`assets/images/`)
| Foto | Enquadramento | Especificação |
| :--- | :--- | :--- |
| `hero-gastronomia.jpg` | Herói full-bleed | Garantida em `src\assets_v2_staged\`. `aspect-ratio: 16/9`, `object-fit: cover`, vinheta inferior para sobrepor texto legível |
| `preparo-artesanal.jpg` | Faixa editorial de processo | Garantida em `src\assets_v2_staged\`. `aspect-ratio: 16/9`, `object-fit: cover`, pequenos recortes em linha |
| `ambiente-salao.jpg` | Cardápio e rodapé | **Opcional** (slot atingiu cota temporária do gerador). Fechar seção de salão/eventos com tipografia/cards e as 2 fotos garantidas. Se disponível, `aspect-ratio: 4/3`, `object-fit: cover`, luz quente, sem texto sobreposto crítico |

#### 4.2.5 Contrato de dados EXEMPLO para `gerar_previa.ps1`
- Herda campos obrigatórios do gerador.
- **Novos campos por nicho:** `tipo_estabelecimento` (cafeteria/confeitaria/restaurante/eventos), `categorias_cardapio` (array: slug, nome), `itens_cardapio` (array: nome, descricao, preco, tags[], foto, destaque bool), `processo_artesanal` (array: etapa, titulo, descricao, foto), `eventos` (array: nome, data, descricao, link), `destaques_google` (array: prato, trecho da avaliação).
- **Placeholders:** `EXEMPLO`, `5585900000000`, `(85) 90000-0000`, `https://exemplo.com.br`, `https://exemplo.com.br/agendar`, `Café & Padaria Exemplo`, `Av. Exemplo, 250`.
- **JSON EXEMPLO:** `nome: "Café & Padaria Exemplo"`, `whatsapp_e164: "5585900000000"`, `site_url: "https://exemplo.com.br"`, `nota_google: "4,8"`, `qtd_avaliacoes: "215"`, `horario_domingo: "08h às 13h"` (exige domingo neste nicho).

---

### 4.3 Molde 3 — `saude-performance` (inspirado CIAA)

#### 4.3.1 Direção visual, Google Fonts e tokens CSS
- **Clima:** autoridade clínica, papel quente, muito respiro, narrativa editorial em seções assimétricas.
- **Cores:** papel quente `#f8f6f1`, areia `#eee7df`, grafite `#161513`, ferrugem/laranja `#ff955d` / `#9b3e18` (acentos).
- **Google Fonts:** `Barlow Condensed` (display), `Manrope` (corpo).
- **Tokens `:root`:**
  - `--ink: #161513; --paper-warm: #f8f6f1; --sand: #eee7df; --graphite: #161513; --rust: #ff955d; --rust-dark: #9b3e18; --white: #ffffff; --line: rgba(22,21,19,0.08)`
  - `--font-display: "Barlow Condensed", ui-sans-serif, sans-serif; --font-sans: "Manrope", system-ui, sans-serif`
- **Bordas/raios/sombras:** raios `4–6px`, linhas finas, sombras quase ausentes (clima leve).

#### 4.3.2 Geometria de layout exclusiva
- Herói: **editorial com `hero-stagger`** (entrada coreografada: stamp → headline → lead → CTAs em sequência escalonada) com `[data-reveal="up"|"image"]`.
- Ordem de seções: navbar slim → herói stagger → **métricas animadas** `[data-count]` (contadores ao entrar no viewport) → **seções assimétricas** (imagem/texto alternando esquerda/direita, `[data-reveal="image"]` nas fotos) → **faixa de especialidades/qualificador** (credenciais, registro profissional) → protocolos de cuidado → agendamento → FAQ → rodapé clínico.
- Densidade: média, ritmo de leitura editorial com parallax suave nas fotos de fundo.

#### 4.3.3 Assinatura interativa, motion e acessibilidade
- JS vanilla: `hero-stagger` (Intersection Observer com delays escalonados), contadores animados `[data-count]`, reveal de seções `[data-reveal="up"|"image"]` no scroll, parallax suave (requestAnimationFrame, desativado em reduced-motion), agendador por chips, FAQ acordeão, drawer acessível.
- Acessibilidade: animações respeitam `prefers-reduced-motion`, contadores têm versão estática, `skip-link`, foco visível, `390×844` sem sobreposição de botões flutuantes.
- `@media (prefers-reduced-motion: reduce)`: stagger parado, reveal permanente, parallax desligado, scroll suave desativado.

#### 4.3.4 Mapa de fotos editoriais locais (`assets/images/`)
| Foto | Enquadramento | Especificação |
| :--- | :--- | :--- |
| `hero-saude.jpg` | Herói editorial | Garantida em `src\assets_v2_staged\`. `aspect-ratio: 16/9`, `object-fit: cover`, sobreposição de texto com fundo suave para legibilidade |
| `protocolo-cuidado.jpg` | Seções assimétricas | Garantida em `src\assets_v2_staged\`. `aspect-ratio: 4/3`, `object-fit: cover`, imagem ao lado do texto alternado |
| `estrutura-espaco.jpg` | Especialidades/qualificador | Garantida em `src\assets_v2_staged\`. `aspect-ratio: 4/3`, `object-fit: cover`, ambiente limpo e clínico |

#### 4.3.5 Contrato de dados EXEMPLO para `gerar_previa.ps1`
- Herda campos obrigatórios do gerador.
- **Novos campos por nicho:** `especialidades` (array: nome, descricao, qualificador), `metricas` (array: label, valor animado `[data-count]`), `protocolo_cuidado` (array: passo, titulo, descricao, foto), `equipe` (array: nome, cargo, registro_profissional, foto), `registro_profissional` (texto exibido na faixa de qualificador).
- **Placeholders:** `EXEMPLO`, `5585900000000`, `(85) 90000-0000`, `https://exemplo.com.br`, `https://exemplo.com.br/agendar`, `Clínica & Estética Exemplo`, `Registro Exemplo 0000`.
- **JSON EXEMPLO:** `nome: "Clínica & Estética Exemplo"`, `whatsapp_e164: "5585900000000"`, `site_url: "https://exemplo.com.br"`, `nota_google: "5,0"`, `qtd_avaliacoes: "180"`, `registro_profissional: "Registro profissional sob consulta"`.

---

### 4.4 Molde 4 — `automotivo-ppf` (estética automotiva dark técnico/telemetria)

#### 4.4.1 Direção visual, Google Fonts e tokens CSS
- **Clima:** dark técnico, estúdio obsidian, telemetria, precisão. PPF, vitrificação, detailing.
- **Cores:** obsidian `#0b0c10`, grafite `#14141a`, azul petróleo `#0f3d52`, acento tech-ciano `#00e5ff` ou branco puro para textos. Superfície única escura com contraste alto.
- **Google Fonts:** `JetBrains Mono` (display/técnico, dados), `Plus Jakarta Sans` (corpo).
- **Tokens `:root`:**
  - `--ink: #e8eaed; --obsidian: #0b0c10; --graphite: #14141a; --petroleum: #0f3d52; --tech-cyan: #00e5ff; --white: #ffffff; --muted: #8b93a1; --line: rgba(255,255,255,0.10)`
  - `--font-display: "JetBrains Mono", ui-monospace, monospace; --font-sans: "Plus Jakarta Sans", system-ui, sans-serif`
  - `--ease-tech: cubic-bezier(0.16, 1, 0.3, 1)`
- **Bordas/raios/sombras:** raios `4px` (precisão técnica), bordas `1px` sutis, sombras internas em painéis (efeito tela/telemetria).

#### 4.4.2 Geometria de layout exclusiva
- Herói: **estúdio obsidian** com foto de veículo em destaque e barra de **telemetria/serviço técnico** fixa (métricas ao vivo: tipo de pintura, proteção aplicada, durabilidade).
- Ordem de seções: barra de telemetria fixa no topo → herói estúdio → **comparador de pacotes** (PPF / Vitrificação / Polimento Técnico lado a lado, tabela técnica com inclusos) → **timeline/etapas do box** (1 carro por vez, etapas com duração) → **orçamentador técnico por veículo** (marca/modelo/ano/placa → previsão de serviço) → agendamento → FAQ técnico → rodapé com garantias.
- Densidade: alta técnica (tabelas, telemetria, orçamentador).

#### 4.4.3 Assinatura interativa, motion e acessibilidade
- JS vanilla: barra de telemetria com valores simulados atualizados, comparador de pacotes (seleção destaca inclusos), timeline do box com setas de etapa, orçamentador por veículo com prévia de mensagem WhatsApp pré-preenchida (veículo + serviço), modal de reserva, drawer acessível.
- Acessibilidade: contraste mínimo 4.5:1 em superfícies escuras, `skip-link`, foco visível, `390×844` (telemetria não sobrepõe conteúdo), botões flutuantes acima do rodapé.
- `@media (prefers-reduced-motion: reduce)`: telemetria sem animação, transições desligadas.

#### 4.4.4 Mapa de fotos editoriais locais (`assets/images/`)
| Foto | Enquadramento | Especificação |
| :--- | :--- | :--- |
| `hero-automotivo.jpg` | Herói estúdio | Garantida em `src\assets_v2_staged\`. `aspect-ratio: 16/9`, `object-fit: cover`, iluminação de estúdio, vinheta lateral para texto |
| `detalhamento-box.jpg` | Timeline do box | Garantida em `src\assets_v2_staged\`. `aspect-ratio: 4/3`, `object-fit: cover`, close-up de detalhe da pintura/PPF |

#### 4.4.5 Contrato de dados EXEMPLO para `gerar_previa.ps1`
- Herda campos obrigatórios do gerador.
- **Novos campos por nicho:** `pacotes` (array: nome, tipo PPF/Vitrificação/Polimento, preco_estimado, duracao, inclusos[], veiculos_recomendados), `etapas_box` (array: passo, titulo, descricao, tempo_minutos), `veiculos_atendidos` (array: exemplos de marcas/modelos), `telemetria` (array: label, valor, unidade), `orcamento_campos` (marca, modelo, ano, placa, servico_padrao).
- **Placeholders:** `EXEMPLO`, `5585900000000`, `(85) 90000-0000`, `https://exemplo.com.br`, `https://exemplo.com.br/agendar`, `Estética Automotiva Exemplo`, `Rua Exemplo, 400`.
- **JSON EXEMPLO:** `nome: "Estética Automotiva Exemplo"`, `whatsapp_e164: "5585900000000"`, `site_url: "https://exemplo.com.br"`, `nota_google: "4,9"`, `qtd_avaliacoes: "240"`.

---

### 4.5 Molde 5 — `portfolio-studio` (lookbook/revista editorial)

#### 4.5.1 Direção visual, Google Fonts e tokens CSS
- **Clima:** revista editorial, lookbook, fotografia de destaque, muito espaço branco/off-white.
- **Cores:** off-white `#fafaf9`, preto editorial `#0a0a0a`, cinza `#6b7280`, acento editorial (terracota queimada ou azul-marinho).
- **Google Fonts:** `Playfair Display` (display editorial, itálico opcional) ou `Cormorant Garamond`; `Inter` ou `Manrope` (corpo).
- **Tokens `:root`:**
  - `--ink: #0a0a0a; --paper: #fafaf9; --white: #ffffff; --gray: #6b7280; --line: rgba(10,10,10,0.06); --accent: #8d4f3a`
  - `--font-display: "Playfair Display", ui-serif, Georgia, serif; --font-sans: "Inter", system-ui, sans-serif`
  - `--ease-editorial: cubic-bezier(0.25, 0.1, 0.25, 1)`
- **Bordas/raios/sombras:** raios `0–4px` (estilo revista, fotos com borda fina ou sem borda), linhas divisórias finas.

#### 4.5.2 Geometria de layout exclusiva
- Herói: **revista/lookbook** com tipografia editorial grande (headline em serif sobre foto de capa), número da edição/tema, CTA de consulta.
- Ordem de seções: navbar minimal → herói lookbook → **galeria/mosaico filtrável** (tags de categoria, grid responsivo) → **modal lightbox interativo** (ampliação com navegação setas/teclado) → bloco de **assinatura/especialidade visual** (quem assina o projeto) → serviços/especialidades → consulta por WhatsApp → rodapé editorial.
- Densidade: média, foco visual nas imagens.

#### 4.5.3 Assinatura interativa, motion e acessibilidade
- JS vanilla: filtro da galeria por tag com reordenação suave, lightbox modal (abre por clique na foto, fecha por botão/Esc/clique fora, navegação com setas do teclado), contador de itens filtrados, WhatsApp pré-preenchido por projeto, drawer acessível.
- Acessibilidade: lightbox com `role="dialog"`, `aria-modal`, foco preso no modal, alt descritivo em todas as fotos, `skip-link`, `390×844` (mosaico empilhado sem overflow, lightbox centralizado sem sobrepor rodapé).
- `@media (prefers-reduced-motion: reduce)`: reordenação instantânea, lightbox sem animação de abertura.

#### 4.5.4 Mapa de fotos editoriais locais (`assets/images/`)
| Foto | Enquadramento | Especificação |
| :--- | :--- | :--- |
| `hero-portfolio.jpg` | Herói lookbook (foto de capa) | Garantida em `src\assets_v2_staged\`. `aspect-ratio: 3/4` (portrait editorial), `object-fit: cover`, texto sobreposto com contraste verificado |
| `lookbook-destaque.jpg` | Item em destaque da galeria | Garantida em `src\assets_v2_staged\`. `aspect-ratio: 1/1` ou `4/5`, `object-fit: cover`, hover revela categoria e nome do projeto |

#### 4.5.5 Contrato de dados EXEMPLO para `gerar_previa.ps1`
- Herda campos obrigatórios do gerador.
- **Novos campos por nicho:** `especialidade_assinatura` (texto da assinatura visual), `categorias_projeto` (array: slug, nome), `projetos` (array: titulo, categoria, cliente, ano, foto_capa, descricao), `lookbook_destaque` (foto, legenda), `consulta_whatsapp_texto` (pré-preenchido).
- **Placeholders:** `EXEMPLO`, `5585900000000`, `(85) 90000-0000`, `https://exemplo.com.br`, `https://exemplo.com.br/agendar`, `Estúdio Exemplo`, `Cliente Exemplo` (substituído por "Cliente" na higienização).
- **JSON EXEMPLO:** `nome: "Estúdio Exemplo"`, `whatsapp_e164: "5585900000000"`, `site_url: "https://exemplo.com.br"`, `nota_google: "5,0"`, `qtd_avaliacoes: "150"`.

---

### 4.6 Molde 6 — `pet-care` (boutique pet/vet luminosa)

#### 4.6.1 Direção visual, Google Fonts e tokens CSS
- **Clima:** luminoso, acolhedor, confiança veterinária, tons creme, verde sálvia, terracota suave, azul céu.
- **Cores:** creme `#fffbf6`, verde sálvia `#8fa98a`, terracota suave `#d98c63`, azul céu `#a8d0e6`, tinta `#2c3e50`.
- **Google Fonts:** `Quicksand` (display arredondada/amigável) ou `Nunito`; `Plus Jakarta Sans` (corpo).
- **Tokens `:root`:**
  - `--ink: #2c3e50; --cream: #fffbf6; --sage: #8fa98a; --terracota-soft: #d98c63; --sky: #a8d0e6; --white: #ffffff; --line: rgba(44,62,80,0.08)`
  - `--font-display: "Quicksand", ui-sans-serif, sans-serif; --font-sans: "Plus Jakarta Sans", system-ui, sans-serif`
  - `--ease-soft: cubic-bezier(0.4, 0, 0.2, 1)`
- **Bordas/raios/sombras:** raios grandes `12–16px` (arredondado, amigável), sombras suaves, ícones de pata como marca d'água sutil.

#### 4.6.2 Geometria de layout exclusiva
- Herói: **acolhedor e luminoso** (foto de pet no ambiente, texto com bolso de informação, dois CTAs: clínica e banho/tosa).
- Ordem de seções: navbar → herói luminoso → **abas de universo pet** (Clínica / Banho & Tosa / Daycare ou Creche, conteúdo trocável) → **cards de planos de creche/pacotes** (preço, período, inclusos) → **seletor rápido por porte/serviço** (porte → serviço → mensagem WhatsApp pré-preenchida) → depoimentos de tutores → FAQ → rodapé acolhedor.
- Densidade: média-baixa, foco em conversão rápida por WhatsApp.

#### 4.6.3 Assinatura interativa, motion e acessibilidade
- JS vanilla: abas de universo pet (`role="tablist"`), seletor em cascata (porte → serviço → texto da mensagem WhatsApp atualizado em tempo real), prévia de mensagem e URL `https://wa.me/...`, modal de agendamento, FAQ acordeão, drawer acessível.
- Acessibilidade: ícones com rótulos textuais (não dependem só da pata), contraste de texto sobre creme verificado, `skip-link`, foco visível, `390×844` (abas empilhadas em mobile, seletor não sobrepõe rodapé), botões flutuantes acima do rodapé/formulário.
- `@media (prefers-reduced-motion: reduce)`: troca de abas sem animação.

#### 4.6.4 Mapa de fotos editoriais locais (`assets/images/`)
| Foto | Enquadramento | Especificação |
| :--- | :--- | :--- |
| `hero-pet.jpg` | Herói luminoso | Garantida em `src\assets_v2_staged\`. `aspect-ratio: 16/9`, `object-fit: cover`, pet no ambiente, texto com fundo semi-opaco para legibilidade |
| `espaco-pet.jpg` | Abas de universo e cards | **Opcional** (slot atingiu cota temporária do gerador). Estruturar abas de universo pet, daycare e seletor com a foto hero garantida + ícones SVG vetoriais leves e blocos de cor. Se disponível, `aspect-ratio: 4/3`, `object-fit: cover`, ambiente limpo e acolhedor, sem texto sobreposto crítico |

#### 4.6.5 Contrato de dados EXEMPLO para `gerar_previa.ps1`
- Herda campos obrigatórios do gerador.
- **Novos campos por nicho:** `universos` (array: slug, nome, descricao, icone, cor), `planos_creche` (array: nome, preco, periodo, inclusos[]), `porte_opcoes` (array: pequeno, medio, grande, gigante), `servicos_pet` (array: banho, tosa, consulta, daycare), `seletor_whatsapp_texto` (modelo de mensagem por porte/serviço).
- **Placeholders:** `EXEMPLO`, `5585900000000`, `(85) 90000-0000`, `https://exemplo.com.br`, `https://exemplo.com.br/agendar`, `Boutique Pet Exemplo`, `Av. Exemplo, 250`.
- **JSON EXEMPLO:** `nome: "Boutique Pet Exemplo"`, `whatsapp_e164: "5585900000000"`, `site_url: "https://exemplo.com.br"`, `nota_google: "4,8"`, `qtd_avaliacoes: "130"`.

---

## 5. Especificação de enquadramento das fotos editoriais (aplica a todos)

- Formatos: WebP preferencial, JPEG como fallback; nomes exatamente como listados acima em `assets/images/` (arquivos garantidos em `src\assets_v2_staged\`).
- `object-fit: cover` obrigatório em todas; `aspect-ratio` por foto conforme mapa de cada molde.
- Contraste: quando houver texto sobreposto à foto, usar vinheta/gradiente ou fundo semi-opaco atrás do texto; verificar WCAG AA (≥4.5:1) em `390×844`.
- `alt` descritivo em 100% das ``; `loading="lazy"` exceto a foto do herói (`fetchpriority="high"`).
- Dimensões coerentes com o enquadramento especificado; 12 fotos garantidas em `src\assets_v2_staged\` substituem os SVGs da v1. Slots opcionais por cota temporária (`salao-ambiente`, `ambiente-salao`, `espaco-pet`) não bloqueiam o molde.
- Nenhuma foto real de cliente (ex.: `oss-barbeiros`) deve ser usada nos moldes genéricos.

---

## 6. Critérios de aceite desta especificação

1. Arquivo `arquitetura_moldes_v2.md` existe em UTF-8 sem BOM.
2. Cobre os 6 moldes distintos com todos os 5 blocos obrigatórios cada (tokens/fontes, geometria exclusiva, interatividade/motion + responsividade `390×844`, mapa de fotos locais, contrato de dados EXEMPLO).
3. Comprovada diferenciação estrutural real (matriz da Seção 3): nenhum molde repete o esqueleto de outro.
4. Contrato de dados compatível com `gerar_previa.ps1` (campos obrigatórios herdados + novos campos por nicho + literais EXEMPLO).
5. Ticket `TASK-011.md` atualizado para `Status: REVISAO_QA` com `## Resumo Técnico`.

---

## Resumo Técnico (para `TASK-011.md`)

TASK-011 concluída na camada de especificação. Criado `design/arquitetura_moldes_v2.md` (UTF-8 sem BOM) definindo 6 moldes v2 com arquiteturas genuinamente distintas, alinhados aos 40 leads reais e 6 perfis estéticos do CRM:

1. `barbearia-premium` — split urbano + mosaico bento, tabela de parede de serviços com rail de abas, Clube por assinatura stark black, unidades com status ao vivo em America/Fortaleza; fontes Oswald/Space Grotesk/JetBrains Mono; paleta cimento/branco/carbono #141417 com listra barber-pole.
2. `gastronomia-cafe` — herói full-bleed atmosférico, faixa editorial de processo artesanal, cardápio visual filtrável com fotos/tags, bloco de encomendas/eventos; fontes Cormorant Garamond/Plus Jakarta Sans; paleta creme/terracota/marrom café/verde sálvia.
3. `saude-performance` — herói editorial com `hero-stagger`, métricas animadas `[data-count]`, seções assimétricas `[data-reveal]`, parallax suave, faixa de especialidades/qualificador; fontes Barlow Condensed/Manrope; paleta papel quente #f8f6f1/areia #eee7df/grafite #161513/ferrugem #ff955d.
4. `automotivo-ppf` — estúdio obsidian #0b0c10 + barra de telemetria/serviço técnico, comparador de pacotes PPF/Vitrificação/Polimento lado a lado, timeline do box (1 carro por vez), orçamentador técnico por veículo; fontes JetBrains Mono/Plus Jakarta Sans; paleta dark técnico com acento tech-ciano.
5. `portfolio-studio` — herói revista/lookbook tipográfico, galeria/mosaico filtrável com modal lightbox interativo, bloco de assinatura/especialidade, consulta WhatsApp; fontes Playfair Display/Inter; paleta off-white/preto editorial.
6. `pet-care` — herói luminoso, abas de universo pet (Clínica/Banho & Tosa/Daycare), cards de planos de creche, seletor porte → serviço → WhatsApp; fontes Quicksand/Plus Jakarta Sans; paleta creme/verde sálvia/terracota suave/azul céu.

Cada molde especifica os 5 blocos exigidos (tokens/fontes/cores CSS, geometria de layout exclusiva, interatividade/motion + acessibilidade 390×844, mapa de 2–3 fotos editoriais locais em assets/images/, contrato de dados EXEMPLO com novos campos por nicho para `gerar_previa.ps1`). Nenhum esqueleto repetido entre moldes. Nenhum código HTML/CSS/JS de produção escrito. Ticket movido para REVISAO_QA (CONCLUIDO exclusivo do QA Engineer).
