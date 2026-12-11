# TASK-001: Estruturação inicial da empresa autônoma

- **ID:** TASK-001
- **Título:** Estruturação inicial da empresa autônoma
- **Projeto:** `estrutura-inicial`
- **Setor:** `diretoria` (auditoria: `qualidade`)
- **Responsável:** `ceo` (estruturação) / `qa_engineer` (auditoria)
- **Status:** `CONCLUIDO`
- **Dependências:** `Nenhuma`
- **Criado em:** 2026-12-02

## Contexto
Fundação da empresa autônoma local na pasta `./empresa/`, estabelecendo setores, organograma oficial, prompts dos especialistas iniciais, modelo de tickets, organização da pasta de projetos e script de delegação para o Windows.

Durante a inspeção inicial do ambiente, verificou-se que o CLI `interpreter` (Open Interpreter) não está instalado neste computador (apenas Python 3.14.6 e Node.js foram detectados). Por isso, o script `delegar.ps1` foi preparado para validar a estrutura com `-DryRun`, falhar de forma clara quando `interpreter` estiver ausente e permitir o uso imediato de subagentes nativos como alternativa de delegação.

## Escopo e Entregáveis
- [x] `./empresa/organograma.json` com 5 setores (`diretoria`, `produto`, `engenharia`, `qualidade`, `marketing`) e 6 papéis (`ceo`, `product_manager`, `tech_lead`, `dev_fullstack`, `qa_engineer`, `marketing`).
- [x] `./empresa/agentes/product_manager.md`
- [x] `./empresa/agentes/tech_lead.md`
- [x] `./empresa/agentes/dev_fullstack.md`
- [x] `./empresa/agentes/qa_engineer.md`
- [x] `./empresa/agentes/marketing.md`
- [x] `./empresa/projetos/README.md`
- [x] `./empresa/tarefas/TEMPLATE_TASK.md`
- [x] `./empresa/scripts/delegar.ps1`
- [x] `./empresa/tarefas/TASK-001.md`

## Critérios de Aceite
1. Todos os diretórios exigidos (`agentes/`, `projetos/`, `tarefas/`, `scripts/`) e arquivos entregáveis existem dentro de `./empresa/`.
2. `./empresa/organograma.json` está em UTF-8 sem BOM, faz parse JSON válido e mantém integridade referencial bidirecional: todo ID em `setores[].agentes` existe em `agentes[].id`, todo `prompt_path != null` aponta para um `.md` existente e não vazio, e todo `.md` em `./empresa/agentes/` está registrado em `organograma.json` (zero arquivos órfãos).
3. Cada um dos 5 arquivos de especialistas em `./empresa/agentes/*.md` contém as seções obrigatórias (`Identidade e Setor`, `Missão e Responsabilidades`, `Limites de Escopo`, `Protocolo de Execução de Tickets`, `Critérios de Qualidade`) e reforça a regra de auditoria pelo `qa_engineer` antes de `CONCLUIDO`.
4. `./empresa/projetos/README.md` e `./empresa/tarefas/TEMPLATE_TASK.md` existem e documentam o fluxo padrão de projetos e tickets.
5. `./empresa/scripts/delegar.ps1` possui zero erros de sintaxe no parser do PowerShell 5.1, passa no teste positivo com `-DryRun`, retorna erro controlado (exit code != 0) para agente inexistente e para agente sem `prompt_path` (`ceo`), e retorna código `2` com instrução clara quando executado sem `-DryRun` sem o comando `interpreter`.
6. O status real do Open Interpreter (`INDISPONIVEL_LOCALMENTE`) está documentado de forma transparente sem falsas alegações de execução real via `interpreter -y`.

## Resumo Técnico (CEO)
- Arquivos criados em `./empresa/`:
  - `./empresa/organograma.json`
  - `./empresa/agentes/product_manager.md`
  - `./empresa/agentes/tech_lead.md`
  - `./empresa/agentes/dev_fullstack.md`
  - `./empresa/agentes/qa_engineer.md`
  - `./empresa/agentes/marketing.md`
  - `./empresa/projetos/README.md`
  - `./empresa/tarefas/TEMPLATE_TASK.md`
  - `./empresa/scripts/delegar.ps1`
  - `./empresa/tarefas/TASK-001.md`
- Nota do ambiente: `interpreter` ausente no PATH; Python 3.14.6 e Node.js disponíveis; auditoria desta entrega será delegada ao subagente isolado `qa_engineer` carregando `./empresa/agentes/qa_engineer.md`.

## Auditoria de QA
- **Data/Hora:** 2026-12-02 18:06:07 -03:00 (2026-12-02T21:06:07Z)
- **Auditor:** `qa_engineer`
- **Veredito:** `APROVADO`

### Checklist dos Critérios de Aceite
1. **Critério 1 (Diretórios e entregáveis em `./empresa/`) — PASSOU**
   - Evidência: diretórios `agentes/`, `projetos/`, `tarefas/`, `scripts/` e todos os 10 arquivos do escopo verificados existentes e não vazios via Python.
2. **Critério 2 (`organograma.json` UTF-8 sem BOM, JSON válido e integridade referencial) — PASSOU**
   - Evidência: `organograma.json` (4.461 bytes) em UTF-8 sem BOM (`not raw.startswith(b'\xef\xbb\xbf')`), parse válido via `json.loads`, 5 setores com chaves obrigatórias (`id`, `nome`, `missao`, `status`, `agentes`), 6 agentes cadastrados, integridade referencial bidirecional `setores[].agentes <-> agentes[].id`/`setor` 100% consistente, todos os `prompt_path != null` existentes/não vazios e 0 arquivos `.md` órfãos em `./empresa/agentes/`.
3. **Critério 3 (Prompts dos 5 especialistas) — PASSOU**
   - Evidência: `product_manager.md`, `tech_lead.md`, `dev_fullstack.md`, `qa_engineer.md` e `marketing.md` estão em UTF-8 sem BOM, contêm as 5 seções obrigatórias (`Identidade e Setor`, `Missão e Responsabilidades`, `Limites de Escopo`, `Protocolo de Execução de Tickets`, `Critérios de Qualidade`) e referenciam auditoria pelo `qa_engineer` e transição para `CONCLUIDO`.
4. **Critério 4 (`projetos/README.md` e `tarefas/TEMPLATE_TASK.md`) — PASSOU**
   - Evidência: `./empresa/projetos/README.md` (949 bytes) e `./empresa/tarefas/TEMPLATE_TASK.md` (1.076 bytes) existentes, em UTF-8 sem BOM, documentando a estrutura padrão de projetos, aprovação do Fundador para marketing e ciclo de status dos tickets.
5. **Critério 5 (`scripts/delegar.ps1` em PowerShell 5.1) — PASSOU**
   - Evidência: `[System.Management.Automation.Language.Parser]::ParseFile` retornou `0` erros de sintaxe em PowerShell `5.1.19041.6456`; teste positivo (`-Agente qa_engineer -Task TASK-001 -DryRun`) retornou exit code `0` e `VALIDACAO: OK` (demais 4 especialistas também retornaram exit code `0` e `VALIDACAO: OK`); testes negativos para agente inexistente (`inexistente`), agente sem `prompt_path` (`ceo`) e ticket inexistente (`TASK-999`) retornaram exit code `1`; execução sem `-DryRun` com `interpreter` ausente retornou exit code `2` com orientação clara em Português.
6. **Critério 6 (Transparência do status do Open Interpreter) — PASSOU**
   - Evidência: `organograma.json` registra `status_open_interpreter: "INDISPONIVEL_LOCALMENTE"` e `fallback_ativo: "subagentes_nativos"`; `TASK-001.md` registra explicitamente a ausência local do binário `interpreter` sem falsas alegações de execução real via `interpreter -y`.

### Comandos Executados e Resultados Observados
- Validação estrutural, encoding (UTF-8 sem BOM), integridade referencial e seções obrigatórias via Python (`python -c "..."`): exit code `0`, `PYTHON_AUDIT_OK` e `COMPLEMENTAR_OK` (10 arquivos em `./empresa/` em `UTF8-NO-BOM`, 0 segredos detectados).
- Verificação de sintaxe AST e ambiente em PowerShell 5.1: `PSVersion=5.1.19041.6456`, `AST_Errors=0`, `Interpreter_Cmd=AUSENTE`.
- `powershell -NoProfile -ExecutionPolicy Bypass -File .\empresa\scripts\delegar.ps1 -Agente qa_engineer -Task TASK-001 -DryRun`: `EXIT_CODE=0`, saída contendo `VALIDACAO: OK`, `INTERPRETER_STATUS: NAO_INSTALADO`.
- `powershell -NoProfile -ExecutionPolicy Bypass -File .\empresa\scripts\delegar.ps1 -Agente inexistente -Task TASK-001 -DryRun`: `EXIT_CODE=1`, `ERRO: Agente 'inexistente' nao esta cadastrado em organograma.json.`
- `powershell -NoProfile -ExecutionPolicy Bypass -File .\empresa\scripts\delegar.ps1 -Agente ceo -Task TASK-001 -DryRun`: `EXIT_CODE=1`, `ERRO: Agente 'ceo' (tipo 'orquestrador') nao possui prompt_path delegavel.`
- `powershell -NoProfile -ExecutionPolicy Bypass -File .\empresa\scripts\delegar.ps1 -Agente qa_engineer -Task TASK-001`: `EXIT_CODE=2`, instruções em Português indicando ausência do comando `interpreter` e fallback via subagente nativo.
- `powershell -NoProfile -ExecutionPolicy Bypass -File .\empresa\scripts\delegar.ps1 -Agente qa_engineer -Task TASK-999 -DryRun`: `EXIT_CODE=1`, erro explícito de ticket não encontrado; `-DryRun` para `product_manager`, `tech_lead`, `dev_fullstack` e `marketing`: todos `EXIT_CODE=0` e `VALIDACAO: OK`.

### Observações e Limitações
- **Limitação observada (não bloqueante):** a invocação real do comando `interpreter -y --custom_instructions ...` (linha 102 de `./empresa/scripts/delegar.ps1`) não pôde ser executada/testada em runtime neste computador devido à ausência do binário `interpreter` (Open Interpreter) no PATH (`Interpreter_Cmd=AUSENTE`), condição devidamente documentada e tratada com retorno `exit 2`.
- **Defeitos bloqueantes:** Nenhum.
