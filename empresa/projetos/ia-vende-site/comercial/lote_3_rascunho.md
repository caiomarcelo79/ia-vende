# Lote 3 — Rascunho de Prospecção (Fortaleza - CE)

- **Projeto:** `ia-vende-site`
- **Ticket:** `TASK-007`
- **Data da coleta:** 02/12/2026
- **Fonte:** Google Maps / Google Empresas (consulta direta, perfil por perfil)
- **Status:** Rascunho para auditoria do QA. **Não importado no CRM e não abordado.**

## Resumo

- **13 empresas** no total: **6 Alto Ticket** + **7 Barbearias / Comércios Premium**.
- **Zero duplicidade** com os 27 registros atuais da tabela `leads` (checagem por nome e por rede: Zé Barbeiro Aldeota, Ivan Barbershop, The Barber Exclusive, FisioClass, L'Amour Café e Art Ótica foram descartados por já existirem no CRM).
- Todos os leads: nota ≥ 4,6★, avaliações acima do mínimo do bloco, bairro da lista estratégica e presença digital quebrada (sem site, só Instagram, só agregador ou só link de sistema).
- Telefones marcados como **Fixo - validar WhatsApp** quando o perfil exibe apenas número fixo. Nenhum WhatsApp foi testado nesta etapa.

## Bloco 1 — Alto Ticket (6)

| # | Empresa | Nicho | Bairro / Endereço | Nota / Avaliações | Website no Google | Telefone / WhatsApp | Ticket Sugerido (Pix) | Gancho Real | Link/Fonte verificada |
|---|---------|-------|-------------------|-------------------|-------------------|---------------------|------------------------|-------------|------------------------|
| 1 | Clínica Smile | Odontologia | Aldeota — Shopping Avenida, Av. Dom Luís, 300, Lj 144 | 4,7 / 41 | Sem site ("Adicionar website") | (85) 98434-0063 — celular (validar WhatsApp) | R$ 1.100–1.300 | 41 avaliações em ponto comercial da Av. Dom Luís e nenhuma página própria para agendamento ou apresentação dos tratamentos | [Maps](https://www.google.com/maps/search/?api=1&query=Cl%C3%ADnica+Smile+Fortaleza) |
| 2 | Clínica Reali | Odontologia | Aldeota — R. Osvaldo Cruz, 1769 | 4,9 / 442 | Só Instagram (`instagram.com/reali.odontologia`) | (85) 98180-3154 — celular (validar WhatsApp) | R$ 1.400–1.800 | 442 avaliações 4,9★ e o link do perfil entrega o visitante direto no Instagram, sem página institucional | [Maps](https://www.google.com/maps/search/?api=1&query=Cl%C3%ADnica+Reali+Fortaleza) |
| 3 | Nina Odontologia | Odontologia | Aldeota — Av. Dom Luís, 500, Lj 21 Térreo | 5,0 / 41 | Só Linktree (`linktr.ee/NinaOdontologia`) | (85) 99839-1105 — celular (validar WhatsApp) | R$ 1.200–1.400 | Nota 5,0 unânime em 41 avaliações e presença digital resumida a um Linktree | [Maps](https://www.google.com/maps/search/?api=1&query=Nina+odontologia+Fortaleza) |
| 4 | Clínica CostaPorto | Fisioterapia | Aldeota — Av. Des. Moreira, 1300, Torre Norte, 4º andar, sl. 420 | 4,9 / 57 | Sem site ("Adicionar website") | (85) 99750-2773 — celular (validar WhatsApp) | R$ 1.200–1.400 | 4,9★ com 57 avaliações e 82 fotos no perfil, sem site para explicar especialidades ou agendamento | [Maps](https://www.google.com/maps/search/?api=1&query=Cl%C3%ADnica+CostaPorto+Fortaleza) |
| 5 | Jucar Estética Automotiva | Estética Automotiva | Aldeota — Av. Santos Dumont, 2052 | 4,6 / 247 | Sem site ("Adicionar website") | (85) 3122-0020 — **Fixo - validar WhatsApp** | R$ 1.200–1.500 | 247 avaliações e 52 fotos em avenida de alto giro, sem página para serviços de vitrificação/polimento | [Maps](https://www.google.com/maps/search/?api=1&query=Jucar+Est%C3%A9tica+Automotiva+Fortaleza) |
| 6 | Sr. Carro - Aldeota | Estética Automotiva | Aldeota — R. Visc. de Mauá, 1008 | 4,6 / 45 | Só Instagram (`instagram.com/senhorcarro72`) | (85) 92000-3814 — celular atípico (validar WhatsApp) | R$ 1.000–1.200 | 45 avaliações e 53 fotos, tráfego do Google cai no Instagram em vez de uma página de serviços | [Maps](https://www.google.com/maps/search/?api=1&query=Sr.+Carro+Aldeota+Fortaleza) |

## Bloco 2 — Barbearias / Comércios Premium (7)

| # | Empresa | Nicho | Bairro / Endereço | Nota / Avaliações | Website no Google | Telefone / WhatsApp | Ticket Sugerido (Pix) | Gancho Real | Link/Fonte verificada |
|---|---------|-------|-------------------|-------------------|-------------------|---------------------|------------------------|-------------|------------------------|
| 7 | Mr. Jack Barbershop Aldeota | Barbearia | Meireles — Green Mall, R. Barbosa de Freitas, 1415 | 5,0 / 85 | Sem site ("Adicionar website") | (85) 99667-9866 — celular (validar WhatsApp) | R$ 850–1.000 | Nota 5,0 com 85 avaliações e elogios à estrutura e ao barbeiro Caio, sem site nem link de agendamento | [Maps](https://www.google.com/maps/search/?api=1&query=Mr.+Jack+Barbershop+Aldeota) |
| 8 | Belahbib Barbearia | Barbearia | Meireles — Av. da Abolição, 2300, Loja 02 | 4,7 / 159 | Só Instagram (`instagram.com/belahbibbarbearia`) | (85) 98651-4585 — celular (validar WhatsApp) | R$ 950–1.200 | 159 avaliações e 101 fotos, com todo o tráfego do Google indo para o Instagram | [Maps](https://www.google.com/maps/search/?api=1&query=Belahbib+Barbearia+Fortaleza) |
| 9 | Brooklyn Barbearia Fortaleza | Barbearia | Meireles — R. Canuto de Aguiar, 1428 | 4,7 / 160 | Agregador `meulink.com.vc` | (85) 3122-0659 — **Fixo - validar WhatsApp** | R$ 950–1.200 | 160 avaliações e 63 fotos; o "site" é apenas um agregador de links | [Maps](https://www.google.com/maps/search/?api=1&query=Brooklyn+Barbearia+Fortaleza) |
| 10 | WS Barbearia | Barbearia | Meireles — Av. da Abolição, 2324 | 4,8 / 53 | Link de sistema `boltz.app.br` | (85) 98752-7979 — celular (validar WhatsApp) | R$ 850–1.000 | 4,8★ com 53 avaliações e link que leva só ao sistema de agendamento, sem apresentação própria | [Maps](https://www.google.com/maps/search/?api=1&query=WS+Barbearia+Fortaleza) |
| 11 | Barbearia Aldeota | Barbearia | Aldeota — Av. Dom Luís, 500, torre empresarial, 8º andar, sl. 817 | 5,0 / 40 | Só TikTok (`tiktok.com/@seubarbeirovip`) | (85) 99823-7060 — celular (validar WhatsApp) | R$ 850–1.000 | 5,0★ com 40 avaliações e 327 fotos, mas o único "site" é o perfil de TikTok | [Maps](https://www.google.com/maps/search/?api=1&query=BARBEARIA+ALDEOTA+Fortaleza) |
| 12 | Café Jangada | Cafeteria / Restaurante | Meireles — Av. Beira Mar, 2361 | 4,8 / 1.511 | Só Instagram do complexo (`instagram.com/complexopraieiro`) | (85) 98153-8185 — celular (validar WhatsApp) | R$ 1.000–1.200 | 1.511 avaliações em ponto turístico da Beira-Mar e link do Google apontando para o Instagram do complexo | [Maps](https://www.google.com/maps/search/?api=1&query=Caf%C3%A9+Jangada+Fortaleza) |
| 13 | Padaria Pet Cocó | Padaria / Comércio | Cocó — R. Bento Albuquerque, 810, Lj 1 | 5,0 / 141 | Só Instagram (`instagram.com/padariapetcocofortaleza`) | (85) 98202-0088 — celular (validar WhatsApp) | R$ 800–950 | 5,0★ com 141 avaliações e 131 fotos, sem cardápio ou página de encomendas no Google | [Maps](https://www.google.com/maps/search/?api=1&query=PADARIA+PET+COC%C3%93+Fortaleza) |

---

## Mensagens de 1ª abordagem (zero links, zero preços)

> Regra atualizada (`08/12`): sem URL e sem preço na 1ª mensagem; abordagem direta oferecendo prévia gratuita com a cara da empresa, e o valor (**R$ 350** pela criação + **R$ 50/mês** para manter no ar) só é informado depois de ter certeza que o cliente viu a prévia. *(Nota: os leads abaixo que já foram disparados seguem no histórico; os pendentes **#5 Jucar** e **#9 Brooklyn** já estão no modelo direto aprovado.)*

**1. Clínica Smile**
"Olá, tudo bem? Vi o perfil da Clínica Smile no Google, no Shopping Avenida, e chamou atenção a nota 4,7 com 41 avaliações. Percebi que o perfil não tem site, então quem pesquisa tratamento aí no shopping acaba sem uma página para conhecer a clínica e agendar. Trabalho com páginas sob medida para clínicas e posso preparar uma prévia gratuita, sem compromisso. Faz sentido eu te mostrar?"

**2. Clínica Reali**
"Olá! Encontrei a Clínica Reali no Google, na Osvaldo Cruz, com 4,9 e mais de 440 avaliações, o que mostra a força da clínica na Aldeota. Só notei que o link do perfil leva direto ao Instagram, sem uma página institucional. Eu monto páginas para clínicas e posso te apresentar uma prévia gratuita, sem compromisso. Posso te mostrar como ficaria?"

**3. Nina Odontologia**
"Oi, tudo bem? A Nina Odontologia aparece com 5,0 em todas as 41 avaliações, no Edifício na Dom Luís, e isso é raro de ver. O detalhe é que o perfil usa só um Linktree como site. Eu desenvolvo páginas sob medida para consultórios e posso preparar uma prévia gratuita para você avaliar, sem compromisso. Quer que eu monte?"

**4. Clínica CostaPorto**
"Olá! Vi a Clínica CostaPorto no Google, na Desembargador Moreira, com 4,9 e 57 avaliações, além de bastante fotos do espaço. O perfil está sem site, então quem procura fisioterapia na região não encontra uma página com especialidades e agendamento. Trabalho com páginas para clínicas e posso fazer uma prévia gratuita. Posso te apresentar?"

**5. Jucar Estética Automotiva** *(atualizada para nova rota direta)*
"Olá, tudo bem? Aqui é o Caio. Vi a Jucar aí na Santos Dumont, na Aldeota, e notei que o perfil de vocês no Google hoje está sem site oficial. Quem pesquisa por vitrificação e polimento na região acaba não vendo os serviços nem um botão direto para pedir orçamento aqui no WhatsApp.

Eu monto sites sob medida para empresas. Posso montar uma prévia gratuita com a cara de vocês só para te mostrar como ficaria?"

**6. Sr. Carro - Aldeota**
"Oi! Encontrei o Sr. Carro na Visconde de Mauá, na Aldeota, com 4,6 e 45 avaliações e boas fotos dos serviços. O link do perfil leva só para o Instagram, sem uma página própria para apresentar os pacotes e receber contato. Trabalho com páginas para estética automotiva e posso fazer uma prévia gratuita. Quer ver como ficaria?"

**7. Mr. Jack Barbershop Aldeota**
"Olá, tudo bem? Vi o Mr. Jack no Green Mall, na Barbosa de Freitas, com 5,0 e 85 avaliações, com elogios à estrutura e ao atendimento do Caio. O perfil está sem site e sem link de agendamento, então o cliente do Meireles cai direto no telefone. Eu crio páginas sob medida para barbearias e posso preparar uma prévia gratuita. Posso te mostrar?"

**8. Belahbib Barbearia**
"Oi, tudo bem? A Belahbib aparece na Abolição, no Meireles, com 4,7 e 159 avaliações, além de mais de 100 fotos. Só notei que o link do perfil leva apenas ao Instagram. Eu desenvolvo páginas para barbearias e posso montar uma prévia gratuita com a identidade da casa, sem compromisso. Quer que eu prepare?"

**9. Brooklyn Barbearia Fortaleza** *(atualizada para nova rota direta)*
"Olá, tudo bem? Aqui é o Caio. Vi a Brooklyn aí na Canuto de Aguiar, no Meireles, e notei que o link no Google hoje manda só para um agregador. Quem pesquisa por corte na região acaba não vendo a tabela de serviços nem um botão direto para agendar aqui no WhatsApp.

Eu monto sites sob medida para empresas. Posso montar uma prévia gratuita com a cara de vocês só para te mostrar como ficaria?"

**10. WS Barbearia**
"Oi, tudo bem? A WS Barbearia está na Abolição, no Meireles, com 4,8 e 53 avaliações. O link do perfil leva só ao sistema de agendamento, sem uma página que apresente a casa e o time. Eu monto páginas para barbearias e posso preparar uma prévia gratuita, sem compromisso. Faz sentido para vocês?"

**11. Barbearia Aldeota**
"Olá! Encontrei a Barbearia Aldeota na Dom Luís, no shopping, com 5,0 e 40 avaliações e muitas fotos dos cortes. O único site do perfil é o TikTok, então quem pesquisa no Google não encontra uma página própria. Trabalho com páginas sob medida para barbearias e posso fazer uma prévia gratuita. Quer que eu monte?"

**12. Café Jangada**
"Oi, tudo bem? O Café Jangada aparece na Beira-Mar com 4,8 e mais de 1.500 avaliações, um dos pontos mais fortes da orla. Notei que o link do Google leva ao Instagram do complexo Praieiro, sem uma página do café com cardápio e reservas. Eu crio páginas sob medida para cafés e restaurantes e posso preparar uma prévia gratuita. Posso te mostrar?"

**13. Padaria Pet Cocó**
"Olá! Vi a Padaria Pet no Cocó, na Bento Albuquerque, com 5,0 e 141 avaliações, além de muitas fotos dos produtos. O perfil só aponta para o Instagram, sem cardápio ou página de encomendas no Google. Trabalho com páginas para comércios e posso fazer uma prévia gratuita, sem compromisso. Quer que eu prepare?"

---

## Pendências de validação (para o QA)

1. **WhatsApp:** confirmar o número ativo de cada lead antes de qualquer disparo. Fixos a validar: Jucar (85) 3122-0020 e Brooklyn (85) 3122-0659. O número do Sr. Carro (85) 92000-3814 tem formato atípico e exige checagem.
2. **Site "quebrado":** Clínica Reali, Belahbib, Café Jangada e Padaria Pet usam apenas Instagram; Nina usa Linktree; Brooklyn usa agregador `meulink.com.vc`; WS usa sistema `boltz.app.br`; Barbearia Aldeota usa TikTok. Confirmar no momento do disparo que o link segue ativo.
3. **Bairro:** Mr. Jack tem nome "Aldeota" mas o endereço verificado é Meireles (Green Mall). Café Jangada e Padaria Pet também foram classificados pelo endereço real, não pelo nome.
4. **Não importar no CRM** antes da auditoria do QA e do aval do Fundador.
5. **Nenhum contato foi feito.** Nenhuma mensagem, ligação ou e-mail enviado.

*Dados extraídos diretamente dos perfis do Google Maps em 02/12/2026. Onde o campo não existia no perfil, está marcado como pendente em vez de preenchido.*
