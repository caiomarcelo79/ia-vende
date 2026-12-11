# Molde v2: Automotivo PPF (`automotivo-ppf`)

Molde v2 de estética automotiva dark técnico (`JetBrains Mono` + `Plus Jakarta Sans`), com barra de telemetria do box, comparador de pacotes PPF / Vitrificação / Polimento, timeline de etapas do box e orçamentador por veículo com prévia de mensagem no WhatsApp.

> **Contrato `EXEMPLO`:** este molde não usa `{{...}}`. Todos os valores fictícios usam literais padronizados (`EXEMPLO`, `5585900000000`, `(85) 90000-0000`, `https://exemplo.com.br`, `https://exemplo.com.br/agendar`, `Estética Automotiva Exemplo`, `Rua Exemplo, 400`) para substituição direta pelo `gerar_previa.ps1`.

## Arquivos do Molde
- `index.html`, `styles.css`, `app.js`, `favicon.svg`, `site.webmanifest`, `robots.txt`, `sitemap.xml`
- `assets/images/hero-automotivo.jpg` (herói 16/9) e `assets/images/detalhamento-box.jpg` (timeline 4/3)

## Campos do Gerador (`gerar_previa.ps1`)
- **Obrigatórios:** `nome`, `bairro`, `cidade`, `uf`, `endereco`, `whatsapp_e164`, `telefone_formatado`, `site_url`, `nota_google`, `qtd_avaliacoes`, `horario_semana`
- **Campos específicos do nicho:** `pacotes[]` (nome, tipo, preco_estimado, duracao, inclusos[], veiculos_recomendados), `etapas_box[]` (passo, titulo, descricao, tempo_minutos), `veiculos_atendidos[]`, `telemetria[]` (label, valor, unidade), `orcamento_campos` (marca, modelo, ano, placa, servico_padrao)

## Comportamento
- Barra de telemetria fixa com relógio `America/Fortaleza`.
- Comparador de pacotes com `role="tablist"` e navegação por setas.
- Timeline do box com etapas clicáveis e legenda sincronizada.
- Orçamentador que monta a prévia e o link `wa.me` em tempo real.
- Drawer móvel com foco gerenciado e fechamento por `Esc`.
- Respeita `prefers-reduced-motion` e não gera rolagem horizontal em `390×844`.
