# TASK-014: Rebalanceamento de modelos entre Gemini Neon e OpenCode Go

- **ID:** TASK-014
- **Título:** Rebalanceamento de modelos entre Gemini Neon e OpenCode Go
- **Projeto:** `estrutura-inicial`
- **Setor:** `diretoria` (auditoria: `qualidade`)
- **Responsável:** `ceo` (configuração) / `qa_engineer` (auditoria)
- **Status:** `CONCLUIDO`
- **Dependências:** `TASK-004`
- **Criado em:** 2026-12-03

## Contexto
Com a ativação do provedor **OpenCode Go** pelo Fundador, os 9 agentes da empresa foram rebalanceados para concentrar a cota de **Gemini Neon** (`antigravity`) exclusivamente nos papéis de direção e planejamento estratégico (`ceo`, `product_manager`, `tech_lead`) e migrar todos os 6 especialistas operacionais, visuais, de execução e de auditoria para modelos `opencode-go/...` (`provider: "opencode"`), equilibrando custo, velocidade e inteligência por função.

## Matriz Aplicada e Confirmada (`openbot.read_agent`)
| Agente | ID OpenBot | Provedor | Modelo | Esforço | Tier de Custo |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `ceo` (Dono de tudo) | `agent-53d1af67-da72-4d92-b706-9f07a5000476` | `antigravity` | `gemini-pro-orchestrator-neon` | `automatico` | `orquestrador_neon` |
| `product_manager` | `agent-c3baecca-babf-451f-9aa3-e0dd60041cac` | `antigravity` | `gemini-4-neon` | `medium` | `planejamento_neon` |
| `tech_lead` | `agent-915e3f9c-7bb7-4655-b28a-c795627f8143` | `antigravity` | `gemini-4-neon` | `medium` | `planejamento_critico_neon` |
| `dev_fullstack` | `agent-6349ab62-9dc5-41dc-a517-3ec5882579b5` | `opencode` | `opencode-go/deepseek-v4.1-flash` | `low` | `opencode_go_codigo_eficiente` |
| `landing_pages` | `agent-a5b1b2b6-8914-42ec-86b0-35d1e40c0d49` | `opencode` | `opencode-go/glm-5.4` | `low` | `opencode_go_frontend_conversao` |
| `ui_ux_designer` | `agent-421fb97b-1164-4603-bb2a-c8b867d6a441` | `opencode` | `opencode-go/gemini-4-argon` | `low` | `opencode_go_visual_leve` |
| `qa_engineer` | `agent-1523e8e0-6236-4900-b834-82af4bf6a9c1` | `opencode` | `opencode-go/claude-haiku-5-5` | `medium` | `opencode_go_auditoria_precisa` |
| `marketing` | `agent-3850a142-640c-4168-b350-ce8a23895fc1` | `opencode` | `opencode-go/claude-haiku-5-5` | `low` | `opencode_go_copy_eficiente` |
| `prospeccao_vendas` | `agent-8d397b1f-0729-40d2-95b8-2fda8b95b3dd` | `opencode` | `opencode-go/deepseek-v4.1-flash` | `low` | `opencode_go_operacional_escala` |

## Escopo e Entregáveis
- [x] 7 atualizações de perfil aplicadas no OpenBot (`product_manager` em `gemini-4-neon`, e `qa_engineer`, `marketing`, `landing_pages`, `ui_ux_designer`, `dev_fullstack` e `prospeccao_vendas` em `opencode-go/...`) e confirmadas via `openbot.read_agent` (mantendo `ceo` e `tech_lead` em Neon).
- [x] `./empresa/organograma.json` atualizado para versão `1.5` refletindo os 7 setores, os 9 agentes e a nova matriz `modelo_ia`.
- [x] `./empresa/tarefas/TASK-014.md` criado com a matriz completa.
- [x] `C:\Users\CAIO\OpenBot\Shared\empresa\organograma.json` e `C:\Users\CAIO\OpenBot\Shared\empresa\tarefas\TASK-014.md` sincronizados sem apagar nem sobrescrever arquivos ativos de `Shared\empresa\`.

## Critérios de Aceite
1. `./empresa/organograma.json` (`v1.5`) está em UTF-8 sem BOM, faz parse JSON válido, mantém 7 setores e 9 agentes (incluindo `landing_pages`) com integridade referencial bidirecional 100% e zero `.md` órfãos em `./empresa/agentes/`.
2. Todos os 9 agentes em `organograma.json` possuem `modelo_ia` (`provider`, `model`, `reasoning_effort`, `tier_custo`) 100% coerente com a tabela deste ticket: planejamento/diretoria (`ceo`, `product_manager`, `tech_lead`) em Gemini Neon (`antigravity`), e os 6 demais especialistas em modelos `opencode-go/...` (`provider: "opencode"`).
3. `./empresa/scripts/delegar.ps1` passa em `-DryRun` com `-Task TASK-014` para todos os 8 especialistas (`product_manager`, `tech_lead`, `dev_fullstack`, `landing_pages`, `ui_ux_designer`, `qa_engineer`, `marketing`, `prospeccao_vendas`) com `EXIT_CODE=0` e `VALIDACAO: OK`.
4. `C:\Users\CAIO\OpenBot\Shared\empresa\organograma.json` e `C:\Users\CAIO\OpenBot\Shared\empresa\tarefas\TASK-014.md` existem e são idênticos byte a byte aos respectivos arquivos em `./empresa/`, preservando integralmente os demais arquivos e projetos de `Shared\empresa\` (como `projetos\ia-vende-site`).

## Resumo Técnico (CEO)
- Rebalanceados os 7 especialistas necessários no OpenBot (`product_manager` promovido para `gemini-4-neon`; `qa_engineer` e `marketing` em `opencode-go/claude-haiku-5-5`; `landing_pages` em `opencode-go/glm-5.4`; `ui_ux_designer` em `opencode-go/gemini-4-argon`; `dev_fullstack` e `prospeccao_vendas` em `opencode-go/deepseek-v4.1-flash`), todos confirmados via `openbot.read_agent`.
- Atualizado `./empresa/organograma.json` para `v1.5` e criado `./empresa/tarefas/TASK-014.md`.
- Copiados apenas `organograma.json` e `TASK-014.md` para `C:\Users\CAIO\OpenBot\Shared\empresa\`, preservando intactos os arquivos vivos do projeto `ia-vende-site`.
- Auditoria independente encaminhada ao `qa_engineer`.

## Auditoria de QA
- **Auditor:** `qa_engineer` (`agent-1523e8e0-6236-4900-b834-82af4bf6a9c1`)
- **Data/Hora da Auditoria:** 2026-12-03T16:41-03:00 (`2026-12-03T19:41Z`)
- **Veredito:** `APROVADO`

### Checklist dos Critérios de Aceite
1. **Critério 1 — Estrutura, encoding e integridade do `organograma.json` (`v1.5`):** **PASSOU**
   - Evidência: `./empresa/organograma.json` em UTF-8 sem BOM (`utf8_nobom=True`), parse JSON válido, `empresa.versao_schema == "1.5"`, `7` setores (`openbot_section_id` únicos) e `9` agentes (`openbot_agent_id` únicos, incluindo `landing_pages`). Integridade referencial bidirecional 100% consistente entre `setores[].agentes` e `agentes[].setor`. `8` `prompt_path != null` (`ceo` com `null`), todos os `8` arquivos `.md` em `./empresa/agentes/` existentes, não vazios e em UTF-8 sem BOM; `0` arquivos `.md` órfãos e `0` faltantes.
2. **Critério 2 — Coerência de `modelo_ia` e política Neon vs. OpenCode Go:** **PASSOU**
   - Evidência: Todos os `9` agentes possuem `modelo_ia` com as 4 chaves obrigatórias (`provider`, `model`, `reasoning_effort`, `tier_custo`) preenchidas e 100% idênticas (incluindo `openbot_agent_id`) às `9` linhas da tabela Markdown de `TASK-014.md`. Política confirmada: `ceo` (`antigravity` / `gemini-pro-orchestrator-neon`), `product_manager` (`antigravity` / `gemini-4-neon`) e `tech_lead` (`antigravity` / `gemini-4-neon`); os demais `6` especialistas (`dev_fullstack`, `landing_pages`, `ui_ux_designer`, `qa_engineer`, `marketing`, `prospeccao_vendas`) usam `provider == "opencode"` e `model` com prefixo `opencode-go/`.
3. **Critério 3 — Validação de `./empresa/scripts/delegar.ps1 -DryRun`:** **PASSOU**
   - Evidência: Execução real em Windows PowerShell 5.1 (`powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\empresa\scripts\delegar.ps1 -Agente <id> -Task TASK-014 -DryRun`) para todos os `8` especialistas (`product_manager`, `tech_lead`, `dev_fullstack`, `landing_pages`, `ui_ux_designer`, `qa_engineer`, `marketing`, `prospeccao_vendas`) retornou `EXIT_CODE=0` e `VALIDACAO: OK` (`8/8`). Casos negativos também validados: `-Agente ceo`, `-Agente fantasma` e `-Task TASK-999` falharam conforme esperado com `EXIT_CODE=1`.
4. **Critério 4 — Sincronização byte a byte e preservação de `Shared\empresa\`:** **PASSOU**
   - Evidência: `./empresa/organograma.json` idêntico byte a byte a `C:\Users\CAIO\OpenBot\Shared\empresa\organograma.json` (`sha256: cd3bf37bff798470e7e6b6a06e7b2408ebf7dd8deb8161d515e231877b779d5c`). `./empresa/tarefas/TASK-014.md` idêntico byte a byte a `C:\Users\CAIO\OpenBot\Shared\empresa\tarefas\TASK-014.md` antes do registro deste laudo (`sha256: 7de597deacfcd91b101fedde3da1ff7a7257d158c504a5f5bebfe5af1ee7a549`) e ressicronizado após a conclusão da auditoria. Diretório `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site` preservado (`115` arquivos) e `15` arquivos de `Shared\empresa\tarefas\` preservados sem sobrescritas indevidas.

### Comandos Executados e Resultados Observados
- Validação Python inline (`python -`): verificou UTF-8 sem BOM, `json.loads`, `versao_schema=1.5`, `7` setores, `9` agentes, integridade referencial bidirecional, unicidade de IDs OpenBot, `8` prompts existentes/não vazios (`0` órfãos), aderência 100% de `modelo_ia` à tabela de `TASK-014.md` e à política Neon/OpenCode Go, comparação byte a byte com `Shared\empresa\`, existência de `TASK-004.md` (`CONCLUIDO`) e integridade de `Shared\empresa\projetos\ia-vende-site` (`115` arquivos). Resultado: `PYTHON_VALIDATION: ALL_CHECKS_PASSED` (exit code `0`).
- Validação PowerShell (`powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\empresa\scripts\delegar.ps1 ... -DryRun`): `8` execuções positivas para os especialistas (`EXIT_CODE=0`, `VALIDACAO: OK`) + `3` execuções negativas (`EXIT_CODE=1`). Resultado: `DELEGAR_ALL_OK=True`.
- Verificação pós-laudo: cópia de `TASK-014.md` para `C:\Users\CAIO\OpenBot\Shared\empresa\tarefas\TASK-014.md` com confirmação byte a byte, integridade UTF-8 sem BOM e reexecução dos testes de `delegar.ps1` sobre o ticket finalizado.

### Observações e Limitações
- **Limitação externa (`openbot.read_agent`):** A ferramenta `openbot.read_agent` não está disponível no conjunto de ferramentas deste subagente `qa_engineer`; portanto, a auditoria comprova integralmente a configuração versionada em `organograma.json`, `TASK-014.md`, `agentes/*.md`, `delegar.ps1` e o espelho `Shared\empresa\`, tendo os perfis remotos no OpenBot como registro declarado pelo CEO na matriz do ticket.
- **Ambiente local do Open Interpreter:** Conforme já previsto em `organograma.json` (`status_open_interpreter: "INDISPONIVEL_LOCALMENTE"`), `delegar.ps1 -DryRun` reportou `INTERPRETER_STATUS: NAO_INSTALADO`, permanecendo a delegação operacional via subagentes nativos.
- **Segurança básica:** Nenhum segredo, token ou chave de API exposto em `organograma.json` ou `TASK-014.md` (apenas UUIDs internos OpenBot, identificadores de modelo e caminhos locais).
