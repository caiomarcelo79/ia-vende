# Gerador de prévias (`gerar_previa.ps1`)

Script Windows PowerShell 5.1 que transforma um dos moldes de `src\templates\<nicho>` em uma prévia pronta para o lead, com dados do cliente, sem edição manual e sem resíduos de exemplo.

## Uso rápido

```powershell
cd C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site\src\gerador
powershell -ExecutionPolicy Bypass -File .\gerar_previa.ps1 `
  -Nicho barbearia-premium `
  -Slug barbearia-modelo-central `
  -ConfigPath .\exemplo_config.json
```

Saída padrão: `src\demos\<Slug>\` e `src\demos\<Slug>.zip`.

## Parâmetros

| Parâmetro | Obrigatório | Descrição |
| :--- | :--- | :--- |
| `-Nicho` | sim | `barbearia-premium`, `pequeno-comercio` ou `alto-ticket`. |
| `-Slug` | sim | Identificador do cliente: minúsculas, números e hífen (ex.: `cliente-exemplo`). Também nomeia o `.zip`. |
| `-ConfigPath` | sim | Caminho do JSON UTF-8 com os dados do cliente. |
| `-OutputDir` | não | Diretório de saída. Padrão: `..\demos` (ou seja, `src\demos`) relativo ao script. |
| `-SkipZip` | não | Gera apenas a pasta, sem `<Slug>.zip`. |
| `-Force` | não | Sobrescreve pasta e zip de destino já existentes. |

## Campos do JSON

Obrigatórios para todos os nichos:

| Campo | Exemplo | Observação |
| :--- | :--- | :--- |
| `nome` | `Barbearia Modelo Central` | Nome comercial exibido no site, manifest e JSON-LD. |
| `bairro` | `Centro` | Bairro do cliente. |
| `cidade` | `Fortaleza` | Cidade. |
| `uf` | `CE` | Sigla de 2 letras. |
| `endereco` | `Rua das Acácias, 321` | Logradouro e número (usado no `streetAddress`). |
| `whatsapp_e164` | `5585999990000` | Somente dígitos, com DDI 55. |
| `telefone_formatado` | `(85) 99999-0000` | Como aparece para o visitante. |
| `site_url` | `https://barbeariamodelocentral.com.br` | Sem barra final. Usado em canonical/OG, robots e sitemap. |
| `nota_google` | `4.9` | Nota do Google (0 a 5; vírgula ou ponto). |
| `qtd_avaliacoes` | `350` | Número inteiro de avaliações. |
| `horario_semana` | `09h às 20h` | Faixa de horário em formato `HHh às HHh`. |

Obrigatórios por nicho:

| Nicho | Campos adicionais |
| :--- | :--- |
| `barbearia-premium` | `horario_sabado` |
| `pequeno-comercio` | `horario_domingo` |
| `alto-ticket` | `horario_sabado` |

Opcionais:

| Campo | Efeito |
| :--- | :--- |
| `endereco_completo` | Texto completo do endereço. Se ausente, é montado como `<endereco> — <bairro>, <cidade> - <uf>`. |
| `descricao` | Meta description, OG, manifest e JSON-LD. Se ausente, usa `<nome> em <cidade> - <uf>. Atendimento e contato direto pelo WhatsApp.` |
| `link_agendamento_externo` | Botão de agendamento (barbearia). Se ausente, aponta para `https://wa.me/<whatsapp_e164>`. |
| `link_maps` | Link do Google Maps. Se ausente, é montado a partir do endereço completo. |
| `brand_mark` | Iniciais no logo. Se ausente, usa o padrão do molde. |
| `short_name` | Nome curto do `site.webmanifest`. Se ausente, usa `nome`. |
| `registro_profissional` | Somente `alto-ticket`. Substitui `Registro Exemplo 0000` (informe só o registro, ex.: `RQE 12345`). |
| `horario_domingo` | Aceito em qualquer nicho; só tem efeito nos moldes que exibem domingo. |

## O que o script faz

1. Copia o molde inteiro (HTML, CSS, JS, manifest, robots, sitemap, favicon e `assets\images`) para `OutputDir\<Slug>`.
2. Remove `README.md` do pacote.
3. Substitui nome, endereço, bairro, cidade/UF, telefone/WhatsApp, site, link do Maps, nota/avaliações, horários e iniciais do logo.
4. Remove os marcadores de molde (`EXEMPLO`, selo e nota de número fictício).
5. Valida:
   - ausência de `EXEMPLO`, `5585900000000`, `(85) 90000-0000`, `exemplo.com.br` e `{{...}}`;
   - `site.webmanifest` e todos os blocos JSON-LD como JSON válido;
   - `node --check app.js` quando o Node está instalado;
   - `index.html` e `favicon.svg` presentes.
6. Gera `<Slug>.zip` com `index.html` na raiz e confere as entradas ao abrir o arquivo.

## Códigos de saída

- `0`: prévia gerada e validada.
- `1`: erro de parâmetro, config inválida/incompleta, resíduo de exemplo, JSON inválido ou falha no `node --check`.

## Testes

```powershell
cd C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site
powershell -ExecutionPolicy Bypass -File .\tests\test_gerar_previa.ps1
```

Os testes usam diretório temporário, cobrem os 3 nichos e casos negativos, e apagam tudo no `finally`.
