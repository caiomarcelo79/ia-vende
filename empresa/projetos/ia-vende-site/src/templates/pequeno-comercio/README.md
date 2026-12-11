# Molde Genérico: Pequeno Comércio (`pequeno-comercio`)

Template estático reutilizável (HTML5 + CSS3 + JS vanilla) para pequenos comércios locais (cafeterias, confeitarias, pet shops, óticas) do projeto `ia-vende-site`.

> **Aviso:** todos os dados presentes neste molde são fictícios e marcados como `EXEMPLO`. Substitua pelos dados reais verificados do cliente somente após sinal verde e abertura de ticket.

## Arquivos do Pacote
- `index.html` — estrutura semântica, SEO, Open Graph e JSON-LD (`LocalBusiness`)
- `styles.css` — paleta acolhedora (creme, terracota, café e verde sálvia), mobile-first, `overflow-x: clip`
- `app.js` — status ao vivo (`America/Fortaleza`), menu mobile drawer, filtro de catálogo, montador de pedido/orçamento via chips de WhatsApp, modal e FAQ
- `favicon.svg`, `site.webmanifest`, `robots.txt`, `sitemap.xml`
- `assets/images/` — SVGs locais leves (`hero-comercio.svg`, `loja-local.svg`)

## Mapa de Placeholders (`{{...}}`) para Personalização

| Placeholder | Valor Exemplo no Molde | Onde Substituir |
| :--- | :--- | :--- |
| `{{NOME_EMPRESA}}` | `Café & Padaria Exemplo` | `index.html`, `site.webmanifest`, `app.js` |
| `{{SLOGAN}}` | `Fornadas frescas, cafés especiais e encomendas rápidas` | `index.html` |
| `{{BAIRRO}}` | `Bairro Exemplo` | `index.html`, `app.js` |
| `{{CIDADE_UF}}` | `Fortaleza - CE` | `index.html` |
| `{{ENDERECO_COMPLETO}}` | `Av. Exemplo, 250 — Bairro Exemplo, Fortaleza - CE` | `index.html` (Visível + JSON-LD) |
| `{{NOTA_GOOGLE}}` | `4,8` | `index.html` (Visível + JSON-LD) |
| `{{QTD_AVALIACOES}}` | `215` | `index.html` (Visível + JSON-LD) |
| `{{WHATSAPP_E164}}` | `5585900000000` | `index.html`, `app.js` |
| `{{TELEFONE_FORMATADO}}` | `(85) 90000-0000` | `index.html` |
| `{{LINK_MAPS}}` | `https://maps.google.com/?q=Fortaleza+CE` | `index.html` |
| `{{HORARIO_SEMANA}}` | `Seg a Sáb: 07h às 19h` | `index.html`, `app.js` |
| `{{HORARIO_DOMINGO}}` | `Dom: 08h às 13h` | `index.html`, `app.js` |
| `{{SITE_URL}}` | `https://exemplo.com.br` | `index.html`, `robots.txt`, `sitemap.xml` |
