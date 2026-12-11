# TASK-009: Validação pública de WhatsApps pendentes (Lotes 2 e 3)

- **ID:** TASK-009
- **Título:** Validar em fontes públicas os WhatsApps comerciais dos leads pendentes dos Lotes 2 e 3
- **Projeto:** `ia-vende-site`
- **Setor:** `comercial` (auditoria: `qualidade`)
- **Responsável:** `prospeccao_vendas`
- **Status:** `CONCLUIDO`
- **Dependências:** `TASK-007`
- **Criado em:** 2026-12-02

---

## Contexto
Entre os leads mapeados no Lote 2 e no Lote 3, existem 5 contatos cujo telefone listado no Google Maps é fixo, de rede ou com formato atípico, exigindo confirmação pública do WhatsApp ativo antes do disparo:
1. **Art Ótica (ÓCULOS EM 15 MINUTOS)** — Harmony Medical Center, Aldeota (WhatsApp rede `(85) 99122-0481` / fixo Harmony `(85) 3224-9333` — verificar em site/Instagram/links públicos se há WhatsApp próprio da unidade Harmony ou confirmação de atendimento da rede).
2. **Pet Clinic** — Av. Alm. Henrique Sabóia, 2270, Varjota (`@petclinic.ce`, localizado `(85) 99816-0200` vs fixo Maps `(85) 3267-4337`).
3. **Jucar Estética Automotiva** — Av. Santos Dumont, 2052, Aldeota (fixo Maps `(85) 3122-0020`).
4. **Sr. Carro - Aldeota** — R. Visc. de Mauá, 1008, Aldeota (`@senhorcarro72`, número no Maps `(85) 92000-3814`).
5. **Brooklyn Barbearia Fortaleza** — R. Canuto de Aguiar, 1428, Meireles (fixo Maps `(85) 3122-0659` + agregador `meulink.com.vc`).

## Escopo e Entregáveis
Criar o arquivo `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site\comercial\validacao_whatsapps_lotes_2_3.md` (UTF-8 sem BOM) investigando exclusivamente **fontes públicas** (Instagram oficial, Linktree/agregadores públicos, Google Maps/pesquisa web ou navegador em páginas públicas):
- Para cada um dos 5 leads, registrar:
  - Número atual listado no CRM/Lote
  - Fonte pública consultada (URL exata ou perfil checado)
  - WhatsApp encontrado / confirmado (ou marcação explícita `Não encontrado em fonte pública — confirmar manualmente / testar fixo`)
  - Status sugerido (`Pronto para disparo` / `Validar no WhatsApp antes de enviar` / `Manter fixo como fallback`)

## Regras Estritas
- **PROIBIDO enviar mensagens no WhatsApp Web, iniciar conversas ou ligar para qualquer empresa.**
- **PROIBIDO usar login privado do usuário** ou inventar números. Se uma página exigir login (ex.: barreira do Instagram sem dados públicos acessíveis na busca/meta), registrar honestamente como `Bloqueado por login / não encontrado publicamente`.
- **NÃO alterar o banco CRM compartilhado (`leads`)** — o CEO atualizará o CRM após auditoria do QA.

## Critérios de Aceite
1. `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site\comercial\validacao_whatsapps_lotes_2_3.md` existe em UTF-8 sem BOM e cobre todos os 5 leads listados.
2. Cada resultado possui fonte pública real verificada ou marcação explícita de não encontrado/bloqueado (zero números inventados).
3. Nenhuma mensagem foi enviada e o banco CRM não foi alterado.
4. Ticket atualizado para `REVISAO_QA` com `## Resumo Técnico`.

---

## Resumo Técnico

**Entregável:** `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site\comercial\validacao_whatsapps_lotes_2_3.md` (UTF-8 sem BOM, 5 leads cobertos).

**Resultado por lead:**
- **Pet Clinic:** WhatsApp confirmado em canal oficial — `(85) 99430-2110` (bio do Instagram + `wa.me` no Linktree). O número `99816-0200` do CRM não aparece em fonte oficial. Status: pronto para disparo.
- **Art Ótica:** `(85) 99122-0481` citado como WhatsApp em diretório público, sem confirmação em site/Facebook oficial. Status: validar antes de enviar; fallback fixo Harmony `(85) 3224-9333`.
- **Brooklyn Barbearia:** `(85) 3122-0659` com botão `wa.me` em página pública Relpo; confirmação indireta. Status: validar antes de enviar.
- **Jucar:** nenhum WhatsApp público; apenas fixo `(85) 3122-0020`. Status: manter fixo como fallback.
- **Sr. Carro:** nenhum WhatsApp público; `(85) 92000-3814` é o contato da rede. Status: validar antes de enviar.

**Links quebrados encontrados:** `jataolavajato.negocio.site` (Jucar) e `meulink.com.vc/brooklyn-barbearia-fortaleza` (Brooklyn) retornam 404 — reforço do gancho comercial.

**Conformidade:** nenhuma mensagem enviada, nenhuma ligação, nenhum login privado usado, CRM não alterado. Ticket não marcado como CONCLUIDO (exclusivo do QA Engineer).

---

## Auditoria de QA
- **Auditor:** `qa_engineer` (`QA Engineer`)
- **Data:** 2026-12-02
- **Veredito:** **APROVADO**
- **Evidências executadas:**
  1. **Arquivo e encoding (`audit_task009.py`):** `validacao_whatsapps_lotes_2_3.md` (`6969` bytes) em UTF-8 sem BOM (`bom=False`), cobrindo integralmente os 5 leads (`Art Ótica`, `Pet Clinic`, `Jucar`, `Sr. Carro`, `Brooklyn`).
  2. **Checagem independente de fontes públicas (sem login privado):**
     - `https://linktr.ee/petclinic.ce`: HTTP `200`, confirmado o WhatsApp oficial `99430-2110` (`has_99430_2110=True`).
     - `https://jataolavajato.negocio.site/` (Jucar): HTTP `404` confirmado.
     - `https://meulink.com.vc/brooklyn-barbearia-fortaleza` (Brooklyn): HTTP `404` confirmado.
  3. **Integridade do CRM e regras estritas:** tabela `leads` consultada (`total=40`, sem alteração), zero números inventados, marcações honestas nos não confirmados e zero mensagens/ligações externas realizadas.
