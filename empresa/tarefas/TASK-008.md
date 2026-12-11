# TASK-008: Script gerador automático de prévias e pacotes `.zip` (`ia-vende-site`)

- **ID:** TASK-008
- **Título:** Criar gerador parametrizado de prévias + `.zip` a partir dos 3 moldes por nicho e testes automatizados
- **Projeto:** `ia-vende-site`
- **Setor:** `desenvolvimento` (auditoria: `qualidade`)
- **Responsável:** `dev_fullstack`
- **Status:** `CONCLUIDO`
- **Dependências:** `TASK-006`
- **Criado em:** 2026-12-02

---

## Contexto
Os 3 moldes genéricos (`barbearia-premium`, `pequeno-comercio` e `alto-ticket`) já estão homologados em `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site\src\templates\`. Para acelerar a produção de prévias após o sinal verde de cada lead sem edição manual repetitiva e sem risco de esquecer algum campo de exemplo, o setor Desenvolvimento precisa criar um script gerador automatizado + suíte de testes reais.

## Escopo e Entregáveis
Criar dentro de `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site\`:
1. `src\gerador\gerar_previa.ps1` (compatível com **Windows PowerShell 5.1**, `Set-StrictMode -Version Latest`, gravação estrita em **UTF-8 sem BOM**) que receba:
   - `-Nicho` (`barbearia-premium`, `pequeno-comercio` ou `alto-ticket`)
   - `-Slug` (ex.: `cliente-exemplo`)
   - `-ConfigPath` (caminho de um JSON UTF-8 com os campos do cliente)
   - `-OutputDir` *(opcional, padrão `..\demos` relativo ao gerador, ou caminho explícito para facilitar testes isolados)*
   - `-SkipZip` *(opcional)* / `-Force` *(sobrescrever destino existente)*
2. `src\gerador\exemplo_config.json` (com dados fictícios de exemplo válidos) e `src\gerador\README.md` explicando como rodar e todos os campos aceitos do JSON.
3. `tests\test_gerar_previa.ps1`: script de testes automatizados cobrindo os 3 nichos em diretório temporário (limpo no bloco `finally`) e pelo menos 3 casos negativos (nicho inválido, config ausente/incompleta, tentativa de sobrar marcação `EXEMPLO` / telefone fictício `5585900000000`).

## Requisitos Técnicos Obrigatórios
1. **Substituição real dos moldes da `TASK-006`:** ler os arquivos reais de `src\templates\<nicho>\` (ex.: `index.html`, `styles.css`, `app.js`, `site.webmanifest`, `robots.txt`, `sitemap.xml`, `assets\...`) e substituir de forma confiável tanto eventuais placeholders `{{CHAVE}}` quanto os **valores de exemplo reais** usados nos 3 moldes (listados nos `README.md` de cada molde, como `Barbearia Exemplo`, `Café & Padaria Exemplo`, `Clínica & Estética Exemplo`, `Bairro Exemplo`, `Rua Exemplo, 100`, `Av. Exemplo, 250`, `Rua Exemplo, 400`, `5585900000000`, `(85) 90000-0000`, `https://exemplo.com.br`, notas/avaliações/horários de exemplo), além de copiar `favicon.svg` e `assets\images\*`.
2. **Limpeza do pacote final:** excluir `README.md` do diretório/zip gerado para o cliente.
3. **Validações automáticas embutidas no gerador:**
   - Falhar com erro claro se restar qualquer resíduo de exemplo não substituído (`EXEMPLO`, `5585900000000`, `(85) 90000-0000`, `exemplo.com.br`, `{{...}}`).
   - Validar parse JSON válido de `site.webmanifest` e de todos os blocos `<script type="application/ld+json">` em `index.html`.
   - Executar `node --check` em `app.js` quando `node` estiver instalado no ambiente.
   - Gerar `<OutputDir>\<Slug>.zip` usando `[System.IO.Compression.ZipFile]` garantindo que `index.html` esteja diretamente na raiz do `.zip` (testar abertura do `.zip` para confirmar entradas válidas).
4. **Higiene:** não alterar os arquivos originais dentro de `src\templates\`, não deixar arquivos gerados permanentes fora do teste limpo em `src\demos\`, e não enviar mensagens a terceiros.

## Critérios de Aceite
1. `src\gerador\gerar_previa.ps1`, `src\gerador\exemplo_config.json`, `src\gerador\README.md` e `tests\test_gerar_previa.ps1` existem em UTF-8 sem BOM e passam sem erros de sintaxe no PowerShell 5.1.
2. Execução real de `tests\test_gerar_previa.ps1` passa 100% para os 3 nichos + casos negativos (sem deixar lixo em `src\demos\`).
3. Os arquivos originais em `src\templates\` permanecem intactos e nenhum `.zip` gerado tem `README.md` dentro ou `index.html` preso em subpasta extra.
4. Ticket atualizado para `REVISAO_QA` com `## Resumo Técnico` (comandos executados e saídas reais).

## Resumo Técnico

**Status:** implementação concluída; testes reais 62/62 aprovados. Ticket em `REVISAO_QA` (não marcado como CONCLUIDO).

### Arquivos criados
- `src\gerador\gerar_previa.ps1` — gerador compatível com Windows PowerShell 5.1, `Set-StrictMode -Version Latest`, gravação UTF-8 sem BOM. Script 100% ASCII (acentos e travessão montados via `[char]`), portanto dispensa BOM e evita erro de parsing do PowerShell 5.1.
- `src\gerador\exemplo_config.json` — config fictícia válida para `barbearia-premium`.
- `src\gerador\README.md` — uso, parâmetros, campos obrigatórios por nicho, opcionais e validações.
- `tests\test_gerar_previa.ps1` — suíte automatizada em diretório temporário (limpo no `finally`).

### O que o gerador faz
- Copia o molde inteiro (`index.html`, `styles.css`, `app.js`, `favicon.svg`, `site.webmanifest`, `robots.txt`, `sitemap.xml` e `assets\images\*`) e exclui `README.md` do pacote.
- Substitui nome (com variante HTML-escapada), bairro, cidade/UF, logradouro e endereço completo, WhatsApp E.164 e telefone formatado, `site_url` (canonical/OG, robots e sitemap), link do Maps derivado do endereço, nota/quantidade de avaliações, horários (texto e `openingHours` JSON-LD), iniciais do logo, `short_name`, `description` (meta/OG/manifest/JSON-LD) e registro profissional no `alto-ticket`.
- Remove selo `EXEMPLO`, nota de “número fictício”, rodapé do molde e sufixos `(EXEMPLO)`.
- Falha com mensagem clara se restar `EXEMPLO`, `5585900000000`, `(85) 90000-0000`, `exemplo.com.br` ou `{{...}}`.
- Valida `site.webmanifest` e todos os blocos `<script type="application/ld+json">` como JSON.
- Executa `node --check app.js` quando o Node está instalado.
- Gera `<OutputDir>\<Slug>.zip` com entradas em `/` e `index.html` diretamente na raiz; reabre o zip e confere raiz, ausência de `README.md` e presença de `assets/images/*`.
- `-SkipZip` gera apenas a pasta; `-Force` sobrescreve destino existente.

### Comandos e saídas reais
```text
cd C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site
powershell -NoProfile -ExecutionPolicy Bypass -File .\tests\test_gerar_previa.ps1
...
RESULTADO: 62 aprovados, 0 falhas
EXIT=0
```

Cobertura dos testes (62 verificações):
- 3 nichos com configs distintas: exit 0, pasta, zip, `index.html`, nome/site/telefone no HTML, README ausente, `assets\images`, `favicon.svg`, zero resíduos, manifest JSON válido, `short_name` correto, JSON-LD válido, zip com `index.html` na raiz, sem README, sem pasta raiz extra e com `assets/images/*`.
- Casos negativos: nicho inválido, config ausente, config incompleta (sem `nome`), telefone fictício `5585900000000` e placeholder `{{NOME}}` — todos com exit diferente de 0.
- Integridade: assinatura SHA-256 de `src\templates\` idêntica antes/depois; `src\demos\` não foi criado/alterado; nenhum slug de teste vazou para `src\demos\`.

Execução manual (barbearia):
```text
powershell -NoProfile -ExecutionPolicy Bypass -File .\src\gerador\gerar_previa.ps1 -Nicho barbearia-premium -Slug check-final -ConfigPath .\src\gerador\exemplo_config.json -OutputDir <temp> -Force
[OK] node --check app.js
[OK] Zip: <temp>\check-final.zip
[OK] Previa gerada: <temp>\check-final
EXIT=0
```
Execução com `-SkipZip` confirmou pasta gerada, `EXIT=0` e ausência de `.zip`.

### Observações
- Nota e quantidade de avaliações são obrigatórias para evitar publicar números fictícios; o mesmo vale para os horários exigidos por nicho.
- Os nomes de serviços/produtos dos moldes permanecem como catálogo genérico (apenas o marcador `EXEMPLO` é removido); personalização de catálogo/preços não fazia parte do escopo deste ticket.
- A classe CSS `.badge-exemplo` permanece no `styles.css` sem elemento correspondente (nome de classe, não conteúdo exibido).
- Nenhum segredo foi incluído; nenhum cliente real foi contatado; nenhum arquivo em `src\templates\` foi alterado.

---

## Auditoria de QA
- **Auditor:** `qa_engineer` (`QA Engineer`)
- **Data:** 2026-12-02
- **Veredito:** **APROVADO**
- **Evidências executadas:**
  1. **Encoding UTF-8 sem BOM:** `TASK-008.md` (8217 B), `gerar_previa.ps1` (22936 B), `exemplo_config.json` (693 B), `README.md` (4408 B) e `test_gerar_previa.ps1` (11774 B) todos com `bom=False`.
  2. **Suíte automatizada (`powershell -NoProfile -ExecutionPolicy Bypass -File .\tests\test_gerar_previa.ps1`):** `RESULTADO: 62 aprovados, 0 falhas` (`EXIT=0`), cobrindo os 3 nichos (`barbearia-premium`, `pequeno-comercio`, `alto-ticket`), casos negativos, estrutura do `.zip` (`index.html` na raiz, sem `README.md`, com `assets/images/*`), ausência de resíduos, JSON/`ld+json` válidos, integridade de `src\templates\` e `src\demos\` intacto.
  3. **Teste independente em pasta temporária limpa (`-OutputDir <temp>`):**
     - `-SkipZip`: `[OK] node --check app.js`, `SKIPZIP_EC=0`, `ZIP1=False`.
     - `-Force`: `[OK] node --check app.js`, `FORCE_EC=0`, `ZIP2=True`.
     - Pasta temporária removida ao final; `DEMOS_EXISTS=False` (nenhum lixo em `src\demos\`).
