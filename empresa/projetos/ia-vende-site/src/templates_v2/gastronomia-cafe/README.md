# Molde v2: Gastronomia & Café (`gastronomia-cafe`)

Molde v2 editorial para cafeterias, padarias artesanais, confeitarias e bistrôs (`Cormorant Garamond` itálico + `Plus Jakarta Sans`, navbar transparente que opaca no scroll, herói full-bleed atmosférico com vinheta legível, faixa de processo artesanal, cardápio filtrável e bloco de encomendas/eventos).

> **Contrato `EXEMPLO`:** todos os valores fictícios usam literais padronizados (`EXEMPLO`, `5585900000000`, `(85) 90000-0000`, `https://exemplo.com.br`, `Café & Padaria Exemplo`, `Av. Exemplo, 250`) para substituição pelo `gerar_previa.ps1`.

## Arquivos do Molde
- `index.html`, `styles.css`, `app.js`, `favicon.svg`, `site.webmanifest`, `robots.txt`, `sitemap.xml`
- `assets/images/hero-gastronomia.jpg` e `assets/images/preparo-artesanal.jpg`

## Campos do Gerador (`gerar_previa.ps1`)
- **Obrigatórios:** `nome`, `bairro`, `cidade`, `uf`, `endereco`, `whatsapp_e164`, `telefone_formatado`, `site_url`, `nota_google`, `qtd_avaliacoes`, `horario_semana`
- **Campos específicos do nicho:** `tipo_estabelecimento`, `categorias_cardapio[]`, `itens_cardapio[]`, `processo_artesanal[]`, `eventos[]`, `destaques_google[]`, `horario_domingo` (`08h às 13h`)

## Atualização v2.1 (TASK-015)
- 4 fotos em assets/images: hero-gastronomia.jpg, preparo-artesanal.jpg, ambiente-salao.jpg, prato-destaque.jpg
- Sem .topbar; header fixo transparente que vira .is-scrolled (>= 40px) sobre herói full-bleed (min-height: 92svh)
- Cardápio com faixa editorial fotográfica + filtros; seção O Salão & Eventos (#eventos)
- Regra de limpeza: 1 badge-exemplo + nota no rodapé; sem (EXEMPLO) em pratos, botões ou depoimentos
- Literais do gerador preservados: 5585900000000, (85) 90000-0000, https://exemplo.com.br, Av. Exemplo, Bairro Exemplo, Café & Padaria Exemplo
