---
id: AAAA-tipo-numero-assunto
modelo: 2   # versão do modelo de ficha usada neste arquivo
esfera: federal   # internacional | federal | estadual | municipal | entidade
jurisdicao: "BR"
emissor: cne
temas: []   # aparece na ficha e no site como "Palavras-chave", em formato #tag (maintainer, 05/11/2026)
correlato: nao   # sim = documento correlato (proteção de dados pessoais, educação digital, ensino de computação, formação de professores, integridade acadêmica e científica): fica no acervo mesmo sem tratar de IA; o site mostra a etiqueta "Documento correlato"
referencia: nao   # fixo como `nao` neste modelo (exclusivo para Marcos). Para documentos de referência (`referencia: sim`), usar `docs/modelo-ficha-referencia.md`.
niveis: []   # educacao-infantil, fundamental-anos-iniciais, fundamental-anos-finais, medio, eja, educacao-profissional, superior, pos-graduacao, todos
relacionados: []
titulo: ""
titulo_pt: ""     # só para documentos estrangeiros: tradução do título
idioma: pt-br     # idioma do documento oficial (padrão BCP 47, em minúsculas): pt-br, pt-pt, en, es, fr…
tipo: ""
orgao: ""
numero: ""
data: AAAA-MM-DD  # ou "AAAA-MM" / "AAAA" (entre aspas) quando o documento oficial não informar o dia ou o mês
ementa: ""
status: ""        # em-vigor | alterado | revogado | aguardando-homologacao | em-tramitacao | referencia-internacional
situacao: ""      # detalhe em texto, com datas e nuances de vigência ou alcance
natureza: ""      # valor fixo: vinculante | orientador | nao-vigente (nuances vão em `situacao`)
fonte: ""         # LINK OFICIAL PÚBLICO (D.O., Planalto, gov.br, UNESDOC…). Nunca caminho local.
fonte_copia: ""   # opcional: LINK PÚBLICO de backup (Wayback Machine, repositório institucional…). Nunca caminho local do computador.
id_externo: ""    # opcional: identificador permanente oficial, quando houver (DOI, ISBN, código UNESDOC, URN LexML…)
como_citar: ""   # referência ABNT pronta para copiar (NBR 6023); só preencher com dados conferidos na fonte
capa: ""         # site/assets/covers/<id>.png — 1ª página do documento, capturada da fonte oficial. Só depois do selo verde.
verificacao: rascunho   # valor fixo: rascunho | parcial | conferido | em-revisao (selos no site: Rascunho vermelho · Parcial amarelo · Conferido verde · Em revisão laranja; em-revisao = a vigilância mensal detectou mudança no documento oficial; volta para conferência). Selo verde (conferido) exige conferência de dois(duas) curadores(as).
verificacao_nota: ""    # explicação livre do que foi conferido e onde (ou o que falta conferir)
conferido_em: ""  # AAAA-MM-DD da conferência na fonte. SEM nome de pessoas na ficha (maintainer, 05/11/2026)
registrado_em: AAAA-MM-DD
atualizado_em: AAAA-MM-DD   # última revisão da ficha (status, situação, texto)
---

# Título

<!-- MODELO OFICIAL DE FICHA PARA MARCOS — v2 (oficializado em 21/12/2026; decisão 173).
     Para documentos de referência (`referencia: sim`), usar `docs/modelo-ficha-referencia.md`.
     Formato visual: callouts (GitHub e Obsidian) e diagramas Mermaid.
     Callouts: [!WARNING] verificação · [!NOTE] ementa e citação · [!IMPORTANT] em resumo
     · [!TIP] ensino, gestão e pesquisa · [!CAUTION] alertas. -->

<!-- CAPA: só depois do selo verde. Caminho relativo da ficha até site/assets/covers/ (ex.: ../../../../../site/assets/covers/<id>.png); o script confere -->
<img src="../../../../../site/assets/covers/AAAA-tipo-numero-assunto.png" alt="Capa do documento: título completo do marco" width="220" align="right">

<!-- [OBRIGATÓRIA] Aviso de verificação -->
> [!WARNING]
> **Verificação: Rascunho / Parcial / Conferido / Em revisão.** O que foi conferido e onde. Remover este aviso só quando o selo for verde. Se for Em revisão: "O documento oficial mudou. Esta ficha está sendo conferida de novo."

<!-- [OBRIGATÓRIA] Quadro de identificação -->
| | |
|---|---|
| **Tipo** | |
| **Órgão** | |
| **ID** | |
| **Esfera** | |
| **Natureza** | |
| **Situação** | |
| **Nível de ensino** | |
| **Palavras-chave** | #tag1 #tag2 (as mesmas do campo `temas`, sem acento, com hífen) |
| **Correlato** | Só quando `correlato: sim`: "Documento correlato: não trata diretamente de IA, mas é base para o uso de IA na escola (motivo em uma frase)." |
| **Link** | [link](...) |

<!-- [OBRIGATÓRIA] Ementa oficial -->
> [!NOTE]
> **Ementa oficial:** texto da ementa.

## Mapa do documento

<!-- [OPCIONAL] Só para documentos com estrutura para mostrar (referenciais, guias, diretrizes); norma curta não precisa. Se não houver mapa, apagar a seção.
     Pode entrar desde o Rascunho, feito com o original aberto; é interpretação: revisar na curadoria (decisão 267).
     Mostra como a obra se organiza, sem repetir o Resumo. Usar os termos do documento, com no máximo três níveis: raiz, ramos e folhas.
     Folha com rótulo: "Rótulo: texto". O site desenha o mapa a partir deste bloco.
     Logo abaixo, uma frase que diz o que o mapa cobre, com as páginas, e o que ficou de fora ou foi resumido por nós. -->

```mermaid
mindmap
  root((Nome curto do marco))
    Eixo 1
      Ponto
    Eixo 2
      Ponto
```

## Resumo

<!-- [OBRIGATÓRIA] -->
- Ponto do documento (fonte).

## Trechos do documento

<!-- [OBRIGATÓRIA] Texto LITERAL dos dispositivos mais importantes sobre IA, copiado da fonte oficial, indicando artigo, item ou página. Sem paráfrase. -->
> **Art. Xº (ou seção, p. Y):** texto exato do documento.

## O que significa na prática

<!-- [OBRIGATÓRIA] -->
> [!IMPORTANT]
> **Em resumo:** uma ou duas frases simples.

<!-- [QUANDO FIZER SENTIDO] -->
> [!TIP]
> **No ensino:** decisões didáticas e pedagógicas.

<!-- [QUANDO FIZER SENTIDO] -->
> [!TIP]
> **Na gestão:** decisões de direção, coordenação e secretarias.

<!-- [QUANDO FIZER SENTIDO] -->
> [!TIP]
> **Na pesquisa:** decisões em pesquisa, pós-graduação e publicação científica.

## Como citar

<!-- [OBRIGATÓRIA] -->
> [!NOTE]
> Referência ABNT (igual ao campo `como_citar`).

## Marcos relacionados

<!-- [QUANDO FIZER SENTIDO] Lista simples de links, igual ao campo `relacionados`. Sem diagrama: o grafo do site já mostra as ligações (decisão 267). -->
- [Título do marco relacionado](caminho/da/ficha.md)

## Observações

<!-- [QUANDO FIZER SENTIDO] Alertas, pendências, justificativa de exceções (ex.: PUCPR, Andifes, ANPAD) e, quando houver, a leitura do GT (antiga "Nota do GT"). -->
> [!CAUTION]
> Alertas e pendências, quando houver.

---

<!-- [ATÉ O SELO VERDE] Visível apenas no arquivo da ficha (o site público e o arquivo único para IAs ocultam esta seção). Remover quando a ficha receber o selo Conferido (dois curadores). -->
## Conferência do(a) curador(a)

Antes de dar o OK na conferência, verificar na fonte oficial:

- [ ] O link abre e leva ao documento oficial (não a uma cópia).
- [ ] Número, data e órgão batem com o documento.
- [ ] A ementa está igual à oficial, palavra por palavra.
- [ ] Os trechos citados estão literais e com o número certo do artigo ou item.
- [ ] O resumo e o "Em resumo" não dizem nada que o documento não diz.
- [ ] A situação (em vigor, revogado etc.) está atualizada.
- [ ] A referência ABNT confere com os dados do documento.
