# Molde v2: Pet Care (`pet-care`)

Molde v2 luminoso de boutique pet (`Quicksand` + `Plus Jakarta Sans`), com herói acolhedor, abas de universos (Clínica / Banho & Tosa / Daycare), planos de daycare e seletor em cascata porte → serviço → WhatsApp.

> **Contrato `EXEMPLO`:** este molde não usa `{{...}}`. Todos os valores fictícios usam literais padronizados (`EXEMPLO`, `5585900000000`, `(85) 90000-0000`, `https://exemplo.com.br`, `https://exemplo.com.br/agendar`, `Boutique Pet Exemplo`, `Av. Exemplo, 250`) para substituição direta pelo `gerar_previa.ps1`.

## Arquivos do Molde
- `index.html`, `styles.css`, `app.js`, `favicon.svg`, `site.webmanifest`, `robots.txt`, `sitemap.xml`
- `assets/images/hero-pet.jpg` (herói 16/9)

> A foto opcional `espaco-pet.jpg` não foi usada: as abas, os planos e o seletor são resolvidos com blocos de cor e ícones SVG leves, conforme o slot opcional previsto na especificação.

## Campos do Gerador (`gerar_previa.ps1`)
- **Obrigatórios:** `nome`, `bairro`, `cidade`, `uf`, `endereco`, `whatsapp_e164`, `telefone_formatado`, `site_url`, `nota_google`, `qtd_avaliacoes`, `horario_semana`
- **Campos específicos do nicho:** `universos[]` (slug, nome, descricao, icone, cor), `planos_creche[]` (nome, preco, periodo, inclusos[]), `porte_opcoes[]`, `servicos_pet[]`, `seletor_whatsapp_texto`

## Comportamento
- Abas de universo com `role="tablist"` e navegação por setas/Home/End.
- Seletor em cascata: porte → serviço → prévia da mensagem e link `wa.me`.
- Planos de daycare com destaque para o mais escolhido.
- FAQ acordeão e drawer móvel com foco gerenciado.
- Respeita `prefers-reduced-motion`; abas empilhadas e seletor sem sobreposição em `390×844`.
