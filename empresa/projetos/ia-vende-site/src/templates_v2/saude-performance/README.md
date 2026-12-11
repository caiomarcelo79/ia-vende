# Molde v2: Saúde & Performance (`saude-performance`)

Molde v2 clínico editorial e performance (`Barlow Condensed` + `Manrope`, papel quente `#f8f6f1`, areia `#eee7df`, grafite `#161513`, ferrugem `#ff955d` / `#9b3e18`, entrada `hero-stagger`, métricas animadas `[data-count]`, seções assimétricas `[data-reveal="up"|"image"]` e parallax suave).

> **Contrato `EXEMPLO`:** todos os valores fictícios usam literais padronizados (`EXEMPLO`, `5585900000000`, `(85) 90000-0000`, `https://exemplo.com.br`, `Clínica & Estética Exemplo`, `Registro Exemplo 0000`) para substituição pelo `gerar_previa.ps1`.

## Arquivos do Molde
- `index.html`, `styles.css`, `app.js`, `favicon.svg`, `site.webmanifest`, `robots.txt`, `sitemap.xml`
- `assets/images/hero-saude.jpg`, `assets/images/protocolo-cuidado.jpg`, `assets/images/estrutura-espaco.jpg`

## Campos do Gerador (`gerar_previa.ps1`)
- **Obrigatórios:** `nome`, `bairro`, `cidade`, `uf`, `endereco`, `whatsapp_e164`, `telefone_formatado`, `site_url`, `nota_google`, `qtd_avaliacoes`, `horario_semana`
- **Campos específicos do nicho:** `especialidades[]`, `metricas[]`, `protocolo_cuidado[]`, `equipe[]`, `registro_profissional` (`Registro Exemplo 0000`)

## Atualização v2.1 (TASK-015)
- 3 fotos em assets/images: hero-saude.jpg, protocolo-cuidado.jpg, estrutura-espaco.jpg
- Sem .topbar; herói full-bleed (min-height: 92svh) com header transparente-para-sólido (.is-scrolled), .hero-stagger e .scroll-cue
- Faixa de métricas #121619 com [data-count], revelações [data-reveal], parallax [data-parallax]
- Regra de limpeza: 1 badge-exemplo + nota no rodapé; sem (EXEMPLO) em cards, botões ou depoimentos
- Literais do gerador preservados: 5585900000000, (85) 90000-0000, https://exemplo.com.br, https://exemplo.com.br/agendar, Rua Exemplo, Bairro Exemplo, Clínica & Estética Exemplo, Registro Exemplo 0000
