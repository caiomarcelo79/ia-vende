---
name: identidade-e-design-system-cliente
description: Extrai a identidade visual real do cliente (Instagram, Linktree, Cardápio Web, logo e paleta) e gera um Design System compatível antes de codificar qualquer prévia. Use sempre após o sinal verde de um lead, antes de iniciar o código da prévia.
---

# Extração de Identidade Visual & Design System do Cliente

## Objetivo
Garantir que nenhuma prévia seja produzida com cores ou estética genéricas, e que a equipe acerte de primeira sem depender de revisões repetidas do Fundador.

## Fluxo Obrigatório (Antes de Codificar)

### 1. Coleta Visual Completa (Não confiar apenas em texto)
1. **Inspecionar todos os canais reais do cliente:**
   - Instagram oficial (verificar foto de perfil/logo, destaques e feed — se necessário, abrir ou capturar print via `playwright-core` / portal Maestri para ver as cores reais do logo).
   - Linktree / Beacons / agregador (`theme-color`, paleta, descrição, links).
   - Plataforma de cardápio/agendamento existente (Cardápio Web, Anota AI, AppBarber, etc.): extrair cores, slogan, tamanhos/categorias reais e URL oficial.
2. **Regra do Cardápio/Catálogo Externo:**
   - Se o cliente já possui um cardápio digital vivo (ex.: `app.cardapioweb.com/...`), **NÃO** duplicar dezenas de itens na home. Manter a home enxuta com os principais destaques e apontar o botão **"Ver cardápio completo"** diretamente para a URL oficial do cliente (`target="_blank" rel="noopener noreferrer"`).

### 2. Documentar o Design System (`Traço`)
Criar `empresa/projetos/ia-vende-site/design/<slug>-design-system.md` contendo:
- **Paleta oficial extraída** (cor primária real da marca, cor de destaque/accent, neutros quentes/frios de fundo e texto).
- **Matriz de contraste WCAG >= 4.5:1** explícita (nunca texto claro sobre amarelo/dourado).
- **Logo / Emblema** compatível com a marca real do cliente.
- **Tipografia** (Google Fonts alinhadas ao posicionamento real do negócio).
- **Raios, sombras e regras por componente**.

### 3. Critério de Pronto
Só liberar para o `Forja` codificar após o Design System estar documentado e alinhado com os canais reais do cliente.
