# site/gerador/: o gerador de declaração de uso de IA

Subprojeto do site: a pessoa responde a algumas perguntas e recebe a declaração de uso de IA para o seu trabalho. Tudo é escrito à mão; os scripts do acervo não geram nada aqui.

| Arquivo | O que guarda |
|---|---|
| `index.html` | a página e as perguntas |
| `gerador.js` | listas, frases, artigos citados e a montagem do texto |
| `gerador.css` | visual, com as cores de `../assets/paginas.css` |
| `LICENSE.md` | crédito ao autor do original, licenças e o que mudou |

- **Nada sai do navegador:** não incluir envio de dados, contador de visitas nem biblioteca de fora. A página bloqueia envios pela regra `connect-src 'none'`.
- **Confirmações sempre desmarcadas** ao abrir.
- **Norma nova ou alterada:** conferir o texto oficial, mudar as listas no começo de `gerador.js` e a data de conferência no fim de `index.html`.
- **Antes de listar normas:** procurar no acervo inteiro as fichas com a palavra-chave `declaracao-ia`, para nenhuma ficar de fora.
- **A vigiar:** o modelo oficial de declaração que a CAPES vai publicar (Portaria nº 494/2026, arts. 32 e 39).
