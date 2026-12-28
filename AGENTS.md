# Marcos da IA na Educação: instruções para assistentes de IA

Instruções para qualquer assistente de IA que leia ou trabalhe neste repositório. `CLAUDE.md` só aponta para este arquivo.

## O que é

Acervo curado de documentos oficiais sobre **IA na educação**: Brasil (federal, estadual e municipal) e organismos internacionais. É um projeto de autoria individual (ver a página Créditos), com curadoria do GT Formação de Professores em IA (TEIA 3, CBAE/UFRJ).

Este repositório publica o site `valantien.github.io/marcos-ia-educacao`. O código do site fica em `site/` e é montado por `scripts/site.py`. O site inclui três subprojetos, cada um com licença própria e instruções no seu `CONTEXT.md`: o gerador de declaração de uso de IA (`site/gerador/`) e a autoavaliação de competências em IA, para professores (`site/autoavaliacao/`) e para estudantes (`site/autoavaliacao-estudantes/`).

## Leia antes de trabalhar

As regras ficam em um lugar só. Não repita nem contradiga essas regras aqui; se uma regra mudar, atualize o documento certo e registre a mudança em `docs/log-tecnico.md`.

- `site/pages/curadoria.md`: o que entra no acervo, correlatos, as cinco fases (captura, ingestão, conferência, publicação, vigilância), verificação, selos e como escrever a ficha.
- `site/pages/estrutura.md`: pastas, caminhos e regras de nome. No site, aparece abaixo da árvore da página Estrutura de pastas (`site/estrutura.html`), não no leitor.
- `docs/modelo-ficha-marco.md` e `docs/modelo-ficha-referencia.md`: modelos oficiais (v2, decisões 173 e 175) de toda ficha nova (marcos e documentos de referência); `docs/corpus.schema.json` valida automaticamente os dados gerados (decisão 177).
- `docs/roadmap.md`: visão, decisões conceituais (Ciência Aberta/FAIR, método ICM, Marco vs. Referência) e próximas etapas planejadas do projeto (decisão 178).
- `docs/design-system.md`: cores, letras, ícones e componentes do site. Ler antes de mexer no visual.
- `docs/log-tecnico.md` e `docs/log-triagem.md`: **consultar antes de avaliar um documento.** Se ele já foi decidido, informe a decisão e o motivo em vez de avaliar de novo.
- `docs/log-curadoria.md`: o que aconteceu com cada marco, em linguagem simples, para professores e pesquisadores.
- **Onde registrar:** fato sobre um marco (revogação, link oficial, mudança de selo, correção de nome) vai para `docs/log-curadoria.md`, uma linha por fato, a mais recente no topo; decisão técnica ou de organização (site, scripts, pastas, regras) vai para `docs/log-tecnico.md`; decisão conceitual ou de evolução pública do projeto vai para `docs/roadmap.md`; avaliação de um documento candidato vai para `docs/log-triagem.md`.

## Para responder sobre o acervo

- Use só as fichas em `corpus/` ou o arquivo único `site/data/acervo-completo.md`. Os dados em tabela estão em `site/data/corpus.json` e `site/data/corpus.csv`.
- Cite a fonte oficial de cada ficha (campo `fonte`).
- Avise quando a ficha ainda não foi conferida (selos Rascunho, Parcial ou Em revisão).
- Responda em português do Brasil, salvo pedido em contrário.

## Para editar o repositório

- **Fidelidade à fonte (decisão 266):** todo texto nosso baseado em um documento (ficha, resumo, pergunta, frase do site) precisa dizer o que o documento diz.
  1. Abra o original e leia o trecho inteiro antes de escrever. Não escreva de memória nem a partir de outro resumo.
  2. Compare frase por frase: a nossa acrescenta algo, tira algo essencial ou muda o sentido? Se sim, reescreva.
  3. Trecho entre aspas é literal e leva o número da página impressa, que pode ser diferente do número da página do PDF.
  4. Se a frase cobre só parte do original, ou se é interpretação nossa, diga isso ao leitor.
  5. Fique perto do original, mas sem palavra vaga que cada leitor entende de um jeito (exemplo: "eficiência").
  6. Ao mudar um texto já aprovado, mostre ao maintainer o antes, o depois e o trecho original.
- **Nomes de pessoas:** só como crédito ou autoria (página Créditos, protocolos de curadoria, licença). Em qualquer outro texto, use "maintainer" para quem decide. Nada de telefones ou e-mails.
- **Pastas e arquivos novos:** minúsculas, sem acento, com hífen.
- **Arquivos gerados não se editam à mão:** `docs/log-indice.md`, `docs/log-pendencias.md`, `site/data/`, `site/assets/dados.js` e `site/llms.txt`. Rode `python3 scripts/indice.py` e depois `python3 scripts/site.py` (precisam de PyYAML; o segundo também de markdown) e confira que terminam sem erro.
- **Palavras-chave (`temas`):** ainda não há vocabulário fechado. Não crie palavra-chave nova nem troque uma por sinônimo sem avisar o maintainer; aponte as parecidas.
- **Texto das páginas:** em `site/pages/*.md` e `docs/*.md`, nomes de arquivo e de pasta vão entre crases (`` `corpus/` ``). Não escreva número nos títulos das seções: em página com quatro seções ou mais, o site põe o índice e os números sozinho (decisões 212 e 214).
- **Site sem internet:** o site precisa abrir com dois cliques em `site/index.html`. Nada de CDN nem de módulos JavaScript; bibliotecas e fontes ficam dentro de `site/`.
- **Norma sobre declaração de uso de IA:** a ficha que trata do tema recebe a palavra-chave `declaracao-ia`. Ao incluir ou mudar uma dessas fichas, confira se o gerador (`site/gerador/`) também precisa mudar.
- **Página nova:** o texto vai em `site/pages/<nome>.md`, e o nome da página entra, à mão, nestes lugares:
  1. a 4. o menu das cinco páginas HTML: `site/index.html`, `site/acervo.html`, `site/estrutura.html`, `site/glossario.html` e `site/404.html` (o gerador, em `site/gerador/index.html`, e as duas autoavaliações, em `site/autoavaliacao/index.html` e `site/autoavaliacao-estudantes/index.html`, têm uma cópia desse menu: atualize também);
  5. a lista `PAGINAS` em `scripts/site.py`;
  6. a descrição da pasta `pages` na árvore, também em `scripts/site.py` (lista `EXPLICA`);
  7. a lista de páginas no parágrafo "Site" de `site/pages/estrutura.md`.
- **Página de texto com HTML próprio:** as páginas de texto abrem no painel do leitor; só o Glossário tem página própria (`site/glossario.html`, decisão 254). Para dar o mesmo a outra, siga o modelo dele e inclua a página em `PAGINA_PROPRIA`, em `scripts/site.py`.
- **Ferramentas do acervo:** o gerador e as duas autoavaliações têm destaque na home (decisões 256 e 260). Ferramenta nova entra também nos cartões da home (lista `PATHS` em `site/assets/app.js`) e no menu de todas as páginas.
- **Método ICM:** o acervo segue o método ICM (Interpretable Context Methodology; decisão 167). Este arquivo só aponta caminhos; cada pasta de trabalho tem um `CONTEXT.md` que diz o que ela guarda e como é conferida (`corpus/CONTEXT.md`, `site/CONTEXT.md`, `site/gerador/CONTEXT.md`, `site/autoavaliacao/CONTEXT.md`, `site/autoavaliacao-estudantes/CONTEXT.md`, `docs/archive/CONTEXT.md`); cada regra fica num lugar só. Pasta de trabalho nova ganha o seu `CONTEXT.md`.
- **Quem decide (regra anti-assembleísmo, decisão 169):** o maintainer decide as regras de curadoria, os temas correlatos e os casos de dúvida; vale na hora, e o GT é informado depois. Nunca deixe um passo "aguardando o GT": pergunte ao maintainer.
- **Marco ou referência (decisões 169 a 172, 190 e 191):** a definição de marco está em `site/pages/curadoria.md`. O que não é marco vira ficha curta com `referencia: sim` e aparece no site com a etiqueta "documento de referência". Associações e instituições privadas ficam em `corpus/br/entidades/<sigla>/` (`esfera: entidade`). Apenas os **Marcos** passam pela conferência em dupla da curadoria e exibem selo de verificação no site; **Referências** recebem catalogação leve na entrada pelo maintainer e ficam fora de `docs/log-pendencias.md`.
- **Mudanças grandes** entram por pull request, para revisão do maintainer.

## Se a estrutura mudar

Ao renomear ou mover pastas e arquivos, atualizar na mesma tarefa:

1. `scripts/indice.py` e `scripts/site.py`, se mudar algum caminho que eles usam; rodar os dois em seguida.
2. `.gitignore`, se mudar o que não é publicado.
3. `site/pages/estrutura.md` (a descrição oficial das pastas) e, se for o caso, `curadoria.md`, `como-contribuir.md` e `docs/mapa-tipos.md`.
4. `README.md` (bloco "Organização" e links) e este `AGENTS.md`.
5. Uma decisão nova em `docs/log-tecnico.md`.
6. No fim: procurar o nome antigo em todos os arquivos, conferir os links e confirmar que nenhum nome de pessoa aparece fora dos créditos.
