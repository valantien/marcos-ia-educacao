# corpus/ — as fichas dos marcos

Esta pasta guarda uma ficha `.md` para cada documento do acervo. O nome do arquivo é o `id` da ficha.

| Pasta | O que tem |
|---|---|
| `br/` | marcos do Brasil: federal, estadual, municipal e `entidades/` (associações e instituições privadas, `esfera: entidade`; decisão 172) |
| `int/` | marcos de organismos internacionais e blocos |
| `fora-do-recorte/` | fichas que saíram do acervo, guardadas para registro (o script não lê esta pasta) |

Os caminhos e as regras de nome estão em [estrutura.md](../site/pages/estrutura.md).

**Modelos e validação.** Toda ficha de marco segue o [modelo de ficha de marco](../docs/modelo-ficha-marco.md) (v2); documentos de referência (`referencia: sim`) seguem o [modelo curto de referência](../docs/modelo-ficha-referencia.md) (v2, decisões 173 e 175). Os dados gerados em `site/data/corpus.json` são validados automaticamente contra [`docs/corpus.schema.json`](../docs/corpus.schema.json) (decisão 177). Não copie os modelos para cá.

**Selo de verificação** (campos `verificacao` e `verificacao_nota`). Na v2, `verificacao` recebe um dos quatro valores fixos: `rascunho`, `parcial`, `conferido` ou `em-revisao`, e a explicação livre vai em `verificacao_nota` (decisão 173). O selo `conferido` exige a data em `conferido_em`. Conferir só no PDF local não dá o selo verde (decisão 143). O que cada selo quer dizer está no [modelo de ficha](../docs/modelo-ficha-marco.md) e na [Curadoria](../site/pages/curadoria.md); a lista que os programas usam fica em [`scripts/selos.py`](../scripts/selos.py).

**Marco ou referência** (campo `referencia`). Com `referencia: sim`, a ficha é um documento de referência: não é marco, mas ajuda a entender os marcos (decisões 169 a 171) e segue o [modelo curto de referência](../docs/modelo-ficha-referencia.md). Os scripts contam marcos e referências em separado.

**Vigência** (campo `status`). Uma ficha com `status: revogado` ganha a etiqueta "Revogado" no site (decisão 149). Os outros valores estão no [modelo de ficha](../docs/modelo-ficha-marco.md).

**Depois de mexer numa ficha:** o maintainer roda `_atualizar-site.command`, na raiz do acervo, para refazer o índice e o site. Esse botão só existe no computador do maintainer e não vai ao GitHub.

As decisões citadas estão no [registro técnico](../docs/log-tecnico.md). O que aconteceu com cada marco (revogação, link oficial, mudança de selo) fica no [registro de curadoria](../docs/log-curadoria.md).
