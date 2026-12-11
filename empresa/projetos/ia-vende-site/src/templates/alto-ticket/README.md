# Molde Genérico: Alto Ticket (`alto-ticket`)

Template estático reutilizável (HTML5 + CSS3 + JS vanilla) para serviços de alto valor agregado (odontologia, estética automotiva/PPF, arquitetura, pilates, terapias especializadas) do projeto `ia-vende-site`.

> **Aviso:** todos os dados presentes neste molde são fictícios e marcados como `EXEMPLO`. Substitua pelos dados reais verificados do cliente somente após sinal verde e abertura de ticket.

## Arquivos do Pacote
- `index.html` — estrutura semântica, SEO, Open Graph e JSON-LD (`MedicalClinic` / ajustável para `ProfessionalService`)
- `styles.css` — paleta limpa de alta autoridade (off-white, grafite, azul-petróleo e dourado champanhe), mobile-first, `overflow-x: clip`
- `app.js` — status ao vivo (`America/Fortaleza`), menu mobile drawer, filtro de especialidades, qualificador por chips para WhatsApp, modal e FAQ
- `favicon.svg`, `site.webmanifest`, `robots.txt`, `sitemap.xml`
- `assets/images/` — SVGs locais leves (`hero-autoridade.svg`, `estrutura-clinica.svg`)

## Mapa de Placeholders (`{{...}}`) para Personalização

| Placeholder | Valor Exemplo no Molde | Onde Substituir |
| :--- | :--- | :--- |
| `{{NOME_EMPRESA}}` | `Clínica & Estética Exemplo` | `index.html`, `site.webmanifest`, `app.js` |
| `{{ESPECIALIDADE_PRINCIPAL}}` | `Avaliação especializada e protocolos sob medida` | `index.html` |
| `{{REGISTRO_PROFISSIONAL}}` | `Responsável Técnico • Registro Exemplo 0000` | `index.html` |
| `{{BAIRRO}}` | `Bairro Exemplo` | `index.html`, `app.js` |
| `{{CIDADE_UF}}` | `Fortaleza - CE` | `index.html` |
| `{{ENDERECO_COMPLETO}}` | `Rua Exemplo, 400 — Bairro Exemplo, Fortaleza - CE` | `index.html` (Visível + JSON-LD) |
| `{{NOTA_GOOGLE}}` | `5,0` | `index.html` (Visível + JSON-LD) |
| `{{QTD_AVALIACOES}}` | `180` | `index.html` (Visível + JSON-LD) |
| `{{WHATSAPP_E164}}` | `5585900000000` | `index.html`, `app.js` |
| `{{TELEFONE_FORMATADO}}` | `(85) 90000-0000` | `index.html` |
| `{{LINK_MAPS}}` | `https://maps.google.com/?q=Fortaleza+CE` | `index.html` |
| `{{HORARIO_SEMANA}}` | `Seg a Sex: 08h às 19h` | `index.html`, `app.js` |
| `{{HORARIO_SABADO}}` | `Sáb: 08h às 13h` | `index.html`, `app.js` |
| `{{SITE_URL}}` | `https://exemplo.com.br` | `index.html`, `robots.txt`, `sitemap.xml` |
