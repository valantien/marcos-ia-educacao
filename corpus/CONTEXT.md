# corpus/ — as fichas dos marcos

Esta pasta guarda uma ficha `.md` para cada documento do acervo. O nome do arquivo é o `id` da ficha.

| Pasta | O que tem |
|---|---|
| `br/` | marcos do Brasil: federal, estadual e municipal |
| `int/` | marcos de organismos internacionais e blocos |
| `fora-do-recorte/` | fichas que saíram do acervo, guardadas para registro (o script não lê esta pasta) |

Os caminhos e as regras de nome estão em [estrutura.md](../site/pages/estrutura.md).

**Modelo.** Toda ficha segue o [modelo de ficha](../docs/modelo-ficha.md). Não copie o modelo para cá.

**Selo de verificação** (campo `verificacao`). O valor começa com um destes selos: `nao-conferido`, `rascunho`, `parcial`, `conferido` ou `em-revisao`. O selo `conferido` exige a data em `conferido_em`. Conferir só no PDF local não dá o selo verde (decisão 143). O que cada selo quer dizer está no [modelo de ficha](../docs/modelo-ficha.md) e na [Curadoria](../site/pages/curadoria.md); a lista que os programas usam fica em [`scripts/selos.py`](../scripts/selos.py).

**Vigência** (campo `status`). Uma ficha com `status: revogado` ganha a etiqueta "Revogado" no site (decisão 149). Os outros valores estão no [modelo de ficha](../docs/modelo-ficha.md).

**Depois de mexer numa ficha:** o maintainer roda `_atualizar-site.command`, na raiz do acervo, para refazer o índice e o site. Esse botão só existe no Mac do maintainer e não vai ao GitHub.

As decisões citadas estão no [registro técnico](../docs/log-tecnico.md). O que aconteceu com cada marco (revogação, link oficial, mudança de selo) fica no [registro de curadoria](../docs/log-curadoria.md).
