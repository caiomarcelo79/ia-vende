# TASK-002: Criação dos setores e agentes reais no OpenBot (com Design) e workspace compartilhado

- **ID:** TASK-002
- **Título:** Criação dos setores e agentes reais no OpenBot (com Design) e workspace compartilhado
- **Projeto:** `estrutura-inicial`
- **Setor:** `diretoria` (auditoria: `qualidade`)
- **Responsável:** `ceo` (estruturação) / `qa_engineer` (auditoria)
- **Status:** `CONCLUIDO`
- **Dependências:** `TASK-001`
- **Criado em:** 2026-12-02

## Contexto
Expansão da empresa autônoma local para materializar os setores na barra lateral do OpenBot e instanciar agentes reais dedicados por especialidade — incluindo a equipe de Desenvolvimento (`Tech Lead` + `Dev Fullstack`), o novo setor de `Design` (`UI/UX Designer`), `Produto`, `Qualidade (QA)` e `Marketing` — mantendo a pasta compartilhada `C:\Users\CAIO\OpenBot\Shared\empresa\` sincronizada com `./empresa/`.

## Escopo e Entregáveis
- [x] 6 seções criadas na barra lateral do OpenBot:
  - `Diretoria Executiva` (`9fb6bb55-9052-4f8f-9cdd-dced372dada8`)
  - `Produto` (`69be6e8b-e59f-4cef-bfc4-89a0e279b587`)
  - `Desenvolvimento` (`ea144480-cd6c-4f30-be6c-66c119be13f4`)
  - `Design` (`56936f5d-31f0-4790-bac2-df4f3884c110`)
  - `Qualidade (QA)` (`c8091a30-2b2a-4927-a6cb-eda3bf34e3b5`)
  - `Marketing` (`7a704d9c-fc8d-43e8-becb-45c29ac8de7e`)
- [x] 6 novos agentes reais criados no OpenBot e vinculados (junto ao CEO) às respectivas seções:
  - `Dono de tudo` (`agent-53d1af67-da72-4d92-b706-9f07a5000476`) -> `Diretoria Executiva`
  - `Product Manager` (`agent-c3baecca-babf-451f-9aa3-e0dd60041cac`) -> `Produto`
  - `Tech Lead` (`agent-915e3f9c-7bb7-4655-b28a-c795627f8143`) -> `Desenvolvimento`
  - `Dev Fullstack` (`agent-6349ab62-9dc5-41dc-a517-3ec5882579b5`) -> `Desenvolvimento`
  - `UI/UX Designer` (`agent-421fb97b-1164-4603-bb2a-c8b867d6a441`) -> `Design`
  - `QA Engineer` (`agent-1523e8e0-6236-4900-b834-82af4bf6a9c1`) -> `Qualidade (QA)`
  - `Marketing & Growth` (`agent-3850a142-640c-4168-b350-ce8a23895fc1`) -> `Marketing`
- [x] `./empresa/agentes/ui_ux_designer.md`
- [x] `./empresa/organograma.json` atualizado para versão `1.1` com os 6 setores, 7 agentes e respectivos IDs OpenBot (`openbot_section_id` e `openbot_agent_id`)
- [x] `./empresa/projetos/README.md` atualizado com a pasta `design/` e referência ao espelho compartilhado
- [x] Espelho compartilhado criado e sincronizado em `C:\Users\CAIO\OpenBot\Shared\empresa\`

## Critérios de Aceite
1. `./empresa/organograma.json` (versão `1.1`) está em UTF-8 sem BOM, faz parse JSON válido, contém exatamente 6 setores (`diretoria`, `produto`, `desenvolvimento`, `design`, `qualidade`, `marketing`) e 7 agentes (`ceo`, `product_manager`, `tech_lead`, `dev_fullstack`, `ui_ux_designer`, `qa_engineer`, `marketing`), todos com `openbot_section_id` e `openbot_agent_id` preenchidos e não vazios, integridade referencial bidirecional 100%, zero arquivos `.md` órfãos em `./empresa/agentes/`.
2. `./empresa/agentes/ui_ux_designer.md` existe em UTF-8 sem BOM, contém as 5 seções obrigatórias (`Identidade e Setor`, `Missão e Responsabilidades`, `Limites de Escopo`, `Protocolo de Execução de Tickets`, `Critérios de Qualidade`) e referencia auditoria pelo `qa_engineer` e status `CONCLUIDO`.
3. `./empresa/scripts/delegar.ps1` passa em `-DryRun` para todos os 6 especialistas (`product_manager`, `tech_lead`, `dev_fullstack`, `ui_ux_designer`, `qa_engineer`, `marketing`) com exit code `0` e `VALIDACAO: OK`.
4. O espelho compartilhado `C:\Users\CAIO\OpenBot\Shared\empresa\` existe e contém cópia íntegra dos mesmos arquivos relativos (mesmos nomes e conteúdo byte a byte) que `./empresa/`.
5. `./empresa/projetos/README.md` documenta a pasta `design/` e o workspace compartilhado `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\`.

## Resumo Técnico (CEO)
- Criadas 6 seções na barra lateral do OpenBot e 6 novos agentes persistentes herdados do modelo atual do CEO, totalizando 7 agentes ativos organizados por setor.
- Criado `./empresa/agentes/ui_ux_designer.md`, atualizado `./empresa/organograma.json` (v1.1) com IDs reais do OpenBot e atualizado `./empresa/projetos/README.md`.
- Espelhada a pasta `./empresa/` completa para `C:\Users\CAIO\OpenBot\Shared\empresa\`.
- Validação independente pendente de execução pelo subagente `qa_engineer`.

## Auditoria de QA
- **Data/Hora:** 2026-12-02 18:13:54 -03:00 (2026-12-02T21:13:54Z)
- **Auditor:** `qa_engineer`
- **Veredito:** `APROVADO`

### Checklist dos Critérios de Aceite
1. **Critério 1 (`organograma.json` v1.1, UTF-8 sem BOM, 6 setores, 7 agentes, IDs OpenBot, integridade referencial e zero órfãos) — PASSOU**
   - Evidência: `./empresa/organograma.json` em UTF-8 estrito sem BOM (`not raw.startswith(b'\xef\xbb\xbf')`), parse válido via `json.loads`, `empresa.versao_schema == "1.1"`, exatamente 6 setores (`diretoria`, `produto`, `desenvolvimento`, `design`, `qualidade`, `marketing`) e 7 agentes (`ceo`, `product_manager`, `tech_lead`, `dev_fullstack`, `ui_ux_designer`, `qa_engineer`, `marketing`). Todos os 6 `openbot_section_id` e 7 `openbot_agent_id` são strings não vazias, únicas e em formato UUID/`agent-<uuid>` válido, correspondendo integralmente às associações descritas em `TASK-002.md`. Integridade referencial bidirecional `setores[].agentes <-> agentes[].id`/`setor` 100% válida; todos os 6 `prompt_path != null` existem, não estão vazios e estão em UTF-8 sem BOM; 0 arquivos `.md` órfãos em `./empresa/agentes/`.
2. **Critério 2 (`./empresa/agentes/ui_ux_designer.md`) — PASSOU**
   - Evidência: arquivo existe em UTF-8 estrito sem BOM, contém as 5 seções obrigatórias (`Identidade e Setor`, `Missão e Responsabilidades`, `Limites de Escopo`, `Protocolo de Execução de Tickets`, `Critérios de Qualidade`) e referencia explicitamente auditoria pelo `qa_engineer` e transição para `CONCLUIDO`.
3. **Critério 3 (`./empresa/scripts/delegar.ps1` com `-DryRun` para os 6 especialistas) — PASSOU**
   - Evidência: parser AST em Windows PowerShell `5.1.19041.6456` retornou `AST_Errors=0`; execuções reais com `-DryRun` e `-Task TASK-002` para `product_manager`, `tech_lead`, `dev_fullstack`, `ui_ux_designer`, `qa_engineer` e `marketing` retornaram todas `EXIT_CODE=0` e `VALIDACAO: OK` (com `INTERPRETER_STATUS: NAO_INSTALADO`). O script espelhado em `C:\Users\CAIO\OpenBot\Shared\empresa\scripts\delegar.ps1` também retornou `EXIT_CODE=0` e `VALIDACAO: OK` para `ui_ux_designer`, e os casos negativos (`ceo`, `inexistente`, `TASK-999`) retornaram `EXIT_CODE=1`.
4. **Critério 4 (Espelho compartilhado `C:\Users\CAIO\OpenBot\Shared\empresa\`) — PASSOU**
   - Evidência: comparação recursiva via Python confirmou exatamente os mesmos 4 subdiretórios (`agentes`, `projetos`, `scripts`, `tarefas`) e os mesmos 12 arquivos relativos com conteúdo idêntico byte a byte entre `./empresa/` e `C:\Users\CAIO\OpenBot\Shared\empresa\`, todos em UTF-8 sem BOM (`Arquivos com BOM: []`).
5. **Critério 5 (`./empresa/projetos/README.md`) — PASSOU**
   - Evidência: arquivo em UTF-8 estrito sem BOM documentando explicitamente `design/` na estrutura de projeto e o workspace compartilhado `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\`.

### Comandos Executados e Resultados Observados
- Validação estrutural, encoding, integridade referencial e comparação byte a byte via Python (`python -` via stdin): `EXIT_CODE=0`, `PYTHON_VALIDATION: OK` (6 setores, 7 agentes, 6 prompt files sem órfãos, 4 diretórios e 12 arquivos sincronizados byte a byte, 0 arquivos com BOM).
- Validação complementar semântica, unicidade/formato de UUIDs e varredura de segredos via Python (`python -` via stdin): `EXIT_CODE=0`, `EXTRA_CHECKS: OK`, `UUID_VALIDATION: OK`, `TASK002_MAPPING_MATCH: OK`, `SECRET_SCAN: 0 hits`.
- Validação em Windows PowerShell `5.1.19041.6456` (`[System.Management.Automation.Language.Parser]::ParseFile` + `delegar.ps1 -DryRun`): `AST_Errors=0`; todos os 6 especialistas retornaram `EXIT_CODE=0` e `VALIDACAO: OK`; espelho compartilhado (`ui_ux_designer`) retornou `EXIT_CODE=0` e `VALIDACAO: OK`; casos negativos (`ceo`, `inexistente`, `TASK-999`) retornaram `EXIT_CODE=1` com mensagens de erro controladas.

### Defeitos Bloqueantes e Observações
- **Defeitos bloqueantes:** Nenhum.
- **Limitações observadas (não bloqueantes):**
  1. A existência e vinculação efetiva das 6 seções e 7 agentes na barra lateral/runtime interno do OpenBot não foram consultadas diretamente por estarem fora do escopo de leitura local (`./empresa/`) deste subagente; a validação cobriu integralmente os registros estruturais em `organograma.json` e `TASK-002.md`.
  2. O binário `interpreter` (Open Interpreter) permanece ausente no ambiente (`INTERPRETER_STATUS: NAO_INSTALADO`), limitando a validação de `delegar.ps1` ao modo `-DryRun` e fluxos negativos.
- **Observação informativa:** os 5 arquivos de especialistas criados na `TASK-001` (`product_manager.md`, `tech_lead.md`, `dev_fullstack.md`, `qa_engineer.md`, `marketing.md`) permanecem íntegros em UTF-8 sem BOM, porém ainda não mencionam explicitamente `C:\Users\CAIO\OpenBot\Shared\empresa\` como faz `ui_ux_designer.md` (melhoria opcional futura, fora do escopo de aceite da `TASK-002`).
