# TASK-005: Estruturação do projeto `ia-vende-site` e contratação da Fábrica de Landing Pages

- **ID:** TASK-005
- **Título:** Estruturação da linha de montagem `ia-vende-site` no OpenBot + contratação de `landing_pages`
- **Projeto:** `ia-vende-site`
- **Setor:** `diretoria` / `desenvolvimento` (auditoria: `qualidade`)
- **Responsável:** `ceo` (execução) / `qa_engineer` (auditoria)
- **Status:** `CONCLUIDO`
- **Dependências:** `TASK-004`
- **Criado em:** 2026-12-02

---

## Contexto
Por solicitação do Fundador (Opção 2), a operação de prospecção no Google Empresas e venda de sites sob medida (`ia-vende-site`, Fortaleza - CE) foi estruturada para operar de forma integrada no OpenBot, com:
1. Contratação do especialista **Fábrica de Landing Pages** (`landing_pages`) no setor `desenvolvimento` (`antigravity` / `gemini-4-hydrogen`, esforço `medium`).
2. Alinhamento das descrições operacionais dos 4 especialistas essenciais existentes (`prospeccao_vendas`, `ui_ux_designer`, `dev_fullstack`, `qa_engineer`) ao fluxo sob demanda, ao CRM compartilhado do OpenBot e às regras de segurança/aprovação.
3. Criação dos guias do projeto em `./empresa/projetos/ia-vende-site/` (espelhados em `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site\`).

## Escopo e Entregáveis
- [x] Novo especialista criado no OpenBot (`Fábrica de Landing Pages`, ID `agent-a5b1b2b6-8914-42ec-86b0-35d1e40c0d49`) e alocado na seção **Desenvolvimento**.
- [x] Prompt oficial criado em `./empresa/agentes/landing_pages.md`.
- [x] Descrições alinhadas via `openbot.update_profile` (mantendo modelos/acessos intactos) em `SDR & Prospecção`, `UI/UX Designer`, `Dev Fullstack` e `QA Engineer`.
- [x] Documentos operacionais do projeto criados em `./empresa/projetos/ia-vende-site/`:
  - `README.md`
  - `design/padrao_previas_por_nicho.md`
  - `comercial/protocolo_sdr_ia_vende_site.md`
  - `docs/checklist_qa_previas.md`
- [x] `./empresa/organograma.json` atualizado para versão `1.4` com 7 setores e 9 agentes ativos.
- [x] Espelho integral e byte-a-byte sincronizado em `C:\Users\CAIO\OpenBot\Shared\empresa\`.

## Critérios de Aceite
1. `./empresa/organograma.json` (versão `1.4`) está em UTF-8 sem BOM, faz parse JSON válido, mantém 7 setores e 9 agentes (incluindo `landing_pages` no setor `desenvolvimento` com `openbot_agent_id` `agent-a5b1b2b6-8914-42ec-86b0-35d1e40c0d49`), possui integridade referencial bidirecional 100% e zero arquivos `.md` órfãos em `./empresa/agentes/`.
2. Todos os 4 documentos operacionais de `./empresa/projetos/ia-vende-site/` (`README.md`, `design/padrao_previas_por_nicho.md`, `comercial/protocolo_sdr_ia_vende_site.md`, `docs/checklist_qa_previas.md`) existem, não estão vazios, estão em UTF-8 sem BOM e contêm explicitamente as regras de zero código antes do sinal verde e proibição de contato externo sem aprovação do Fundador.
3. `./empresa/scripts/delegar.ps1` passa em `-DryRun` com `-Task TASK-005` para todos os **8 especialistas** (`product_manager`, `tech_lead`, `dev_fullstack`, `landing_pages`, `ui_ux_designer`, `qa_engineer`, `marketing`, `prospeccao_vendas`) com `EXIT_CODE=0` e `VALIDACAO: OK`.
4. O espelho compartilhado `C:\Users\CAIO\OpenBot\Shared\empresa\` contém exatamente a mesma árvore de arquivos e o mesmo conteúdo byte a byte que `./empresa/`, com zero arquivos contendo BOM UTF-8 e zero segredos expostos.

## Resumo Técnico (CEO)
- Criado o especialista `Fábrica de Landing Pages` (`agent-a5b1b2b6-8914-42ec-86b0-35d1e40c0d49`) via `openbot.create_agent` (`provider: antigravity`, `model: gemini-4-hydrogen`, `reasoningEffort: medium`) e atribuído à seção `Desenvolvimento` (`ea144480-cd6c-4f30-be6c-66c119be13f4`) via `openbot.assign_agent_section`.
- Alinhadas as descrições de `SDR & Prospecção`, `UI/UX Designer`, `Dev Fullstack` e `QA Engineer` via `openbot.update_profile`, confirmadas via `openbot.read_agent` sem alteração de modelo, provedor ou permissões.
- Criados `agentes/landing_pages.md` e os 4 documentos em `projetos/ia-vende-site/`, atualizado `organograma.json` para v1.4, espelhado tudo para `C:\Users\CAIO\OpenBot\Shared\empresa\` e validado localmente (`organograma.json`, `delegar.ps1 -DryRun` nos 8 especialistas, espelho byte-a-byte e varredura de BOM/segredos) antes da submissão ao `qa_engineer`.

---

## Auditoria de QA
- **Auditor:** `qa_engineer` (`QA Engineer`)
- **Data:** 2026-12-02
- **Veredito:** **APROVADO**
- **Evidências executadas:**
  1. `organograma.json`: JSON válido em UTF-8 sem BOM, `setores=7`, `agentes=9`, `landing_pages` alocado em `desenvolvimento` com `openbot_agent_id` `agent-a5b1b2b6-8914-42ec-86b0-35d1e40c0d49`.
  2. Documentos de `ia-vende-site` (`README.md`, `design/padrao_previas_por_nicho.md`, `comercial/protocolo_sdr_ia_vende_site.md`, `docs/checklist_qa_previas.md`) e `agentes/landing_pages.md`: todos existentes, não vazios (2379 a 4248 bytes) e em UTF-8 sem BOM.
  3. `delegar.ps1 -Task TASK-005 -DryRun`: `EXIT=0` e `VALIDACAO: OK` para todos os 8 especialistas (`product_manager`, `tech_lead`, `dev_fullstack`, `landing_pages`, `ui_ux_designer`, `qa_engineer`, `marketing`, `prospeccao_vendas`); caso negativo `agente_inexistente` rejeitado corretamente com `EXIT=1`.
  4. Varredura em `C:\Users\CAIO\OpenBot\Shared\empresa\`: 21 arquivos verificados, `BOM=0`, `SECRETS=0`.
- **Limitação registrada:** Sem permissão de leitura na pasta privada do CEO (`C:\Users\CAIO\OpenBot\Agents\agent-53d1af67-da72-4d92-b706-9f07a5000476\empresa\`); validação byte-a-byte entre origem e espelho considerada conforme evidência reportada pelo CEO (`PY_VALIDATION_OK: setores=7 agentes=9 files=21 bom=0`).
