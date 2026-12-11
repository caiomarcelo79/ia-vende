---
name: Validação pública de WhatsApp
description: Valida números de WhatsApp comerciais de leads apenas com fontes
  públicas oficiais e registra cada confirmação com a URL exata ou como
  pendência explícita. Use antes de abordagens, sem enviar mensagens, ligar ou
  alterar o CRM.
---

# Validação pública de WhatsApp

## Procedimento
1. **Abra o ticket e o protocolo.** Leia `TASK-XXX.md` e o protocolo comercial; mude o Status para `EM_ANDAMENTO`. Não contate ninguém.
   - **Regra:** mantenha o ticket em `EM_ANDAMENTO` até o levantamento e o resumo estarem prontos, porque `REVISAO_QA` sinaliza entrega concluída.
2. **Inventarie os leads.** Consulte o CRM (`leads` e `outreach_events`) em modo somente leitura e liste nome, bairro, telefone atual, Instagram, site e origem. Separe celular de fixo.
   - **Regra:** trate todo número já cadastrado como não validado, porque cadastro interno não é confirmação pública.
3. **Pesquise fontes públicas oficiais.** Use Google Maps/Empresas, busca web e navegador para abrir site oficial, bio do Instagram, agregadores de links e botões `wa.me`.
   - **Regra:** confirme no conteúdo carregado da página, não em título ou snippet de busca, porque o trecho pode estar desatualizado.
   - **Regra:** priorize site oficial e bio/agregador oficial do perfil; diretórios e listas de terceiros são apenas indício, porque não são mantidos pelo negócio.
   - **Regra:** não faça login em área privada, não envie mensagem e não ligue, porque a validação é somente passiva.
4. **Classifique o número.** Use `CONFIRMADO` quando a fonte oficial exibir o número como WhatsApp ou em link `wa.me`; `INDIRETO` quando houver número sem vínculo explícito com WhatsApp; `PENDENTE` quando não houver fonte pública.
   - **Regra:** não promova indício a confirmado, porque um número ambíguo pode ser telefone fixo, central ou contato antigo.
5. **Registre a evidência.** Para cada lead, anote número em formato `+55...`, tipo (celular/fixo), status, fonte e a URL exata da confirmação.
   - **Regra:** cite a URL específica da página ou post, não a home, porque a evidência precisa ser reproduzível.
6. **Preserve um fallback.** Quando não houver celular confirmado, mantenha o fixo existente como fallback e marque a validação como pendente.
   - **Regra:** nunca invente, complete ou deduza dígitos, porque número errado invalida a abordagem e expõe a empresa.
7. **Avalie a presença digital.** Abra os links candidatos; se uma página retornar erro, registre a URL e o erro como evidência de presença quebrada.
   - **Regra:** não use página quebrada como confirmação de WhatsApp, porque ela não exibe contato ativo; use-a apenas como argumento de abordagem.
8. **Grave o levantamento.** Crie um único Markdown com tabela e seções de pendências. Salve em UTF-8 sem BOM, por exemplo no PowerShell: `[IO.File]::WriteAllText($path,$texto,[Text.UTF8Encoding]::new($false))`.
   - **Regra:** não insira os leads no CRM, porque a atualização depende de QA e aprovação.
9. **Feche o ticket.** Acrescente `## Resumo Técnico` com totais por status, fallbacks, links quebrados e o que falta validar; mude o Status para `REVISAO_QA`.
   - **Regra:** não use `CONCLUIDO`, porque essa transição é exclusiva do QA.
10. **Reporte ao CEO.** Informe confirmados, indiretos, pendentes, números substituídos e a confirmação de que não houve contato externo nem alteração no CRM.
    - **Regra:** destaque pendências em vez de escondê-las, porque o CEO precisa decidir o que abordar e o que validar antes do disparo.

## Formato do resultado
Entregue um arquivo Markdown com:
- Tabela: `Lead | Bairro | Número | Tipo | Status | Fonte | URL exata | Fallback | Observação`.
- Números não localizados como `—`; nunca preencha por dedução.
- Seção `## Pendências` com o motivo e a próxima fonte a checar.
- Seção `## Presença digital quebrada` com URL e erro observado.
- Seção `## Resumo Técnico` no ticket e Status `REVISAO_QA`.

## Verificação
- Cada `CONFIRMADO` tem URL oficial e menção explícita a WhatsApp ou link `wa.me`.
- Nenhum `INDIRETO` aparece como confirmado; todo `PENDENTE` tem fallback ou `—`.
- Toda linha com número tem fonte e URL; nenhum dígito foi deduzido.
- O Markdown está em UTF-8 sem BOM (primeiro caractere não é U+FEFF).
- O CRM permanece inalterado e nenhuma mensagem, ligação ou chat foi iniciado.
- O ticket está em `REVISAO_QA` e contém o Resumo Técnico.
