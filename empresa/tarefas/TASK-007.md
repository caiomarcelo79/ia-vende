# TASK-007: Garimpo antecipado do Lote 3 — Google Empresas Fortaleza (Rascunho)

- **ID:** TASK-007
- **Título:** Pesquisar e estruturar rascunho do Lote 3 (10 a 15 novos leads qualificados em Fortaleza - CE)
- **Projeto:** `ia-vende-site`
- **Setor:** `comercial` (auditoria: `qualidade`)
- **Responsável:** `prospeccao_vendas`
- **Status:** `CONCLUIDO`
- **Dependências:** `TASK-005`
- **Criado em:** 2026-12-02

---

## Contexto
Os lotes atuais (Lote 1 e Lote 2, totalizando 25 leads + 2 iniciais) cobrem a cadência de disparos até terça-feira (`08/12/2026`). Para garantir continuidade sem interrupção a partir da semana seguinte, o setor Comercial deve preparar em rascunho o **Lote 3** com **10 a 15 novas empresas reais de Fortaleza - CE** verificadas diretamente.

Referências obrigatórias:
- `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site\comercial\protocolo_sdr_ia_vende_site.md`
- CRM compartilhado do OpenBot (`openbot.query_data` na tabela `leads`) para checar todos os 27 leads já registrados e impedir qualquer duplicidade.

## Escopo e Entregáveis
Criar o arquivo `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site\comercial\lote_3_rascunho.md` contendo:
1. **10 a 15 empresas reais e verificáveis** (divididas entre **5–7 Alto Ticket** e **5–8 Barbearias / Serviços & Comércios Premium**), atendendo simultaneamente aos **4 filtros**:
   - Sem site próprio no Google (vazio, só Instagram, agregador `linktr.ee`/`beacons`, link de app ou link quebrado)
   - Nota **≥ 4,6★** e **≥ 30 avaliações** (Alto Ticket) ou **≥ 40 avaliações** (Barbearias/Comércios)
   - Localização em bairros de alto poder de compra de Fortaleza (**Aldeota, Meireles, Cocó, Varjota, Dionísio Torres, Guararapes, Fátima**)
   - Sinais reais de movimento/atenção ao marketing (respostas às avaliações, fotos, localização forte ou anúncios)
2. Tabela estruturada com: `#`, `Empresa`, `Nicho`, `Bairro / Endereço`, `Nota / Avaliações`, `Website no Google`, `Telefone / WhatsApp` (marcar explicitamente como `Fixo — validar WhatsApp` quando o perfil só exibir telefone fixo), `Ticket Sugerido (Pix)`, `Gancho Real` e `Link/Fonte verificada`.
3. Mensagem de 1ª abordagem personalizada para cada empresa seguindo a regra anti-spam: **zero links, zero preços**, citando nome da empresa, bairro e detalhe real verificado.

## Regras Estritas
- **PROIBIDO enviar mensagens, ligar ou contatar qualquer empresa real.** Entrega estritamente em rascunho.
- **PROIBIDO inventar telefones, avaliações, notas, endereços ou URLs.** Todo dado precisa vir de consulta/pesquisa real verificada; qualquer dado ausente deve ser explicitamente marcado como pendente de verificação.
- **NÃO inserir no banco CRM (`leads`) ainda** — a importação para o CRM ocorrerá somente após auditoria do QA e validação do CEO/Fundador.

## Critérios de Aceite
1. `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site\comercial\lote_3_rascunho.md` existe em UTF-8 sem BOM e contém entre 10 e 15 empresas divididas nos 2 blocos.
2. Zero duplicidade com os 27 registros atuais da tabela `leads` no CRM compartilhado.
3. 100% das empresas atendem aos 4 filtros (nota ≥ 4,6★, quantidade mínima de avaliações, bairro nobre/comercial de Fortaleza e ausência de site próprio), com fonte verificável citada e status de telefone claro (celular vs fixo a validar).
4. 100% das mensagens prontas cumprem as regras anti-spam (sem URLs, sem preços, com personalização real).
5. Ticket atualizado para `REVISAO_QA` com a seção `## Resumo Técnico` preenchida.

---

## Resumo Técnico

**Entregável:** `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site\comercial\lote_3_rascunho.md` (UTF-8 sem BOM).

**Resultado:** 13 leads novos verificados — 6 Alto Ticket + 7 Barbearias/Comércios Premium. Todos com nota ≥ 4,6★, avaliações acima do mínimo do bloco, bairro da lista estratégica e presença digital quebrada (sem site, só Instagram, agregador ou link de sistema).

**Método:** consulta direta perfil por perfil no Google Maps em 02/12/2026, com extração de nome, nota, número de avaliações, endereço, telefone e situação de website. Nenhum dado foi preenchido por estimativa; campos ausentes ficaram marcados como pendentes.

**Duplicidade:** zero. Checagem nominal contra os 27 registros da tabela `leads`. Descartados por já existirem: Zé Barbeiro (rede Aldeota), Ivan Barbershop, The Barber Exclusive, FisioClass, L'Amour Café e Art Ótica.

**Mensagens:** 13 abordagens personalizadas, sem URL e sem preço, citando nome, bairro e detalhe real do perfil.

**Pendências para o QA/Fundador:**
- Validar WhatsApp dos fixos Jucar (85) 3122-0020 e Brooklyn (85) 3122-0659, e o número atípico do Sr. Carro (85) 92000-3814.
- Reconfirmar links de Instagram/agregador no momento do disparo.
- Nenhum lead foi inserido no CRM e nenhum contato externo foi realizado. Ticket não marcado como CONCLUIDO (exclusivo do QA Engineer).

---

## Auditoria de QA
- **Auditor:** `qa_engineer` (`QA Engineer`)
- **Data:** 2026-12-02
- **Veredito:** **APROVADO**
- **Evidências executadas:**
  1. `lote_3_rascunho.md` (`audit_task007.py`): arquivo válido em UTF-8 sem BOM (`BOM=False`), zero segredos (`SECRET=False`), contendo 13 leads (6 Alto Ticket + 7 Barbearias/Comércios Premium).
  2. **CRM compartilhado (`openbot.query_data`):** confirmados exatamente 27 registros originais na tabela `leads` e zero duplicidade nominal ou de telefone com os 13 leads do Lote 3.
  3. **Filtros e telefones:** 100% dos 13 leads atendem aos 4 filtros com fontes citadas e marcação explícita de pendências de validação (`Jucar (85) 3122-0020`, `Brooklyn (85) 3122-0659` e `Sr. Carro (85) 92000-3814`).
  4. **Mensagens anti-spam:** `URLS_IN_MSGS=0`, `PRICES_IN_MSGS=0`, todas personalizadas com nome, bairro e detalhe real do perfil.
- **Ressalva:** manter a validação de WhatsApp dos 2 telefones fixos e 1 atípico antes do disparo, quando o Fundador autorizar a importação para o CRM.
