# Regras de curadoria

**As regras para escolher os documentos do acervo: o que entra, o que fica fora, quem decide e como cada ficha ganha o selo de conferida.**

Estas regras valem para quem sugere, ficha ou confere um documento. Elas seguem o Protocolo de Curadoria do Grupo de Trabalho (GT).

## Princípios

- **Autoria individual, curadoria coletiva e aberta.** O acervo nasceu no GT Formação de Professores em IA (TEIA 3, CBAE/UFRJ), que responde pela curadoria nesta primeira etapa. Pesquisadores de outros programas de pós-graduação e qualquer pessoa podem contribuir pelo repositório público, seguindo o Protocolo de Curadoria.
- **Curadoria humana.** Professores selecionam, leem, resumem e conferem cada documento. Ferramentas automáticas e assistentes de IA só ajudam a encontrar documentos, a rascunhar fichas e a avisar mudanças. Essas ferramentas nunca decidem o que entra no acervo e nunca dão o selo de conferido. Quem decide é o protocolo, aplicado por professores.
- **Transparência.** Toda ficha aparece no site desde o rascunho, com o selo da fase em que está. Toda decisão fica registrada em público.
- **Acesso aberto.** Qualquer pessoa pode consultar o acervo, de forma livre e gratuita.

## O que entra no acervo

Um documento entra quando a resposta é "sim" nestas cinco perguntas:

1. **A IA é o tema central do documento?** Sim, quando a IA está no título ou no objeto, ou quando tem uma parte própria (capítulo, seção ou anexo). Citar a IA só de passagem não basta.
2. **O documento tem relação com a educação?** A relação pode ser **direta** (o documento fala de escola, ensino, aprendizagem, professores, estudantes, pesquisa ou publicação científica) ou **indireta** (é lei, decreto, regulamento ou plano de IA que vale também para escolas e universidades, mesmo sem citá-las). Exemplos de relação indireta: o AI Act e o Projeto de Lei 2.338/2023. Um guia geral de IA, sem parte dedicada ao ensino, fica de fora.
3. **Quem publicou?** Um órgão público brasileiro (federal, estadual ou municipal, incluindo universidades e institutos públicos) ou um organismo internacional ou bloco de países (UNESCO, OCDE, União Europeia). Governos de outros países ficam de fora nesta primeira fase.
4. **É uma norma ou uma orientação?** O documento regula ou orienta em nome de quem o publica, e qualquer pessoa pode ler o texto completo de graça na fonte oficial. Um guia escrito por pesquisadores conta, desde que saia em nome da instituição. Estudos, relatórios e artigos ficam de fora, mesmo quando um órgão oficial os publica.
5. **É novo para o acervo?** Uma nova versão de um documento que já está no acervo atualiza a ficha que existe. Não cria uma ficha nova. A resolução que homologa um parecer é outro documento: ganha ficha própria, ligada à ficha do parecer.

Projetos de lei entram com a natureza "não vigente". Documentos revogados ou alterados continuam no acervo, e a ficha registra a situação.

### Duas outras formas de entrada

- **Documento correlato.** Não trata de IA, mas é base para o uso da IA no ensino. No site, aparece com a etiqueta "documento correlato". O acervo só aceita correlatos de temas que o(a) maintainer aprovou. Hoje são seis: proteção de dados pessoais (LGPD), educação digital (Política Nacional de Educação Digital), ensino de computação (Resolução CNE/CEB 1/2022), formação de professores (Resolução CNE/CP 4/2024), integridade acadêmica e científica (diretrizes da UFRJ) e direitos de crianças e adolescentes no ambiente digital (ECA Digital, Lei 15.211/2025). Um tema novo só vale depois que o(a) maintainer o aprova.
- **Exceção.** Um documento de associação ou entidade científica pode entrar quando passa nas perguntas 1, 2, 4 e 5 e cumpre uma destas condições: (a) a entidade fez o documento a pedido de um órgão público, para dar base a uma política ou norma oficial; (b) o documento é norma ou orientação de entidade científica de referência, sem fins lucrativos e com alcance amplo. Uma instituição de ensino privada também pode entrar por exceção, decidida caso a caso, quando o documento é norma bem estruturada sobre IA no ensino (exemplo: as diretrizes da PUCPR). Cada exceção é registrada com a condição que a justifica. Exemplos: as diretrizes da Andifes e o manual da ANPAD.

## O que fica fora

Estes documentos não viram marco. Quando forem úteis, entram na lista de **Referências**, separada dos marcos.

- Pesquisas, relatórios, estudos, livros, artigos, materiais didáticos e relatos de experiência.
- Documentos de empresas, de editoras comerciais e de instituições privadas.
- Documentos de governos de outros países.
- Textos com autoria individual (ensaios e artigos assinados).
- Documentos que citam IA só de passagem, e documentos que não tratam de IA e não pertencem a um tema correlato aprovado.
- Documentos sem acesso público e gratuito.

Um documento que deixa de cumprir as regras **não é apagado**. Ele fica guardado, com o motivo, na pasta `corpus/fora-do-recorte/`.

## O caminho de uma ficha

Do candidato ao selo **Conferido**, cada documento passa por estas etapas.

![O caminho de uma ficha: o candidato é sugerido, o protocolo decide se entra, a ficha nasce como Rascunho e dois curadores conferem e dão o selo Parcial ou Conferido](../assets/diagrams/caminho-da-ficha.svg)

### As cinco fases

O caminho acima acontece em cinco fases. **O robô encontra e avisa; quem decide o que entra e quem confere na fonte são professores.**

1. **Captura.** Os candidatos chegam por duas portas: o radar de novidades (busca automática, uma vez por mês) e as sugestões de professores e do público. Um assistente de IA pode fazer a pré-triagem com as cinco perguntas e escrever uma recomendação. Ele não decide. O resultado da triagem (aceito, recusado com motivo ou em dúvida) fica no [registro de triagem](../../docs/log-triagem.md).
2. **Ingestão.** O documento aceito vira ficha, pelo [modelo de ficha](../../docs/modelo-ficha-marco.md). A capa sai da primeira página do documento oficial. Um assistente de IA pode escrever o rascunho. O script confere o formato. A ficha nasce com o selo **Rascunho**.
3. **Conferência.** Curadores comparam a ficha com o documento oficial, lado a lado (ver "Verificação e selos", abaixo). Quem confere não precisa usar o GitHub: aponta o erro, e o(a) maintainer corrige.
4. **Publicação.** Toda ficha vai para o site desde o rascunho, com o selo da fase em que está. Junto saem os dados (`site/data/corpus.json` e `site/data/corpus.csv`) e o arquivo único para assistentes de IA.
5. **Vigilância.** Uma vez por mês, o robô confere se os links oficiais funcionam e se algum documento mudou (revogado, alterado ou homologado). Se mudou, a ficha recebe o selo **Em revisão** e volta para a fase 3.

O radar mensal e a vigilância mensal ainda não estão funcionando. Eles começam depois que as fichas atuais forem conferidas.

## Quem decide

**Quem decide é o protocolo.** Cada documento passa pelas cinco perguntas, e a resposta define se ele entra. As pessoas aplicam essas regras e não escolhem caso a caso. Quando a regra deixa dúvida, o(a) maintainer decide.

| Papel | O que faz |
|---|---|
| **GT** | Acompanha o acervo, é informado das regras e das mudanças nelas e pode propor ajustes ao(à) maintainer. |
| **Curadores(as)** | Professores do GT que revisam as fichas e as conferem na fonte oficial. |
| **Maintainer** | Um(a) curador(a) indicado(a) pelo GT. Aplica o protocolo a cada documento, registra o resultado e publica no repositório. Decide as regras, os temas correlatos novos, os casos em que a regra deixa dúvida e os pedidos de revisão, e informa o GT. |
| **Colaboradores(as)** | Qualquer pessoa. Sugere documentos e indica erros. Não decide o que entra e não confere fichas. |

Um assistente de IA pode aplicar as cinco perguntas a uma lista de candidatos e entregar uma recomendação com o motivo. Ele só recomenda. Quem decide é o protocolo, aplicado pelo(a) maintainer. Cada decisão, aceita ou recusada, fica no [registro de triagem](../../docs/log-triagem.md).

## Verificação e selos

A conferência na fonte oficial é o centro do acervo. Cada ficha mostra o selo da fase em que está:

| Selo | Quando |
|---|---|
| **Rascunho** | A ficha foi criada e ainda não foi conferida. |
| **Parcial** | Parte dos dados foi confirmada, por exemplo, só em fonte secundária. |
| **Conferido** | Número, data, ementa, trechos e link foram conferidos na fonte oficial. |
| **Em revisão** | O documento oficial mudou, e a ficha está sendo conferida de novo. |

- Quem confere compara a ficha com o documento oficial, lado a lado. Fatos como número, data, órgão, ementa, trechos literais, link e situação atual precisam bater exatamente.
- O selo **Conferido** exige a conferência de dois(duas) curadores(as). A ficha registra só a data da conferência, sem nomes.
- **Apenas os Marcos passam pela conferência em dupla da curadoria.** Documentos de **Referência** recebem checagem leve na entrada pelo(a) maintainer (título, órgão, ano e link oficial) e não entram na fila de pendências dos curadores.
- Sempre que a informação não foi conferida, a ficha marca [NÃO VERIFICADO], [INFERÊNCIA] ou "conhecimento geral". Nada de número, data, link ou citação inventados.
- Quando as fontes divergem, a ficha registra a divergência em vez de escolher uma versão.

## Como escrever a ficha

- **Para quem:** professores, pesquisadores e gestores da educação, e o público em geral. Linguagem simples.
- **Separar o que o documento diz da leitura do GT.** O "Resumo" e os "Trechos do documento" trazem só o que está no documento, com a fonte. "O que significa na prática" traz a leitura do GT e não afirma nada que não esteja no resumo.
- O formato completo está no [modelo de ficha](../../docs/modelo-ficha-marco.md).
