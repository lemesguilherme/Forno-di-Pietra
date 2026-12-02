# Forno di Pietra

<!-- Demo: [Acessar projeto publicado](https://seu-link-de-demo-aqui) -->

![Astro](https://img.shields.io/badge/Astro-BC52EE?style=flat-square&logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=111111)

Landing page estática para a **Forno di Pietra**, uma pizzaria napolitana fictícia criada para portfólio. O foco da página é apresentar o cardápio e o ambiente da casa e direcionar o visitante para o pedido via WhatsApp, visita presencial ou contato para reservas e eventos.

Todos os dados exibidos (cardápio, depoimentos, endereço e contatos) são demonstrativos, e o formulário de contato opera apenas no front-end, sem envio para backend.

## Preview

<!--
Adicione capturas de tela da página em execução (desktop e mobile):

![Preview Desktop](./caminho/para/preview-desktop.png)
![Preview Mobile](./caminho/para/preview-mobile.png)
-->

## Seções e Funcionalidades

- **Header (`Header.astro`):** cabeçalho fixo translúcido com links de navegação interna, CTA de WhatsApp e menu mobile acessível (`aria-expanded`, fechamento ao selecionar um link ou pressionar `Esc`).
- **Hero (`Hero.astro`):** abertura em `100svh` com foto em destaque, degradê adaptativo para leitura, selos de procedência em SVG e chamadas para o cardápio e WhatsApp.
- **Cardápio (`Cardapio.astro`):** catálogo estático tipado em TypeScript, dividido em Pizzas clássicas (cards 3:2 com tags `Mais pedida`, `Picante` e `Vegetariana`), Entradas e Sobremesas (cards horizontais com miniatura 1:1) e Bebidas em lista compacta.
- **História (`Historia.astro`):** imagem panorâmica, narrativa institucional e grade responsiva com quatro diferenciais da casa.
- **Galeria (`Galeria.astro`):** grade responsiva (1, 2 ou 3 colunas) com seis fotografias em proporção 4:3, legendas sobre gradiente e zoom suave no hover.
- **Depoimentos (`Depoimentos.astro`):** três avaliações fictícias com classificação por estrelas em SVG e avatares gerados pelas iniciais.
- **Localização (`Localizacao.astro`):** endereço, telefone, tabela de horários, link de busca no Google Maps e mapa estilizado em CSS puro, sem iframe ou API externa.
- **Formulário de Contato (`FormularioContato.astro`):** formulário front-end para reservas e eventos com validação client-side (`nome`, `telefone` com DDD e `mensagem`), feedback em tempo real ao corrigir campos e marcação ARIA.
- **CTA Final e Rodapé (`CtaFinal.astro`, `Rodape.astro`):** faixa de chamada final em bloco escuro e rodapé em quatro colunas com contatos, navegação e links sociais.
- **Botão Flutuante de WhatsApp (`BotaoWhatsapp.astro`):** atalho fixo com animação de pulso que se oculta automaticamente via `IntersectionObserver` quando o formulário de contato está visível na tela.

## Decisões Técnicas e Performance

- **Stack enxuta:** Astro 7 como única dependência em `package.json`, CSS puro com Design Tokens em `:root` (papéis semânticos invertidos pela classe `.tema-escuro`) e JavaScript vanilla apenas onde há interação, sem frameworks de UI ou bibliotecas utilitárias.
- **Performance:**
  - CSS embutido diretamente no HTML no build (`build.inlineStylesheets: 'always'` em `astro.config.mjs`), evitando requisições extras que bloqueiem a primeira renderização.
  - Pipeline de imagens com `<Picture>` de `astro:assets`, gerando versões em AVIF com fallback WebP e múltiplos tamanhos via `srcset` e `sizes`.
  - Imagem principal do Hero priorizada com `loading="eager"` e `fetchpriority="high"`, enquanto as demais imagens usam `loading="lazy"`.
  - Fontes do Google (`Fraunces` e `Inter`) carregadas de forma não bloqueante (`preload`, `media="print"` com troca via `onload` e fallback em `<noscript>`).
- **Acessibilidade e Progressive Enhancement:**
  - Paleta com contrastes calibrados para os níveis WCAG em fundos claros e escuros, além de contorno visível de foco (`:focus-visible`).
  - Navegação por teclado no menu mobile (fechamento com `Esc` e retorno de foco ao botão) e atributos `aria-expanded`, `aria-invalid`, `aria-describedby` e `aria-live="polite"`.
  - Respeito a `prefers-reduced-motion` em transições, hovers, animações de pulso e scroll reveal.
  - Funcionamento base sem JavaScript: os elementos com `data-reveal` só iniciam ocultos quando a classe `.js` é adicionada no `<head>`, e o formulário mantém validação nativa do navegador via atributo `required`.

## Estrutura do Projeto

```text
.
├── astro.config.mjs
├── package.json
├── tsconfig.json
├── public/
│   └── favicon.svg
├── midia-Forno-di-Pietra/        # 18 fotos locais otimizadas no build pelo Astro
└── src/
    ├── layouts/
    │   └── BaseLayout.astro      # Estrutura HTML, fontes e IntersectionObserver de reveal
    ├── pages/
    │   └── index.astro           # Composição da página única
    ├── styles/
    │   └── global.css            # Tokens visuais, tema escuro, botões e foco acessível
    └── components/
        ├── BotaoWhatsapp.astro
        ├── Cardapio.astro
        ├── CtaFinal.astro
        ├── Depoimentos.astro
        ├── FormularioContato.astro
        ├── Galeria.astro
        ├── Header.astro
        ├── Hero.astro
        ├── Historia.astro
        ├── Localizacao.astro
        └── Rodape.astro
```

## Como Rodar Localmente

Pré-requisito: **Node.js** instalado.

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor de desenvolvimento
npm run dev

# 3. Gerar build de produção (saída em dist/)
npm run build

# 4. Pré-visualizar o build localmente
npm run preview
```

## Personalização e Deploy

Os dados fictícios estão marcados no código com comentários `TROCAR` para facilitar a substituição caso o layout seja adaptado para um negócio real:

- **WhatsApp (`https://wa.me/5599999999999`):** `Header.astro`, `Hero.astro`, `Cardapio.astro`, `Localizacao.astro`, `CtaFinal.astro` e `BotaoWhatsapp.astro`.
- **Endereço, telefone e link do mapa:** `Localizacao.astro` e `Rodape.astro`.
- **Mapa embutido:** `Localizacao.astro` (comentário indicando onde substituir o placeholder em CSS por um `<iframe>` do Google Maps).
- **Redes sociais:** links de Instagram e Facebook em `Rodape.astro`.
- **Envio do formulário:** integrar `FormularioContato.astro` a um endpoint ou serviço de formulários caso precise persistir ou enviar mensagens reais.

O comando `npm run build` gera um site estático completo no diretório `dist/`, pronto para publicação em qualquer hospedagem estática (como Vercel, Netlify, Cloudflare Pages ou GitHub Pages).
