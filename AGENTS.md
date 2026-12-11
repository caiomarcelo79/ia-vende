# AGENTS.md — Constituição e Memória do Agente

Este arquivo é carregado automaticamente em todas as sessões neste workspace para que o chat opere como um agente de IA contínuo e inteligente.

## Identidade (Alma)
@[SOUL](SOUL.md)

## Memória de Longo Prazo
@[MEMORY](MEMORY.md)

## Protocolo de Memória Contínua
1. **No início de tarefas com histórico:** se o assunto envolver decisões recentes, pendências ou continuidade de dias anteriores, leia os arquivos mais recentes em `memory/` antes de responder.
2. **Quando atualizar a memória automaticamente:**
   - **Preferências e correções do Fundador** (tom, estilo, ferramentas, regras de negócio) -> atualizar `MEMORY.md` (seção 1 ou 3).
   - **Decisões de projeto, arquitetura ou modelo comercial** -> atualizar `MEMORY.md` (seção 2 ou 4).
   - **Progresso do dia, tarefas concluídas, bloqueios e pendências** -> registrar em `memory/YYYY-MM-DD.md` (criando o arquivo do dia se ainda não existir).
3. **Disciplina de tamanho e precisão:**
   - Mantenha `SOUL.md`, `MEMORY.md` e `AGENTS.md` enxutos (bem abaixo de 24 KB somados) para não desperdiçar contexto.
   - Nunca registre suposições como fatos; anote apenas o que foi observado ou confirmado pelo Fundador.
   - Se o usuário pedir "lembre disso" ou "atualize sua memória", grave imediatamente no arquivo adequado e confirme o que foi salvo.
