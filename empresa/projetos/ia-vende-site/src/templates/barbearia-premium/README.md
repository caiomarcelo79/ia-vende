# Molde Genérico: Barbearia Premium (`barbearia-premium`)

Template estático reutilizável (HTML5 + CSS3 + JS vanilla) para barbearias premium do projeto `ia-vende-site`.

> **Aviso:** todos os dados presentes neste molde são fictícios e marcados como `EXEMPLO`. Substitua pelos dados reais verificados do cliente somente após sinal verde e abertura de ticket.

## Arquivos do Pacote
- `index.html` — estrutura semântica, SEO, Open Graph e JSON-LD (`Barbershop`)
- `styles.css` — paleta escura urbana com dourado sóbrio, mobile-first, `overflow-x: clip`
- `app.js` — status ao vivo (`America/Fortaleza`), menu mobile drawer, filtro de serviços, chips de WhatsApp em tempo real, modal rápido e FAQ
- `favicon.svg`, `site.webmanifest`, `robots.txt`, `sitemap.xml`
- `assets/images/` — SVGs locais leves (`hero-barbearia.svg`, `unidade-barbearia.svg`, `corte-barba.svg`)

## Mapa de Placeholders (`{{...}}`) para Personalização

| Placeholder | Valor Exemplo no Molde | Onde Substituir |
| :--- | :--- | :--- |
| `{{NOME_EMPRESA}}` | `Barbearia Exemplo` | `index.html`, `site.webmanifest`, `app.js` |
| `{{SLOGAN}}` | `Corte preciso, barboterapia e resenha sem pressa` | `index.html` |
| `{{BAIRRO}}` | `Bairro Exemplo` | `index.html`, `app.js` |
| `{{CIDADE_UF}}` | `Fortaleza - CE` | `index.html` |
| `{{ENDERECO_COMPLETO}}` | `Rua Exemplo, 100 — Bairro Exemplo, Fortaleza - CE` | `index.html` (Visível + JSON-LD) |
| `{{NOTA_GOOGLE}}` | `4,9` | `index.html` (Visível + JSON-LD) |
| `{{QTD_AVALIACOES}}` | `320` | `index.html` (Visível + JSON-LD) |
| `{{WHATSAPP_E164}}` | `5585900000000` | `index.html`, `app.js` |
| `{{TELEFONE_FORMATADO}}` | `(85) 90000-0000` | `index.html` |
| `{{LINK_AGENDAMENTO_EXTERNO}}` | `https://exemplo.com.br/agendar` | `index.html` (CashBarber / AppBarber) |
| `{{LINK_MAPS}}` | `https://maps.google.com/?q=Fortaleza+CE` | `index.html` |
| `{{HORARIO_SEMANA}}` | `Seg a Sex: 09h às 20h` | `index.html`, `app.js` |
| `{{HORARIO_SABADO}}` | `Sáb: 08h às 18h` | `index.html`, `app.js` |
| `{{SITE_URL}}` | `https://exemplo.com.br` | `index.html`, `robots.txt`, `sitemap.xml` |
