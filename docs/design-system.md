# Design system do site

Como o site é hoje: cores, letras, ícones, componentes e o mapa 3D. Antes de mudar o visual, leia este arquivo. As decisões que levaram a cada escolha estão em [`log-tecnico.md`](log-tecnico.md).

## Onde fica cada coisa

| Arquivo | O que guarda |
|---|---|
| `site/assets/app.css` | cores (variáveis no começo do arquivo), visual da home e do mapa |
| `site/assets/paginas.css` | visual das páginas Acervo e Estrutura e do leitor |
| `site/assets/fontes.css` | as fontes, embutidas no próprio arquivo |
| `site/assets/transicoes.css` | animações de abrir, fechar e passar o mouse (trechos da biblioteca transitions.dev, MIT, cada um com o número da transição) |
| `site/assets/app.js` | o mapa 3D e as dicas dos números da home |
| `site/assets/logo3d.js` | o logo girando em 3D no título da home |
| `site/assets/diagrams/` | diagramas das páginas, em SVG |

## Cores

O site tem modo escuro (padrão; decisão 195) e modo claro, trocados pelo botão sol/lua. O escuro usa camadas de vinho; o claro, camadas de creme.

**Texto: quatro cores em cada modo.**

| Papel | Claro | Escuro |
|---|---|---|
| Texto principal (`--ink`) | marinho `#1B1F3B` | creme `#FFFDF8` |
| Texto secundário (`--soft`) | cinza `#4A4F68` | rosado `#E6D8DF` |
| Texto discreto (`--faint`) | cinza-taupe `#554A3C` | lilás `#B49FAB` |
| Destaque (`--accent`): links, chamadas, botão principal | coral `#FF6B4A` | ocre `#F0B13B` |

**Fundos.** Claro (decisão 216): fundo `#D1C9B9`, cartões `#C9BEAB`, ativo `#BEB19B`, bordas `#B5A993`. Escuro: fundo `#2A1121`, cartões `#230E1C`, ativo `#61374F`.

**Esferas do mapa** (variáveis `--c-*`):

| Esfera | Claro | Escuro |
|---|---|---|
| Acervo (centro) | `#FF6B4A` | `#F0B13B` |
| Internacional | `#0A44DB` | `#5FA2FF` |
| Federal | `#C4082E` | `#F0647A` |
| Estadual | `#006E80` | `#3CC8D8` |
| Municipal | `#6F14CC` | `#B48CFF` |
| Entidades (associações e instituições privadas; decisão 172) | `#2C6E00` | `#9BD46A` |
| Palavra-chave | `#8C6A3F` | `#9A8492` |

**Modo claro (decisão 246):** para as bolinhas lerem melhor, escurecer as cores delas e reduzir a névoa, nunca escurecer o creme, que diminui o contraste.

**Mapa (decisões 217 e 218):** linhas fortes nos dois modos. No claro, bolhas mais cheias (referências com 86% de opacidade, contra 68% no escuro) e menos névoa; sobre o creme, a transparência acinzenta as cores.

**Selos de verificação:** Rascunho (magenta), Parcial (amarelo; no escuro, palha), Conferido (verde), Em revisão (laranja). Os valores ficam em `--s-*` no `app.css`.

**Selo de vigência "Revogado" (20/12/2026, decisão 149):** só para fichas com `status: revogado`. Etiqueta com ícone Lucide "ban", contorno e letra na cor do texto (`--ink`), ao lado do selo de verificação; nunca usa cor de selo. No mapa, o marco revogado vira esfera vazada (só a malha), na cor da esfera; nas listas, o nome fica riscado, com "· revogado" ao lado do ano. Classes `.tagr` e `.li .rev` no `app.css`.

Regra: nunca duas cores no mesmo link.

## Letras

- **Rubik** nos títulos e no texto; **JetBrains Mono** nas etiquetas e nos nomes de arquivo.
- Tamanhos só nestes degraus: 12, 14, 16, 18, 20, 24, 30 e 36 px. Os títulos grandes da home crescem e diminuem com a tela.
- Nome de arquivo ou de pasta no texto vai entre crases, para sair em fonte mono.

## Ícones e logo

- Ícones **Lucide**, traço 1,75 (licença ISC), escritos dentro do HTML e do JavaScript.
- **Nada de símbolo de texto no lugar de ícone** (↗, ▸, ×): sempre o ícone Lucide. Link externo = "arrow-up-right"; abrir e fechar pasta = "chevron-right" girando; rotação do mapa = "orbit"; ir a um nó do mapa = "locate"; tela cheia = "maximize-2", e sair dela = "minimize-2". Botões só com ícone têm moldura (como os do topo) e uma dica ao parar o mouse.
- **Logo:** o icosaedro do centro do mapa, em traço. Aparece no topo das quatro páginas e no ícone da aba. Na home, gira em 3D; sem 3D ou com "reduzir movimento" ligado, fica parado.

## Componentes

- **Menu do topo:** um só, em sanduíche ("☰ Menu", ícone antes da palavra), com todas as páginas em grupos: Mapa e Acervo, "O projeto", "Ferramentas" (só as ferramentas do acervo, decisão 264) e "Repositório". Letra de 14 px; grupos separados por linha (decisão 208). O HTML do menu é escrito à mão em `index.html`, `acervo.html`, `estrutura.html`, `glossario.html` e `404.html`, com cópia no gerador e nas duas autoavaliações: página nova entra em todas.
- **Ferramentas em caixas** (decisões 252 e 253): autoavaliação e gerador põem cada pergunta numa caixa (`--card`, contorno `--edge`, cantos `--r-card`); as opções de escolha única são caixas menores (`--paper`, 12 px de canto), e a marcada ganha contorno e fundo na cor de destaque. A caixa do resultado ("Sua declaração", "Seu relatório em PDF") é a mais forte da página: contorno de 2 px e fundo na cor de destaque.
- **Página Glossário** (decisão 254): um termo por caixa, no mesmo desenho das ferramentas (`--card`, `--edge`, `--r-card`), em duas colunas no computador e uma no celular, com busca no alto.
- **Rodapé** (decisão 250): três linhas em 14 px: nome do projeto em peso 600, origem no GT, links sublinhados e data. Igual em todas as páginas, menos na home, que não tem rodapé.
- **Botão do topo:** nome curto "Marcos IA EDU".
- **Botão "Documentos"** (ícone de organograma): abre os documentos em três níveis, esfera, emissor e documento, em 14 px. No começo só as cinco esferas aparecem, com a quantidade de cada uma. O campo do alto filtra por emissor ou título; "ver no Acervo" abre a lista já filtrada por esfera. As setas são discretas; a cor da esfera fica só na bolinha (decisões 208 e 209).
- **Home:** o bloco da esquerda tem a largura do título (`--hero-w`). Os números mostram só o mapa como ele abre (marcos, referências, emissores e conexões, sem as palavras-chave; decisões 227 e 240), cada um com uma dica ao passar o mouse, na cor do texto (decisão 207). Espaços: 12 px dentro de cada grupo e 24 px entre apresentação, botões e números.
- **Páginas do projeto** (decisões 212 e 214): a abertura é um parágrafo em 18 px, sem negrito. As páginas com quatro seções ou mais têm o índice "Nesta página" logo depois da abertura; o índice e os títulos das seções levam os mesmos números, postos pelo site (não escrever o número no texto).
- **Página Estrutura de pastas** (decisão 215): abertura, as duas caixas "Para usar…", índice numerado e a árvore com as pastas do primeiro nível abertas. O maintainer testou e recusou trocar as caixas por uma linha e abrir só `corpus/`.
- **Painel do grafo e ficha** (decisão 211): o painel resume (14 px, um resumo só, marcos relacionados logo abaixo dos botões) e a ficha é para ler (16 px). Os dois começam igual: tipo · esfera · emissor, selo, título. No celular, o quadro da ficha empilha o nome do campo e o texto.
- **Mapa mental da ficha** (decisão 267): raiz em `--accent`, ramos em caixas (`--card`) e folhas em 14 px, ligados por fios finos com curva. Rótulo da folha em `--mono`, na cor `--soft`. Em espaço estreito vira uma coluna.
- **Página Acervo** (decisão 210): topo curto; busca, ordem e palavra-chave na primeira linha; esfera, natureza e selo um embaixo do outro. "Limpar filtros" só aparece com busca ou filtro em uso.
- **Painel da home** (decisão 197): duas visões trocadas por clique: "por esfera", que abre primeiro (decisão 228; cada barra leva à lista do Acervo filtrada), e "por ano" (marcos na cor de destaque, referências na cor das palavras-chave). As duas têm a mesma altura. Não aparece no celular nem em telas com até 780 px de altura.
- **Emojis:** só na frase "Curadoria feita por professores." da página inicial (decisão 205). No resto do site, sempre ícones Lucide.
- **Capa para links compartilhados** (decisão 204): `site/assets/capa-compartilhar.jpg`, 1200 × 630 px, só na versão escura. Se o nome, o logo ou o mote mudar, refazer a imagem. As duas autoavaliações têm capa própria (decisões 276 e 277), no mesmo tamanho: `site/autoavaliacao/capa-compartilhar.jpg` e `site/autoavaliacao-estudantes/capa-compartilhar.jpg`.
- **Legenda do mapa:** números entre parênteses; no celular vira o botão "Legenda"; fundo semitransparente.
- **Ajustes finos** de CSS ficam no fim do `app.css`, cada um com um comentário.

### Quando usar e quando não usar

- **Cartão principal** (coral no claro, ocre no escuro): a ação principal da tela. Só um por tela. Nunca para links secundários.
- **Cartões secundários da home** ("Gerador de declaração de uso de IA", na linha inteira; "Autoavaliação para professores" e "Autoavaliação para estudantes", lado a lado): no computador e no celular (decisão 263). No celular são baixos, com 44 px de altura mínima e ícone sem fundo, para sobrar espaço para o mapa. Saem só em janelas largas com até 680 px de altura.
- **Cores das esferas:** só no mapa, na legenda, nas marcas de esfera e nas barras "por esfera" do painel da home. Nunca como cor de botão ou de destaque.
- **Cores dos selos:** só nos selos de verificação. Nunca para outra coisa, para não confundir o leitor.

## Celular (até 760 px)

- **Barra de cima:** só ícones. A busca é estreita e diz só "buscar".
- **Home:** o mapa ocupa o espaço acima do bloco de texto. O bloco fica embaixo, encostado na legenda, sem espaço vazio.
- **Bloco da home:** título de 24 px, texto de 14 px, só o botão "Explorar os marcos", do tamanho do texto, e embaixo os logos CBAE, UFRJ, UFF e PGCTIn pequenos, todos na cor do texto, com o título "Instituições envolvidas" (decisões 241 e 270). Os números e a dica de uso não aparecem.
- **Tamanhos:** os mesmos degraus do computador. Nada fora deles.

## Mapa 3D

- **Centro (o acervo):** icosaedro facetado girando devagar, com aura e brilho que respira.
- **Nós (decisão 220):** meio-termo entre 2D e 3D. Esferas, emissores e marcos são bolinhas; palavras-chave são tetraedros e começam desligadas (liga na legenda); as páginas do projeto não entram no mapa (decisão 227). Cor quase chapada, sombra suave de um lado só (mais leve no modo claro) e textura de papel; sem ponto de brilho.
- **Posição:** nuvem redonda, com lugar fixo para cada nó. Quem tem mais ligações fica mais perto do centro. As 5 esferas têm lugares calculados para não se encostarem enquanto o mapa gira.
- **Tamanhos:** as esferas são maiores que os demais nós e mantêm a cor cheia mesmo no fundo. Os outros crescem com o número de ligações.
- **Aura:** só no centro, nas esferas e nas coleções, nunca nos emissores nem nos marcos.
- **Nomes:** acima do nó, em JetBrains Mono, maiúsculas. No mapa inteiro, toda bolha tem nome (decisão 225): documentos e palavras-chave usam nome curto (até 25 letras), pequeno, forte na frente e quase apagado no fundo. Não há dica flutuante com o mouse.
- **Linhas:** finas e sempre curvas, com degradê. Opacidade em repouso: 50% entre marcos relacionados, 25% entre esfera, emissor e marco, 15% nas palavras-chave.
- **Mouse sobre um nó:** os vizinhos diretos deslizam 32% do caminho até ele (1,2 s para ir, 1,8 s para voltar), os fios dele acendem e o resto recua.
- **Movimento:** o mapa abre florescendo do centro; os nós flutuam de leve, dão um pulinho com o mouse e soltam uma onda no clique.
- **Legenda que escolhe uma esfera** (decisões 226 e 238): fica no botão de camadas (no celular, botão "Legenda"). A esfera escolhida fica cheia com a sua cor, o botão leva a mesma cor, e no mapa só ela fica acesa. "Palavras-chave" é a única que liga e desliga.
- **Painel** (decisão 222): Anterior e Próximo no rodapé, em duas metades com setas, sem contagem (fixos embaixo no computador). Resumo de até 220 letras, com "Ler mais" que abre no lugar. Listas de documentos em 14 px, número da norma em negrito, no máximo duas linhas. "Copiar citação" e "Copiar link" (no celular, "Compartilhar") são botões discretos, abaixo de "Ler a ficha".
- **Ficha** (decisão 224): mesmos botões de copiar e mesmo Anterior e Próximo do painel, mas o rodapé fica no fim do texto, não fixo. Nomes do quadro com ":". No fim, só "Ver esta ficha no GitHub", sem o caminho do arquivo.
- **Palavras-chave** (decisão 223): só contorno em repouso, sem "#" nem bolinha; com o mouse, preenchem com a cor de destaque.

## Já testado e recusado

Não refazer sem o maintainer pedir.

- **Mapa:** paleta nova das esferas, anéis girando no centro, aura nos marcos, marcos maiores com anel do selo, bolhas foscas, bolinhas chapadas (2D), bolinhas com ponto de brilho, destaque de "pais e filhos" (muito ruído).
- **Visual geral:** painéis de vidro com neon; versões "v7 moderno" e "v8 acadêmico" (só trocavam as cores).
- **Ícones:** Phosphor e Solar (voltou o Lucide).
- **Animação:** a da legenda do mapa.
- **Título da home:** peso 600 (continua 800, decisão 207).
- **Menu do topo:** grupos sem linha, só com espaço (decisão 208).
- **Página Acervo:** etiquetas (selo, esfera, natureza) sem maiúsculas (decisão 210).

## Regras técnicas

- O site abre com dois cliques em `site/index.html`, sem internet: nada de CDN nem de módulos JavaScript. Bibliotecas e fontes ficam dentro de `site/`.
- Diagramas: SVG embutido, um arquivo só para claro e escuro (usa as variáveis de cor do site), formato vertical de 640 de largura, em `site/assets/diagrams/`.
