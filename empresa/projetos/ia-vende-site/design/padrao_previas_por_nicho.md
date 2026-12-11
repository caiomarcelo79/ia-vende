# Padrão Visual e Estrutural de Prévias por Nicho (`ia-vende-site`)

Referência técnica e estética validada: **`oss-barbeiros`** (`https://oss-barbeiros-site-demo.vps10949.panel.icontainer.online/`).

---

## 1. Arquitetura Técnica Obrigatória
- **Stack pura e leve:** HTML5 semântico + CSS3 modular (`styles.css`) + JavaScript vanilla (`app.js`, com `'use strict'` e IIFE), **sem build steps ou dependências pesadas**, pronto para hospedagem estática direta na VPS dentro de um arquivo `.zip` com `index.html` na raiz.
- **Arquivos padrão do pacote `<slug>.zip`:**
  - `index.html` (SEO, Open Graph, JSON-LD `LocalBusiness` / nicho específico com endereço e horários reais, `skip-link`, ARIA)
  - `styles.css` (variáveis CSS, mobile-first, `overflow-x: clip`, `@media (prefers-reduced-motion: reduce)`)
  - `app.js` (interações reais testadas sem erros de console)
  - `favicon.svg`, `site.webmanifest`, `robots.txt`, `sitemap.xml`
  - `assets/images/` (imagens reais da empresa quando disponíveis, ou ilustrativas claramente indicadas para troca pós-fechamento, com `alt` descritivo e dimensões coerentes)
- **Qualidade de código:** jamais declarar variáveis globais duplicadas (bug evitado do CIAA) e sempre garantir menu mobile funcional (`#menu-toggle` + drawer acessível) sem cortar itens em `390×844` ou sobrepor botões flutuantes ao rodapé/formulário (bug evitado da Asttore).

---

## 2. Componentes Obrigatórios de Alta Conversão
1. **Topbar + Navbar sticky + Menu mobile drawer** com link rápido para o objetivo principal (agendamento/orçamento).
2. **Hero Assimétrico:** headline clara com proposta de valor local (bairro/Fortaleza), prova social imediata (nota ★ + número de avaliações reais no Google Maps) e dois CTAs diretos.
3. **Seção de Serviços / Catálogo Interativo:** abas ou filtros funcionais por categoria com ação direta ligada ao agendador/WhatsApp.
4. **Bloco de Diferenciais / Planos / Unidades:** dados reais (endereço, horários exatos, status aberto/fechado calculado em `America/Fortaleza` quando aplicável, links para Maps e canais oficiais).
5. **Provas Sociais Reais:** trechos fiéis de elogios públicos observados no Google Maps.
6. **Agendador / Orçamentador Rápido por Chips + WhatsApp Pré-preenchido:** o cliente escolhe unidade/serviço/turno (ou categoria), vê a prévia da mensagem pronta e abre `https://wa.me/5585...?text=...` com 1 clique.
7. **FAQ em Acordeão + Rodapé completo** com todos os canais reais.

---

## 3. Adaptação por Nicho

| Nicho | Paleta & Clima Visual | Seções-Chave que Vendem |
| :--- | :--- | :--- |
| **Barbearias Premium** | Contraste urbano forte (preto/carvão/cimento/branco ou amadeirado escuro + dourado sóbrio), tipografia display marcada | Menu filtrável de cortes/barba, planos/assinatura (Clube), vitrine de unidades + status ao vivo, integração CashBarber/AppBarber + WhatsApp |
| **Pequenos Comércios** *(cafeterias, confeitarias, pet shops, óticas)* | Acolhedor e apetitoso/confiável (creme, terracota, marrom café, verde sálvia ou azul clínico limpo conforme ramo) | Cardápio/catálogo visual por categorias, destaques elogiados no Google (ex.: croissants, creche pet, óculos em 15 min), montador de pedido/encomenda para WhatsApp |
| **Alto Ticket** *(estética automotiva/PPF, odontologia, arquitetura, pilates, terapias)* | Sofisticado, limpo e de alta autoridade (grafite/champanhe/off-white ou branco clínico/azul-petróleo, muito respiro) | Credenciais e especialidades detalhadas, portfólio/protocolos técnicos, conversão direta de tráfego Google Ads para WhatsApp sem barreira de login do Instagram |
