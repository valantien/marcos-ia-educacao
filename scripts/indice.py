"""Gera docs/log-indice.md, docs/log-pendencias.md e os dados do site (site/data/corpus.json e
site/data/corpus.csv) a partir do cabeçalho YAML de cada marco.

Uso: python3 scripts/indice.py  (rodar na raiz do acervo)
Os arquivos gerados não devem ser editados à mão.
"""
import csv, glob, json, os, re, sys, unicodedata
from collections import defaultdict
from datetime import date
import yaml

from selos import SELOS_CONHECIDOS, status_verificacao  # selos num lugar só (decisão 161)

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PASTAS_MARCOS = {"br", "int"}  # subpastas de corpus/ lidas pelo script
ESFERAS = ["internacional", "federal", "estadual", "municipal", "entidade"]
OBRIGATORIOS = ["id", "titulo", "tipo", "esfera", "jurisdicao", "emissor", "data",
                "ementa", "situacao", "natureza", "temas", "fonte", "verificacao"]


def alfabetica(texto):
    """Chave de ordem alfabética: ignora acentos e maiúsculas."""
    return "".join(c for c in unicodedata.normalize("NFD", str(texto)) if not unicodedata.combining(c)).casefold()


def e_referencia(m):
    """Ficha com `referencia: sim`: documento de referência, não é marco (decisão 169)."""
    return str(m.get("referencia", "")).lower() in ("sim", "true", "yes")


def ler(caminho):
    texto = open(caminho, encoding="utf-8").read()
    m = re.match(r"^---\n(.*?)\n---\n", texto, re.S)
    if not m:
        sys.exit(f"sem cabeçalho YAML: {caminho}")
    meta = yaml.safe_load(m.group(1))
    meta["_corpo"] = texto[m.end():]
    meta["_arquivo"] = os.path.relpath(caminho, RAIZ)
    faltam = [c for c in OBRIGATORIOS if c not in meta]
    if faltam:
        sys.exit(f"{caminho}: faltam campos {faltam}")
    if meta["id"] != os.path.basename(caminho)[:-3]:
        sys.exit(f"{caminho}: id diferente do nome do arquivo")
    return meta


def avisos_selo(meta):
    """Só avisa, não bloqueia (decisão 145): selo desconhecido no início de `verificacao`
    e selo Conferido sem `conferido_em`."""
    v = str(meta.get("verificacao") or "").strip()
    avisos = []
    if not v.lower().startswith(SELOS_CONHECIDOS):
        avisos.append(f'selo desconhecido no início de `verificacao`: "{v[:40]}"')
    if status_verificacao(v) == "conferido" and not meta.get("conferido_em"):
        avisos.append("selo Conferido sem a data em `conferido_em`")
    return avisos

def main():
    arquivos = [f for f in glob.glob(os.path.join(RAIZ, "corpus", "*", "**", "*.md"), recursive=True)
                if os.path.relpath(f, os.path.join(RAIZ, "corpus")).split(os.sep)[0] in PASTAS_MARCOS
                and not os.path.basename(f).startswith("_")]
    # do mais novo para o mais antigo; na mesma data, ordem alfabética do título (decisão 203)
    marcos = sorted((ler(f) for f in arquivos), key=lambda m: (alfabetica(m["titulo"]), m["id"]))
    marcos.sort(key=lambda m: str(m["data"]), reverse=True)
    ids = {m["id"] for m in marcos}
    for m in marcos:
        for r in m.get("relacionados") or []:
            if r not in ids:
                print(f"aviso: {m['id']} cita relacionado inexistente {r}")
    for m in marcos:
        for a in avisos_selo(m):
            print(f"aviso: {m['id']}: {a}")

    hoje = date.today().isoformat()
    L = ["# Índice do acervo", "", f"Gerado por `scripts/indice.py` em {hoje}. Não editar à mão.", "",
         f"Total: **{sum(not e_referencia(m) for m in marcos)}** marcos e **{sum(e_referencia(m) for m in marcos)}** documentos de referência.", "", "## Por esfera", ""]
    por_esfera = defaultdict(list)
    for m in marcos:
        por_esfera[m["esfera"]].append(m)
    for e in ESFERAS:
        if not por_esfera[e]:
            continue
        L += [f"### {e.capitalize()} ({len(por_esfera[e])})", "",
              "| Data | Documento | Jurisdição | Natureza |", "|---|---|---|---|"]
        for m in por_esfera[e]:
            L.append(f"| {m['data']} | [{m['titulo']}](../{m['_arquivo']}) | {m['jurisdicao']} | {m['natureza']} |")
        L.append("")
    L += ["## Por tema", ""]
    por_tema = defaultdict(list)
    for m in marcos:
        for t in m["temas"]:
            por_tema[t].append(m)
    for t in sorted(por_tema):
        links = ", ".join(f"[{m['id']}](../{m['_arquivo']})" for m in por_tema[t])
        L.append(f"- **{t}** ({len(por_tema[t])}): {links}")
    open(os.path.join(RAIZ, "docs", "log-indice.md"), "w", encoding="utf-8").write("\n".join(L) + "\n")

    P = ["# Pendências de verificação", "", f"Gerado por `scripts/indice.py` em {hoje}. Não editar à mão.", "",
         "Marcos cuja verificação não está completa. Conferir na fonte oficial antes de citar no Documento-Base. Documentos de referência não entram nesta fila: a conferência em dupla pela curadoria aplica-se apenas aos marcos (decisão 190).", ""]
    pend = [m for m in marcos if not e_referencia(m) and status_verificacao(m["verificacao"]) != "conferido"]
    for m in pend:
        det = f"{m['verificacao']}: {m['verificacao_nota']}" if m.get("verificacao_nota") else m["verificacao"]
        P.append(f"- [{m['titulo']}](../{m['_arquivo']}): {det}")
    open(os.path.join(RAIZ, "docs", "log-pendencias.md"), "w", encoding="utf-8").write("\n".join(P) + "\n")
    exportar(marcos, hoje)
    print(f"{sum(not e_referencia(m) for m in marcos)} marcos e {sum(e_referencia(m) for m in marcos)} referências, {len(pend)} marcos com pendência")


def grupo_natureza(n):
    n = str(n).lower()
    if n.startswith("vinculante"):
        return "vinculante"
    if n.startswith("não vigente") or n.startswith("nao vigente") or n.startswith("nao-vigente"):
        return "não vigente"
    return "orientador"


def secoes(corpo):
    """Separa o corpo do marco em {nome da seção: texto em Markdown}."""
    out, atual = {}, None
    for linha in corpo.splitlines():
        h = re.match(r"^## (.+)$", linha)
        if h:
            atual = h.group(1).strip().lower()
            out[atual] = []
        elif atual:
            out[atual].append(linha)
    limpo = {}
    for k, v in out.items():
        t = "\n".join(v).strip()
        # tira separador --- e comentário HTML no fim (ex.: aviso antes da lista de conferência)
        t = re.sub(r"(?:\n+---\s*)?(?:\n*<!--.*?-->\s*)+$", "", t, flags=re.S).strip()
        limpo[k] = t
    return limpo


def em_resumo(corpo):
    """Texto do quadro "Em resumo", usado pelas referências no lugar da seção Resumo (decisão 199)."""
    m = re.search(r"^> \*\*Em resumo\.\*\*([^\n]*(?:\n>[^\n]*)*)", corpo, re.M)
    return re.sub(r"\s*\n>\s*", " ", m.group(1)).strip() if m else ""


def validar_esquema(dados):
    """Valida corpus.json contra docs/corpus.schema.json usando só a biblioteca padrão (decisão 177)."""
    caminho = os.path.join(RAIZ, "docs", "corpus.schema.json")
    esquema = json.load(open(caminho, encoding="utf-8"))
    erros = []

    def checar(val, reg, loc):
        t = reg.get("type")
        if t == "object" and not isinstance(val, dict):
            return erros.append(f"{loc}: esperado objeto")
        if t == "array" and not isinstance(val, list):
            return erros.append(f"{loc}: esperado lista")
        if t == "string" and not isinstance(val, str):
            return erros.append(f"{loc}: esperado texto")
        if t == "boolean" and not isinstance(val, bool):
            return erros.append(f"{loc}: esperado booleano")
        if t == "integer" and (isinstance(val, bool) or not isinstance(val, int)):
            return erros.append(f"{loc}: esperado inteiro")
        if "enum" in reg and val not in reg["enum"]:
            erros.append(f'{loc}: valor "{val}" fora de {reg["enum"]}')
        if "minLength" in reg and isinstance(val, str) and len(val) < reg["minLength"]:
            erros.append(f"{loc}: texto vazio")
        if "minimum" in reg and isinstance(val, int) and val < reg["minimum"]:
            erros.append(f"{loc}: valor abaixo de {reg['minimum']}")
        if "pattern" in reg and isinstance(val, str) and not re.match(reg["pattern"], val):
            erros.append(f'{loc}: "{val}" não bate com o padrão {reg["pattern"]}')
        if isinstance(val, list):
            if "minItems" in reg and len(val) < reg["minItems"]:
                erros.append(f"{loc}: precisa de ao menos {reg['minItems']} item")
            if "items" in reg:
                for i, item in enumerate(val):
                    checar(item, reg["items"], f"{loc}[{i}]")
        if isinstance(val, dict):
            props = reg.get("properties", {})
            for req in reg.get("required", []):
                if req not in val:
                    erros.append(f"{loc}: falta o campo obrigatório {req}")
            if reg.get("additionalProperties") is False:
                for k in val:
                    if k not in props:
                        erros.append(f"{loc}: campo não previsto no esquema: {k}")
            for k, sub in props.items():
                if k in val:
                    checar(val[k], sub, f"{loc}.{k}")

    checar(dados, esquema, "corpus")
    if dados.get("total") != len(dados.get("marcos", [])):
        erros.append(f"corpus.total ({dados.get('total')}) diferente da quantidade em marcos ({len(dados.get('marcos', []))})")
    if erros:
        sys.exit("ERRO de validação (docs/corpus.schema.json):\n  - " + "\n  - ".join(erros))


def exportar(marcos, hoje):
    """Gera site/data/corpus.json (usado pelo site e para baixar) e site/data/corpus.csv."""
    pasta = os.path.join(RAIZ, "site", "data")
    os.makedirs(pasta, exist_ok=True)
    campos = ["id", "modelo", "titulo", "idioma", "tipo", "esfera", "jurisdicao", "emissor", "orgao", "numero",
              "data", "ano", "ementa", "situacao", "status", "natureza", "natureza_grupo", "correlato", "referencia",
              "temas", "relacionados", "fonte", "id_externo", "verificacao", "verificacao_nota", "status_verificacao",
              "registrado_em", "arquivo"]
    linhas = []
    for m in marcos:
        s = secoes(m["_corpo"])
        d = {
            "id": m["id"], "modelo": str(m.get("modelo") or ""), "titulo": m["titulo"], "idioma": str(m.get("idioma") or ""),
            "tipo": m["tipo"], "esfera": m["esfera"],
            "jurisdicao": m["jurisdicao"], "emissor": m["emissor"], "orgao": m.get("orgao", ""),
            "numero": str(m.get("numero", "")), "data": str(m["data"]), "ano": str(m["data"])[:4],
            "ementa": m["ementa"], "situacao": m["situacao"], "status": str(m.get("status") or ""), "natureza": m["natureza"],
            "natureza_grupo": grupo_natureza(m["natureza"]),
            "correlato": str(m.get("correlato", "")).lower() in ("sim", "true", "yes"),
            "referencia": e_referencia(m),
            "temas": list(m["temas"]),
            "relacionados": list(m.get("relacionados") or []), "fonte": m["fonte"],
            "id_externo": str(m.get("id_externo") or ""),
            "verificacao": m["verificacao"], "verificacao_nota": str(m.get("verificacao_nota") or ""),
            "status_verificacao": status_verificacao(m["verificacao"]),
            "registrado_em": str(m.get("registrado_em", "")), "arquivo": m["_arquivo"],
            "resumo": s.get("resumo") or em_resumo(m["_corpo"]), "na_pratica": s.get("o que significa na prática", ""),
            "nota_gt": s.get("nota do gt", ""),
            "observacoes": s.get("observações", s.get("observacoes", "")),
        }
        linhas.append(d)
    saida = {"$schema": "../../docs/corpus.schema.json", "gerado_em": hoje, "total": len(linhas), "marcos": linhas}
    validar_esquema(saida)
    with open(os.path.join(pasta, "corpus.json"), "w", encoding="utf-8") as f:
        json.dump(saida, f, ensure_ascii=False, indent=1)
    with open(os.path.join(pasta, "corpus.csv"), "w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=campos, extrasaction="ignore")
        w.writeheader()
        for d in linhas:
            w.writerow({
                **d,
                "correlato": "sim" if d["correlato"] else "nao",
                "referencia": "sim" if d["referencia"] else "nao",
                "temas": "; ".join(d["temas"]),
                "relacionados": "; ".join(d["relacionados"]),
            })

if __name__ == "__main__":
    main()
