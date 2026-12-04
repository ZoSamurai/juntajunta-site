# JuntaJunta — Site Oficial, Hub de Templates, Blog e Documentos Legais

Repositório oficial do site estático (Astro SSG) do aplicativo Android **JuntaJunta** (`com.zosamurai.juntajunta`), desenvolvido por **Gabriel de Paula** e hospedado no **GitHub Pages**.

## Links Principais

- **Site Oficial (GitHub Pages):** https://zosamurai.github.io/juntajunta-site/
- **Hub de Templates Gratuitos:** https://zosamurai.github.io/juntajunta-site/templates.html
- **Blog Oficial:** https://zosamurai.github.io/juntajunta-site/blog.html
- **Google Play Store:** https://play.google.com/store/apps/details?id=com.zosamurai.juntajunta
- **Política de Privacidade (Google Play & LGPD):** https://zosamurai.github.io/juntajunta-site/privacidade.html
- **Termos de Uso e Isenção:** https://zosamurai.github.io/juntajunta-site/termos.html
- **Exclusão de Dados:** https://zosamurai.github.io/juntajunta-site/exclusao.html
- **Central de Suporte (GitHub Issues):** https://github.com/ZoSamurai/juntajunta-site/issues
- **E-mail Oficial de Contato e Suporte:** [juntajunta.app@gmail.com](mailto:juntajunta.app@gmail.com)

## Abrir um Chamado ou Sugestão

- [Relatar um Bug](https://github.com/ZoSamurai/juntajunta-site/issues/new?template=bug_report.yml)
- [Sugerir Melhoria ou Novo Tema](https://github.com/ZoSamurai/juntajunta-site/issues/new?template=feature_request.yml)

> **Importante:** Nunca anexe arquivos `.jujucry`, Senha Mestra ou extratos bancários reais nas issues públicas.

## Estrutura do Repositório (Astro SSG)

```text
/
├── astro.config.mjs                 # Configuração Astro (base: /juntajunta-site, build.format: file, sitemap)
├── public/
│   ├── .well-known/assetlinks.json  # Verificação Android App Links
│   ├── assets/                      # Design System M3 (style.css), main.js e imagens do JuJu
│   ├── t/index.html                 # Fallback de Deep Link (#JUJUTPL_...)
│   ├── templates/*.jujutpl          # Arquivos de templates para download direto
│   └── robots.txt
├── src/
│   ├── components/                  # Header.astro e Footer.astro
│   ├── content/
│   │   ├── config.ts                # Schema da Astro Content Collection do Blog
│   │   └── blog/*.md                # Artigos em Markdown
│   ├── data/templates.json          # Catálogo estruturado dos templates oficiais
│   ├── layouts/BaseLayout.astro     # Layout base com SEO técnico (OG, canonical, JSON-LD)
│   ├── lib/                         # Utilitários (site.ts) e validação do catálogo (templates.ts)
│   ├── pages/
│   │   ├── index.astro              # Landing Page principal
│   │   ├── templates.astro          # Hub / Lojinha de Templates (templates.html)
│   │   ├── blog.astro               # Listagem do Blog (blog.html)
│   │   ├── blog/[slug].astro        # Artigos individuais (blog/<slug>.html)
│   │   ├── privacidade.astro        # Política de Privacidade (privacidade.html)
│   │   ├── termos.astro             # Termos de Uso (termos.html)
│   │   └── exclusao.astro           # Exclusão de Dados (exclusao.html)
│   ├── scripts/filter-chips.ts      # Filtro leve em vanilla JS por categoria
│   └── styles/extensions.css        # Extensões M3 para Templates e Blog
├── scripts/verify-dist.mjs          # Verificação automática pós-build
└── .github/
    ├── ISSUE_TEMPLATE/              # Templates de issues do GitHub
    └── workflows/deploy.yml         # Deploy automático no GitHub Pages
```

## Desenvolvimento e Build Local

Requer Node.js `>= 20.3.0`:

```bash
npm install
npm run dev       # Servidor de desenvolvimento local
npm run build     # Typecheck (astro check) + build estático + verificação de dist/
npm run preview   # Pré-visualização local do build em dist/
```

## Deploy

Cada `push` na branch `main` dispara o workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), que compila o projeto com `withastro/action@v3` e publica automaticamente no GitHub Pages via `actions/deploy-pages@v4`.
