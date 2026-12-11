# Projeto `ia-vende-site` — Linha de Montagem Comercial & Web (Fortaleza - CE)

Operação de prospecção ativa no **Google Empresas** e atendimento consultivo via **WhatsApp Business** para criação e venda de sites institucionais sob medida para negócios locais bem avaliados sem site oficial próprio.

---

## 1. Regra de Ouro da Operação
- **ZERO código antes de sinal verde do cliente:** nenhum site ou prévia é codificado antes de o lead responder demonstrando interesse.
- **Fluxo direto e rápido:** na 1ª abordagem, oferecer a prévia gratuita de forma direta (sem link e sem preço); após o sinal verde, produzir e entregar a prévia o quanto antes, e **somente depois de ter certeza que o cliente viu a prévia** informar o valor (**R$ 350** pela criação + **R$ 50/mês** para manter no ar).
- **PROIBIDO enviar mensagens externas sem aprovação do Fundador:** todo texto, lista ou prévia fica em rascunho/homologação até autorização expressa.
- **Fonte única de status:** todos os leads, entregas e históricos ficam no **CRM compartilhado do OpenBot** (tabelas `leads` e `outreach_events` via `openbot.list_tables` / `openbot.query_data` / `openbot.execute_data`), espelhados pelo CEO nos documentos do Fundador em `C:\Users\CAIO\programação\ia-vende-site\`.

---

## 2. Linha de Montagem e Papéis

| Etapa | Responsável | Entrada | Entregável |
| :--- | :--- | :--- | :--- |
| **1. Garimpo & Abordagem** | **SDR & Prospecção** (`prospeccao_vendas`) | Critérios do Google Empresas + CRM | Novos lotes filtrados + rascunhos de abertura e follow-up em `comercial/` + atualização do CRM |
| **2. Direção Visual & Copy** | **UI/UX Designer** (`ui_ux_designer`) + **Marketing** | Dados reais do cliente + padrão do nicho | Ajustes de paleta, hierarquia de blocos, seções e tokens em `design/` quando necessário |
| **3. Produção da Prévia** | **Fábrica de Landing Pages** (`landing_pages`) *(apoio: `dev_fullstack` / `tech_lead`)* | Sinal verde do lead + dados reais verificados | Site estático completo (`HTML/CSS/JS`) + pacote `.zip` pronto para VPS em `src/demos/<slug>/` |
| **4. Homologação Obrigatória** | **QA Engineer** (`qa_engineer`) | Ticket `TASK-XXX.md` + código + `.zip` | Auditoria real em desktop (`1920×934`) e mobile (`390×844`) conforme `docs/checklist_qa_previas.md` |
| **5. Consolidação & Envio** | **CEO (`Dono de tudo`)** + Fundador | Entrega aprovada pelo QA | Cópia do `.zip` para `C:\Users\CAIO\programação\ia-vende-site\sites\`, publicação na VPS e envio imediato sob aprovação |

---

## 3. Modelo Comercial Direto e Condições de Pagamento
Modelo padrão em todas as vendas: **R$ 350** pela criação do site (50% na aprovação / início dos ajustes + 50% na publicação, ou R$ 350 no Pix) + **R$ 50/mês** para manter o site no ar (hospedagem, SSL e suporte básico). O valor é informado **somente depois de ter certeza que o cliente viu a prévia**.

| Nicho | Criação | Manutenção no ar | Foco Principal da Página |
| :--- | :--- | :--- | :--- |
| **Barbearias Premium** | **R$ 350** | **R$ 50/mês** | Catálogo de serviços, clube/assinatura, unidades, avaliações e agendamento direto (AppBarber/CashBarber/WhatsApp) |
| **Pequenos Comércios** *(cafeterias, pet shops, confeitarias, óticas)* | **R$ 350** | **R$ 50/mês** | Cardápio/catálogo organizado, pedidos e orçamentos pré-preenchidos direto para o WhatsApp |
| **Alto Ticket** *(estética automotiva/PPF, odontologia, arquitetura, pilates, terapias)* | **R$ 350** | **R$ 50/mês** | Autoridade clínica/técnica, página de conversão para Google Ads (sem perder clique no Instagram) e captação qualificada |

---

## 4. Estrutura de Pastas do Projeto (`Shared`)
Caminho compartilhado acessível por toda a equipe: `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\ia-vende-site\`

- `README.md` — este guia operacional.
- `comercial/protocolo_sdr_ia_vende_site.md` — filtros de prospecção, regras anti-bloqueio e protocolo do SDR.
- `design/padrao_previas_por_nicho.md` — padrão visual/estrutural de referência (`oss-barbeiros`) e guia por nicho.
- `docs/checklist_qa_previas.md` — critérios técnicos e visuais obrigatórios para aprovação do QA.
- `src/demos/<slug>/` — diretório de cada prévia aprovada para produção, contendo os arquivos do site e `<slug>.zip` na raiz para subida na VPS *(que o CEO consolida para `C:\Users\CAIO\programação\ia-vende-site\sites\`)*.
