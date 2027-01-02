# site/autoavaliacao/: autoavaliação de competências em IA (professores)

Subprojeto do site: a pessoa responde a 15 afirmações sobre a própria prática e vê o resultado na hora. Tudo é escrito à mão; os scripts do acervo só carimbam a data do rodapé.

| Arquivo | O que guarda |
|---|---|
| `index.html` | a página, a abertura e a fonte |
| `autoavaliacao.js` | dimensões, competências, afirmações, trechos com página, contas e telas |
| `autoavaliacao.css` | visual, com as cores de `../assets/paginas.css`, e a folha de impressão |
| `capa-unesco.jpg` | capa do documento (fora da licença aberta, ver `LICENSE.md`) |
| `capa-compartilhar.jpg` | imagem que aparece ao compartilhar o link (decisão 276); se a chamada mudar, refazer |
| `LICENSE.md` | licenças, fonte e o que é adaptação |

- **Versão para estudantes:** fica em `../autoavaliacao-estudantes/` e usa o `autoavaliacao.css` desta pasta. Mudança no visual vale para as duas: conferir ambas, também na impressão.
- **Mudou o CSS, mude o número:** as duas autoavaliações chamam `autoavaliacao.css?v=277`. A cada mudança no visual, trocar o número nas duas páginas (o da decisão) para o navegador de quem já visitou não misturar página nova com visual antigo.
- **Fonte única:** UNESCO, *Marco referencial de competências em IA para professores* (2025), tradução oficial de *AI competency framework for teachers* (2024). A tela e o relatório citam as duas edições: a de 2025 dá os trechos e as páginas; a de 2024 mostra quando o texto foi publicado pela primeira vez (decisão 268). Trecho entre aspas é literal e leva a página. Ao mudar um trecho, conferir no PDF.
- **Afirmações coladas ao trecho** (decisão 265): cada uma diz, em linguagem de professor, o que o trecho pede. Não acrescentar prática que o trecho não traz. `[...]` marca corte no trecho.
- **O que é nosso e a página diz que é:** as afirmações, a escala de respostas, os pontos e as faixas (34 e 67).
- **Numeração:** dimensões de 1 a 5, na ordem da Tabela 1 (p. 23); afirmações de 1 a 15.
- **Nada sai do navegador:** não incluir envio de dados, cadastro, contador de visitas nem biblioteca de fora. A página bloqueia envios pela regra `connect-src 'none'`.
- **Leituras sugeridas:** listas `FICHAS` e `LEITURAS` em `autoavaliacao.js`. Se uma ficha mudar de id ou sair do acervo, atualizar ali.
- **Relatório em PDF:** é o destaque do resultado (decisão 257). O botão abre a impressão do navegador, e a miniatura da folha é desenhada pela função `folha`, com as respostas da pessoa.
- **Impressão:** uma folha A4 em preto e branco. Depois de mudar textos, conferir se continua em uma página.
