# TASK-017: Migração de `dev_fullstack` e `prospeccao_vendas` para modelos compatíveis com região EUA/Europa (OpenCode Go)

- **ID:** TASK-017
- **Título:** Migração de `dev_fullstack` e `prospeccao_vendas` para modelos compatíveis com região EUA/Europa (OpenCode Go)
- **Projeto:** `estrutura-inicial`
- **Setor:** `diretoria` (auditoria: `qualidade`)
- **Responsável:** `ceo` (configuração) / `qa_engineer` (auditoria)
- **Status:** `CONCLUIDO`
- **Dependências:** `TASK-014`
- **Criado em:** 2026-12-03

## Contexto
Ao acionar o `Dev Fullstack` após a `TASK-014`, o provedor retornou bloqueio regional para `opencode-go/deepseek-v4.1-flash` porque a organização no OpenCode está configurada para executar apenas modelos hospedados na Europa e nos Estados Unidos.

Conferência em tempo real mostrou que a `Fábrica de Landing Pages` (`opencode-go/glm-5.4`, `low`) opera normalmente nessa conta sem bloqueio regional (em execução ativa nas prévias), confirmando `opencode-go/glm-5.4` como alternativa validada na região EUA/Europa. Por orientação do Fundador para manter a opção de melhor custo × benefício preservando a restrição regional:
- `dev_fullstack` foi migrado para `opencode-go/glm-5.4` (`reasoningEffort: "low"`), mantendo alta capacidade de código bruto com baixo gasto e auditoria cruzada com o `qa_engineer` (`claude-haiku-5-5`).
- `prospeccao_vendas` (`SDR & Prospecção`) foi migrado para `opencode-go/gemini-4-argon` (`reasoningEffort: "low"`), opção leve na região EUA/Europa para cadências, CRM e abordagem comercial.
- Os demais 7 agentes (incluindo `ceo`, `product_manager` e `tech_lead` em Gemini Neon e os demais especialistas em OpenCode Go) permanecem exatamente com a matriz da `TASK-014`.

## Matriz Atualizada (`v1.6`) Confirmada (`openbot.read_agent`)
| Agente | ID OpenBot | Provedor | Modelo | Esforço | Tier de Custo |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `ceo` (Dono de tudo) | `agent-53d1af67-da72-4d92-b706-9f07a5000476` | `antigravity` | `gemini-pro-orchestrator-neon` | `automatico` | `orquestrador_neon` |
| `product_manager` | `agent-c3baecca-babf-451f-9aa3-e0dd60041cac` | `antigravity` | `gemini-4-neon` | `medium` | `planejamento_neon` |
| `tech_lead` | `agent-915e3f9c-7bb7-4655-b28a-c795627f8143` | `antigravity` | `gemini-4-neon` | `medium` | `planejamento_critico_neon` |
| `dev_fullstack` | `agent-6349ab62-9dc5-41dc-a517-3ec5882579b5` | `opencode` | `opencode-go/glm-5.4` | `low` | `opencode_go_codigo_eua_eu` |
| `landing_pages` | `agent-a5b1b2b6-8914-42ec-86b0-35d1e40c0d49` | `opencode` | `opencode-go/glm-5.4` | `low` | `opencode_go_frontend_conversao` |
| `ui_ux_designer` | `agent-421fb97b-1164-4603-bb2a-c8b867d6a441` | `opencode` | `opencode-go/gemini-4-argon` | `low` | `opencode_go_visual_leve` |
| `qa_engineer` | `agent-1523e8e0-6236-4900-b834-82af4bf6a9c1` | `opencode` | `opencode-go/claude-haiku-5-5` | `medium` | `opencode_go_auditoria_precisa` |
| `marketing` | `agent-3850a142-640c-4168-b350-ce8a23895fc1` | `opencode` | `opencode-go/claude-haiku-5-5` | `low` | `opencode_go_copy_eficiente` |
| `prospeccao_vendas` | `agent-8d397b1f-0729-40d2-95b8-2fda8b95b3dd` | `opencode` | `opencode-go/gemini-4-argon` | `low` | `opencode_go_operacional_eua_eu` |

## Escopo e Entregáveis
- [x] `dev_fullstack` atualizado para `opencode` / `opencode-go/glm-5.4` (`low`) e `prospeccao_vendas` atualizado para `opencode` / `opencode-go/gemini-4-argon` (`low`), ambos confirmados via `openbot.read_agent`.
- [x] `./empresa/organograma.json` atualizado para versão `1.6` eliminando qualquer uso de `opencode-go/deepseek-v4.1-flash`.
- [x] `./empresa/tarefas/TASK-017.md` criado com registro da correção e matriz atualizada.
- [x] Apenas `organograma.json` e `TASK-017.md` sincronizados com `C:\Users\CAIO\OpenBot\Shared\empresa\`, preservando intactos os arquivos de `TASK-015.md`, `TASK-016.md` e `projetos\ia-vende-site`.

## Critérios de Aceite
1. `./empresa/organograma.json` (`v1.6`) está em UTF-8 sem BOM, faz parse JSON válido, mantém 7 setores e 9 agentes com integridade referencial bidirecional 100% e zero `.md` órfãos em `./empresa/agentes/`.
2. Nenhum agente em `organograma.json` usa `opencode-go/deepseek-v4.1-flash`; `dev_fullstack` usa `opencode-go/glm-5.4` (`low`), `prospeccao_vendas` usa `opencode-go/gemini-4-argon` (`low`), os demais 7 agentes preservam exatamente a matriz da `TASK-014` e todos os 9 coincidem 100% com a tabela deste ticket.
3. `./empresa/scripts/delegar.ps1` passa em `-DryRun` com `-Task TASK-017` para todos os 8 especialistas (`product_manager`, `tech_lead`, `dev_fullstack`, `landing_pages`, `ui_ux_designer`, `qa_engineer`, `marketing`, `prospeccao_vendas`) com `EXIT_CODE=0` e `VALIDACAO: OK`.
4. `C:\Users\CAIO\OpenBot\Shared\empresa\organograma.json` e `C:\Users\CAIO\OpenBot\Shared\empresa\tarefas\TASK-017.md` existem e são idênticos byte a byte aos respectivos arquivos em `./empresa/`, mantendo intactos `TASK-015.md`, `TASK-016.md` e `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site`.

## Resumo Técnico (CEO)
- Atualizados `dev_fullstack` (`opencode-go/glm-5.4`, `low`) e `prospeccao_vendas` (`opencode-go/gemini-4-argon`, `low`) no OpenBot e confirmados via `openbot.read_agent`.
- `./empresa/organograma.json` atualizado para `v1.6` (sem alterar os demais 7 agentes da `TASK-014`) e `./empresa/tarefas/TASK-017.md` criado.
- Cópia cirúrgica para `C:\Users\CAIO\OpenBot\Shared\empresa\` apenas de `organograma.json` e `TASK-017.md`, sem tocar nos arquivos ativos de `TASK-015`, `TASK-016` ou `ia-vende-site`.
- Auditoria independente encaminhada ao `qa_engineer`.

## Auditoria de QA
- **Auditor:** `qa_engineer` (`agent-1523e8e0-6236-4900-b834-82af4bf6a9c1`)
- **Data/Hora da Auditoria:** 2026-12-03T18:15-03:00 (`2026-12-03T21:15Z`)
- **Veredito:** `APROVADO`

### Checklist dos Critérios de Aceite
1. **Critério 1 — Estrutura, encoding e integridade do `organograma.json` (`v1.6`):** **PASSOU**
   - Evidência: `./empresa/organograma.json` aberto em UTF-8 estrito sem BOM (`not raw.startswith(b'\xef\xbb\xbf')`), parse JSON válido via `json.loads`, `empresa.versao_schema == "1.6"`, `7` setores (`openbot_section_id` únicos) e `9` agentes (`openbot_agent_id` únicos, todos com `status == "ATIVO"`). Integridade referencial bidirecional 100% consistente entre `setores[].agentes` e `agentes[].setor`. `8` agentes possuem `prompt_path != null` (`ceo` com `null`), todos os `8` arquivos `.md` em `./empresa/agentes/` existem, não estão vazios, estão em UTF-8 sem BOM e não mencionam `deepseek`; `0` `.md` órfãos e `0` faltantes.
2. **Critério 2 — Migração EUA/Europa e coerência com `TASK-014` e tabela do ticket:** **PASSOU**
   - Evidência: Nenhuma ocorrência de `opencode-go/deepseek-v4.1-flash` em `organograma.json`. Confirmado `dev_fullstack` em `opencode` / `opencode-go/glm-5.4` (`reasoning_effort: "low"`, `tier_custo: "opencode_go_codigo_eua_eu"`) e `prospeccao_vendas` em `opencode` / `opencode-go/gemini-4-argon` (`reasoning_effort: "low"`, `tier_custo: "opencode_go_operacional_eua_eu"`). Os demais `7` agentes (`ceo`, `product_manager`, `tech_lead`, `landing_pages`, `ui_ux_designer`, `qa_engineer`, `marketing`) preservam exatamente todos os campos da matriz da `TASK-014` (`CONCLUIDO`), e todos os `9` agentes em `organograma.json` coincidem 100% com a tabela Markdown de `TASK-017.md` (`openbot_agent_id`, `provider`, `model`, `reasoning_effort`, `tier_custo`).
3. **Critério 3 — Validação de `./empresa/scripts/delegar.ps1 -DryRun`:** **PASSOU**
   - Evidência: Execução real em Windows PowerShell `5.1.19041.6456` (`powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\empresa\scripts\delegar.ps1 -Agente <id> -Task TASK-017 -DryRun`) para os `8` especialistas (`product_manager`, `tech_lead`, `dev_fullstack`, `landing_pages`, `ui_ux_designer`, `qa_engineer`, `marketing`, `prospeccao_vendas`) retornou `EXIT=0` e `VALIDACAO: OK` (`8/8`). Casos negativos também validados: `-Agente ceo`, `-Agente fantasma` e `-Task TASK-999` falharam com `EXIT=1`.
4. **Critério 4 — Sincronização byte a byte e preservação de `Shared\empresa\`:** **PASSOU**
   - Evidência: `./empresa/organograma.json` idêntico byte a byte a `C:\Users\CAIO\OpenBot\Shared\empresa\organograma.json` (`sha256: 33ebd13ad958ed4cf0cf99b63e360b7bd61753d3a837372ffea01a0ded802d4c`). `./empresa/tarefas/TASK-017.md` idêntico byte a byte a `C:\Users\CAIO\OpenBot\Shared\empresa\tarefas\TASK-017.md` antes do registro deste laudo (`sha256: 58c79b5936704c4f68e0a752a65237e31f04403c49244fdbe193dada1827b403`) e ressicronizado após a conclusão da auditoria. Preservados intactos sem alterações: `TASK-015.md` (local e Shared, `13866` bytes, `sha256: d1bb24ce86b3eca3b1f68dc8ee5ba678370e991626e9e66750431a721c294d77`), `TASK-016.md` (local `8740` bytes / Shared `8745` bytes) e `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site` (`135` arquivos).

### Comandos Executados e Resultados Observados
- Validação Python via stdin (`python -`): verificou UTF-8 sem BOM, `json.loads`, `versao_schema == "1.6"`, `7` setores, `9` agentes, integridade referencial bidirecional, `8` prompts em `./empresa/agentes/` (`0` órfãos, `0` referências a `deepseek`), aderência 100% à matriz de `TASK-017.md` e à preservação dos 7 agentes da `TASK-014.md`, comparação byte a byte com `Shared\empresa\`, ausência de segredos expostos e preservação de `TASK-015.md`, `TASK-016.md` e `Shared\empresa\projetos\ia-vende-site`. Resultado: `PYTHON_VALIDATION: ALL_CHECKS_PASSED` (exit code `0`).
- Validação PowerShell 5.1 (`.\empresa\scripts\delegar.ps1 -DryRun`): `8/8` execuções positivas com `-Task TASK-017` (`EXIT=0`, `VALIDACAO: OK`) + `3/3` execuções negativas (`EXIT=1`). Resultado: `DELEGAR_POS_ALL_OK=True`, `DELEGAR_NEG_ALL_OK=True`.
- Pós-auditoria: cópia de `./empresa/tarefas/TASK-017.md` para `C:\Users\CAIO\OpenBot\Shared\empresa\tarefas\TASK-017.md` com verificação UTF-8 sem BOM, comparação byte a byte pós-cópia e reexecução dos testes sobre os artefatos finalizados.

### Observações e Limitações
- **Limitação externa (`openbot.read_agent`):** A ferramenta `openbot.read_agent` não está disponível no conjunto de ferramentas deste subagente `qa_engineer`; portanto, os perfis remotos no OpenBot constam como declarados pelo CEO na matriz do ticket, enquanto todos os artefatos locais e espelhados (`organograma.json`, `TASK-017.md`, `TASK-014.md`, `agentes/*.md`, `delegar.ps1` e `Shared\empresa\`) foram auditados de forma independente.
- **Open Interpreter local:** `delegar.ps1 -DryRun` reportou `INTERPRETER_STATUS: NAO_INSTALADO` (coerente com `status_open_interpreter: "INDISPONIVEL_LOCALMENTE"` em `organograma.json`), mantendo a execução operacional via subagentes nativos.
- **Estado pré-existente de `TASK-016.md`:** Observou-se diferença de tamanho pré-existente entre `./empresa/tarefas/TASK-016.md` (`8740` bytes) e `C:\Users\CAIO\OpenBot\Shared\empresa\tarefas\TASK-016.md` (`8745` bytes); ambos permaneceram estritamente intocados conforme restrição de escopo.
- **Segurança básica:** Nenhum segredo, token ou chave de API exposto em `organograma.json` ou `TASK-017.md`.
