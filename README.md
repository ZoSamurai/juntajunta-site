# JuntaJunta — Site Oficial, Documentos Legais e Suporte

Repositório oficial do site estático do aplicativo Android **JuntaJunta** (`com.zosamurai.juntajunta`), desenvolvido por **Gabriel Victor de Paula** e hospedado no **GitHub Pages**.

## Links Principais

- **Site Oficial (GitHub Pages):** https://zosamurai.github.io/juntajunta-site/
- **Google Play Store:** https://play.google.com/store/apps/details?id=com.zosamurai.juntajunta
- **Política de Privacidade (Google Play & LGPD):** https://zosamurai.github.io/juntajunta-site/privacidade.html
- **Termos de Uso e Isenção:** https://zosamurai.github.io/juntajunta-site/termos.html
- **Central de Suporte (GitHub Issues):** https://github.com/ZoSamurai/juntajunta-site/issues
- **E-mail Oficial de Contato e Suporte:** [juntajunta.app@gmail.com](mailto:juntajunta.app@gmail.com)

## Abrir um Chamado ou Sugestão

- [Relatar um Bug](https://github.com/ZoSamurai/juntajunta-site/issues/new?template=bug_report.yml)
- [Sugerir Melhoria ou Novo Tema](https://github.com/ZoSamurai/juntajunta-site/issues/new?template=feature_request.yml)

> **Importante:** Nunca anexe arquivos `.jujucry`, Senha Mestra ou extratos bancários reais nas issues públicas.

## Estrutura do Repositório

```text
/
├── index.html                  # Landing Page oficial do JuntaJunta
├── privacidade.html            # Política de Privacidade (LGPD e Google Play Data Safety)
├── termos.html                 # Termos de Uso e Isenção de Responsabilidade
├── assets/
│   ├── css/
│   │   └── style.css           # Design System inspirado no Material Design 3 (Claro/Escuro)
│   ├── js/
│   │   └── main.js             # Alternância de tema e menu mobile acessível
│   └── img/
│       └── juju-logo.svg       # Ilustração vetorial SVG do mascote JuJu
├── .github/
│   └── ISSUE_TEMPLATE/
│       ├── bug_report.yml      # Template estruturado para relato de bugs
│       ├── feature_request.yml # Template para sugestões de melhorias e temas
│       └── config.yml          # Seletor de issues e canais de contato oficial
└── README.md
```

## Pré-visualização Local

Não há etapas de build nem dependências externas obrigatórias. Para testar localmente:

```bash
python3 -m http.server 8080
```

Depois acesse `http://localhost:8080` no navegador.
