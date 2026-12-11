# Checklist Obrigatório de QA — Prévias & Landing Pages (`ia-vende-site`)

Nenhuma prévia gerada pela **Fábrica de Landing Pages** (`landing_pages`) ou **Dev Fullstack** (`dev_fullstack`) pode ser entregue ao cliente sem auditoria real e veredito `APROVADO` do **QA Engineer** (`qa_engineer`) no ticket `TASK-XXX.md`.

---

## 1. Critérios Técnicos e Funcionais (Evidência Real Obrigatória)
1. **Carregamento limpo e console zerado:** abrir a página localmente ou no endereço de teste e confirmar ausência de erros JavaScript não tratados (como declaração duplicada de variáveis) e erros 404 de assets locais.
2. **Integridade de mídia:** 100% das tags `<img>` carregando com `complete === true` e `naturalWidth > 0` (rolando até o rodapé para validar imagens com `loading="lazy"`).
3. **Responsividade Desktop (`1920×934`) e Mobile (`390×844`):**
   - `document.documentElement.scrollWidth <= window.innerWidth` (zero rolagem horizontal indesejada em ambos os viewports).
   - Menu mobile (`#menu-toggle` + drawer) visível apenas no celular, abrindo e fechando corretamente sem cortar itens.
   - Botões flutuantes/fixos não sobrepõem textos do rodapé ou campos de formulário.
4. **Interações reais testadas:**
   - Filtros/abas de serviços ou cardápio alterando os itens exibidos.
   - Seletores/chips e campos de nome atualizando em tempo real a prévia da mensagem e a URL de WhatsApp (`https://wa.me/...`).
   - Modais de reserva/orçamento abrindo com o contexto certo e fechando por botão e tecla `Esc`.
   - Itens de FAQ expandindo e recolhendo corretamente.
5. **Dados reais e links externos:** telefone, WhatsApp, endereço, horários, Google Maps e links de agendamento conferidos contra o registro do lead no CRM compartilhado.
6. **Pacote `.zip` pronto para VPS:** confirmar que `<slug>.zip` existe, não está vazio, tem `index.html`, `styles.css`, `app.js` e `assets/` na estrutura relativa correta (sem caminhos absolutos locais quebrando na hospedagem) e sem segredos/tokens.

---

## 2. Regra de Bloqueio e Retorno
- Se **qualquer** item acima falhar, o QA Engineer **reprova** a entrega (`REPROVADO`), mantém/devolve o ticket para `EM_ANDAMENTO` e lista objetivamente os defeitos para correção antes do reteste.
- Somente após 100% dos critérios aprovados com evidência reproduzível o QA move o ticket para `CONCLUIDO`.
