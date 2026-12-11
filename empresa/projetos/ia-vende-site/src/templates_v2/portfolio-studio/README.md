# Molde v2: Portfolio Studio (`portfolio-studio`)

Molde v2 editorial de arquitetura, beleza/visagismo e óticas (`Playfair Display` + `Inter`), com capa de revista, galeria mosaico filtrável com contador, lightbox acessível, bloco de assinatura e consulta por WhatsApp.

> **Contrato `EXEMPLO`:** este molde não usa `{{...}}`. Todos os valores fictícios usam literais padronizados (`EXEMPLO`, `5585900000000`, `(85) 90000-0000`, `https://exemplo.com.br`, `https://exemplo.com.br/agendar`, `Estúdio Exemplo`, `Cliente Exemplo`, `Rua Exemplo, 120`) para substituição direta pelo `gerar_previa.ps1`.

## Arquivos do Molde
- `index.html`, `styles.css`, `app.js`, `favicon.svg`, `site.webmanifest`, `robots.txt`, `sitemap.xml`
- `assets/images/hero-portfolio.jpg` (capa 16/9) e `assets/images/lookbook-destaque.jpg` (destaque 4/3)

> A foto de capa é usada em `aspect-ratio: 16/9` (e `16/10` no mobile), conforme ajuste da TASK-011, porque o arquivo original é paisagem (`1376×768`).

## Campos do Gerador (`gerar_previa.ps1`)
- **Obrigatórios:** `nome`, `bairro`, `cidade`, `uf`, `endereco`, `whatsapp_e164`, `telefone_formatado`, `site_url`, `nota_google`, `qtd_avaliacoes`, `horario_semana`
- **Campos específicos do nicho:** `especialidade_assinatura`, `categorias_projeto[]` (slug, nome), `projetos[]` (titulo, categoria, cliente, ano, foto_capa, descricao), `lookbook_destaque` (foto, legenda), `consulta_whatsapp_texto`

## Comportamento
- Galeria mosaico com filtros `Todos`, `Interiores`, `Curadoria` e `Autoral`, além de contador de itens (`aria-live`).
- Lightbox com `role="dialog"`, `aria-modal`, foco preso, fechamento por botão/`Esc`/backdrop e navegação por setas.
- Consulta monta a prévia e o link `wa.me` em tempo real.
- Drawer móvel com foco gerenciado e fechamento por `Esc`.
- Respeita `prefers-reduced-motion` e não gera rolagem horizontal em `390×844`.
