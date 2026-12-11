# Design System — Sampa. / Espaço Sampastel (Varjota, Fortaleza-CE)

> **Fontes oficiais de extração (prints reais):**
> - Instagram oficial `@_sampastel`: logo circular **verde profundo** (`#0D6E48` / `#0E7A52`) com **aro dourado** (`#E59E1B` / `#DE9312`) e wordmark serifado **`Sampa.`** (com ponto final) em dourado no centro.
> - Cardápio Web (`https://app.cardapioweb.com/sampastel_1`): header dourado (`#DE9312` / `#E59E1B`), assinatura **`Sampa. — O tradicional pastel de SP`**, tamanhos reais **20 cm** e **30 cm**.
> - Linktree (`https://linktr.ee/sampastel`): *"Somos marcas Fast-food em um espaço aconchegante e familiar em Fortaleza-CE. Conheça Sampastel / MoohBurger / UnaPasta."*
>
> **Direção estética:** Fast-food familiar, tradicional e acolhedor, ancorado no **Verde Sampa (`#0D6E48`) + Dourado Crocante (`#E59E1B`)** sobre neutros claros e quentes (`#fbfaf9` / `#f4f1ea`).

---

## 1. Tokens CSS e Matriz de Contraste (WCAG >= 4.5:1)

Todos os tokens abaixo devem ser importados no `:root` da prévia e aplicados integralmente.

```css
:root {
  /* === PALETA OFICIAL DA MARCA (INSTAGRAM + CARDÁPIO WEB) === */
  --brand-green: #0D6E48;       /* Verde Sampa oficial (cor principal: header, CTAs, estrutura) */
  --brand-green-mid: #0E7A52;   /* Variação luminosa do verde (estados ativos/hover suave) */
  --brand-green-dark: #084D32;  /* Hover forte, footer, faixas de alto contraste */
  --brand-green-soft: #E6F2EC;  /* Fundo suave para tags e destaques informativos */

  --accent: #E59E1B;            /* Dourado Sampa (destaque principal, aro do logo, CTAs primários) */
  --accent-dark: #DE9312;       /* Dourado Cardápio Web (hover de botão dourado, bordas) */
  --accent-soft: #FDF3DF;       /* Fundo suave dourado para badges leves */

  /* === NEUTROS QUENTES / CLAROS === */
  --bg: #fbfaf9;                /* Off-white limpo (fundo principal) */
  --surface: #ffffff;           /* Cards elevados e superfícies limpas */
  --cream: #f4f1ea;             /* Creme quente neutro (seções alternadas e bloco de localização) */
  --border: #e2ddd3;            /* Divisórias sutis */
  --border-strong: #c8c0b2;     /* Bordas de foco e hover */

  /* === TIPOGRAFIA / TINTA === */
  --ink: #161c18;               /* Texto principal (preto esverdeado quente, máximo contraste) */
  --ink-secondary: #3c4740;     /* Subtítulos e descrições */
  --ink-muted: #58635c;         /* Metadados e legendas (AA sobre --bg e --cream) */
  --ink-on-green: #ffffff;      /* OBRIGATÓRIO sobre --brand-green (#0D6E48) */
  --ink-on-accent: #161c18;     /* OBRIGATÓRIO sobre --accent (#E59E1B / #DE9312) — nunca branco! */

  /* === ACENTOS SUTIS DAS 3 MARCAS SOB O MESMO TETO === */
  --brand-sampastel: #0D6E48;   /* Sampa. / Sampastel (verde + dourado #E59E1B) */
  --brand-mooh: #b83b24;        /* MoohBurger (brasa/chapa em badge/filete sutil) */
  --brand-unapasta: #1e6b45;    /* UnaPasta (manjericão/massa fresca em badge/filete sutil) */

  /* === TIPOGRAFIA === */
  --font-emblem: 'Fraunces', Georgia, serif; /* Exclusivo para o wordmark "Sampa." */
  --font-display: 'Bricolage Grotesque', system-ui, -apple-system, sans-serif;
  --font-body: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;

  /* === RAIOS (BORDER-RADIUS) === */
  --radius-sm: 10px;
  --radius-md: 16px;
  --radius-lg: 24px;
  --radius-pill: 9999px;

  /* === SOMBRAS SUAVES === */
  --shadow-sm: 0 2px 8px rgba(22, 28, 24, 0.07);
  --shadow-md: 0 10px 28px rgba(22, 28, 24, 0.11);
  --shadow-lg: 0 18px 42px rgba(13, 110, 72, 0.16);
  --shadow-accent: 0 8px 22px rgba(222, 147, 18, 0.34);

  /* === ESPAÇAMENTO === */
  --container-max: 1160px;
  --section-py: clamp(3rem, 5.5vw, 5rem);
}
```

### Matriz de Contraste (WCAG 2.1 AA/AAA)
| Combinação (Texto sobre Fundo) | Contraste Aprox. | Nível | Uso Permitido |
| :--- | :---: | :---: | :--- |
| `#161c18` (`--ink`) sobre `#fbfaf9` (`--bg`) | **16.7:1** | AAA | Títulos e texto principal |
| `#161c18` (`--ink`) sobre `#f4f1ea` (`--cream`) | **15.5:1** | AAA | Títulos e texto em seções creme |
| `#161c18` (`--ink-on-accent`) sobre `#E59E1B` (`--accent`) | **7.6:1** | AAA | **Padrão obrigatório** em botões e headers dourados |
| `#161c18` (`--ink-on-accent`) sobre `#DE9312` (`--accent-dark`) | **6.8:1** | AA+ | Hover de botões dourados |
| `#ffffff` (`--ink-on-green`) sobre `#0D6E48` (`--brand-green`) | **6.2:1** | AA | **Padrão obrigatório** em botões, headers e faixas verdes |
| `#0D6E48` (`--brand-green`) sobre `#fbfaf9` / `#f4f1ea` | **6.0:1 / 5.5:1** | AA | Links, títulos em destaque, preços |
| `#E59E1B` sobre `#0D6E48` (emblema/aro) | **2.7:1** | Decorativo/Logo | **Apenas** para o emblema grande `Sampa.`, aro circular e filetes — nunca para texto corrido pequeno |

> **Regra Inviolável:** **NUNCA** usar texto branco sobre `#E59E1B` ou `#DE9312`. Sobre dourado, usar sempre `#161c18`. Sobre `#0D6E48`, usar sempre `#ffffff` para texto legível.

---

## 2. Especificação do Emblema / Logo Oficial (`Sampa.`)

Reproduzir fielmente a identidade vista no `@_sampastel` quando usado em SVG/CSS no header e footer:

- **Forma:** Círculo perfeito (`border-radius: 50%`, proporção `1:1`).
- **Fundo:** `--brand-green` (`#0D6E48`).
- **Aro circular:** Borda interna ou anel concêntrico em `--accent` (`#E59E1B`, `2px` a `3px` conforme o tamanho do selo, com respiro de `3px` da borda externa ou direto na borda).
- **Tipografia do emblema:** Wordmark **`Sampa.`** (com o **ponto final** obrigatório) centralizado, em fonte serifada robusta (`Fraunces`, peso `700`/`800`, `letter-spacing: -0.02em`), cor `--accent` (`#E59E1B`).
- **Tamanhos sugeridos:** `48px` no header desktop/mobile; `64px–72px` no hero/footer.
- **Assinatura complementar (quando aplicável):** `Espaço Sampastel` + subtítulo `O tradicional pastel de SP · Varjota`.

---

## 3. Tipografia (Google Fonts)

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&family=Fraunces:opsz,wght@9..144,700;9..144,800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
```

- **Emblema (`Sampa.`):** `Fraunces` (`700`/`800`) — apenas no selo/logo da marca.
- **Títulos de seção e Hero:** `Bricolage Grotesque` (`700`/`800`) — caloroso, moderno e com apelo gastronômico.
- **Corpo, cardápio e UI:** `Plus Jakarta Sans` (`400`/`500`/`600`/`700`) — leitura rápida em mobile (tamanhos **20 cm / 30 cm**, sabores, horários e endereço).

---

## 4. Componentes, Botões, 3 Marcas e Mobile-First

### Botões
1. **Primário (CTA Principal — Cardápio / WhatsApp):**
   - Fundo `var(--accent)` (`#E59E1B`), texto `var(--ink-on-accent)` (`#161c18`), `font-weight: 700`, `border-radius: var(--radius-pill)`, sombra `var(--shadow-accent)`. Hover: `var(--accent-dark)` (`#DE9312`).
2. **Secundário (Ação institucional / Rota / Ver Lojas):**
   - Fundo `var(--brand-green)` (`#0D6E48`), texto `var(--ink-on-green)` (`#ffffff`), `font-weight: 600`, `border-radius: var(--radius-pill)`. Hover: `var(--brand-green-dark)` (`#084D32`).
3. **Outline:**
   - Borda `1.5px solid var(--brand-green)`, texto `var(--brand-green)`, fundo transparente ou `var(--brand-green-soft)` no hover.

### Cards das 3 Marcas (Sampastel · MoohBurger · UnaPasta)
- Mesmo container (`--surface`, `1px solid var(--border)`, `border-radius: var(--radius-lg)`, `--shadow-sm`), unificados sob o guarda-chuva do Espaço Sampastel:
  - **Sampa. / Sampastel:** destaque principal com badge `#0D6E48` (texto `#ffffff`) e filete `#E59E1B`; mencionar os tamanhos reais **20 cm e 30 cm**.
  - **MoohBurger:** badge `#161c18` (texto `#ffffff`) + indicador `#b83b24`.
  - **UnaPasta:** badge `#161c18` (texto `#ffffff`) + indicador `#1e6b45`.

### Regras de Usabilidade & Mobile-First (Obrigatórias)
- **Zero ícones genéricos de IA:** nunca usar estrelinhas/sparkles (`✦`, `✨`). Usar ícones geométricos limpos ou tipografia direta.
- **Bloco único de informações práticas:** agrupar **endereço completo, Lojas 01 e 02 e horário de funcionamento** em um único bloco escaneável de leitura rápida (sem espalhar em pílulas decorativas).
- **Mobile (`<= 768px`):** evitar pilhas longas de cards grandes repetidos; no cardápio/serviços, usar **linhas compactas** de leitura rápida e fácil toque.
