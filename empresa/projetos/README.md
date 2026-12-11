# Projetos da Empresa

Todos os entregáveis finais, códigos-fonte, documentos de arquitetura, protótipos de design, materiais de marketing e roteiros comerciais ficam organizados nesta pasta por projeto, com sincronização para a pasta compartilhada `C:\Users\CAIO\OpenBot\Shared\empresa\projetos\` para acesso direto de todos os agentes reais do OpenBot:

```text
./empresa/projetos/<slug-do-projeto>/
├── README.md        # Visão geral, como rodar e status atual do projeto
├── docs/            # PRD (produto), ADRs e contratos técnicos (desenvolvimento)
├── design/          # Wireframes, fluxos, design system, identidade visual e protótipos
├── src/             # Código-fonte bruto e automações
├── tests/           # Testes automatizados (unitários e integração)
├── marketing/       # Posicionamento, copy e planos de campanha (rascunhos)
└── comercial/       # Pesquisa de leads, cadências de prospecção, scripts de abordagem e playbooks (rascunhos)
```

## Regras Obrigatórias
1. Nenhum projeto começa sem um ticket correspondente em `./empresa/tarefas/TASK-XXX.md` (espelhado em `C:\Users\CAIO\OpenBot\Shared\empresa\tarefas\`).
2. Todo código, protótipo ou material produzido deve passar por auditoria do `qa_engineer` antes de receber status `CONCLUIDO`.
3. Rascunhos em `marketing/` e `comercial/` exigem aprovação expressa do Fundador antes de qualquer publicação, envio de mensagem, e-mail ou contato com clientes reais.
