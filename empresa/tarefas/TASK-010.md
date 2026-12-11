# TASK-010: Playbook de Fechamento por Nicho, Objeções e Pós-Venda (`ia-vende-site`)

- **ID:** TASK-010
- **Título:** Estruturar playbook completo de negociação, contorno de objeções por nicho e pós-venda 50/50
- **Projeto:** `ia-vende-site`
- **Setor:** `marketing` (auditoria: `qualidade`)
- **Responsável:** `marketing`
- **Status:** `CONCLUIDO`
- **Dependências:** `TASK-005`
- **Criado em:** 2026-12-02

---

## Contexto
Atualmente o roteiro de negociação em `C:\Users\CAIO\programação\ia-vende-site\plano_vendas_whatsapp.md` cobre bem o formato 50/50, mas traz exemplos restritos a CIAA e Asttore. Como a operação já tem **Oss Barbeiros** com prévia enviada (aguardando reação) e 40 leads mapeados em **Barbearias Premium**, **Pequenos Comércios** e **Alto Ticket**, precisamos de um playbook pronto em rascunho para fechar mais rápido sem improvisar no WhatsApp.

Referências obrigatórias:
- `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site\README.md` (tabela de preços por nicho: Barbearias âncora R$ 950–1.200 / Pix R$ 800–950 / piso R$ 700–800; Pequenos Comércios âncora R$ 900–1.100 / Pix R$ 750–900 / piso R$ 650–750; Alto Ticket âncora R$ 1.400–1.800 / Pix R$ 1.100–1.400 / piso R$ 900–1.000; pagamento 50% entrada + 50% na publicação; opcional R$ 80–100/mês).

## Escopo e Entregáveis
Criar `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site\marketing\playbook_fechamento_pos_venda.md` (UTF-8 sem BOM) contendo:
1. **Proposta pronta para a Oss Barbeiros** (para quando responderem à prévia `https://oss-barbeiros-site-demo.vps10949.panel.icontainer.online/`):
   - Mensagem de âncora (R$ 1.200 parcelado ou R$ 950 à vista no Pix, 50% + 50%, sem mensalidade obrigatória, opcional R$ 80–100/mês) destacando unificação Cocó + Meireles, integração CashBarber e possibilidade de incluir a unidade Cambeba já prevista no rodapé/bloco da prévia.
   - Contraproposta de piso (R$ 800–850 no Pix ou 2x) caso peçam desconto.
   - Follow-up de encerramento suave (D+3 da prévia) caso parem de responder após retorno inicial.
2. **Matriz de objeções e respostas prontas para WhatsApp por nicho:**
   - Objeções gerais: *"Já uso Instagram"*, *"Está caro"*, *"Vou falar com o sócio/marketing"*, *"Tem mensalidade?"*, *"As fotos não são nossas"*.
   - Objeções específicas de nicho: Barbearias (*"Já uso CashBarber/AppBarber/Avec"*), Pequenos Comércios (*"Já tenho iFood / cardápio em PDF / catálogo no WhatsApp"*), Alto Ticket (*"Já pago agência / tráfego pago direto pro WhatsApp ou Instagram"*).
   - Regra de ouro: textos naturais, curtos (ideais para WhatsApp), sem promessas irreais e sem inventar cases de clientes.
3. **Checklist enxuto de Pós-Venda & Onboarding (após pagamento dos 50% iniciais):**
   - Mensagem pronta pedindo materiais sem dar trabalho ao cliente (fotos reais, confirmação de serviços/preços/horários, acesso ou orientação para apontar domínio `.com.br` no Registro.br/hospedagem).
   - Resumo simples de combinado comercial em texto para mandar no WhatsApp antes do Pix de 50% (escopo, 1 rodada de ajustes incluída, 50% entrada + 50% na publicação, prazo de entrega).
   - Mensagem de entrega no ar (solicitação dos 50% finais + convite opcional ao plano de R$ 80–100/mês + pedido leve de indicação).

## Regras Estritas
- **PROIBIDO publicar, enviar mensagens ou contatar clientes reais.** Material 100% em rascunho.
- Não inventar métricas falsas de clientes anteriores nem alterar valores fora da matriz oficial de `README.md`.

## Critérios de Aceite
1. `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site\marketing\playbook_fechamento_pos_venda.md` existe em UTF-8 sem BOM e contém todas as 3 seções completas e coerentes com a matriz de preços do `README.md`.
2. Textos curtos e naturais prontos para copiar/ajustar no WhatsApp, sem promessas enganosas e sem dados inventados.
3. Ticket atualizado para `REVISAO_QA` com `## Resumo Técnico`.

---

## Resumo Técnico
- Criado `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site\marketing\playbook_fechamento_pos_venda.md` (UTF-8 sem BOM) alinhado aos valores oficiais de `README.md`.
- **Seção 1 (Oss Barbeiros):** proposta âncora (R$ 1.200 / Pix R$ 950, 50%+50%, opcional R$ 80–100/mês) com destaque para unificação Cocó + Meireles, integração CashBarber e bloco para Cambeba; contraproposta de piso (R$ 800 Pix / R$ 850 em 2x); follow-up de encerramento suave D+3.
- **Seção 2 (Matriz de Objeções):** respostas curtas para WhatsApp cobrindo 5 objeções gerais e 3 objeções específicas por nicho (Barbearias Premium, Pequenos Comércios e Alto Ticket), sem promessas irreais ou cases inventados.
- **Seção 3 (Pós-Venda & Onboarding):** resumo de combinado comercial 50/50 pré-Pix, pedido enxuto de materiais (fotos, confirmação de serviços/preços/horários e orientação simples para domínio `.com.br` no Registro.br) e mensagem de entrega no ar com cobrança dos 50% finais, convite ao plano opcional e pedido leve de indicação.

---

## Auditoria de QA
- **Auditor:** `qa_engineer` (`QA Engineer`)
- **Data:** 2026-12-02
- **Veredito:** **APROVADO**
- **Evidências executadas:**
  1. **Integridade e encoding (`audit_task010.py`):** `playbook_fechamento_pos_venda.md` (`7620` bytes) e `README.md` (`4248` bytes) existem em UTF-8 sem BOM (`bom=False`).
  2. **Seção 1 (Oss Barbeiros):** URL oficial da prévia (`https://oss-barbeiros-site-demo.vps10949.panel.icontainer.online/`), menção a Cocó + Meireles, CashBarber e Cambeba, âncora R$ 1.200 / Pix R$ 950, piso R$ 800 Pix / R$ 850 em 2x, 50%+50%, opcional R$ 80–100/mês e follow-up D+3 suave verificados.
  3. **Seção 2 (Matriz de Objeções):** 5 objeções gerais e 3 específicas por nicho (Barbearias Premium, Pequenos Comércios, Alto Ticket) com copy curta para WhatsApp e sem cases/métricas inventadas.
  4. **Seção 3 (Checklist 50/50):** resumo comercial pré-Pix, pedido enxuto de materiais com Registro.br, mensagem de entrega no ar com 50% finais, plano opcional e pedido leve de indicação validados.
  5. **Coerência com `README.md`:** 100% alinhado à matriz oficial de preços e condições, sem disparos externos.
