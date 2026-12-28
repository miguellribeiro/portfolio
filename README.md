# Manpe — site de Miguel Ribeiro (PT/ES/EN)

Landing page em **Vite + React**, com renderização **orientada a dados**: todo o conteúdo
(textos, projetos, planos, ordem das seções) vive em arquivos JSON. Adicionar, remover,
traduzir ou reordenar conteúdo **não exige mexer em componentes**.

---

## 1. Visão e objetivos

- Ser a **porta de entrada para clientes e recrutadores**: em poucos segundos, transmitir quem eu sou,
  o que entrego e como contratar.
- Comunicar **maturidade, compromisso e qualidade** — no conteúdo e no próprio código (acessível,
  rápido, bem estruturado, fácil de manter).
- Ser **trilíngue** (pt-BR, es, en) desde o início.
- Servir de base para, futuramente, oferecer um **Test Drive** guiado dos sistemas que desenvolvo.

### Público
- **Clientes** (empresas/PMEs) buscando sistemas, ERPs, integrações e aplicações web.
- **Recrutadores e líderes técnicos** avaliando experiência, stack e qualidade.

---

## 2. Stack

- Vite 5 + React 18 (JavaScript), CSS puro com **CSS variables** (sem libs de UI nem de animação).
- Fonte auto-hospedada via `@fontsource-variable/albert-sans` (um arquivo para todos os pesos).
- i18n próprio e leve (Context API), sem dependências extras.
- ESLint 9 (flat config).
- Deploy: **Cloudflare Workers** (static assets, `wrangler.jsonc`).

### Scripts
| Comando | O que faz |
|---|---|
| `npm run dev` | servidor de desenvolvimento |
| `npm run build` | build de produção em `dist/` |
| `npm run preview` | serve o build localmente |
| `npm run lint` | ESLint |

---

## 3. Arquitetura — motor de renderização

```
site.json ──► sections[] (ordem + enabled)
                 │
                 ▼
     PageRenderer ──► registry[type] ──► <Componente id=... />
                                             │
                    useI18n().t('chave') ◄───┘  (textos de locales/<idioma>.json)
```

1. `src/data/site.json` define as seções (`{ id, type, enabled }`) **na ordem em que aparecem**.
2. `src/engine/PageRenderer.jsx` percorre essa lista e, para cada `type`, busca o componente em
   `src/engine/registry.js`.
3. Cada componente em `src/sections/` lê **dados estruturais** (`site.json`, `projects.json`) e
   **textos** pelo `t()` do i18n.
4. `src/engine/validate.js` roda em modo dev (chamado em `main.jsx`) e **avisa no console** sobre chaves de tradução
   ausentes, `type` desconhecido, projetos sem campos obrigatórios, etc.
5. Tipos do conteúdo estão documentados em JSDoc em `src/engine/types.js`.

### Decisão: onde ficam os textos?
**Separação estrutura × texto.**
- `projects.json`, `site.json → plansConfig` e `site.json → pricing` guardam só o que **não se traduz**
  (id, tags, status, imagens, links, preços por região, tipo de CTA).
- Todos os textos ficam em `locales/<idioma>.json`, **indexados pelo id** (`projects.items.<id>`,
  `plans.categories.<cat>.plans.<id>`).

Vantagem: para traduzir o site inteiro, basta um arquivo por idioma; o validador acusa o que faltar.

### Seções disponíveis (registry)
`hero`, `services`, `projects`, `process`, `plans`, `contact`, `footer`.

---

## 4. Estrutura de pastas

```
portfolio/
├─ public/
│  ├─ favicon.svg, favicon-{16,32}.png, apple-touch-icon.png   # símbolo da logo (sem olhos nos tamanhos pequenos)
│  ├─ og-{pt,en,es}.png          # imagens de prévia 1200×630
│  └─ projects/<project-id>/      # capa de cada projeto
├─ scripts/
│  ├─ seo-heads.js                # <head> por idioma no build
│  ├─ splash-html.js              # logo sendo escrita na abertura
│  └─ illustrations/              # gerador das ilustrações 3D (fora do build)
├─ src/
│  ├─ data/
│  │  ├─ site.json                # config compartilhada: seções, contatos, planos, preços, idiomas
│  │  ├─ projects.json            # projetos (dados estruturais)
│  │  └─ locales/{pt-BR,es,en}.json
│  ├─ engine/                     # registry, PageRenderer, validação, tipos, channels (links), region (preços), plans, abertura e entradas
│  ├─ i18n/                       # provider + hook useI18n
│  ├─ illustrations/              # camada de desenhos: Illustration, Construction, LogoDoors, geometria da logo e os WebP
│  ├─ components/                 # Header, Wordmark, ListSelect/LanguageSelect/RegionSelect, Flag, Breakable
│  ├─ sections/                   # um componente por tipo de seção
│  ├─ tokens.css                  # tokens visuais (único lugar para paleta, véus, escalas e enquadramento)
│  ├─ styles.css                  # estilos, só consome os tokens
│  ├─ App.jsx  main.jsx  fallback-fonts.css
├─ index.html  vite.config.js  eslint.config.js
└─ LICENSE  .editorconfig  .gitignore
```

---

## 5. Como editar o conteúdo (passo a passo)

### 5.1 Adicionar um projeto
1. Crie a pasta `public/projects/meu-projeto/` com `cover.webp`.
2. Em `src/data/projects.json`, adicione:
   ```json
   {
     "id": "meu-projeto",
     "tags": ["React", "Node.js"],
     "status": "production",
     "confidential": false,
     "cover": "cover.webp",
     "links": { "demo": "https://...", "repo": "" }
   }
   ```
   - `status`: `production` | `in-progress` | `archived` | `internal` ("Em produção · Uso corporativo") | `completed` ("Concluído").
   - `confidential: true` acrescenta "Confidencial" (use sem links). Links vazios não aparecem.
   - O m gigante tem dois vãos: eles mostram as capas dos **dois primeiros** projetos. Do terceiro em diante, o projeto entra só na lista.
3. Em **cada** `locales/*.json → projects.items`: `"meu-projeto": { "title", "description", "alt" }`.
   Tags traduzíveis: `projects.tags.<Tag>` (ex.: `"Arquitetura": "Architecture"`); sem entrada, a tag aparece como está.

### 5.2 Trocar as capas pelas prints reais
As capas atuais (`public/projects/sinapse/cover.svg`, `public/projects/bankup/cover.svg`) são **ilustrações
abstratas** — os sistemas são corporativos e não expõem telas. Para usar prints reais:
1. Capture em 1600×1000 ou 1200×750 (16:10), **com dados fictícios** (nunca dados de clientes/colaboradores).
2. Exporte em WebP (~80% de qualidade, até ~200 KB): `cwebp -q 80 print.png -o cover.webp`.
3. Salve em `public/projects/<id>/cover.webp`.
4. Atualize `cover` no `projects.json` e revise o `alt` nos 3 idiomas.
No vão do m aparece só a faixa central da capa (proporção de cerca de 1:2): deixe o importante no meio.

### 5.3 Planos (prédios, garantias, FAQ)
Todos os planos são **mensais, pré-pagos, sem taxa de adesão**. Estrutura em `site.json → plansConfig`:

| Chave | O que faz |
|---|---|
| `categories[]` | `{ id, priceKey, plans[], hidden?, notice? }`. `hidden: true` tira a categoria da página sem apagar planos e preços; com `notice: true`, um convite entra no lugar |
| `categories[].plans[]` | `{ id, highlight, inherits, features[] }` — `highlight` = "Recomendado"; `inherits` = "Tudo do <plano anterior>, mais:"; `features` = ids dos itens (a lista ordena por assunto: `site`, `shop`, `care`, `web`). Até 4 por categoria (um prédio para cada) |
| `features` | itens dos planos, pelo id: `{ theme, icon? }`. `theme` = assunto e cor da pecinha (`site`, `web`, `shop`, `care`); `icon` = arquivo em `illustrations/icons/` (padrão: o id) |
| `trust` | ids das garantias → `plans.trust.<id>` |
| `disclaimer` | `true` exibe `plans.disclaimer` ao lado do FAQ |
| `faq` | ids das perguntas → `plans.faq.<id>.{q,a}` |

Textos: `plans.categories.<cat>.{label, plans.<id>.{name, audience}, notice}` e `plans.features.<id>.{title, detail?}`.
**Item novo:** id em `features` e no plano (`site.json`), `title` nos 3 idiomas e, se nenhum ícone servir, um novo (6.3).
Os itens de `systems` (categoria oculta) reaproveitam os ícones existentes: desenhe os próprios antes de reativá-la.
No computador a lista fica sempre aberta e as quatro colunas dividem as mesmas linhas (subgrid): nome, preço, itens e botão começam juntos.
No celular ela recolhe, menos no plano recomendado, e mostra só os ícones até o toque.
O botão abre o WhatsApp com `contact.planMessage` (`{category}`, `{plan}`, `{price}` = preço regional formatado).

### 5.3.1 Preços por região (`site.json → pricing`)
O preço **não depende do idioma** da interface, e sim da **região**:
1. escolha manual no seletor "Brasil, BRL" da seção Planos (salva em `localStorage` → `portfolio.region`);
2. senão, a primeira tag de `navigator.languages` cujo país esteja em `countries` (ex.: `es-MX` → MX, `en-GB` → EU, `es-PE` → LATAM);
3. senão, o idioma sem região em `languages` (`pt` → BR, `en` → US, `es` → LATAM, `de`/`fr`/`it`… → EU);
4. senão, `defaultRegion` (US).

```json
{ "id": "MX", "currency": "MXN", "locale": "es-MX", "flag": "MX",
  "countries": ["MX"], "languages": [],
  "sites": { "essencial": 499, "profissional": 999, "premium": 1899, "premiumPainel": 2999 },
  "sistemas": { "essencial": 2499, "profissional": 4499, "premium": 8499 },
  "domainFee": { "amount": 500, "currency": "MXN" } }
```
- Formatação: `Intl.NumberFormat(locale, { style: 'currency', currency })`, sem casas decimais.
- `domainFee` = taxa de transferência/registro do domínio em cancelamentos antes de 12 meses; entra no
  `{fee}` de `plans.domainClause` (FAQ de cancelamento e de domínio).
- Nome da região em `plans.region.names.<id>` (3 idiomas). Regiões fora do BRL mostram `plans.currencyNote`.
- **Argentina**: cobrada em USD (inflação). A tabela em ARS fica em `alternatives` com `enabled: false`;
  para ativar, copie os valores para `sites`/`sistemas`/`domainFee` e troque `currency` para `ARS`.
- Nova região: adicione o objeto em `pricing.regions`, o nome em `plans.region.names` e, se quiser, a bandeira em `components/Flag.jsx`.

| Região | Moeda | Sites (Ess./Prof./Prem./Prem.+Painel) | Sistemas (Ess./Prof./Prem.) | Taxa domínio |
|---|---|---|---|---|
| BR | BRL | 149 / 297 / 549 / 897 | 697 / 1.297 / 2.497 | 150 |
| US | USD | 49 / 99 / 199 / 299 | 249 / 499 / 899 | 50 |
| EU | EUR | 45 / 89 / 179 / 279 | 229 / 449 / 849 | 50 |
| MX | MXN | 499 / 999 / 1.899 / 2.999 | 2.499 / 4.499 / 8.499 | 500 |
| CL | CLP | 24.990 / 49.990 / 89.990 / 149.990 | 119.990 / 229.990 / 449.990 | 25.000 |
| CO | COP | 99.900 / 199.900 / 389.900 / 619.900 | 489.900 / 899.900 / 1.749.900 | 100.000 |
| AR | USD | 49 / 99 / 199 / 299 | 249 / 499 / 899 | 50 (alt. ARS 30.000, desativada) |
| LATAM | USD | 49 / 99 / 199 / 299 | 249 / 499 / 899 | 50 |

### 5.4 Adicionar ou traduzir um idioma
1. Copie `locales/pt-BR.json` para `locales/fr.json` e traduza.
2. Em `src/engine/content.js`: `import fr from '../data/locales/fr.json'` e inclua em `messages`.
3. Em `site.json → locales`: `{ "code": "fr", "label": "FR", "name": "Français" }` e, para a bandeira, um SVG em `components/Flag.jsx`.

### 5.5 Reordenar / ativar / desativar seções
Edite a ordem do array `site.json → sections` ou altere `enabled`.

### 5.6 Alterar o visual
Veja a seção **Design system** abaixo (`src/tokens.css`).

### 5.7 Contatos
`site.json → contact`:
```json
{ "email": "miguelanperibeiro@gmail.com", "whatsapp": "5512991827172",
  "whatsappDisplay": "+55 12 99182-7172",
  "linkedin": "https://www.linkedin.com/in/miguel-antonio-pereira-ribeiro",
  "github": "https://github.com/miguellribeiro" }
```
- `whatsapp` só com dígitos (DDI + DDD + número); `whatsappDisplay` é o texto exibido/copiado.
- Mensagem pré-preenchida do WhatsApp: `contact.whatsappText`; assunto do e-mail: `contact.emailSubject`;
  mensagem dos planos: `contact.planMessage` — em cada idioma.
- O WhatsApp é obrigatório: é o destino de todos os botões. Os outros canais somem da seção Contato quando vazios.

## 6. Design system

Direção visual **"Maquete"**: a logo é um prédio em obra, montado por macaquinhos, sobre um fundo de estúdio único.
A página inteira usa as mesmas peças (arco, meia-lua, cubo âmbar) da logo aos desenhos. Só existe o tema claro.

### 6.1 Tokens (`src/tokens.css`)
Fonte única de paleta, véus (degradês atrás dos desenhos), escalas de texto, medidas e **enquadramento das ilustrações**
(`--art-*`: largura e deslocamento por seção), com os ajustes de cada tela no mesmo arquivo.

| Token | Cor | Uso |
|---|---|---|
| `--pink` | `#FFC4D6` | fundo |
| `--pink-light` | `#FFE1EA` | fundo de Planos e Contato, realces |
| `--wine` | `#3B1023` | texto, botões, seção Projetos, rodapé |
| `--amber` | `#FFB81C` | olhos da logo, plano recomendado, arco do contato |
| `--tile-site`, `--tile-web`, `--tile-shop`, `--tile-care` | branco, `#FFCDB2`, `#FFD873`, `#FF9DBB` | fundo dos ícones dos planos: páginas, domínio, vendas e atendimento |

O verde das árvores existe só dentro das ilustrações. Todo texto tem contraste de pelo menos 4,5:1.

**Cortes de tela:** 900px (composição de celular e tablet em pé), 1100px (planos em duas colunas) e 1280px. Variáveis CSS não funcionam em media query,
então o 900 se repete em `tokens.css`, `styles.css`, `src/engine/breakpoints.js` e no preload do hero em `index.html`.

**Cabeçalho (`components/Header.jsx`, `engine/useReading.js`):** translúcido, com a seção atual sublinhada no menu. Nos planos, quando os preços saem por cima
da tela, o menu vira nome e valor de cada um; no celular, fica só o m da logo, o plano que está sendo lido e o botão dele.
A logo se centra pelo corpo das letras: a perna do p não conta (`.wordmark`).

**Diferenciais (`sections/Services.jsx`):** um prédio, com Front-end e Back-end como cômodos e Segurança como fundação. Cada bloco tem a sua cor e a sua
grade em `styles.css` (`.service--<id>`), com um arranjo próprio até 600px. Serviço novo precisa de uma regra ali e de `name` e `points` nos três locales.

### 6.2 Tipografia
**Albert Sans** variável: 800 nos títulos, 700 nos botões, 500 na navegação, 400 no texto. O subset latin tem `<link rel="preload">`,
e `src/fallback-fonts.css` ajusta as medidas da fonte local para o texto não pular na troca (sem CLS).
Ao trocar a fonte: import em `main.jsx`, `--font` em `tokens.css`, preload em `index.html` e as medidas em `fallback-fonts.css`.

### 6.3 Ilustrações (`src/illustrations/`)
- `<Illustration name="hero" compact="hero-mobile" priority />`: imagem decorativa com espaço reservado. `compact` troca a
  composição até 900px; `priority` é só para a primeira dobra, que baixa antes das outras.
- `<nome>-sm.webp`: versão menor, para telas de até 600px (`PHONE`). O `Illustration` usa sozinho se ela estiver em `SIZES`.
  Refez um desenho? Refaça a menor também: `render.html?scene=<nome>&w=660` (serviços) ou `&w=540` (planos).
- `<LogoDoors images={[...]} />`: o m gigante com uma imagem em cada vão.
- `logo.js`: geometria da logo, usada também por `components/Wordmark.jsx`.
- `<Construction />`: a obra de "Como funciona", uma animação de 51 quadros. `construction.webp` guarda o primeiro quadro inteiro e só os
  pedaços que mudam nos seguintes; `construction.json` diz onde cada um entra. O fundo é o `--pink`: se a cor mudar, gere de novo.
- Nomes por convenção: serviço = id em `site.json → services`; planos = `plan-1` a `plan-4`;
  itens dos planos = `icons/<id>.webp` (192 px, cenas em `ICONS`, no fim de `scenes.js`; não passam por `SIZES`).

**Editar ou criar um desenho:** as cenas são 3D, descritas em `scripts/illustrations/scenes.js` (sem arquivo ou licença de terceiros).
Rode `npm run dev`, abra `/scripts/illustrations/render.html?scene=<nome>`, clique na imagem para baixar o WebP e salve em
`src/illustrations/`. Cena nova também entra em `SIZES`, no `Illustration.jsx`.
A cena `construction` baixa dois arquivos (WebP e JSON) e leva uns 2 minutos; com `&t=2.5` ela mostra só aquele instante (0 a 4, uma unidade por etapa).

### 6.4 Movimento
**Abertura (`scripts/splash-html.js`, `engine/splash.js`):** a logo flutua do centro até o cabeçalho enquanto as imagens da página inteira baixam.

- **Primeira visita:** o m é escrito, vira o rosto, pisca, e "anpe" é escrito ao lado (cerca de 4,4 s).
- **Visitas seguintes** (`localStorage` → `portfolio.seen`): a logo já aparece pronta, só pisca e flutua (cerca de 2,4 s).
- Em conexão lenta espera as imagens por até 3,5 s; o que faltar segue baixando.
- Não roda na troca de idioma nem com `prefers-reduced-motion`.

Ela começa antes do JS: a marcação entra no `index.html` pelo marcador `<!--splash-->`, com o início e a duração de cada traço.
Para rever a completa, apague `portfolio.seen` ou abra uma janela anônima.

O prédio do hero assenta uma vez, no fim da abertura. Nas outras seções, os elementos com `data-enter` entram uma vez, ao chegar na tela:
`rise` (texto e cartões sobem) ou `settle` (desenhos assentam). `engine/entrance.js` percebe a chegada e `styles.css` faz o movimento;
os que chegam juntos entram em sequência, e cada desenho espera a própria imagem ficar pronta. Elemento novo: basta o atributo, mas não em algo com `display: contents`. Fundos coloridos e a obra de "Como funciona" não usam.

"Como funciona" é um scrollytelling (`sections/Process.jsx`): a tela prende, a rolagem constrói o m quadro a quadro e o texto troca
junto com a etapa da obra. Cada etapa anda em 72% do seu trecho (`BUILD`) e espera a leitura no resto; "Você recebe" entra na metade (`RECEIVE`).
Quem para nela além do tempo de ler o texto visível (`READ_MS` por palavra + `SLACK_MS`) recebe, uma vez por visita, a dica de rolagem no pé da tela
(`components/ScrollHint.jsx`: dedo em telas de toque, mouse no computador). Rolar faz a dica sumir.
O tamanho do trecho é `--story-step`, em `tokens.css`. O número de etapas é fixo em quatro, porque a animação tem quatro fases.
Com `prefers-reduced-motion` ou em telas de até 480px de altura (`STATIC_STORY`, em `breakpoints.js`), as etapas viram uma lista comum, cada uma com o seu desenho.

### 6.5 Logo
`components/Wordmark.jsx` (palavra), `public/favicon.svg` (símbolo sem olhos e de hastes grossas, para menos de 40px),
`favicon-16/32.png`, `apple-touch-icon.png` e `og-*.png`. O título do hero aparece dentro das `og-*.png`: se mudar o texto, refaça as três.

---

## 7. Estratégia de i18n

- Seletor de idioma próprio no cabeçalho (bandeira SVG + código): listbox ARIA com setas, Enter, Esc,
  typeahead, clique fora e retorno de foco. O mesmo componente (`ListSelect`) é usado no seletor de região.
- **Uma URL por idioma** (`site.json → locales[].path`): `/` (pt-BR), `/en/`, `/es/`. O idioma vem
  **só do caminho** (sem detecção pelo navegador), para o conteúdo nunca divergir do `<head>` da URL.
- Ao trocar, o seletor navega para a URL do idioma (mantendo a rolagem). Links antigos com `?lang=xx`
  redirecionam para `/xx/`. A região/preço continua independente do idioma.
- **SEO pré-renderizado** (`scripts/seo-heads.js`, plugin do Vite): o build gera `dist/index.html`,
  `dist/en/index.html` e `dist/es/index.html`, cada um com `<html lang>`, `title`/`description`
  (de `meta` no locale), canonical absoluto, `hreflang` (+ `x-default` → `/`), `og:*`, `twitter:*`
  e JSON-LD (Person + ProfessionalService). Nada disso é trocado via JS — crawlers e prévias de
  link não executam JS. `siteUrl`, `ogLocale` e `ogImage` ficam em `site.json`.
- `public/robots.txt` e `public/sitemap.xml` (com alternates `xhtml:link`) apontam para `siteUrl`.
- Assets do `index.html` com caminho absoluto (`/favicon.svg`, `/apple-touch-icon.png`),
  para funcionar também em `/en/` e `/es/`.
- Chave ausente → fallback para o idioma padrão + aviso no console (dev).

---

## 8. Roadmap

### Concluído
Motor de renderização por JSON, i18n PT/ES/EN com uma URL por idioma, planos com preço por região, domínio próprio e SEO,
e o visual "Maquete" (nova logo, ilustrações 3D próprias). As versões anteriores estão no histórico do git.

### Próximos passos
- Prints reais (WebP, dados fictícios) no lugar das capas abstratas.
- Checkout/assinatura (Pix, boleto, cartão internacional) e página de termos/contrato.
- Estudos de caso detalhados (Sinapse, Bankup).

### Fase 3 — Test Drive
Aba/rota dedicada para **acesso limitado e guiado** aos sistemas desenvolvidos:
- **Contas demo** por projeto, com perfis de permissão restritos (somente leitura ou ações seguras).
- **Tours guiados** (passo a passo destacando funcionalidades-chave).
- **Dados sandbox** fictícios, recriados/resetados periodicamente; nunca dados reais.
- **Sessões com tempo limitado** (ex.: 30 min) e expiração automática.
- **Autenticação** leve (link mágico/e-mail ou formulário de solicitação) para controlar acesso e
  evitar abuso; rate limiting.
- **Analytics** de uso do demo (quais telas, tempo, conversão para contato).
- No site: um botão de Test Drive em cada projeto.

### Fase 4 — Extras
- Blog / estudos de caso (cases) com MDX.
- Formulário de contato (Formspree, função serverless ou backend próprio) com anti-spam.
- Analytics com foco em privacidade (Plausible/Umami).
- CMS headless opcional (ex.: Decap, Sanity) mantendo o mesmo formato JSON.

---

## 9. Convenções

- **Commits**: [Conventional Commits](https://www.conventionalcommits.org/pt-br/) em pt-BR —
  `feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `chore:`, `content:` (para mudanças só de conteúdo).
- **Branches**: `main` (produção, deploy automático), `feat/<nome>`, `fix/<nome>`, `content/<nome>`.
  Mudanças via Pull Request.
- Código: ESLint limpo, componentes pequenos, sem textos fixos no JSX (sempre via `t()`).

---

## 10. Deploy

### Cloudflare Workers (oficial: https://manpestudio.com.br)
Worker `manpestudio`, deploy a cada push na `main`. `wrangler.jsonc` publica `dist/` como static assets.
O `html_handling` padrão (`auto-trailing-slash`) já serve `/en/` → `dist/en/index.html`
(e redireciona `/en` e `/en/index.html` → `/en/`). Caminhos inexistentes → 404.
Teste local: `npm run build && npx wrangler dev` (sem login; requer Node 22+).

### GitHub Pages (migração concluída — fase 2)
O workflow de deploy do Pages foi removido. O último deploy publicado continua no ar com as páginas de
redirecionamento (canonical, meta refresh 0 e `location.replace` para a URL equivalente em `siteUrl`).
Para republicá-las, se preciso: `BASE_PATH=/portfolio/ node scripts/pages-redirect.js _pages`.

### Vercel
Importe o repositório; framework Vite; build `npm run build`; output `dist`. Não defina `BASE_PATH`.

---

## 11. Checklist de TODOs

- [x] Substituir todos os textos de exemplo (3 idiomas) — v2
- [x] Preencher `site.json → contact` com dados reais
- [x] Adicionar projetos reais; remover os projetos de exemplo
- [ ] Trocar as capas SVG por prints reais em WebP
- [x] Definir planos e preços reais por região
- [x] Deploy na Cloudflare (Worker `manpestudio`) e GitHub Pages só com redirecionamentos
- [x] Domínio próprio, OG image, sitemap e robots
- [ ] Revisar acessibilidade (Lighthouse) e performance
- [ ] Planejar Fase 3 (Test Drive)

## Licença
MIT — veja [LICENSE](LICENSE).
