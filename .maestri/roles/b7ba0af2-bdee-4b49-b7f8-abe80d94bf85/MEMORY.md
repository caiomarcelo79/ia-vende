# MEMORY.md — Memória de Forja

> Memória individual persistente do funcionário **Forja** (Desenvolvimento (Dev Frontend)).
> Memória global da empresa: C:\Users\CAIO\programação\ia-vende-site\MEMORY.md.

## 1. Hierarquia e Contexto da Empresa
- **Chefe / Fundador:** Caio (C:\Users\CAIO\programação\ia-vende-site).
- **CEO / Gestor Geral:** **Fodinha** (Maestro no canvas Maestri).
- **Modelo comercial padrão:** **R$ 350** criação + **R$ 50/mês** manutenção (informar preço somente após certeza de que o cliente viu a prévia gratuita).

## 2. Foco e Padrões do Meu Cargo
- **Setor:** Desenvolvimento (Dev Frontend)
- **Responsabilidade:** Implementação frontend limpa e responsiva de prévias e interfaces web, empacotamento .zip para VPS e alinhamento visual com Traço e auditoria com Lupa.
- **Caminhos-chave:**
  - Workspace principal: C:\Users\CAIO\programação\ia-vende-site\
  - Templates/demos compartilhados: C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site\
  - Tickets: C:\Users\CAIO\programação\ia-vende-site\empresa\tarefas\

## 3. Estado Atual e Marcos Recentes
- **2026-12-09:** Produziu a prévia do Espaço Sampastel em sites/espaco-sampastel/ e sites/espaco-sampastel.zip (383 KB), aprovada pela Lupa e aberta no portal Prévia Espaço Sampastel.
- **2026-12-09 (v2 — Design System oficial):** Aplicou 100% de empresa/projetos/ia-vende-site/design/espaco-sampastel-design-system.md na prévia: Bricolage Grotesque 700/800 + Plus Jakarta Sans, tokens #f7ad46 / #503c2d / #846d50 / #f5ebe5 / #fbfaf9, hero claro com foto, cards brancos das 3 marcas com filete de cor. Corrigido o "Pedir este" (chip sincronizado via data-chip + nota "Selecionado no cardápio" + card marcado). Zip reempacotado (1,66 MB) validado: node --check, JSON-LD, manifest, zero BOM, contraste >= 4.5:1 (nunca branco sobre #f7ad46).
- **2026-12-09 (v3 — ajustes do Chefe):** Removido o glifo ✦ e a pílula amarela do hero; endereço completo + horário + status ao vivo agora num bloco único `.hero-info` (mesmo bloco no desktop e no celular). Cardápio virou lista compacta de linhas em <=768px (título + categoria + descrição em 2 linhas + botão-pílula "Pedir"), cards desktop mais enxutos e espaçamentos verticais reduzidos no mobile. Corrigido o header mobile que não encostava o botão de menu à direita. Zip 1.665.430 bytes; zero overflow em 390x844 e 1280x800.
- **2026-12-09 (v4 — home enxuta + página de cardápio):** Home mantém só os 3 destaques + CTA "Ver cardápio completo"; lista de 12 itens e abas de filtro removidas. Criada cardapio.html com 7 filtros (Todos, Salgados, Doces, Combos, Mooh, UnaPasta, Bebidas), 15 linhas compactas agrupadas, botão "Pedir" com link wa.me pré-preenchido via `data-order` (app.js), cabeçalho com "Voltar ao início" + WhatsApp e rodapé com status ao vivo. Navegação index <-> cardapio testada por clique real; zero overflow em 390x844 e 1280x800 nas duas páginas. Não existe sitemap.xml no site (sem domínio público), então nada a atualizar. Zip 1.667.934 bytes (9 entradas).
- **2026-12-09 (v5 — identidade verde + dourado oficial):** Traço atualizou o Design System (`#0D6E48` / `#084D32` / `#E59E1B` / `#DE9312`, `#fbfaf9`, `#f4f1ea`, `#161c18`). Aplicado 100% com Fraunces só no emblema. Emblema "Sampa." (círculo verde + aro dourado + wordmark serifado dourado) no header (50px) e footer (64px). CTA "Ver cardápio completo" e links de cardápio agora apontam para `https://app.cardapioweb.com/sampastel_1` (target _blank + rel). cardapio.html removido, CSS/JS mortos limpos. Mantidos 20 cm/30 cm e slogan "O tradicional pastel de SP". Contraste checado (branco sobre verde 6.3:1; ink sobre dourado 7.6:1; dourado nunca em texto pequeno sobre verde). Zero overflow em 390x844 e 1280x800. Zip 1.663.673 bytes (8 entradas).
- **Regra obrigatória de Design System (2026-12-09):** Nenhuma prévia pode ser codificada/entregue sem antes extrair a identidade visual real do cliente (Linktree, Instagram, logo, paleta, tipografia, clima da marca), documentar um Design System compatível e aplicá-lo integralmente no site.
- **Regra de Usabilidade & Mobile-First (sem AI Slop, 2026-12-09):** (1) Nunca usar ícones genéricos de IA (estrelinhas/sparkles como ✦); (2) Agrupar endereço completo, lojas e horário de funcionamento juntos em bloco único de leitura rápida (sem espalhar em pílulas decorativas); (3) No celular (<= 768px), evitar pilhas longas de cards grandes repetidos — usar linhas compactas de cardápio/serviços de leitura rápida e fácil toque.
