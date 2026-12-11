# TASK-004: Alocação de modelos de IA e níveis de esforço por agente

- **ID:** TASK-004
- **Título:** Alocação de modelos de IA e níveis de esforço por agente
- **Projeto:** `estrutura-inicial`
- **Setor:** `diretoria` (auditoria: `qualidade`)
- **Responsável:** `ceo` (configuração) / `qa_engineer` (auditoria)
- **Status:** `CONCLUIDO`
- **Dependências:** `TASK-003`
- **Criado em:** 2026-12-02

## Contexto
Por orientação do Fundador, os 7 agentes especialistas no OpenBot receberam atribuição individual de provedor, modelo de IA (entre `antigravity` / Gemini e `opencode`) e nível de esforço (`reasoningEffort`) para equilibrar inteligência de planejamento e economia de tokens em tarefas operacionais, visuais e de alto volume de código. O CEO (`Dono de tudo`) foi mantido no modelo configurado pelo Fundador (`antigravity` / `gemini-pro-orchestrator-neon`).

## Matriz Aplicada e Confirmada (`openbot.read_agent`)
| Agente | ID OpenBot | Provedor | Modelo | Esforço | Tier de Custo |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `ceo` (Dono de tudo) | `agent-53d1af67-da72-4d92-b706-9f07a5000476` | `antigravity` | `gemini-pro-orchestrator-neon` | `automatico` | `orquestrador_misto` |
| `tech_lead` | `agent-915e3f9c-7bb7-4655-b28a-c795627f8143` | `antigravity` | `gemini-4-neon` | `medium` | `planejamento_critico` |
| `product_manager` | `agent-c3baecca-babf-451f-9aa3-e0dd60041cac` | `antigravity` | `gemini-4-carbon` | `medium` | `planejamento_equilibrado` |
| `qa_engineer` | `agent-1523e8e0-6236-4900-b834-82af4bf6a9c1` | `antigravity` | `gemini-4-hydrogen` | `low` | `auditoria_economica` |
| `marketing` | `agent-3850a142-640c-4168-b350-ce8a23895fc1` | `antigravity` | `gemini-4-hydrogen` | `low` | `conteudo_economico` |
| `dev_fullstack` | `agent-6349ab62-9dc5-41dc-a517-3ec5882579b5` | `opencode` | `opencode/deepseek-v4.1-flash-free` | `low` | `execucao_gratuita` |
| `ui_ux_designer` | `agent-421fb97b-1164-4603-bb2a-c8b867d6a441` | `opencode` | `opencode/nemotron-3.5-super-vl-free` | `low` | `visual_gratuito_vl` |
| `prospeccao_vendas` | `agent-8d397b1f-0729-40d2-95b8-2fda8b95b3dd` | `opencode` | `opencode/deepseek-v4.1-flash-free` | `low` | `operacional_gratuito` |

## Escopo e Entregáveis
- [x] Configuração de `provider`, `model` e `reasoningEffort` aplicada nos 7 especialistas no OpenBot e confirmada via `openbot.read_agent`.
- [x] `./empresa/organograma.json` atualizado para versão `1.3` incluindo o objeto `modelo_ia` em todos os 8 agentes.
- [x] `./empresa/tarefas/TASK-004.md` criado com a matriz completa.
- [x] Espelho compartilhado `C:\Users\CAIO\OpenBot\Shared\empresa\` sincronizado com `./empresa/`.

## Critérios de Aceite
1. `./empresa/organograma.json` (versão `1.3`) está em UTF-8 sem BOM, faz parse JSON válido, mantém 7 setores e 8 agentes com integridade referencial bidirecional 100% e zero arquivos `.md` órfãos em `./empresa/agentes/`.
2. Todos os 8 agentes em `organograma.json` possuem o objeto `modelo_ia` com as 4 chaves obrigatórias (`provider`, `model`, `reasoning_effort`, `tier_custo`) preenchidas e coerentes com os valores permitidos do `openbot.list_models` e exatamente iguais aos da tabela deste ticket.
3. `./empresa/scripts/delegar.ps1` passa em `-DryRun` com `-Task TASK-004` para todos os 7 especialistas (`product_manager`, `tech_lead`, `dev_fullstack`, `ui_ux_designer`, `qa_engineer`, `marketing`, `prospeccao_vendas`) com `EXIT_CODE=0` e `VALIDACAO: OK`.
4. O espelho compartilhado `C:\Users\CAIO\OpenBot\Shared\empresa\` existe e contém cópia íntegra dos mesmos arquivos relativos (mesmos nomes e conteúdo byte a byte) que `./empresa/`.

## Resumo Técnico (CEO)
- Todos os 7 especialistas atualizados via `openbot.update_profile` / `openbot.update_agents` e conferidos via `openbot.read_agent` (sem erros e sem `pendingRuntime` pendente).
- `./empresa/organograma.json` atualizado para `v1.3` com metadados `modelo_ia` completos.
- Pasta `./empresa/` espelhada para `C:\Users\CAIO\OpenBot\Shared\empresa\`.
- Auditoria independente encaminhada ao subagente `qa_engineer`.

## Auditoria de QA
- **Data/Hora:** 2026-12-02 18:21:06 -03:00 (2026-12-02T21:21:06Z)
- **Auditor:** `qa_engineer`
- **Veredito:** `APROVADO`

### Checklist dos Critérios de Aceite
1. **Critério 1 (`organograma.json` v1.3, UTF-8 sem BOM, 7 setores, 8 agentes, integridade referencial e zero órfãos) — PASSOU**
   - Evidência: `./empresa/organograma.json` em UTF-8 estrito sem BOM (`not raw.startswith(b'\xef\xbb\xbf')`), parse válido via `json.loads`, `empresa.versao_schema == "1.3"`, exatamente 7 setores (`diretoria`, `produto`, `desenvolvimento`, `design`, `qualidade`, `marketing`, `comercial`) e 8 agentes (`ceo`, `product_manager`, `tech_lead`, `dev_fullstack`, `ui_ux_designer`, `qa_engineer`, `marketing`, `prospeccao_vendas`), integridade referencial bidirecional `setores[].agentes <-> agentes[].id`/`setor` 100% válida, 7 `prompt_path != null` existentes/não vazios em UTF-8 sem BOM e 0 arquivos `.md` órfãos em `./empresa/agentes/`.
2. **Critério 2 (Objeto `modelo_ia` nos 8 agentes e coerência com a matriz de `TASK-004.md`) — PASSOU (com limitação observada)**
   - Evidência: parser via Python da tabela Markdown de `TASK-004.md` confirmou correspondência 100% exata para todos os 8 agentes entre `organograma.json` e a matriz do ticket nas 4 chaves obrigatórias de `modelo_ia` (`provider`, `model`, `reasoning_effort`, `tier_custo`) e no `openbot_agent_id`, todos preenchidos e não vazios. *(Limitação: consulta direta a `openbot.list_models` e `openbot.read_agent` não executada pelo subagente por ausência dessas ferramentas no escopo local; ver seção de limitações.)*
3. **Critério 3 (`./empresa/scripts/delegar.ps1` com `-DryRun` e `-Task TASK-004` para os 7 especialistas) — PASSOU**
   - Evidência: parser AST em Windows PowerShell `5.1.19041.6456` retornou `AST_Errors=0`; execuções reais com `-DryRun` e `-Task TASK-004` para `product_manager`, `tech_lead`, `dev_fullstack`, `ui_ux_designer`, `qa_engineer`, `marketing` e `prospeccao_vendas` retornaram todas `EXIT_CODE=0` e `VALIDACAO: OK` (com `INTERPRETER_STATUS: NAO_INSTALADO`). O script espelhado em `C:\Users\CAIO\OpenBot\Shared\empresa\scripts\delegar.ps1` (`qa_engineer`) retornou `EXIT_CODE=0` e `VALIDACAO: OK`, e os casos negativos (`ceo`, `inexistente`, `TASK-999`) retornaram `EXIT_CODE=1`.
4. **Critério 4 (Espelho compartilhado `C:\Users\CAIO\OpenBot\Shared\empresa\`) — PASSOU**
   - Evidência: comparação recursiva via Python confirmou exatamente os mesmos 4 subdiretórios (`agentes`, `projetos`, `scripts`, `tarefas`) e os mesmos 15 arquivos relativos com conteúdo idêntico byte a byte entre `./empresa/` e `C:\Users\CAIO\OpenBot\Shared\empresa\`, todos em UTF-8 sem BOM (`Arquivos com BOM: []`) e 0 segredos detectados (`SECRET_SCAN: 0 hits`).

### Comandos Executados e Resultados Observados
- Validação estrutural, encoding, integridade referencial, comparação exata da matriz `modelo_ia` vs tabela de `TASK-004.md`, comparação byte a byte e varredura de segredos via Python (`python -` via stdin): `EXIT_CODE=0`, `PYTHON_VALIDATION: OK` (7 setores, 8 agentes, 8 objetos `modelo_ia` validados, 4 diretórios e 15 arquivos sincronizados byte a byte, `Arquivos com BOM: []`, `SECRET_SCAN: 0 hits`).
- Validação em Windows PowerShell `5.1.19041.6456` (`[System.Management.Automation.Language.Parser]::ParseFile` + `delegar.ps1 -DryRun`): `AST_Errors=0`; todos os 7 especialistas com `-Task TASK-004 -DryRun` retornaram `EXIT_CODE=0` e `VALIDACAO: OK`; espelho compartilhado (`qa_engineer`) retornou `EXIT_CODE=0` e `VALIDACAO: OK`; casos negativos (`ceo`, `inexistente`, `TASK-999`) retornaram `EXIT_CODE=1` com erro controlado.

### Defeitos Bloqueantes e Observações
- **Defeitos bloqueantes:** Nenhum.
- **Limitações observadas (não bloqueantes):**
  1. As ferramentas internas `openbot.list_models` e `openbot.read_agent` não estão disponíveis no escopo de terminal/arquivos deste subagente `qa_engineer`; portanto, a conformidade dos modelos em `openbot.list_models` e a aplicação viva nos perfis dos 7 agentes no runtime OpenBot foram registradas conforme evidência declarada pelo CEO e validadas integralmente contra os artefatos locais (`organograma.json` e matriz de `TASK-004.md`).
  2. O binário `interpreter` (Open Interpreter) permanece ausente no ambiente (`INTERPRETER_STATUS: NAO_INSTALADO`), restringindo a validação de `delegar.ps1` ao modo `-DryRun` e testes negativos.
