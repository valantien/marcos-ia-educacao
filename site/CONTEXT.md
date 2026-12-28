# site/ — o site público do acervo

Esta pasta é o site publicado no GitHub Pages. Parte dela é escrita à mão; parte é gerada pelos scripts a partir das fichas. **Arquivo gerado não se edita à mão:** mude a ficha ou a página e rode o botão de atualizar.

| Escrito à mão | Gerado (não editar) |
|---|---|
| `index.html`, `acervo.html`, `estrutura.html`, `glossario.html`, `404.html` | `assets/dados.js`, por `scripts/site.py` |
| `pages/*.md` (textos das páginas) | `data/acervo-completo.md` e `llms.txt`, por `scripts/site.py` |
| `assets/*.css` e `assets/*.js` (menos `dados.js`) | `data/corpus.json` (validado contra `docs/corpus.schema.json`, decisão 177) e `data/corpus.csv`, por `scripts/indice.py` |
| `assets/diagrams/`, `assets/logos/`, `assets/covers/` | |
| `gerador/` (gerador de declaração de uso de IA; guia em [gerador/CONTEXT.md](gerador/CONTEXT.md)) | |
| `autoavaliacao/` (autoavaliação de competências em IA para professores; guia em [autoavaliacao/CONTEXT.md](autoavaliacao/CONTEXT.md)) | |
| `autoavaliacao-estudantes/` (a mesma ferramenta para estudantes; guia em [autoavaliacao-estudantes/CONTEXT.md](autoavaliacao-estudantes/CONTEXT.md)) | |
| `vendor/` (bibliotecas de terceiros; receita em [vendor/README.md](vendor/README.md)) | |

Onde estão as regras (não copie para cá):

- Pastas, nomes e lista dos arquivos gerados: [estrutura.md](pages/estrutura.md).
- Como rodar os scripts, menu das páginas e site sem internet: [AGENTS.md](../AGENTS.md).
- Cores, letras, ícones e componentes: [design-system.md](../docs/design-system.md).
- O que entra no acervo e o que significa cada selo: [Curadoria](pages/curadoria.md).

**Depois de mexer numa ficha ou numa página:** o maintainer roda `_atualizar-site.command`, na raiz do acervo. Ele refaz o índice e o site e roda o alarme, que diz "Site em dia" ou avisa o que falta. O botão e o alarme só existem no computador do maintainer e não vão ao GitHub.

As decisões citadas no acervo estão no [registro técnico](../docs/log-tecnico.md).
