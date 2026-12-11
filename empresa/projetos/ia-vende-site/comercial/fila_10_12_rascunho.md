# Fila de Disparos e Follow-ups — Quinta-feira, 10/12/2026

> **STATUS: RASCUNHO AGUARDANDO APROVAÇÃO DO CHEFE (CAIO)**
> Nenhuma mensagem foi enviada, nenhum contato externo foi feito e o CRM não foi alterado.

---

## 1. Regras Operacionais Aplicadas

- **Cadência segura:** 8 novos contatos no dia (**4 no bloco manhã: 09h30 às 11h30** + **4 no bloco tarde: 14h00 às 17h00**) + **2 reservas extras** em caso de falha de número.
- **Intervalo entre envios:** randomizado de **60 a 120 segundos** entre cada disparo (nunca em rajada).
- **Padrão anti-spam e comercial:**
  - **Zero links** e **zero preços** na 1ª abordagem.
  - O valor padrão (**R$ 350** pela criação + **R$ 50/mês** para manter no ar) só é informado depois de confirmar que o cliente viu a prévia gratuita.
  - **Zero travessões** e **zero menção a avaliações do Google**.
  - Sempre citar empresa, bairro e detalhe real observado.
- **Auditoria de duplicidade:** todos os 8 leads principais e 2 reservas foram conferidos contra `fila_disparos_proximos_dias.md`, `lote_3_rascunho.md` e `lote_4_09_12.md` (zero duplicidade).

---

## 2. Resumo de Validação Pública de WhatsApp (Novos Leads)

| # | Lead | Bairro | Número | Tipo | Status | Fonte | URL exata | Fallback | Observação |
|---|------|--------|--------|------|--------|-------|-----------|----------|------------|
| 1 | Dra. Tayane Gonçalves | Aldeota | +55 85 99223-0950 | Celular | CONFIRMADO | Linktree oficial | https://linktr.ee/dratayanegoncalves | +55 85 99223-0950 | Reserva de 09/12; link `api.whatsapp.com/send?phone=5585992230950` |
| 2 | Dra. Jéssica Moura Paz | Aldeota | +55 85 98208-5224 | Celular | CONFIRMADO | Linktree oficial | https://linktr.ee/drajessicamourapaz | — | Botão `wa.me/5585982085224` para atendimento; sem site próprio da clínica |
| 3 | Salão Long Beauty | Aldeota | +55 85 3051-5158 | Fixo | CONFIRMADO | Linktree oficial | https://linktr.ee/longbeauty | R1 / R2 | Linktree exibe `wa.me/558530515158`; se o fixo falhar no WhatsApp, acionar Reserva R1 |
| 4 | Harmônico Studio | Dionísio Torres | +55 85 99104-5407 | Celular | CONFIRMADO | Linktree oficial | https://linktr.ee/harmonicostudio | — | Link `wa.link/dihq5z` redireciona para `api.whatsapp.com/send?phone=5585991045407` |
| 5 | Realinhar Fisioterapia e Pilates | Centro | +55 85 92006-2851 | Celular | CONFIRMADO | Linktree oficial | https://linktr.ee/realinhar | — | Botão `wa.me/55085920062851` no Linktree; sem site próprio |
| 6 | Seu Feijão Cocó | Cocó | +55 85 99131-4813 | Celular | CONFIRMADO | Linktree oficial | https://linktr.ee/seufeijaococo | — | Botão `wa.me/5585991314813`; cardápio apenas no Google Drive |
| 7 | Espaço Sampastel | Varjota | +55 85 98144-0288 | Celular | CONFIRMADO | Linktree oficial | https://linktr.ee/sampastel | — | Link `wa.link/mhnsjc` redireciona para `api.whatsapp.com/send?phone=5585981440288` |
| 8 | Vydetail7 Estética Automotiva | Vicente Pinzon | +55 85 98115-8537 | Celular | CONFIRMADO | Linktree oficial | https://linktr.ee/vydetail7 | — | Botão `wa.me/5585981158537`; sem site próprio |
| R1 | Egberto Centro Automotivo | Messejana | +55 85 98478-2956 | Celular | CONFIRMADO | Linktree oficial | https://linktr.ee/egbertocentroautomotivo | — | Reserva extra; botão `wa.me/5585984782956` |
| R2 | Kaká Lanches | Passaré | +55 85 99677-4577 | Celular | CONFIRMADO | Linktree oficial | https://linktr.ee/kakalanchesfortaleza | — | Reserva extra; botão `wa.me/5585996774577` |

### Pendências e Observações de Validação
- **Revisão Radar (`09/12 17:36`):** 8 mensagens auditadas e aprovadas no padrão (zero links, zero preços, zero travessões, zero menção a avaliações do Google); números sem duplicidade contra os lotes anteriores. Atenção apenas aos dois pontos abaixo.
- **Realinhar Fisioterapia e Pilates (`+55 85 92006-2851`):** o Linktree exibe o botão `wa.me/55085920062851` com um dígito extra após o DDI. No disparo, digitar o número correto `5585920062851`.
- **Salão Long Beauty (`+55 85 3051-5158`):** o número está publicado oficialmente como `wa.me/558530515158` no Linktree da unidade Aldeota, porém por ser prefixo fixo (`3051`), há chance de não estar ativo no WhatsApp Business no momento do disparo. Caso retorne erro, substituir imediatamente pela **Reserva R1 (Egberto Centro Automotivo)**.
- **Descartados na triagem:** Dra. Débora Gifoni (já possui site próprio `deboragifonidermatologista.com.br`), Odontologia Absoluta (já possui `absolutaodonto.com.br`), Dra. Jéssica Almeida (Linktree direciona para curso na Hotmart sem WhatsApp) e Barbearia O Martins (Linktree retornou erro 404).

---

## 3. Fila de Novos Disparos — Quinta-feira, 10/12/2026 (8 envios)

### Bloco Manhã (09h30 às 11h30) — 4 envios

#### 1. **Dra. Tayane Gonçalves | Dentista** *(Aldeota, R. Pe. Luís Figueira, 450)*
- **WhatsApp:** `+55 85 99223-0950` ([Abrir WhatsApp](https://api.whatsapp.com/send?phone=5585992230950))
- **Mensagem para copiar/colar:**
> Olá, tudo bem? Aqui é o Caio. Vi o trabalho da Dra. Tayane Gonçalves aí na Padre Luís Figueira, na Aldeota, com atendimento humanizado para crianças e odontologia estética para adultos, mas notei que o perfil hoje está sem um site oficial próprio. Quem pesquisa dentista na região acaba não vendo uma página com os tratamentos e um botão direto para agendar aqui no WhatsApp.
>
> Eu monto sites sob medida para clínicas e consultórios. Posso montar uma prévia gratuita com a cara do consultório só para te mostrar como ficaria?

#### 2. **Dra. Jéssica Moura Paz** *(Aldeota, R. Monsenhor Bruno, 2332)*
- **WhatsApp:** `+55 85 98208-5224` ([Abrir WhatsApp](https://api.whatsapp.com/send?phone=5585982085224))
- **Mensagem para copiar/colar:**
> Olá, tudo bem? Aqui é o Caio. Vi a atuação da Dra. Jéssica Moura Paz aí na Aldeota na parte de cirurgia bucomaxilofacial, remoção de sisos e tratamento de ATM, mas notei que o atendimento clínico hoje concentra tudo apenas no Linktree, sem um site oficial próprio. Quem procura um especialista na região acaba não encontrando uma página organizada com os procedimentos antes de chamar aqui no WhatsApp.
>
> Eu monto sites sob medida para profissionais de saúde. Posso montar uma prévia gratuita com a identidade do consultório só para te mostrar como ficaria?

#### 3. **Salão Long Beauty** *(Aldeota, R. Padre Valdevino, 2546)*
- **WhatsApp:** `+55 85 3051-5158` ([Abrir WhatsApp](https://wa.me/558530515158))
- **Mensagem para copiar/colar:**
> Olá, tudo bem? Aqui é o Caio. Vi o Salão Long Beauty aí na Padre Valdevino, na Aldeota, e notei que hoje vocês direcionam os clientes apenas pelo Linktree, sem um site oficial próprio do salão. Quem pesquisa serviços de beleza na região acaba não vendo uma página com os atendimentos e um botão direto para agendar horário aqui no WhatsApp.
>
> Eu monto sites sob medida para empresas. Posso montar uma prévia gratuita com a cara de vocês só para te mostrar como ficaria?

#### 4. **Harmônico Studio** *(Dionísio Torres, R. Joaquim Nabuco, 2424)*
- **WhatsApp:** `+55 85 99104-5407` ([Abrir WhatsApp](https://api.whatsapp.com/send?phone=5585991045407))
- **Mensagem para copiar/colar:**
> Olá, tudo bem? Aqui é o Caio. Vi o Harmônico Studio aí na Joaquim Nabuco, no Dionísio Torres, com foco em saúde e bem estar, mas notei que hoje o contato de vocês fica apenas no Linktree, sem um site oficial próprio. Quem pesquisa na região acaba não vendo uma página apresentando o espaço, os horários e um botão direto para agendar aqui no WhatsApp.
>
> Eu monto sites sob medida para empresas. Posso montar uma prévia gratuita com a cara de vocês só para te mostrar como ficaria?

---

### Bloco Tarde (14h00 às 17h00) — 4 envios

#### 5. **Realinhar Fisioterapia e Pilates** *(Centro, R. Bárbara de Alencar, 432)*
- **WhatsApp:** `+55 85 92006-2851` ([Abrir WhatsApp](https://wa.me/55085920062851))
- **Mensagem para copiar/colar:**
> Olá, tudo bem? Aqui é o Caio. Vi o trabalho da Realinhar Fisioterapia e Pilates aí na Bárbara de Alencar, com foco em pilates para dor, postura e reabilitação personalizada, mas notei que hoje vocês usam apenas o Linktree, sem um site oficial próprio. Quem busca fisioterapia e pilates na região acaba não vendo uma página com a estrutura e um botão direto para agendar aqui no WhatsApp.
>
> Eu monto sites sob medida para clínicas e estúdios. Posso montar uma prévia gratuita com a cara de vocês só para te mostrar como ficaria?

#### 6. **Seu Feijão Cocó** *(Cocó, R. Dr. Gilberto Studart, 839)*
- **WhatsApp:** `+55 85 99131-4813` ([Abrir WhatsApp](https://wa.me/5585991314813))
- **Mensagem para copiar/colar:**
> Olá, tudo bem? Aqui é o Caio. Vi o Seu Feijão aí na Gilberto Studart, no Cocó, com o destaque do feijão verde cremoso, carne de sol e pratos para compartilhar, mas notei que hoje o cardápio ainda fica em links do Drive e agregadores, sem um site oficial próprio da casa. Quem pesquisa restaurante na região acaba não vendo o cardápio organizado nem um botão direto para reservas e pedidos aqui no WhatsApp.
>
> Eu monto sites sob medida para empresas. Posso montar uma prévia gratuita com a cara de vocês só para te mostrar como ficaria?

#### 7. **Espaço Sampastel** *(Varjota, R. Frei Mansueto, 1565)*
- **WhatsApp:** `+55 85 98144-0288` ([Abrir WhatsApp](https://api.whatsapp.com/send?phone=5585981440288))
- **Mensagem para copiar/colar:**
> Olá, tudo bem? Aqui é o Caio. Vi o Espaço Sampastel aí na Frei Mansueto, na Varjota, reunindo pastéis e hambúrgueres no mesmo ponto, mas notei que hoje vocês direcionam o público apenas por Linktree e aplicativos de entrega, sem um site oficial próprio. Ter uma página própria apresenta a casa na região e ajuda a receber pedidos e reservas direto aqui no WhatsApp sem depender só de plataforma.
>
> Eu monto sites sob medida para empresas. Posso montar uma prévia gratuita com a cara de vocês só para te mostrar como ficaria?

#### 8. **Vydetail7 Estética Automotiva** *(Vicente Pinzon, R. Dr. Antônio Carneiro, 827)*
- **WhatsApp:** `+55 85 98115-8537` ([Abrir WhatsApp](https://wa.me/5585981158537))
- **Mensagem para copiar/colar:**
> Olá, tudo bem? Aqui é o Caio. Vi o trabalho da Vydetail7 aí na Doutor Antônio Carneiro, no Vicente Pinzon, com foco em polimento e lavagem detalhada, mas notei que hoje o contato de vocês fica apenas no Linktree, sem um site oficial próprio. Quem pesquisa estética automotiva por perto acaba não vendo os serviços organizados nem um botão direto para pedir orçamento aqui no WhatsApp.
>
> Eu monto sites sob medida para empresas. Posso montar uma prévia gratuita com a cara de vocês só para te mostrar como ficaria?

---

### Reservas Extras (usar apenas se algum número acima falhar)

#### R1. **Egberto Centro Automotivo** *(Messejana, Av. Mem de Sá, 383)*
- **WhatsApp:** `+55 85 98478-2956` ([Abrir WhatsApp](https://wa.me/5585984782956))
- **Mensagem para copiar/colar:**
> Olá, tudo bem? Aqui é o Caio. Vi o trabalho do Egberto Centro Automotivo aí na Mem de Sá, reunindo polimento, vitrificação de pintura, película e manutenção, mas notei que hoje vocês direcionam os clientes apenas pelo Linktree, sem um site oficial próprio. Quem pesquisa estética automotiva na região acaba não vendo uma página com os serviços e um botão direto para agendar aqui no WhatsApp.
>
> Eu monto sites sob medida para empresas. Posso montar uma prévia gratuita com a cara de vocês só para te mostrar como ficaria?

#### R2. **Kaká Lanches** *(Passaré)*
- **WhatsApp:** `+55 85 99677-4577` ([Abrir WhatsApp](https://wa.me/5585996774577))
- **Mensagem para copiar/colar:**
> Olá, tudo bem? Aqui é o Caio. Vi o trabalho da Kaká Lanches aí no Passaré e notei que hoje vocês atendem apenas por Linktree e aplicativos de entrega, sem um site oficial próprio da lanchonete. Ter uma página própria organizada ajuda o cliente da região a conhecer o cardápio e pedir direto aqui no WhatsApp.
>
> Eu monto sites sob medida para empresas. Posso montar uma prévia gratuita com a cara de vocês só para te mostrar como ficaria?

---

## 4. Sugestões de Follow-up para 10/12/2026 (Somente se seguirem sem resposta humana)

> [!IMPORTANT]
> Conferir o WhatsApp Business antes de disparar qualquer follow-up. Se o lead já respondeu depois da última atualização (`09/12 15:07`), pular o follow-up automático e seguir o atendimento manual.

### A. Follow-ups D+3 (Leads enviados em 07/12/2026)

1. **Clinica FisioClass** (`+55 85 98855-8554` | [Abrir WhatsApp](https://wa.me/5585988558554))
   > Oi, pessoal da Clínica FisioClass, tudo bem? Passando só para confirmar se minha mensagem de segunda-feira sobre montar uma prévia gratuita de site para a clínica chegou certinho até a coordenação.

2. **Luana Monteiro - Osteopatia Fortaleza** (`+55 85 99925-2445` | [Abrir WhatsApp](https://wa.me/5585999252445))
   > Oi, Luana, tudo bem? Só passando para confirmar se minha mensagem de segunda-feira chegou certinho e se faz sentido eu montar aquela prévia gratuita de site para você dar uma olhada sem compromisso.

3. **WY Odonto** (`+55 85 98108-7697` | [Abrir WhatsApp](https://wa.me/5585981087697))
   > Oi, pessoal da WY Odonto, tudo bem? Passando só para saber se vocês conseguiram ver minha mensagem de segunda-feira sobre preparar uma prévia gratuita de site oficial para a clínica.

4. **Pet Clinic** (`+55 85 99430-2110` | [Abrir WhatsApp](https://wa.me/5585994302110))
   > Oi, pessoal da Pet Clinic, tudo bem? Só passando para confirmar se conseguiram encaminhar para a gestão a minha mensagem de segunda-feira sobre a prévia gratuita da página da clínica.

5. **Sobrancelha em foco** (`+55 85 98566-8502` | [Abrir WhatsApp](https://wa.me/5585985668502))
   > Oi, pessoal da Sobrancelha em foco, tudo bem? Passando só para confirmar se minha mensagem de segunda-feira sobre montar uma prévia gratuita de site para o estúdio chegou certinho por aqui.

6. **Padaria Pet Cocó** (`+55 85 98202-0088` | [Abrir WhatsApp](https://wa.me/5585982020088))
   > Oi, pessoal da Padaria Pet Cocó, tudo bem? Como na segunda-feira entrou a mensagem de boas-vindas, estou passando só para confirmar se conseguiram direcionar minha mensagem sobre a prévia gratuita do site para o responsável.

7. **Café Jangada** (`+55 85 98153-8185` | [Abrir WhatsApp](https://wa.me/5585981538185))
   > Oi, pessoal do Café Jangada, tudo bem? Só passando para confirmar se minha mensagem de segunda-feira sobre a prévia gratuita de um site próprio para o café chegou até quem cuida da gestão.

*(Nota sobre **Mr. Jack Barbershop Aldeota**: respondeu em `07/12 18:47` que encaminhou à equipe responsável e o Caio respondeu às `20:09`. Caso siga sem retorno até a tarde de `10/12`, sugestão opcional: "Oi, pessoal do Mr. Jack, tudo bem? Passando só para ver se a equipe conseguiu dar uma olhada na ideia da prévia gratuita que comentei na segunda.")*

### B. Follow-ups D+1 (Leads enviados em 09/12/2026)

1. **The Barber Exclusive** (`+55 85 98644-3548` | [Abrir WhatsApp](https://wa.me/5585986443548))
   > Oi, pessoal da The Barber Exclusive, tudo bem? Passando só para confirmar se minha mensagem de ontem sobre a prévia gratuita do site chegou certinho para o responsável da unidade.

2. **Dra. Thayná Menezes e Dr. Rodrigo Medeiros** (`+55 85 98975-0396` | [Abrir WhatsApp](https://wa.me/5585989750396))
   > Oi, Cláudia, tudo bem? Passando só para confirmar se você conseguiu direcionar minha mensagem de ontem sobre a prévia gratuita do site para a Dra. Thayná, o Dr. Rodrigo ou quem cuida do marketing da clínica.

3. **FabeLash Fortaleza** (`+55 85 98685-2284` | [Abrir WhatsApp](https://wa.me/5585986852284))
   > Oi, pessoal da FabeLash, tudo bem? Só passando para confirmar se minha mensagem de ontem sobre montar uma prévia gratuita de site para o estúdio chegou certinho por aqui.

4. **Amável Pet | Banho e Tosa** (`+55 85 99736-6260` | [Abrir WhatsApp](https://wa.me/5585997366260))
   > Oi, pessoal da Amável Pet, tudo bem? Vi que ontem entrou a mensagem automática, então estou passando só para confirmar se conseguiram encaminhar minha mensagem sobre a prévia gratuita do site para a gestão.

5. **Lamb Barber** (`+55 85 98972-1637` | [Abrir WhatsApp](https://wa.me/5585989721637))
   > Oi, pessoal da Lamb Barber, tudo bem? Passando só para confirmar se minha mensagem de ontem sobre a prévia gratuita de site para a barbearia chegou certinho até o responsável.

6. **Ina Patisserie** (`+55 85 99746-1273` | [Abrir WhatsApp](https://wa.me/5585997461273))
   > Oi, pessoal da Ina Patisserie, tudo bem? Só passando para confirmar se vocês conseguiram ver minha mensagem de ontem sobre montar uma prévia gratuita de site para o ateliê.

7. **Empório de Fátima Delicatessen** (`+55 85 98956-7210` | [Abrir WhatsApp](https://wa.me/5585989567210))
   > Oi, pessoal do Empório de Fátima, tudo bem? Passando só para confirmar se minha mensagem de ontem sobre a prévia gratuita de site para a casa chegou certinho para quem cuida da gestão.

*(Nota sobre **Brooklyn Barbearia Fortaleza**: respondeu em `09/12 10:28` "Amigo está tendo uma transição de donos". Não enviar D+1 automático; aguardar orientação do Caio se vale retomar depois da transição.)*
