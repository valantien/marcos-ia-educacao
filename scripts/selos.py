"""Os selos de verificação, num lugar só (decisão 161).

Lido por scripts/indice.py, scripts/site.py e pelo alarme do maintainer (_maintainer/checar-site.py).
Só biblioteca padrão: o alarme roda sem PyYAML. O que cada selo quer dizer está em
docs/modelo-ficha-marco.md e site/pages/curadoria.md; aqui ficam só os nomes que os programas usam.
Selo novo: acrescentar aqui (nas três listas) e no modelo de ficha.
"""

# Começos aceitos no campo `verificacao` da ficha. Outro começo gera aviso (decisão 145).
SELOS_CONHECIDOS = ("nao-conferido", "rascunho", "parcial", "conferido", "em-revisao", "em revisão")

# Situação calculada (status_verificacao) -> selo mostrado no site.
SELO_DO_SITE = {"conferido": "conferido", "parcial": "parcial", "nao-conferido": "rascunho", "em-revisao": "em-revisao"}

# Selo do site -> nome por extenso (acervo-completo.md).
NOME_DO_SELO = {"conferido": "Conferido", "parcial": "Parcial", "rascunho": "Rascunho", "em-revisao": "Em revisão"}


def status_verificacao(v: object) -> str:
    """Lê o começo do campo `verificacao`: conferido | parcial | em-revisao | nao-conferido."""
    v = str(v)
    if v.startswith("conferido"):
        return "conferido"
    if v.startswith("parcial"):
        return "parcial"
    if v.startswith("em-revisao") or v.startswith("em revisão"):
        return "em-revisao"
    return "nao-conferido"
