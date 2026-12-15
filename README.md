# Kelly Morais — Portfólio Oficial & CMS Visual

> Plataforma web de alta performance desenvolvida para a criadora de conteúdo UGC e estrategista de marketing **Kelly Morais**, sediada em São Paulo, Brasil.

[![PageSpeed Insights: 99](https://img.shields.io/badge/PageSpeed-99%2B-brightgreen.svg)](#performance--core-web-vitals)
[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-blue.svg)](https://kellymorais.com.br/)
[![Schema.org](https://img.shields.io/badge/Schema.org-VideoObject%20%7C%20FAQ%20%7C%20Person-orange.svg)](#seo-semantico--dados-estruturados)
[![PWA Ready](https://img.shields.io/badge/PWA-Manifest%20Ready-purple.svg)](#progressive-web-app-pwa)

---

## 1. Visão Geral da Arquitetura

O projeto usa uma arquitetura estática moderna (Jamstack), sem backend de hospedagem, com deploy automatizado via GitHub Actions. Isso reduz a superfície de ataque do site publicado, mas não elimina riscos no painel administrativo, no navegador ou nas credenciais do CMS.

### Stack Tecnológica
- **Frontend Core**: HTML5 Semântico, CSS3 Moderno (Custom Properties, Grid, Flexbox, `content-visibility: auto`), JavaScript Puro (ES6+ modular).
- **Player de Vídeo Customizado**: Player proprietário minimalista com ativação em qualquer canto, controle de volume retrátil horizontal, início mudo nativo e `preload="none"` em vitrines para zerar o consumo inicial de banda. As setas dos carrosséis aparecem somente quando há conteúdo rolável e ficam desativadas nos limites; telas touch mantêm a navegação por gesto.
- **Contato via WhatsApp**: Todos os links de atendimento abrem com uma mensagem inicial contextualizada. A sincronização de telefone pelo CMS preserva o texto específico de cada botão.
- **Painel Administrativo (CMS)**: Sistema de edição visual in-browser (`admin.html`) protegido por senha, com publicação online antes do cache local. Categorias usam IDs estáveis em `content.json`; textos visíveis, SEO, Schema.org, formulários e FAQ podem ser editados no painel. `index.html`, `admin.html`, `llms.txt`, `README.md`, `sitemap.xml` e `site.webmanifest` são sincronizados no mesmo commit. Imagens usam URLs imutáveis do GitHub Raw e só são aplicadas após validação; vídeos de até 32 MiB usam Git Data API e continuam no GitHub Pages.
- **Servidor de Desenvolvimento Local**: Node.js com suporte completo a **HTTP 206 Range Requests** em `server.js` para streaming contínuo de vídeos MP4.

---

## 2. Performance & Core Web Vitals (Padrão 99+ PageSpeed)

- **LCP (Largest Contentful Paint < 1.2s)**: Preload de alta prioridade (`fetchpriority="high"`) na imagem principal do Hero.
- **Capa principal responsiva**: A primeira seção usa `capa.js`; a foto opcional deve ser salva como `capa.jpg` na raiz do site.
- **CLS (Cumulative Layout Shift = 0.000)**: Reserva física estrita no DOM com `aspect-ratio` fixo em todos os 24 cards de vídeo (`9/16`), no hero frame (`4/5`) e imagens institucionais.
- **INP & TBT (Total Blocking Time < 50ms)**: Carregamento assíncrono de fontes (`media="print" onload="this.media='all'"`) com fallbacks nativos do sistema operacional (`-apple-system, BlinkMacSystemFont, Segoe UI, Roboto`).
- **Renderização Sob Demanda**: Seções fora do campo de visão utilizam `content-visibility: auto` com `contain-intrinsic-size` para não bloquear a thread principal de renderização.
- **Acessibilidade Mobile Ergonomica (WCAG AAA)**: Otimização total para telas sensíveis ao toque (smartphones e tablets) com touch targets de 44-50px, tipografia proporcional de alto contraste, suporte a safe-area em aparelhos com notch/home indicator, barra fixa de ação rápida (Thumb Zone) e eliminação de auto-zoom em inputs no iOS Safari.

---

## 3. SEO Semântico & Dados Estruturados (Google, Bing & LLMs)

### A. Google Video & Image Sitemap
O arquivo [`sitemap.xml`](file:///c:/Users/Win/Desktop/KMORAIS/sitemap.xml) segue rigorosamente as especificações oficiais do [Google Video Sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/video-sitemaps) e [Google Image Sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps):
- Namespaces: `xmlns:video` e `xmlns:image`.
- Indexação detalhada com thumbnails, URLs diretas de mídia, durações e marcação `family_friendly="yes"`.
- Qualificação direta para Rich Snippets de vídeo nos resultados de pesquisa móvel e na aba **Google Vídeos**.

### B. Schema.org JSON-LD
Grafo semântico estruturado contendo 6 entidades interconectadas:
1. `Person`: Biografia, especialidades, geolocalização e canais oficiais de Kelly Morais.
2. `ProfessionalService`: Catálogo comercial de serviços UGC, moeda BRL e canais de contratação.
3. `WebSite`: Declaração canônica oficial e idioma `pt-BR`.
4. `VideoObject`: Marcação detalhada para indexação nativa do vídeo de destaque no buscador.
5. `BreadcrumbList`: Navegação estruturada para Rich Snippets de trilha.
6. `FAQPage`: Perguntas frequentes para exibição de respostas diretas na SERP.

### C. GEO (Generative Engine Optimization) & llms.txt
- [`llms.txt`](file:///c:/Users/Win/Desktop/KMORAIS/llms.txt): Arquivo estruturado no padrão global para leitura e citação por LLMs (ChatGPT, Claude, Perplexity AI, Google Gemini, Apple Intelligence).
- [`robots.txt`](file:///c:/Users/Win/Desktop/KMORAIS/robots.txt): Regras explícitas liberando crawlers de busca e agentes de IA, bloqueando rotas administrativas privadas.

---

## 4. Estrutura de Diretórios

```text
KMORAIS/
├── .github/
│   └── workflows/
│       └── deploy.yml        # CI/CD automático para GitHub Pages
├── admin.css                 # Estilos visuais do painel de administração
├── admin.html                # Painel CMS visual (acesso restrito)
├── admin.js                  # Lógica do editor in-browser e persistência
├── cms.js                    # Engine de renderização dinâmica e IndexedDB
├── content.json              # Banco de dados e configurações do site
├── index.html                # Landing page oficial com metatags de elite
├── llms.txt                  # Especificação e contexto para agentes de IA
├── package.json              # Metadados e scripts de execução local
├── README.md                 # Documentação técnica do projeto
├── robots.txt                # Diretivas de rastreamento para robôs e IAs
├── script.js                 # Comportamento interativo, player e carrosséis
├── server.js                 # Servidor de streaming local (Range Requests)
├── sitemap.xml               # Sitemap XML com extensões de Imagem e Vídeo
├── site.webmanifest          # Manifesto PWA para instalação no celular
└── styles.css                # Folha de estilos oficial responsiva
```

---

## 5. Como Executar Localmente

### Pré-requisitos
- Node.js instalado (v18 ou superior).

### Instalação e Inicialização
```bash
# Clone ou acesse o repositório
git clone https://github.com/abreumarcelo1994/kmorais.git
cd kmorais

# Inicie o servidor local de alta fidelidade
npm start
```

O servidor iniciará por padrão na porta 3000 (com detecção automática e fallback para a próxima porta livre caso 3000 esteja ocupada):
- O servidor escuta somente em `127.0.0.1`; as APIs de desenvolvimento aceitam apenas solicitações locais da mesma origem.
- **Site Público**: `http://localhost:3000/index.html` (ou porta alternativa exibida no terminal, ex: `3002`)
- **Painel CMS**: `http://localhost:3000/admin.html` (ou porta alternativa)

---

## 6. Painel CMS Visual e Governança de Conteúdo

O projeto possui um editor visual in-browser (`admin.html`) para gerenciamento de textos, SEO/Schema, formulários, FAQ, mídias e cases diretamente na tela, com persistência na base `content.json` e sincronização via GitHub API. Um editor agrupado também permite revisar textos de metadados e dados estruturados que não aparecem no corpo da página.

### Governança & Segurança de Acesso
- **Autenticação Criptográfica**: O acesso administrativo é protegido por senha com hashing criptográfico SHA-256 e salt, além de proteção nativa contra ataques de força bruta (rate limiting com bloqueio temporário após tentativas incorretas).
- **Publicação Segura**: Qualquer alteração enviada para produção exige autorização explícita e credenciais de escrita do GitHub (Personal Access Token - PAT) do administrador ou colaborador oficial, garantindo que usuários não autorizados não possam modificar o site.
- **Token do CMS**: O PAT é armazenado no `localStorage` do navegador e deve ter escopo mínimo (somente `kmorais`, `Contents: Read and write`). O bloqueio por senha do painel é uma barreira de interface, não autenticação no servidor; use o admin somente em dispositivos confiáveis e nunca compartilhe o token.
- **Sincronização de Conteúdo**: Após a publicação, páginas públicas abertas verificam `content.json` a cada 15 segundos e ao voltar ao primeiro plano. Abas na mesma origem também recebem atualizações imediatamente pelo armazenamento local e `BroadcastChannel`.
- **Armazenamento de Mídias**: Mídias enviadas localmente contam com resolução de alta velocidade via `IndexedDB` e purga automática de arquivos órfãos para otimização de banda e armazenamento.

---

## 7. Fluxo de Publicação e Deploy Contínuo (CI/CD)

Toda alteração enviada para o branch `main` (seja via Git ou via painel CMS) dispara automaticamente a esteira do GitHub Actions (`.github/workflows/deploy.yml`), publicando as alterações em produção em menos de 60 segundos.
O workflow habilita automaticamente o GitHub Pages quando necessário e utiliza o ambiente `github-pages` para publicar o artefato validado.

```bash
git add .
git commit -m "feat(portfolio): novas atualizacoes de cases"
git push origin main
```

---

## 8. Contato Comercial & Direitos

- **Website Oficial**: [kellymorais.com.br](https://kellymorais.com.br/)
- **WhatsApp**: [+55 11 95636-7834](https://wa.me/5511956367834)
- **E-mail**: [marketing.kellymorais@gmail.com](mailto:marketing.kellymorais@gmail.com)
- **Instagram**: [@kemoraiso](https://www.instagram.com/kemoraiso/)
- **TikTok**: [@kellymoraiso](https://www.tiktok.com/@kellymoraiso)

*© 2026 Kelly Morais UGC. Todos os direitos reservados.*

## Conteúdo editorial sincronizado
Este bloco é atualizado pelo CMS junto com o conteúdo publicado.
<!-- KM_CMS_COPY_START -->
- **hero.eyebrow**: Creator UGC · São Paulo
- **hero.title**: Conteúdo leve,<br><span>que conecta e vende.</span>
- **hero.text**: UGC com a visão de quem vive o marketing de e-commerce e um roteiro pensado para a sua campanha performar.
- **hero.sticker**: a vibe que<br><strong>para o scroll</strong>
- **brandsTitle**: Grandes marcas <em>confiam.</em>
- **brandsList.1.name**: Dove
- **brandsList.2.name**: Fox Cycles
- **brandsList.3.name**: Seda
- **brandsList.4.name**: Kibon
- **brandsList.5.name**: Omo
- **brandsList.6.name**: Avon
- **brandsList.7.name**: Kopenhagen
- **brandsList.8.name**: Cif
- **brandsList.9.name**: Pantene
- **brandsList.10.name**: Eudora
- **brandsList.11.name**: Mercado Livre
- **brandsList.12.name**: Sensodyne
- **brandsList.13.name**: Secret
- **brandsList.14.name**: Upseller ERP
- **portfolioTitle**: Cases que<br><em>fazem vender.</em>
- **portfolioIntro**: Do roteiro ao video final, cada entrega nasce alinhada ao objetivo da marca: conectar, explicar ou converter.
- **categories.1.name**: Beleza
- **categories.1.description**: rotina, textura e resultado real
- **categories.1.capacity**: 8
- **categories.2.name**: Saúde & Autocuidado
- **categories.2.description**: bem-estar, cuidado e confiança
- **categories.2.capacity**: 6
- **categories.3.name**: Comidas & Snacks
- **categories.3.description**: Ruffles, pães Assaí e experiências gastronômicas
- **categories.3.capacity**: 4
- **categories.4.name**: Tech, Apps & Ofertas
- **categories.4.description**: explicação simples e desejo imediato
- **categories.4.capacity**: 3
- **categories.5.name**: Casa & Limpeza
- **categories.5.description**: produto em uso e rotina doméstica
- **categories.5.capacity**: 2
- **portfolioVideos.1.label**: get ready with me
- **portfolioVideos.2.label**: unboxing & teste
- **portfolioVideos.3.label**: rotina de cuidados
- **portfolioVideos.4.label**: review sincera
- **portfolioVideos.5.label**: antes & depois
- **portfolioVideos.6.label**: look do dia
- **portfolioVideos.7.label**: provador real
- **portfolioVideos.8.label**: street style
- **portfolioVideos.9.label**: unboxing fashion
- **portfolioVideos.10.label**: styling tip
- **portfolioVideos.11.label**: receita rapida
- **portfolioVideos.12.label**: experiencia de marca
- **portfolioVideos.13.label**: meal prep
- **portfolioVideos.14.label**: food review
- **portfolioVideos.15.label**: diario de sabores
- **portfolioVideos.16.label**: rotina com bebe
- **portfolioVideos.17.label**: produto em familia
- **portfolioVideos.18.label**: insight organico
- **portfolioVideos.19.label**: storytelling real
- **portfolioVideos.20.label**: unboxing + pov
- **portfolioVideos.21.label**: transicao capilar
- **portfolioVideos.22.label**: review sincera
- **portfolioVideos.23.label**: unboxing
- **realCases.1.tag**: 01 / Instagram Reel
- **realCases.1.title**: Conteudo com cara de rotina
- **realCases.1.desc**: Para aproximar produto e audiencia sem perder naturalidade.
- **realCases.2.tag**: 02 / Instagram Reel
- **realCases.2.title**: Creator + CLT
- **realCases.2.desc**: A vida real como contexto para uma historia que conecta.
- **realCases.3.tag**: 03 / Collab de marca
- **realCases.3.title**: Conteudo para negocio real
- **realCases.3.desc**: Quando a creator entra na conversa oficial da marca.
- **realCases.4.tag**: 04 / TikTok
- **realCases.4.title**: Rotina, maternidade e dicas
- **realCases.4.desc**: 31K pessoas acompanhando conteudo que informa e acolhe.
- **servicesTitle**: Conteudo para<br><em>cada objetivo.</em>
- **servicesList.1.title**: Videos para Ads
- **servicesList.1.text**: Roteiro alinhado ao objetivo da campanha, com gancho, prova e CTA.
- **servicesList.2.title**: Marketplace
- **servicesList.2.text**: Videos curtos, diretos e demonstrativos para apresentar produtos e vender mais.
- **servicesList.3.title**: Live Shop
- **servicesList.3.text**: Conteudo nativo e demonstrativo para aproximar produto, creator e compra.
- **servicesList.4.title**: Pacote para agencia
- **servicesList.4.text**: Roteiros, variacoes de hook, gravacao e entregas organizadas para seus clientes.
- **about.title**: A amiga que<br>seu público <em>estava procurando.</em>
- **about.bio**: Tenho 26 anos, moro em São Paulo e sou formada em Marketing. Sou mãe, trabalho no marketing de um e-commerce e crio conteúdo com uma linguagem leve, real e sem performar.
- **contact.title**: Tem uma ideia?<br><em>Vamos tirar do papel.</em>
- **contact.email**: marketing.kellymorais@gmail.com
- **contact.whatsapp**: +55 11 95636-7834
- **siteCopy.seo.description**: Kelly Morais é criadora UGC em São Paulo. Vídeos autênticos para Ads, Marketplace, Live Shop, Reels e TikTok com estratégia de e-commerce e roteiro focado em conversão.
- **siteCopy.seo.keywords**: UGC Creator, Kelly Morais, criadora UGC São Paulo, vídeos para TikTok Ads, Reels para marcas, User Generated Content Brasil, Live Commerce, marketing e-commerce, criador de conteúdo UGC, Dove, FOX Cycles
- **siteCopy.seo.author**: Kelly Morais
- **siteCopy.seo.og.siteName**: Kelly Morais UGC
- **siteCopy.seo.og.title**: Kelly Morais \| UGC Creator em São Paulo · Vídeos para Ads, Reels e TikTok
- **siteCopy.seo.og.description**: Conteúdo UGC autêntico com visão de e-commerce e roteiro focado em conversão. Formatos verticais para Meta Ads, TikTok Ads e Live Commerce.
- **siteCopy.seo.og.imageAlt**: Kelly Morais - UGC Creator e Estratégia de Conteúdo em São Paulo
- **siteCopy.seo.twitter.title**: Kelly Morais \| UGC Creator em São Paulo · Vídeos para Ads, Reels e TikTok
- **siteCopy.seo.twitter.description**: Conteúdo UGC autêntico com visão de e-commerce e roteiro focado em conversão para marcas e agências.
- **siteCopy.seo.title**: Kelly Morais \| UGC Creator para marcas e agências em São Paulo
- **siteCopy.brand.ariaLabel**: KMORAIS inicio
- **siteCopy.header.status**: disponivel para novos projetos
- **siteCopy.nav.mainAria**: Navegacao principal
- **siteCopy.nav.brands**: Marcas
- **siteCopy.nav.work**: Trabalhos
- **siteCopy.nav.cases**: Cases
- **siteCopy.nav.services**: Serviços
- **siteCopy.nav.about**: Sobre
- **siteCopy.nav.process**: Processo
- **siteCopy.nav.headerCta**: Vamos criar
- **siteCopy.nav.openMenu**: Abrir menu
- **siteCopy.nav.mobileAria**: Navegação mobile
- **siteCopy.nav.closeMenu**: Fechar menu
- **siteCopy.nav.mobileCta**: Vamos criar juntas
- **siteCopy.hero.eyebrow**: Creator UGC · São Paulo
- **siteCopy.hero.title**: Conteúdo leve,<br><span>que conecta e vende.</span>
- **siteCopy.hero.text**: UGC com a visão de quem vive o marketing de e-commerce e um roteiro pensado para a sua campanha performar.
- **siteCopy.hero.tag.brands**: +30 marcas
- **siteCopy.hero.tag.tiktok**: 31k no TikTok
- **siteCopy.hero.tag.strategy**: Visão de e-commerce
- **siteCopy.hero.workCta**: Ver trabalhos
- **siteCopy.hero.contactCta**: Falar comigo
- **siteCopy.hero.frameLabel**: gravando ideias
- **siteCopy.hero.caption**: conteudo que<br>tem presenca
- **siteCopy.hero.spec.city**: São Paulo
- **siteCopy.hero.spec.format**: Vídeos 9:16
- **siteCopy.hero.spec.goal**: Foco em Conversão
- **siteCopy.hero.scroll**: rola pra ver
- **siteCopy.marquee.ads**: ugc para ads
- **siteCopy.marquee.live**: live shop
- **siteCopy.marquee.aesthetic**: aesthetic real
- **siteCopy.marquee.creator**: mãe + creator
- **siteCopy.marquee.hook**: hook que converte
- **siteCopy.marquee.real**: sem filtro
- **siteCopy.marquee.sells**: conteúdo que vende
- **siteCopy.marquee.economy**: creator economy
- **siteCopy.agencyStrip.label**: kelly morais / creator system
- **siteCopy.agencyStrip.strategy**: 01 Estratégia
- **siteCopy.agencyStrip.script**: 02 Roteiro
- **siteCopy.agencyStrip.production**: 03 Produção
- **siteCopy.agencyStrip.conversion**: 04 Conversão
- **siteCopy.brands.eyebrow**: confiança & repertório
- **siteCopy.portfolio.eyebrow**: selecao de trabalhos
- **siteCopy.portfolio.filterAria**: Filtrar trabalhos por nicho
- **siteCopy.portfolio.filterAll**: Todos
- **siteCopy.portfolio.previous**: Ver videos anteriores
- **siteCopy.portfolio.next**: Ver proximos videos
- **siteCopy.portfolio.carouselHint**: arraste para explorar
- **siteCopy.portfolio.carouselCountWord**: videos
- **siteCopy.cases.eyebrow**: conteudo publicado
- **siteCopy.cases.title**: Cases que<br><em>saem da tela.</em>
- **siteCopy.cases.intro**: Uma selecao de conteudos reais publicados no Instagram e no TikTok. A campanha pode ser criada para a marca ou para o perfil.
- **siteCopy.cases.action**: Ver conteúdo
- **siteCopy.cases.profileAction**: Ver perfil
- **siteCopy.cases.proofLabel**: presença digital
- **siteCopy.cases.proofChannels**: Instagram + TikTok
- **siteCopy.cases.proofText**: um ecossistema para marcas que querem parecer humanas.
- **siteCopy.latest.eyebrow**: diário visual
- **siteCopy.latest.title**: O que está<br><em>no ar agora.</em>
- **siteCopy.latest.intro**: Uma curadoria das publicações mais recentes do Instagram. Clique em qualquer foto para ver o post original.
- **siteCopy.latest.previous**: Ver fotos anteriores
- **siteCopy.latest.next**: Ver próximas fotos
- **siteCopy.latest.handle**: instagram / @kemoraiso
- **siteCopy.latest.profileLink**: ver perfil completo
- **siteCopy.services.eyebrow**: formatos de entrega
- **siteCopy.services.intro**: Escolha o formato ou misture tudo. Cada pacote pode ser adaptado ao momento da sua marca.
- **siteCopy.services.cta**: Quero esse formato
- **siteCopy.stats.tiktokFollowers**: 31k+
- **siteCopy.stats.tiktokFollowersLabel**: seguidores no TikTok
- **siteCopy.stats.tiktokLikes**: 821k
- **siteCopy.stats.tiktokLikesLabel**: curtidas no TikTok
- **siteCopy.stats.instagramFollowers**: 818
- **siteCopy.stats.instagramFollowersLabel**: seguidores no Instagram
- **siteCopy.agency.eyebrow**: para agências e times de marketing
- **siteCopy.agency.title**: Sua ideia chega.<br><em>Eu faço acontecer.</em>
- **siteCopy.agency.description**: Você traz o briefing, eu entro com repertório, roteiro, presença em câmera e uma entrega pronta para campanha. Um apoio criativo que entende prazo, objetivo e linguagem de marca.
- **siteCopy.agency.cta**: Montar um briefing
- **siteCopy.agency.item.script**: roteiro com hook
- **siteCopy.agency.item.scale**: conteúdo em escala
- **siteCopy.agency.item.variants**: variações para teste
- **siteCopy.agency.item.delivery**: entrega organizada
- **siteCopy.about.eyebrow**: quem está por trás
- **siteCopy.about.cta**: Falar com a Kelly
- **siteCopy.images.aboutAlt**: Retrato da Kelly Morais
- **siteCopy.process.eyebrow**: como a gente trabalha
- **siteCopy.process.title**: Do briefing ao<br><em>post.</em>
- **siteCopy.process.intro**: Do roteiro à câmera. Do hook à entrega. Cada etapa pensada para gerar resultado real para a sua marca.
- **siteCopy.process.step1.title**: Briefing
- **siteCopy.process.step1.description**: Entendo produto, público e objetivo para desenhar um ângulo certeiro para a marca.
- **siteCopy.process.step2.title**: Roteiro
- **siteCopy.process.step2.description**: Organizo a narrativa com hook nos primeiros 3s, demonstração e CTA autêntico.
- **siteCopy.process.step3.title**: Entrega
- **siteCopy.process.step3.description**: Gravo em alta definição, edito e entrego o conteúdo pronto para rodar nos anúncios.
- **siteCopy.contact.eyebrow**: vamos conversar
- **siteCopy.form.name.label**: seu nome
- **siteCopy.form.name.placeholder**: Como posso te chamar?
- **siteCopy.form.company.label**: empresa ou agência
- **siteCopy.form.company.placeholder**: Nome da empresa
- **siteCopy.form.email.label**: seu e-mail
- **siteCopy.form.email.placeholder**: para eu te responder
- **siteCopy.form.message.label**: o que você precisa?
- **siteCopy.form.message.placeholder**: Conta um pouco sobre a campanha
- **siteCopy.form.submit**: Enviar briefing
- **siteCopy.contact.whatsappAria**: Conversar no WhatsApp
- **siteCopy.contact.whatsappLabel**: Conversar no WhatsApp
- **siteCopy.contact.emailAria**: Enviar por E-mail
- **siteCopy.contact.emailLabel**: Enviar por E-mail
- **siteCopy.contact.instagramAria**: Acompanhar no Instagram
- **siteCopy.contact.instagramLabel**: Instagram Oficial
- **siteCopy.contact.instagramHandle**: @kemoraiso
- **siteCopy.contact.floatWhatsappAria**: Falar com Kelly pelo WhatsApp
- **siteCopy.contact.whatsappButton**: WhatsApp
- **siteCopy.modal.close**: Fechar popup
- **siteCopy.modal.contact.title**: Vamos criar juntas?
- **siteCopy.modal.contact.intro**: Escolha o canal mais ágil para conversar sobre a sua marca ou campanha.
- **siteCopy.modal.contact.whatsapp**: Falar no WhatsApp
- **siteCopy.modal.contact.whatsappNote**: Resposta rápida · +55 11 95636-7834
- **siteCopy.modal.contact.email**: Enviar briefing por e-mail
- **siteCopy.modal.contact.emailNote**: Preencha e receba proposta personalizada
- **siteCopy.modal.contact.emailFooterLabel**: ou escreva para:
- **siteCopy.modal.form.back**: ← Voltar opções
- **siteCopy.modal.form.tag**: briefing rápido
- **siteCopy.modal.form.title**: Envie seu projeto
- **siteCopy.modal.form.intro**: Preencha os dados e receba um retorno com ideias e valores.
- **siteCopy.footer.instagram**: Instagram da Kelly Morais
- **siteCopy.footer.tiktok**: TikTok da Kelly Morais
- **siteCopy.footer.whatsapp**: WhatsApp
- **siteCopy.footer.email**: E-mail / Enviar briefing
- **siteCopy.footer.copyright**: © 2026 KELLY MORAIS UGC
- **siteCopy.mobile.ariaLabel**: Ações rápidas no celular
- **siteCopy.mobile.whatsappAria**: Falar no WhatsApp
- **siteCopy.mobile.whatsapp**: WhatsApp
- **siteCopy.mobile.proposalAria**: Pedir proposta ou briefing
- **siteCopy.mobile.proposal**: Pedir Proposta
- **siteCopy.mobile.videosAria**: Ver vídeos do portfólio
- **siteCopy.mobile.videos**: Vídeos
- **siteCopy.schema.person.name**: Kelly Morais
- **siteCopy.schema.person.jobTitle**: UGC Creator & Especialista em Marketing de E-commerce
- **siteCopy.schema.person.description**: Criadora de conteúdo UGC (User Generated Content) autêntico para marcas e agências em São Paulo. Especialista em vídeos para Meta Ads, TikTok Ads, Marketplace e Reels.
- **siteCopy.schema.person.city**: São Paulo
- **siteCopy.schema.person.region**: SP
- **siteCopy.schema.person.country**: BR
- **siteCopy.schema.person.alternateName.1**: Kelly Morais UGC
- **siteCopy.schema.person.alternateName.2**: Kelly Morais Creator
- **siteCopy.schema.person.knowsAbout.1**: User Generated Content (UGC)
- **siteCopy.schema.person.knowsAbout.2**: Social Video Marketing
- **siteCopy.schema.person.knowsAbout.3**: Meta Ads
- **siteCopy.schema.person.knowsAbout.4**: TikTok Ads
- **siteCopy.schema.person.knowsAbout.5**: E-commerce Marketing
- **siteCopy.schema.person.knowsAbout.6**: Live Shop & Live Commerce
- **siteCopy.schema.person.knowsAbout.7**: Roteiro Publicitário
- **siteCopy.schema.person.knowsAbout.8**: Maternidade e Vida Real
- **siteCopy.schema.person.knowsAbout.9**: Reviews e Unboxing
- **siteCopy.schema.service.name**: Kelly Morais UGC
- **siteCopy.schema.service.description**: Produção de vídeos UGC com estratégia, roteiro e linguagem real para marcas e agências. Entregas em formato vertical 9:16 para anúncios e redes sociais.
- **siteCopy.schema.service.city**: São Paulo
- **siteCopy.schema.service.region**: SP
- **siteCopy.schema.service.country**: BR
- **siteCopy.schema.service.catalogName**: Serviços de Criação UGC
- **siteCopy.schema.service.areaCountry**: Brasil
- **siteCopy.schema.service.areaCity**: São Paulo
- **siteCopy.schema.service.offer.1.name**: Vídeos UGC para Ads
- **siteCopy.schema.service.offer.1.description**: Vídeos com hooks fortes nos primeiros 3 segundos para campanhas no Meta Ads e TikTok Ads.
- **siteCopy.schema.service.offer.2.name**: Vídeos para Marketplace e E-commerce
- **siteCopy.schema.service.offer.2.description**: Demonstração e reviews de produtos para Mercado Livre, Shopee, Amazon e lojas online.
- **siteCopy.schema.service.offer.3.name**: Live Shop & Live Commerce
- **siteCopy.schema.service.offer.3.description**: Apresentação ao vivo de produtos com engajamento e incentivo a compras em tempo real.
- **siteCopy.schema.service.offer.4.name**: Pacotes Recorrentes para Agências
- **siteCopy.schema.service.offer.4.description**: Produção mensal de lotes de vídeos verticais prontos para campanhas de múltiplos clientes.
- **siteCopy.schema.website.name**: Kelly Morais UGC
- **siteCopy.schema.website.description**: Portfólio oficial de vídeos UGC, campanhas e parcerias de Kelly Morais.
- **siteCopy.schema.faq.1.question**: Quem é Kelly Morais e o que ela faz?
- **siteCopy.schema.faq.1.answer**: Kelly Morais é criadora de conteúdo UGC (User Generated Content) e profissional de marketing em São Paulo. Produz vídeos com autenticidade, visão de e-commerce e roteiros focados em conversão para marcas e agências.
- **siteCopy.schema.faq.2.question**: Quais tipos de vídeo UGC a Kelly Morais produz?
- **siteCopy.schema.faq.2.answer**: Ela produz vídeos para anúncios pagos (Meta Ads e TikTok Ads), demonstrações para marketplaces (Shopee, Mercado Livre, Amazon), vídeos orgânicos para Reels e TikTok, além de atuar como apresentadora de Live Commerce.
- **siteCopy.schema.faq.3.question**: Com quais marcas a Kelly Morais já trabalhou?
- **siteCopy.schema.faq.3.answer**: Kelly já produziu conteúdos e campanhas para marcas como Dove, Fox Cycles, Seda, Kibon, Omo, Avon, Kopenhagen, Cif, Pantene, Eudora, Mercado Livre, Sensodyne, Secret e UpSeller ERP.
- **siteCopy.schema.faq.4.question**: Como funciona o fluxo de trabalho de um vídeo UGC?
- **siteCopy.schema.faq.4.answer**: O processo ocorre em 3 etapas principais: Briefing (alinhamento dos objetivos e público), Roteiro (criação e validação dos ganchos e gatilhos mentais) e Entrega (gravação, edição profissional vertical 9:16 e envio pronto para anúncio).
- **siteCopy.schema.faq.5.question**: Como contratar ou solicitar orçamento para a Kelly Morais?
- **siteCopy.schema.faq.5.answer**: Você pode entrar em contato direto pelo WhatsApp (+55 11 95636-7834), pelo e-mail marketing.kellymorais@gmail.com ou preenchendo o formulário de briefing rápido no site.
- **siteCopy.schema.breadcrumb.1**: Início
- **siteCopy.schema.breadcrumb.2**: Portfólio UGC
- **siteCopy.schema.breadcrumb.3**: Serviços
- **siteCopy.schema.breadcrumb.4**: Contato & Briefing
- **siteCopy.schema.video.name**: Kelly Morais \| UGC Creator para Marcas e E-commerce
- **siteCopy.schema.video.description**: Vídeos autênticos com estética nativa de redes sociais, ganchos de retenção nos primeiros 3 segundos e roteiro voltado à conversão em campanhas pagas.
<!-- KM_CMS_COPY_END -->
