# TASK-018 — Reativação do OpenCode Go / DeepSeek V4.1 Flash nos agentes operacionais

- **Status:** CONCLUIDO
- **Responsável:** Dono de tudo (CEO)
- **Data:** 2026-12-05

## Escopo
Após a liberação do bloqueio regional no OpenCode Go pelo Fundador, reativar o modelo `opencode-go/deepseek-v4.1-flash` (`OpenCode Go / DeepSeek V4.1 Flash 1017`, esforço `low`) nos agentes de alto volume operacional e código bruto, preservando a arquitetura custo × benefício do organograma.

## Alterações aplicadas no OpenBot e no `organograma.json` (`v1.7`)
| Agente | Antes | Depois | Esforço |
| :--- | :--- | :--- | :--- |
| **Dev Fullstack** (`agent-6349ab62-9dc5-41dc-a517-3ec5882579b5`) | `opencode-go/glm-5.4` | `opencode-go/deepseek-v4.1-flash` | `low` |
| **SDR & Prospecção** (`agent-8d397b1f-0729-40d2-95b8-2fda8b95b3dd`) | `opencode-go/gemini-4-argon` | `opencode-go/deepseek-v4.1-flash` | `low` |

- Os demais 7 agentes permanecem inalterados (`Dono de tudo`, `Product Manager` e `Tech Lead` em Gemini Neon; `QA Engineer` e `Marketing & Growth` em `opencode-go/claude-haiku-5-5`; `Fábrica de Landing Pages` em `opencode-go/glm-5.4`; `UI/UX Designer` em `opencode-go/gemini-4-argon`).

## Verificação
- `openbot.update_agents` retornou `updated: 2, failed: 0`.
- `organograma.json` local e compartilhado validados como JSON válido após sincronização.
- **Não verificado:** execução prática de um novo turno no `Dev Fullstack` e no `SDR & Prospecção` usando o `opencode-go/deepseek-v4.1-flash` (entra em vigor no próximo turno de cada agente).
