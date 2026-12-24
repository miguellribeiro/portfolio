# portfolio (manpestudio.com.br)

Site trilíngue em React + Vite, montado a partir de JSON. Arquitetura, edição de conteúdo e design system: consultar a seção correspondente do README.md.

## Comandos
- `npm run lint`, `npm run build`. Não há testes.

## Convenções
- Nenhum texto fixo no JSX: sempre `t()`. Todo texto muda nos três arquivos de `src/data/locales/`, com o mesmo id.
- Commits em português no padrão Conventional Commits. Push na `main` publica o site.

## Armadilhas
- O idioma vem só da URL, e a regra está em dois lugares: `src/i18n/I18nProvider.jsx` e `scripts/seo-heads.js`.
- O corte de 900px se repete em `src/tokens.css`, `src/styles.css`, `src/engine/breakpoints.js` e no preload do hero em `index.html`.
- O domínio está em `src/data/site.json`, `public/sitemap.xml` e `public/robots.txt`.
- O build falha sem o marcador `<!--seo-head-->` no `index.html`.
