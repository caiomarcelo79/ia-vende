---
name: padrao-previa-mobile-first
description: Checklist obrigatório de usabilidade, experiência visual prática, zero AI Slop e validação mobile-first (390x844) para prévias de sites antes de apresentar ao Fundador.
---

# Padrão de Prévia Mobile-First & Zero AI Slop

## Objetivo
Garantir que toda prévia entregue ao Fundador já chegue limpa, prática no celular e no desktop, sem poluição visual e pronta para aprovação.

## Regras Inegociáveis de UX e Visual

1. **Zero "AI Slop":**
   - Proibido usar ícones genéricos de IA (como estrelinhas/sparkles `✦`) ou pílulas decorativas sem função prática.
2. **Bloco Único de Informação Rápida:**
   - Endereço completo, unidades/lojas e horário de funcionamento (com status ao vivo quando aplicável) devem ficar **juntos** em um bloco único de leitura rápida, visível logo no início no celular e no desktop.
3. **Mobile-First Real (`390×844`):**
   - Evitar pilhas longas de cards grandes repetidos no celular.
   - Para listas de serviços/itens, usar **linhas compactas e escaneáveis** (ou resumo em destaques + link para o cardápio completo externo quando houver).
   - Header mobile alinhado, sem sobreposição, e `scrollWidth <= innerWidth` (`0` overflow horizontal).
4. **Imagens Sob Medida:**
   - Quando o nicho exigir fotos específicas que não existem no molde, acionar terminal **Antigravity** / `image-generator` (nunca deixar foto de outro segmento só por falta de créditos no OpenCode).
5. **Auditoria Obrigatória (`Lupa`) Antes de Mostrar ao Chefe:**
   - Validar em `390×844` e `1280×800` (navegador real), `node --check`, `JSON-LD`, `site.webmanifest`, UTF-8 sem BOM, links WhatsApp corretos e integridade SHA256 do `.zip`.
