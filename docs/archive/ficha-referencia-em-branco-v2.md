---
id: AAAA-tipo-numero-assunto
modelo: 2   # versão do modelo de ficha usada neste arquivo
esfera: federal   # internacional | federal | estadual | municipal | entidade
jurisdicao: "BR"
emissor: cgu
temas: []   # aparece na ficha e no site como "Palavras-chave", em formato #tag
correlato: nao
referencia: sim   # fixo como `sim` neste modelo (exclusivo para Documentos de referência; decisão 169). Para Marcos, usar `ficha-modelo-em-branco-v2.md`.
niveis: []   # opcional em referências (quando se aplicar a níveis específicos)
relacionados: []   # opcional: ids de marcos do acervo com os quais esta referência dialoga
titulo: ""
titulo_pt: ""     # só para documentos estrangeiros: tradução do título
idioma: pt-br     # idioma do documento oficial (padrão BCP 47, em minúsculas): pt-br, pt-pt, en, es, fr…
tipo: ""
orgao: ""
numero: ""
data: AAAA-MM-DD  # ou "AAAA-MM" / "AAAA" (entre aspas) quando o documento oficial não informar o dia ou o mês
ementa: ""
status: ""        # em-vigor | alterado | revogado | aguardando-homologacao | em-tramitacao | referencia-internacional
situacao: ""      # detalhe em texto, com datas e alcance
natureza: orientador   # valor fixo: vinculante | orientador | nao-vigente (nuances vão em `situacao`)
fonte: ""         # LINK OFICIAL PÚBLICO (órgão emissor, UNESDOC, OCDE…). Nunca caminho local.
fonte_copia: ""   # opcional: LINK PÚBLICO de backup (Wayback Machine, repositório institucional…). Nunca caminho local do computador.
id_externo: ""    # opcional: identificador permanente oficial, quando houver (DOI, ISBN, código UNESDOC, URN LexML…)
como_citar: ""    # opcional em referências: referência ABNT (NBR 6023), só com dados conferidos na fonte
capa: ""          # opcional em referências (normalmente vazio)
verificacao: rascunho   # valor fixo: rascunho | parcial | conferido | em-revisao
verificacao_nota: ""    # explicação livre do que foi conferido e onde (ou o que falta conferir)
conferido_em: ""  # AAAA-MM-DD da conferência na fonte, quando houver. SEM nome de pessoas na ficha.
registrado_em: AAAA-MM-DD
atualizado_em: AAAA-MM-DD
---

# Título

<!-- FICHA CURTA DE REFERÊNCIA — v2 (21/12/2026).
     Usa exatamente o mesmo cabeçalho de dados da ficha de Marco (`ficha-modelo-em-branco-v2.md`),
     mas com corpo curto (decisão 171): aviso de verificação, quadro curto com o motivo de ser referência e "Em resumo".
     Não leva mapa do documento, trechos literais, "No ensino / Na gestão / Na pesquisa" nem lista de conferência. -->

<!-- [OBRIGATÓRIA] Aviso de verificação -->
> [!WARNING]
> **Verificação: Rascunho / Parcial / Conferido / Em revisão.** O que foi conferido e onde. Remover este aviso só quando o selo for verde.

<!-- [OBRIGATÓRIA] Quadro curto de identificação -->
| | |
|---|---|
| **Tipo** | |
| **Órgão** | |
| **Data** | |
| **Natureza** | |
| **Referência** | Documento de referência: não é marco (motivo em uma frase, ligado à regra de Curadoria), mas ajuda a entender os marcos. |
| **Link** | [fonte oficial](...) |

<!-- [OBRIGATÓRIA] Resumo curto -->
> [!IMPORTANT]
> **Em resumo.** Uma a três frases simples explicando o que o documento traz e por que é útil como leitura de apoio.

<!-- [QUANDO FIZER SENTIDO] Observações — incluir apenas se houver alerta, dúvida de fonte ou vínculo específico a destacar.
## Observações

> [!CAUTION]
> Alertas e pendências, quando houver.
-->
