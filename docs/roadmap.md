# Visão, decisões conceituais e evolução do acervo

Este documento reúne, em linguagem simples, as **decisões conceituais e de direção** do projeto **Marcos da IA na Educação**, separadas das decisões técnicas (que ficam em [`log-tecnico.md`](log-tecnico.md)) e dos fatos sobre documentos específicos (que ficam em [`log-curadoria.md`](log-curadoria.md)).

---

## Princípio de evolução: do simples para o complexo

O acervo é mantido de forma aberta e voluntária por professores. Por isso, cada passo só entra quando traz ganho real sem sobrecarregar a curadoria humana: **primeiro consolidar e conferir os documentos na fonte oficial; depois sofisticar a camada técnica e semântica.**

---

## Decisões conceituais em vigor

### 1. Separação entre Marcos e Documentos de Referência
Para proteger o rigor do recorte sem descartar estudos e relatórios valiosos (de organismos como UNESCO, OCDE, NIC.br e universidades), o acervo distingue duas categorias, com modelos próprios em `docs/`:

- **Marcos** ([`modelo-ficha-marco.md`](modelo-ficha-marco.md)): normas e orientações oficiais sobre IA na educação (mais os temas correlatos aprovados). Recebem ficha completa e conferência em dupla na fonte oficial.
- **Documentos de referência** ([`modelo-ficha-referencia.md`](modelo-ficha-referencia.md)): estudos, relatórios, livros e guias gerais fora do ensino que ajudam a contextualizar e interpretar os marcos. Recebem ficha curta, etiqueta própria no site e contagem separada, com checagem leve na entrada pelo maintainer — **sem exigir conferência em dupla pela curadoria** (que fica concentrada nos Marcos).

**Cuidado permanente:** a entrada de referências segue critério seletivo — entram apenas documentos que ajudem diretamente a compreender ou aplicar os marcos —, para que o acervo preserve seu foco normativo e orientador.

### 2. Leitura prática no tripé ensino, gestão e pesquisa
As fichas de marcos organizam a seção *"O que significa na prática"* em três frentes complementares — **No ensino**, **Na gestão** e **Na pesquisa** —, acompanhando o alcance real do acervo, da educação básica à pós-graduação e à publicação científica.

### 3. Separação entre camada humana simples e dados validados (Ciência Aberta / FAIR)
O projeto adota um desenho em duas camadas:

- **Camada humana:** professores e curadores trabalham sempre em fichas de texto simples (Markdown), sem precisar aprender linguagens técnicas nem editar ontologias. Enquanto a ficha não tem o selo verde, ela carrega um roteiro de conferência visível apenas no arquivo do repositório (oculto no site público).
- **Camada estruturada e validada:** um esquema formal aberto ([`corpus.schema.json`](corpus.schema.json), padrão JSON Schema) valida automaticamente os dados gerados em `site/data/corpus.json` (esfera, natureza, idioma, vigência, selo e link oficial), aumentando a confiabilidade tanto para o site quanto para pesquisadores e assistentes de IA.

Para proteger a rastreabilidade contra links governamentais que mudam ou saem do ar, as fichas preveem também o registro opcional de **identificadores permanentes** (como DOI, ISBN, códigos UNESDOC e identificadores legislativos como o LexML).

### 4. Organização do contexto para humanos e assistentes de IA (método ICM)
O repositório adota o método **ICM** (*Interpretable Context Methodology*) como princípio de organização: cada regra vive num único lugar, cada pasta de trabalho tem um guia curto dizendo o que guarda e toda etapa termina numa verificação (humana ou automática). Esse cuidado reduz contradições, evita erros de assistentes de IA e facilita a continuidade do projeto por novos colaboradores (detalhes técnicos na decisão 167 em [`log-tecnico.md`](log-tecnico.md) e em [`AGENTS.md`](../AGENTS.md)).

---

## Próximas etapas (sem prazo fixo)

As etapas abaixo dependem da conclusão das prioridades imediatas — ampliar a cobertura de fichas e avançar na conferência na fonte oficial pelos professores do GT:

1. **Conferência dos marcos na fonte oficial:** levar as fichas atuais ao selo **Conferido** (dois curadores), priorizando as normas centrais (Resolução CNE/CP nº 1/2026, Referencial do MEC, Portaria CAPES nº 494/2026 e leis federais).
2. **Filtros no site para Marcos, Referências e Academia/Pesquisa:** à medida que mais documentos de referência e normas universitárias entrarem, facilitar a separação visual no mapa e na lista do Acervo.
3. **Rotina mensal de captura e vigilância:** automatizar a verificação de links quebrados e alterações de vigência (revogações, homologações e novas normas), mantendo a decisão final sempre humana.
4. **Vocabulário controlado de palavras-chave (`temas`):** fechar a lista padronizada de palavras-chave do acervo, evitando sinônimos dispersos e tomando como referência vocabulários abertos multilíngues já consolidados na educação (como o **Tesauro da UNESCO**, em formato **SKOS**).
5. **Grafo de conhecimento com ligações tipadas:** evoluir o grafo leve atual para registrar *como* os documentos se ligam (`cita`, `regulamenta`, `revoga`, `altera`, `complementa`), separando de forma explícita o que está escrito na norma do que é leitura da curadoria.
6. **Interoperabilidade semântica aberta e diretórios públicos:** mantendo a escrita humana em Markdown, gerar automaticamente exportações semânticas leves (JSON-LD ou Turtle) alinhadas a padrões internacionais simples (**Dublin Core** para os dados básicos da ficha e **SKOS / Tesauro da UNESCO** para temas), com identificadores estáveis para cada marco. Quando o acervo estiver conferido e com essa exportação ativa, registrar o projeto em bases abertas internacionais (**Wikidata** e diretórios de grafos e vocabulários abertos, como o **Open Knowledge Graphs**), concretizando na prática os princípios **FAIR** (*Encontrável, Acessível, Interoperável e Reutilizável*).

---

## O que decidimos não fazer nesta etapa

- **Ontologia formal pesada (OWL 2 DL com raciocinadores lógicos):** descartada nesta fase por adicionar complexidade de manutenção desproporcional ao porte atual do acervo e ao trabalho voluntário. Padrões leves (JSON Schema hoje; Dublin Core e SKOS no futuro) entregam interoperabilidade real mantendo o projeto sustentável.
