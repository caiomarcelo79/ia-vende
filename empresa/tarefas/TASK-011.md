# TASK-011: Design System e Arquitetura v2 dos 6 Moldes Distintos (`ia-vende-site`)

- **ID:** TASK-011
- **Título:** Especificar Design System e Arquitetura v2 com 6 Moldes Genuinamente Distintos
- **Projeto:** `ia-vende-site`
- **Setor:** `design` (auditoria: `qualidade`)
- **Responsável:** `ui_ux_designer`
- **Status:** `CONCLUIDO`
- **Dependências:** `TASK-006`, `TASK-008`
- **Criado em:** 2026-12-02

---

## Contexto
Após revisar os 3 moldes da v1 (`barbearia-premium`, `pequeno-comercio`, `alto-ticket`) abertos no navegador, o Fundador aprovou a base técnica, mas apontou que eles ficaram **básicos e repetitivos** (mesma estrutura de hero, seções, cards e SVGs simples de ~1 KB mudando basicamente a paleta) e pediu **moldes mais diversos**, inspirados no padrão visual e editorial de 3 prévias de referência:
1. **Oss Barbeiros** (`https://oss-barbeiros-site-demo.vps10949.panel.icontainer.online/` · código local em `C:\Users\CAIO\programação\ia-vende-site\sites\oss-barbeiros\`): tipografia display `Oswald` + `Space Grotesk` + `JetBrains Mono`, alternância firme de superfícies (`cement-grid`, branco, carbono `#141417`), divisores listrados barber-pole, fotos editoriais reais, tabela densa de serviços, clube VIP e multiunidade.
2. **Asttore Forneria** (`https://asttore-forneria-site-demo.vps10949.panel.icontainer.online/`): tipografia `Cormorant Garamond` itálico + `Plus Jakarta Sans`, fotografia full-bleed atmosférica, faixa editorial de processo artesanal, cardápio visual com fotos e abas, bloco de adega/eventos.
3. **CIAA** (`https://ciaa-site-demo.vps10949.panel.icontainer.online/`): tipografia `Barlow Condensed` + `Manrope`, papel quente `#f8f6f1` + areia `#eee7df` + grafite `#161513` + ferrugem/laranja (`#ff955d` / `#9b3e18`), coreografia de entrada `hero-stagger`, `[data-reveal="up"|"image"]`, contadores animados `[data-count]`, parallax suave nas fotos e narrativa editorial em seções assimétricas.

Além disso, os 40 leads reais do CRM compartilhado se dividem em **6 perfis estéticos reais**, o que pede **6 moldes v2 distintos** (proibido repetir o mesmo esqueleto entre moldes):
1. `barbearia-premium` *(evolução inspirada na **Oss Barbeiros**)* — 10 barbearias
2. `gastronomia-cafe` *(novo, inspirado na **Asttore Forneria**)* — cafeterias, confeitarias, restaurantes/eventos (6+ leads)
3. `saude-performance` *(novo, inspirado no **CIAA**)* — odontologia, fisioterapia, osteopatia, pilates, bem-estar/recovery (11+ leads)
4. `automotivo-ppf` *(novo, estética automotiva dark técnico/telemetria)* — PPF, vitrificação e detailing (5 leads)
5. `portfolio-studio` *(novo, lookbook/revista editorial com galeria e lightbox)* — arquitetura, beleza/visagismo e óticas (4 leads)
6. `pet-care` *(novo, boutique pet/vet luminosa e acolhedora)* — clínicas veterinárias, banho/tosa e daycare (3 leads)

## Escopo e Entregáveis
Criar o documento `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site\design\arquitetura_moldes_v2.md` (UTF-8 sem BOM), usando também `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site\design\padrao_previas_por_nicho.md` e `C:\Users\CAIO\programação\ia-vende-site\sites\oss-barbeiros\` como referência obrigatória.

Para **cada um dos 6 moldes**, especificar de forma objetiva e diretamente implementável pela `Fábrica de Landing Pages` e pelo `Dev Fullstack`:
1. **Direção visual, Google Fonts e tokens CSS:** paleta completa (`:root`), superfícies alternadas, família display/corpo/mono, bordas, raios, sombras e texturas CSS.
2. **Geometria de layout exclusiva:** formato único de hero, ordem e propósito das seções, densidades e componentes próprios — garantindo que os 6 moldes tenham silhuetas, ritmos de página e estruturas HTML realmente diferentes entre si:
   - `barbearia-premium`: grid cimento + listra barber-pole, tabela/menu editorial denso, bloco de Clube VIP com contraste escuro e bloco multiunidade/status ao vivo.
   - `gastronomia-cafe`: hero fotográfico full-bleed atmosférico, faixa editorial de processo artesanal/ingredientes, cardápio visual filtrável com fotos/tags e bloco de encomendas/eventos.
   - `saude-performance`: hero editorial com `hero-stagger`, métricas animadas `[data-count]`, seções assimétricas com `[data-reveal="up"|"image"]`, parallax sutil no scroll e faixa de especialidades/qualificador.
   - `automotivo-ppf`: estúdio obsidian `#0b0c10` + barra de telemetria/serviço técnico, comparador de pacotes (PPF / Vitrificação / Polimento Técnico), timeline/etapas de box (1 carro por vez) e orçamentador técnico por veículo.
   - `portfolio-studio`: hero tipo revista/lookbook com tipografia editorial, galeria/mosaico filtrável com modal lightbox interativo, bloco de assinatura/especialidade visual e consulta por WhatsApp.
   - `pet-care`: hero acolhedor e luminoso, abas de universo pet (Clínica / Banho & Tosa / Daycare ou Creche), cards de planos de creche/pacotes e seletor rápido por porte/serviço para WhatsApp.
3. **Assinatura interativa, motion e acessibilidade:** interações JS vanilla específicas de cada molde, `@media (prefers-reduced-motion: reduce)`, drawer mobile acessível sem corte nem overflow horizontal em `390×844` e sem sobreposição de botões flutuantes ao rodapé/formulários.
4. **Mapa de fotos editoriais locais:** especificação de enquadramento (`aspect-ratio`, `object-fit`, contraste/vinheta e textos sobrepostos legíveis) para as imagens locais em `assets/images/`:
   - `barbearia-premium`: `hero-barbearia`, `corte-barba`, `salao-ambiente`
   - `gastronomia-cafe`: `hero-gastronomia`, `preparo-artesanal`, `ambiente-salao`
   - `saude-performance`: `hero-saude`, `protocolo-cuidado`, `estrutura-espaco`
   - `automotivo-ppf`: `hero-automotivo`, `detalhamento-box`
   - `portfolio-studio`: `hero-portfolio`, `lookbook-destaque`
   - `pet-care`: `hero-pet`, `espaco-pet`
5. **Contrato de dados `EXEMPLO` compatível com `gerar_previa.ps1`:** todos os dados fictícios visíveis no HTML devem manter o padrão `EXEMPLO`, `5585900000000`, `(85) 90000-0000`, `https://exemplo.com.br` e detalhar os novos campos/placeholders por nicho que o script `gerar_previa.ps1` precisará suportar.

## Regras Estritas
- **NÃO escrever código HTML/CSS/JS final de produção** nesta tarefa — o entregável é a arquitetura/spec de design acionável para o setor Desenvolvimento.
- **PROIBIDO** alterar os moldes atuais em `src\templates\`, alterar o CRM compartilhado ou enviar mensagens a leads reais.
- **NÃO** marcar este ticket como `CONCLUIDO` (status final exclusivo do `QA Engineer`). Atualizar para `Status: REVISAO_QA` com `## Resumo Técnico`.

## Critérios de Aceite
1. `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site\design\arquitetura_moldes_v2.md` existe em UTF-8 sem BOM.
2. Cobre todos os **6 moldes distintos** (`barbearia-premium`, `gastronomia-cafe`, `saude-performance`, `automotivo-ppf`, `portfolio-studio`, `pet-care`) com todos os 5 blocos obrigatórios por molde (tokens/fontes, geometria exclusiva de layout, interatividade/motion + responsividade `390×844`, mapa de fotos locais e contrato de dados `EXEMPLO` para o gerador).
3. Fica comprovada a diferenciação estrutural real entre os 6 moldes (proibido reutilizar a mesma sequência/esqueleto genérico entre eles).
4. Ticket `TASK-011.md` atualizado para `Status: REVISAO_QA` com `## Resumo Técnico`.

---

## Resumo Técnico

TASK-011 concluída na camada de especificação. Criado `design/arquitetura_moldes_v2.md` (UTF-8 sem BOM) definindo 6 moldes v2 com arquiteturas genuinamente distintas, alinhados aos 40 leads reais e 6 perfis estéticos do CRM:

1. `barbearia-premium` — split urbano + mosaico bento, tabela de parede de serviços com rail de abas, Clube por assinatura stark black, unidades com status ao vivo em America/Fortaleza; fontes Oswald/Space Grotesk/JetBrains Mono; paleta cimento/branco/carbono #141417 com listra barber-pole.
2. `gastronomia-cafe` — herói full-bleed atmosférico, faixa editorial de processo artesanal, cardápio visual filtrável com fotos/tags, bloco de encomendas/eventos; fontes Cormorant Garamond/Plus Jakarta Sans; paleta creme/terracota/marrom café/verde sálvia.
3. `saude-performance` — herói editorial com `hero-stagger`, métricas animadas `[data-count]`, seções assimétricas `[data-reveal]`, parallax suave, faixa de especialidades/qualificador; fontes Barlow Condensed/Manrope; paleta papel quente #f8f6f1/areia #eee7df/grafite #161513/ferrugem #ff955d.
4. `automotivo-ppf` — estúdio obsidian #0b0c10 + barra de telemetria/serviço técnico, comparador de pacotes PPF/Vitrificação/Polimento lado a lado, timeline do box (1 carro por vez), orçamentador técnico por veículo; fontes JetBrains Mono/Plus Jakarta Sans; paleta dark técnico com acento tech-ciano.
5. `portfolio-studio` — herói revista/lookbook tipográfico, galeria/mosaico filtrável com modal lightbox interativo, bloco de assinatura/especialidade, consulta WhatsApp; fontes Playfair Display/Inter; paleta off-white/preto editorial.
6. `pet-care` — herói luminoso, abas de universo pet (Clínica/Banho & Tosa/Daycare), cards de planos de creche, seletor porte → serviço → WhatsApp; fontes Quicksand/Plus Jakarta Sans; paleta creme/verde sálvia/terracota suave/azul céu.

Cada molde especifica os 5 blocos exigidos (tokens/fontes/cores CSS, geometria de layout exclusiva, interatividade/motion + acessibilidade 390×844, mapa de fotos editoriais locais e contrato de dados EXEMPLO com novos campos por nicho para `gerar_previa.ps1`). Mapa exato de 12 fotos garantidas em `src\assets_v2_staged\`; 3 slots opcionais por cota temporária (`salao-ambiente`, `ambiente-salao`, `espaco-pet`) não bloqueiam os moldes. Nenhuma foto real de cliente usada nos moldes genéricos. Nenhum código HTML/CSS/JS de produção escrito. Ticket movido para `REVISAO_QA` (`CONCLUIDO` é exclusivo do `QA Engineer`).

---

## Auditoria de QA
- **Auditor:** `qa_engineer` (`QA Engineer`)
- **Data:** 2026-12-03
- **Veredito:** **APROVADO (com diretrizes obrigatórias para a etapa de código)**
- **Evidências executadas:**
  1. **Encoding UTF-8 sem BOM (`audit_task011.py`):** `TASK-011.md` (`9988` bytes) e `arquitetura_moldes_v2.md` (`33594` bytes) com `bom=False`.
  2. **Cobertura dos 6 moldes v2:** `barbearia-premium`, `gastronomia-cafe`, `saude-performance`, `automotivo-ppf`, `portfolio-studio` e `pet-care` especificados com os 5 blocos obrigatórios e diferenciação estrutural real.
  3. **Mapa de fotos (`src\assets_v2_staged\`):** `TOTAL_ASSETS=12` arquivos `.jpg` válidos (6 em `1376x768` e 6 em `1200x896`), zero fotos de clientes reais.
  4. **Integridade:** `src\templates\` e CRM compartilhado intactos; zero código de produção escrito e zero mensagens externas.
- **Diretrizes obrigatórias para a etapa de codificação:**
  1. `barbearia-premium`: usar `"Clube Exemplo"` / `"CLUBE-EXEMPLO"` no molde genérico de produção em vez de `"Clube Oss"` / `"OSS-CLUB"`.
  2. `barbearia-premium`: implementar o 3º bloco do mosaico bento como card tipográfico/métrica, sem depender da 3ª foto opcional (`salao-ambiente`).
  3. `portfolio-studio`: usar `aspect-ratio: 16/9` ou `16/10` (em vez de `3/4`) para `hero-portfolio.jpg`, compatível com as dimensões reais `1376x768` (paisagem).
