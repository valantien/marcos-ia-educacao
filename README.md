# Marcos regulatórios de IA na educação

Acervo curado de normas, pareceres, orientações e referenciais oficiais sobre **inteligência artificial na educação**: Brasil (federal, estadual e municipal) e organismos internacionais.

**Um projeto coletivo dos professores do GT Formação de Professores em IA (TEIA 3, CBAE/UFRJ).** A curadoria é humana: cada marco é selecionado, lido, resumido e conferido por professores antes de receber o selo de conferido. Ferramentas automáticas só ajudam a encontrar documentos e a avisar mudanças. É nisso que está o valor deste acervo.

Cada documento é uma ficha em Markdown, com cabeçalho de dados, resumo, trechos literais, o que significa na prática (na sala de aula e na gestão), referência ABNT e link para a fonte oficial. O formato se inspira no repositório [ctresb/leis](https://github.com/ctresb/leis).

> [!WARNING]
> Acervo em construção. Fichas que ainda não foram conferidas na fonte oficial trazem um aviso e o selo correspondente.

## Por onde começar

- **[Índice](docs/log-indice.md):** todos os marcos, por esfera e por tema.
- **[Pendências](docs/log-pendencias.md):** o que ainda falta conferir na fonte.
- **[Triagem](docs/log-triagem.md):** documentos avaliados, aceitos ou recusados, e por quê.
- **[Curadoria](docs/log-curadoria.md):** o que aconteceu com cada marco (revogações, links oficiais, mudanças de selo).

## Documentação

| Documento | O que explica |
|---|---|
| [estrutura.md](site/pages/estrutura.md) | pastas, caminhos e regras de nome (no site, abaixo da árvore em Estrutura de pastas) |
| [curadoria.md](site/pages/curadoria.md) | o que entra, o que fica fora, as cinco fases (captura, ingestão, conferência, publicação, vigilância), verificação e selos |
| [como-contribuir.md](site/pages/como-contribuir.md) | como sugerir, conferir ou fichar um documento |
| [modelo-ficha-marco.md](docs/modelo-ficha-marco.md) | o modelo oficial de ficha para marcos (v2) |
| [modelo-ficha-referencia.md](docs/modelo-ficha-referencia.md) | o modelo oficial de ficha curta para documentos de referência (v2) |
| [corpus.schema.json](docs/corpus.schema.json) | o esquema formal (JSON Schema) que valida `site/data/corpus.json` |
| [roadmap.md](docs/roadmap.md) | decisões conceituais, princípios de ciência aberta e próximas etapas do projeto |
| [mapa-tipos.md](docs/mapa-tipos.md) | os tipos de documento aceitos |
| [log-tecnico.md](docs/log-tecnico.md) | o registro técnico: decisões numeradas sobre site, scripts, pastas e regras |
| [log-curadoria.md](docs/log-curadoria.md) | o registro dos fatos sobre os marcos (revogações, links, selos) |

## Documento-base do projeto

O [Documento-base](https://doi.org/10.5281/zenodo.25697666) explica por que o acervo existe, em que ideias ele se apoia e como a curadoria funciona. É de autoria do Prof. Me. Krysamon Cavalcante e foi revisado pelo GT. A versão 3.3 (dezembro de 2026) está no Zenodo, em PDF e com acesso aberto: [10.5281/zenodo.25697666](https://doi.org/10.5281/zenodo.25697666).

## Organização

```
corpus/   fichas dos marcos (br/, int/ e fora-do-recorte/)
docs/     documentação
scripts/  indice.py (índice, pendências e dados), site.py (monta o site) e selos.py (lista dos selos)
site/     o site público (em construção; abra site/index.html para ver)
```

## Licença

O conteúdo escrito pelo GT (fichas, textos do site, glossário) está sob a licença [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.pt-br): pode ser reusado citando o acervo, sem uso comercial. Os documentos oficiais em si não são do GT. O código do site é de Krysamon Cavalcante, sob a licença MIT, com partes do mapa vindas do [Second Brain OS](https://github.com/undefined-ui/second-brain-os) (ver [LICENSE.md](LICENSE.md)).
