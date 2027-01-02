# site/autoavaliacao-estudantes/: autoavaliação de competências em IA (estudantes)

Subprojeto do site: o estudante do ensino médio ou superior responde a 12 afirmações sobre o próprio uso de IA e vê o resultado na hora. Tudo é escrito à mão; os scripts do acervo só carimbam a data do rodapé.

| Arquivo | O que guarda |
|---|---|
| `index.html` | a página, a abertura e a fonte |
| `autoavaliacao.js` | dimensões, competências, afirmações, trechos com página, contas e telas |
| `capa-unesco.jpg` | capa do documento (fora da licença aberta, ver `LICENSE.md`) |
| `capa-compartilhar.jpg` | imagem que aparece ao compartilhar o link (decisão 277); se a chamada mudar, refazer |
| `LICENSE.md` | licenças, fonte e o que é adaptação |

- **Visual:** é o de `../autoavaliacao/autoavaliacao.css`, também na impressão. Mudança lá vale para as duas versões.
- **Fonte única:** UNESCO, *Marco referencial de competências em IA para estudantes* (2025), tradução oficial de *AI competency framework for students* (2024). A tela e o relatório citam as duas edições: a de 2025 dá os trechos e as páginas; a de 2024 mostra quando o texto foi publicado pela primeira vez (decisão 268). Trecho entre aspas é literal e leva a página. Ao mudar um trecho, conferir no PDF.
- **Afirmações coladas ao trecho:** cada uma diz, em linguagem de estudante, o que o trecho pede. Não acrescentar prática que o trecho não traz.
- **O que é nosso e a página diz que é:** as afirmações, a escala de respostas, os pontos e as faixas (34 e 67).
- **Numeração e nomes:** dimensões de 1 a 4 e nomes das competências, como na Tabela 1 (p. 19); afirmações de 1 a 12.
- **Nível Criar:** a tela avisa que não é exigido de todos os estudantes (p. 21). Manter o aviso.
- **Nada sai do navegador:** há menores de idade no público. Não incluir envio de dados, cadastro, contador de visitas nem biblioteca de fora. A página bloqueia envios pela regra `connect-src 'none'`.
- **Leituras sugeridas:** listas `FICHAS` e `LEITURAS` em `autoavaliacao.js`. Se uma ficha mudar de id ou sair do acervo, atualizar ali.
- **Relatório em PDF:** uma folha A4 em preto e branco. Depois de mudar textos, conferir se continua em uma página.
