# Molde v2: Barbearia Premium (`barbearia-premium`)

Molde v2 de estética urbana de alto contraste (`Oswald` + `Space Grotesk` + `JetBrains Mono`, grade cimento `.cement-grid-bg`, divisor `.barber-stripe`, tabela densa com rail fixo de abas, seção stark black `Clube Exemplo` e dossiê de unidade com status ao vivo em `America/Fortaleza`).

> **Contrato `EXEMPLO`:** este molde não usa `{{...}}`. Todos os valores fictícios usam literais padronizados (`EXEMPLO`, `5585900000000`, `(85) 90000-0000`, `https://exemplo.com.br`, `https://exemplo.com.br/agendar`, `Barbearia Exemplo`, `Clube Exemplo`, `CLUBE-EXEMPLO`) para substituição direta pelo `gerar_previa.ps1`.

## Arquivos do Molde
- `index.html`, `styles.css`, `app.js`, `favicon.svg`, `site.webmanifest`, `robots.txt`, `sitemap.xml`
- `assets/images/hero-barbearia.jpg` e `assets/images/corte-barba.jpg`

## Campos do Gerador (`gerar_previa.ps1`)
- **Obrigatórios:** `nome`, `bairro`, `cidade`, `uf`, `endereco`, `whatsapp_e164`, `telefone_formatado`, `site_url`, `nota_google`, `qtd_avaliacoes`, `horario_semana`
- **Campos específicos do nicho:** `planos_clube[]`, `unidades[]`, `servicos[]`, `marca_clube` (`CLUBE-EXEMPLO`), `rede_outras_unidades`, `link_agendamento_externo`, `link_maps`, `horario_sabado`

## Atualização v2.1 (TASK-015)
- 4 fotos em assets/images: hero-barbearia.jpg, corte-barba.jpg, salao-ambiente.jpg, ferramentas-detalhe.jpg
- Sem .topbar; status ao vivo (America/Fortaleza) e badge-exemplo no header; .scroll-progress na base do header sticky
- Herói com headline monumental + mosaico .bento-mosaic de 3 fotos; ticker manifesto + .barber-stripe
- Regra de limpeza: 1 badge-exemplo + nota no rodapé; sem (EXEMPLO) em títulos, botões ou depoimentos
- Literais do gerador preservados: 5585900000000, (85) 90000-0000, https://exemplo.com.br, https://exemplo.com.br/agendar, Bairro Exemplo, Rua Exemplo, Clube Exemplo, CLUBE-EXEMPLO
