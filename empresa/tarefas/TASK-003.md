# TASK-003: Criação do setor Comercial e agente SDR & Prospecção

- **ID:** TASK-003
- **Título:** Criação do setor Comercial e agente SDR & Prospecção
- **Projeto:** `estrutura-inicial`
- **Setor:** `diretoria` (auditoria: `qualidade`)
- **Responsável:** `ceo` (estruturação) / `qa_engineer` (auditoria)
- **Status:** `CONCLUIDO`
- **Dependências:** `TASK-002`
- **Criado em:** 2026-12-02

## Contexto
Complemento à estruturação de setores e agentes reais no OpenBot para atender à solicitação do Fundador de incluir um especialista dedicado em abordagem e prospecção de clientes (`SDR & Prospecção`) sob o setor `Comercial`, mantendo organograma, documentação e espelho compartilhado atualizados.

## Escopo e Entregáveis
- [x] Seção `Comercial` criada na barra lateral do OpenBot (`0b1cca52-ea84-4485-94e1-f1c3e2a9e359`)
- [x] Agente `SDR & Prospecção` (`agent-8d397b1f-0729-40d2-95b8-2fda8b95b3dd`) criado no OpenBot e vinculado à seção `Comercial`
- [x] `./empresa/agentes/prospeccao_vendas.md`
- [x] `./empresa/organograma.json` atualizado para versão `1.2` com 7 setores e 8 agentes (incluindo `comercial` e `prospeccao_vendas`)
- [x] `./empresa/projetos/README.md` atualizado com a pasta `comercial/` e exigência de aprovação do Fundador para envios/contatos externos
- [x] Espelho compartilhado `C:\Users\CAIO\OpenBot\Shared\empresa\` sincronizado com `./empresa/`

## Critérios de Aceite
1. `./empresa/organograma.json` (versão `1.2`) está em UTF-8 sem BOM, faz parse JSON válido, contém exatamente 7 setores (`diretoria`, `produto`, `desenvolvimento`, `design`, `qualidade`, `marketing`, `comercial`) e 8 agentes (`ceo`, `product_manager`, `tech_lead`, `dev_fullstack`, `ui_ux_designer`, `qa_engineer`, `marketing`, `prospeccao_vendas`), todos com `openbot_section_id` e `openbot_agent_id` preenchidos e não vazios, integridade referencial bidirecional 100%, zero arquivos `.md` órfãos em `./empresa/agentes/`.
2. `./empresa/agentes/prospeccao_vendas.md` existe em UTF-8 sem BOM, contém as 5 seções obrigatórias (`Identidade e Setor`, `Missão e Responsabilidades`, `Limites de Escopo`, `Protocolo de Execução de Tickets`, `Critérios de Qualidade`), proíbe explicitamente enviar mensagens, e-mails, DMs ou contatar clientes reais sem aprovação expressa do Fundador e referencia auditoria pelo `qa_engineer` e status `CONCLUIDO`.
3. `./empresa/scripts/delegar.ps1` passa em `-DryRun` para todos os 7 especialistas (`product_manager`, `tech_lead`, `dev_fullstack`, `ui_ux_designer`, `qa_engineer`, `marketing`, `prospeccao_vendas`) com exit code `0` e `VALIDACAO: OK`.
4. O espelho compartilhado `C:\Users\CAIO\OpenBot\Shared\empresa\` existe e contém cópia íntegra dos mesmos arquivos relativos (mesmos nomes e conteúdo byte a byte) que `./empresa/`.
5. `./empresa/projetos/README.md` documenta a pasta `comercial/` e a exigência de aprovação expressa do Fundador para envios/contatos em `marketing/` e `comercial/`.

## Resumo Técnico (CEO)
- Criada seção `Comercial` (`0b1cca52-ea84-4485-94e1-f1c3e2a9e359`) e agente `SDR & Prospecção` (`agent-8d397b1f-0729-40d2-95b8-2fda8b95b3dd`) no OpenBot, devidamente vinculados.
- Criado `./empresa/agentes/prospeccao_vendas.md`, atualizado `./empresa/organograma.json` para `v1.2` e atualizado `./empresa/projetos/README.md`.
- Espelhada a pasta `./empresa/` completa para `C:\Users\CAIO\OpenBot\Shared\empresa\`.
- Auditoria independente encaminhada ao subagente `qa_engineer`.

## Auditoria de QA
- **Data/Hora:** 2026-12-02 18:15:55 -03:00 (2026-12-02T21:15:55Z)
- **Auditor:** `qa_engineer`
- **Veredito:** `APROVADO`

### Checklist dos Critérios de Aceite
1. **Critério 1 (`organograma.json` v1.2, UTF-8 sem BOM, 7 setores, 8 agentes, IDs OpenBot, integridade referencial e zero órfãos) — PASSOU**
   - Evidência: `./empresa/organograma.json` em UTF-8 estrito sem BOM (`not raw.startswith(b'\xef\xbb\xbf')`), parse válido via `json.loads`, `empresa.versao_schema == "1.2"`, exatamente 7 setores (`diretoria`, `produto`, `desenvolvimento`, `design`, `qualidade`, `marketing`, `comercial`) e 8 agentes (`ceo`, `product_manager`, `tech_lead`, `dev_fullstack`, `ui_ux_designer`, `qa_engineer`, `marketing`, `prospeccao_vendas`). Todos os 7 `openbot_section_id` e 8 `openbot_agent_id` são não vazios, únicos e em formato UUID/`agent-<uuid>` válido, incluindo `comercial` (`0b1cca52-ea84-4485-94e1-f1c3e2a9e359`) e `prospeccao_vendas` (`agent-8d397b1f-0729-40d2-95b8-2fda8b95b3dd`) conforme `TASK-003.md`. Integridade referencial bidirecional `setores[].agentes <-> agentes[].id`/`setor` 100% válida; todos os 7 `prompt_path != null` existem, não estão vazios e estão em UTF-8 sem BOM; 0 arquivos `.md` órfãos em `./empresa/agentes/`.
2. **Critério 2 (`./empresa/agentes/prospeccao_vendas.md`) — PASSOU**
   - Evidência: arquivo existe em UTF-8 estrito sem BOM, contém as 5 seções obrigatórias (`Identidade e Setor`, `Missão e Responsabilidades`, `Limites de Escopo`, `Protocolo de Execução de Tickets`, `Critérios de Qualidade`), proíbe explicitamente enviar mensagens, e-mails, DMs, ligar ou contatar clientes reais sem aprovação expressa do Fundador via CEO, e referencia auditoria pelo `qa_engineer` e transição para `CONCLUIDO`.
3. **Critério 3 (`./empresa/scripts/delegar.ps1` com `-DryRun` e `-Task TASK-003` para os 7 especialistas) — PASSOU**
   - Evidência: parser AST em Windows PowerShell `5.1.19041.6456` retornou `AST_Errors=0`; execuções reais com `-DryRun` e `-Task TASK-003` para `product_manager`, `tech_lead`, `dev_fullstack`, `ui_ux_designer`, `qa_engineer`, `marketing` e `prospeccao_vendas` retornaram todas `EXIT_CODE=0` e `VALIDACAO: OK` (com `INTERPRETER_STATUS: NAO_INSTALADO`). O script espelhado em `C:\Users\CAIO\OpenBot\Shared\empresa\scripts\delegar.ps1` retornou `EXIT_CODE=0` e `VALIDACAO: OK` para `prospeccao_vendas`, e os casos negativos (`ceo`, `inexistente`, `TASK-999`) retornaram `EXIT_CODE=1`.
4. **Critério 4 (Espelho compartilhado `C:\Users\CAIO\OpenBot\Shared\empresa\`) — PASSOU**
   - Evidência: comparação recursiva via Python confirmou exatamente os mesmos 4 subdiretórios (`agentes`, `projetos`, `scripts`, `tarefas`) e os mesmos 14 arquivos relativos com conteúdo idêntico byte a byte entre `./empresa/` e `C:\Users\CAIO\OpenBot\Shared\empresa\`, todos em UTF-8 sem BOM (`Arquivos com BOM: []`) e 0 segredos detectados (`SECRET_SCAN: 0 hits`).
5. **Critério 5 (`./empresa/projetos/README.md`) — PASSOU**
   - Evidência: arquivo em UTF-8 estrito sem BOM documentando explicitamente `comercial/` na estrutura padrão de projeto e a regra obrigatória exigindo aprovação expressa do Fundador antes de qualquer publicação, envio de mensagem, e-mail ou contato com clientes reais para rascunhos em `marketing/` e `comercial/`.

### Comandos Executados e Resultados Observados
- Validação estrutural, encoding, integridade referencial, regras de negócio, comparação byte a byte e varredura de segredos via Python (`python -` via stdin): `EXIT_CODE=0`, `PYTHON_VALIDATION: OK` (7 setores, 8 agentes, 7 prompt files sem órfãos, 4 diretórios e 14 arquivos sincronizados byte a byte, `Arquivos com BOM: []`, `SECRET_SCAN: 0 hits`).
- Validação em Windows PowerShell `5.1.19041.6456` (`[System.Management.Automation.Language.Parser]::ParseFile` + `delegar.ps1 -DryRun`): `AST_Errors=0`; todos os 7 especialistas com `-Task TASK-003 -DryRun` retornaram `EXIT_CODE=0` e `VALIDACAO: OK`; espelho compartilhado (`prospeccao_vendas`) retornou `EXIT_CODE=0` e `VALIDACAO: OK`; casos negativos (`ceo`, `inexistente`, `TASK-999`) retornaram `EXIT_CODE=1` com erro controlado.

### Defeitos Bloqueantes e Observações
- **Defeitos bloqueantes:** Nenhum.
- **Limitações observadas (não bloqueantes):**
  1. A existência e vinculação viva da seção `Comercial` e do agente `SDR & Prospecção` no runtime/UI interno do OpenBot não foram consultadas diretamente por estarem fora do escopo de leitura local (`./empresa/`) deste subagente; a validação cobriu integralmente os registros estruturais em `organograma.json` e `TASK-003.md`.
  2. O binário `interpreter` (Open Interpreter) permanece ausente no ambiente (`INTERPRETER_STATUS: NAO_INSTALADO`), restringindo a validação de `delegar.ps1` ao modo `-DryRun` e testes negativos.
