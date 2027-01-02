/* Autoavaliação de competências em IA. Tudo acontece no navegador: nada é enviado nem guardado.
   Conteúdo (perguntas, trechos e páginas) no começo; telas e contas depois. */
(() => {
'use strict';

// ---------------------------------------------------------------- conteúdo
// Fonte dos trechos e das páginas: UNESCO. Marco referencial de competências em IA para professores, 2025 (tradução oficial).
const NIVEIS = [
  ['Adquirir', 'Nível básico, esperado de todos os professores.', 30],
  ['Aprofundar', 'Domínio do uso de IA, com análise crítica e ética.', 36],
  ['Criar', 'Uso inovador da IA, como especialista e agente de mudança.', 42],
];
const RESPOSTAS = ['Nunca', 'Raramente', 'Às vezes', 'Quase sempre', 'Sempre'];
// cada competência: [nome no documento, página, pergunta, trecho literal, explicação de um termo (só quando precisa)]
const DIMENSOES = [
  { nome: 'Mentalidade centrada no ser humano', curto: 'Ser humano', linhas: ['Mentalidade centrada', 'no ser humano'], c: [
    ['Autonomia humana', 30, 'Ao avaliar e usar ferramentas de IA, você considera que elas são lideradas por humanos e que as decisões de seus criadores têm um impacto profundo na autonomia e nos direitos humanos?',
      'Os professores têm a compreensão crítica de que a IA é liderada por humanos e que as decisões corporativas e individuais dos criadores de IA têm um impacto profundo na autonomia e nos direitos humanos, e estão cientes da importância da autonomia humana ao avaliar e usar ferramentas de IA.'],
    ['Responsabilidade humana', 36, 'Ao usar IA, você mantém a responsabilidade e a determinação humanas, avaliando criticamente as capacidades da IA e sem deixar que ela substitua os humanos em decisões de alto risco na educação?',
      'Os professores podem demonstrar uma compreensão aprofundada da responsabilidade e da determinação humanas na implementação e no uso adequados da IA, bem como uma capacidade crítica de avaliar as capacidades da IA em facilitar os ciclos de decisão entre humano-IA e afirmações exageradas sobre o uso de IA para substituir os humanos na tomada de decisões de alto risco na educação.'],
    ['Responsabilidade social', 43, 'Você avalia de forma crítica as implicações da IA para a sociedade e contribui ativamente para que o uso dela promova o bem-estar humano, a inclusão e a justiça social?',
      'Os professores são capazes de participar ativamente e contribuir para a construção de sociedades inclusivas de IA, guiadas por uma compreensão crítica das implicações da IA para as normas sociais, promovendo o design e o uso de IA para o aprimoramento do bem-estar humano, da inclusão e da justiça social. [...] Avaliar de forma crítica e refletir sobre as implicações da IA para a sociedade em geral [...]'],
  ] },
  { nome: 'Ética da IA', curto: 'Ética', linhas: ['Ética da IA'], c: [
    ['Princípios éticos', 31, 'Ao usar IA, você aplica os princípios éticos de proteção dos direitos humanos, autonomia humana, diversidade linguística e cultural, inclusão e sustentabilidade ambiental?',
      'Os professores têm uma compreensão básica das questões éticas em torno da IA e dos princípios necessários para interações éticas humano-IA, incluindo proteção dos direitos humanos, autonomia humana, promoção da diversidade linguística e cultural, inclusão e sustentabilidade ambiental.'],
    ['Uso seguro e responsável', '37 e 38', 'Antes de enviar um material a uma ferramenta de IA, você retira os dados pessoais, seus e dos estudantes?',
      'Espera-se que os professores sejam capazes de internalizar regras éticas essenciais para o uso seguro e responsável da IA, incluindo o respeito à privacidade de dados, direitos de propriedade intelectual e outras estruturas jurídicas; e também, com frequência, incorporar essas perspectivas éticas em avaliações e usos de ferramentas de IA, de dados e de conteúdo gerado por IA na educação. [...] evitando a divulgação de dados pessoais detalhados para gerar resultados de IA [...] Implementar medidas para que os professores salvaguardem a privacidade de seus próprios dados e dos de seus estudantes [...]',
      'Dado pessoal é toda informação ligada a alguém que pode ser identificado (<a href="../index.html#/read/2018-lei-13709-lgpd" target="_blank" rel="noopener">LGPD</a>, art. 5º, I). Por exemplo: nome, CPF, matrícula, e-mail, foto, voz, nota ou laudo de um estudante. Tirar só o nome pode não bastar, se o resto do texto ainda mostrar quem é a pessoa.'],
    ['Criação conjunta de regras éticas', 44, 'Você defende a “ética de IA” com argumentos críticos, liderando discussões e ações sobre preocupações éticas, socioculturais e ambientais e contribuindo para a criação conjunta de regras éticas para as práticas de IA na educação?',
      'Os professores são capazes de defender a “ética de IA” por meio de argumentos críticos, liderando discussões e ações que abordam preocupações éticas, socioculturais e ambientais no design e no uso de IA, contribuindo para a criação conjunta de regras éticas para as práticas de IA na educação.'],
  ] },
  { nome: 'Fundamentos e aplicações de IA', curto: 'Fundamentos', linhas: ['Fundamentos e', 'aplicações de IA'], c: [
    ['Técnicas e aplicações básicas de IA', 32, 'Você aplica seu conhecimento conceitual básico sobre IA (definição, treinamento dos modelos, dados, algoritmos e principais categorias de tecnologias) para examinar se uma ferramenta é adequada à educação?',
      'Espera-se que os professores adquiram conhecimento conceitual básico sobre IA, incluindo: a definição de IA, conhecimento básico sobre como os modelos de IA são treinados e sobre dados e algoritmos; principais categorias de tecnologias de IA e exemplos de cada uma. Espera-se ainda que os professores desenvolvam a capacidade de examinar a adequação de ferramentas específicas de IA para a educação e operar ferramentas de IA validadas.'],
    ['Habilidades de aplicação', '38 e 39', 'Você opera com habilidade as ferramentas de IA adotadas no seu ambiente educacional, aplicando princípios éticos e o que sabe sobre dados, algoritmos e as vantagens e limitações de cada categoria de tecnologia?',
      'Espera-se que os professores sejam capazes de operar com eficiência as ferramentas de IA adotadas em ambientes educacionais; aprofundar seu conhecimento de várias categorias de tecnologias de IA e suas habilidades práticas em relação a dados e algoritmos que sejam apropriados para ensinar responsabilidades e competências básicas, ao mesmo tempo que infundem princípios éticos relevantes na prática. [...] Com base em uma compreensão aprofundada das vantagens e limitações de diferentes categorias de tecnologias de IA, operar habilmente ferramentas de IA amplamente utilizadas.'],
    ['Criar com IA', 45, 'Você aplica seu conhecimento conceitual e suas habilidades operacionais para personalizar ou modificar ferramentas de IA, visando criar ambientes de aprendizagem inclusivos e enfrentar desafios mais amplos do seu contexto educacional?',
      'Os professores são capazes de personalizar ou modificar ferramentas de IA de maneira proficiente, aplicando conhecimento conceitual aprimorado e habilidades operacionais para criar ambientes de aprendizagem inclusivos assistidos por IA e enfrentar desafios mais amplos em contextos educacionais.'],
  ] },
  { nome: 'Pedagogia de IA', curto: 'Pedagogia', linhas: ['Pedagogia de IA'], c: [
    ['Ensino assistido por IA', 33, 'Você identifica e aproveita os benefícios pedagógicos das ferramentas de IA para facilitar o planejamento de aulas, o ensino e a avaliação na sua disciplina, ao mesmo tempo que mitiga os riscos?',
      'Espera-se que os professores sejam capazes de identificar e aproveitar os benefícios pedagógicos das ferramentas de IA para facilitar o planejamento de aulas de disciplinas específicas, o ensino e a avaliação, ao mesmo tempo que mitigam os riscos.'],
    ['Integração IA-pedagogia', 39, 'Você integra a IA no planejamento e na realização de práticas de aprendizagem centradas no estudante, para promover o envolvimento, a aprendizagem diferenciada, a empatia, o pensamento crítico e a resolução de problemas?',
      'Os professores são capazes de integrar habilmente a IA no planejamento e na realização de práticas de aprendizagem centradas no estudante para promover o envolvimento, apoiar a aprendizagem diferenciada e melhorar as interações professor-estudante, com o objetivo de promover a empatia, bem como o pensamento crítico e as habilidades de resolução de problemas entre os estudantes.'],
    ['Inovação pedagógica aprimorada por IA', 46, 'Você avalia com pensamento crítico o impacto da IA no ensino, na aprendizagem e na avaliação, planeja cenários de aprendizagem imersos em IA e usa dados e feedback para explorar a inovação pedagógica centrada no estudante?',
      'Os professores são capazes de: avaliar com pensamento crítico o impacto da IA no ensino, na aprendizagem e na avaliação; planejar e facilitar cenários de aprendizagem imersos em IA para apoiar a aprendizagem interdisciplinar ou específica dos estudantes, o pensamento crítico e a resolução de problemas; e alavancar dados e feedback para explorar continuamente a inovação pedagógica centrada no estudante.'],
  ] },
  { nome: 'IA para o desenvolvimento profissional', curto: 'Desenvolvimento', linhas: ['IA para o', 'desenvolvimento', 'profissional'], c: [
    ['Possibilitar a aprendizagem profissional ao longo da vida', 34, 'Você explora ferramentas de IA para melhorar seu desenvolvimento profissional e suas práticas reflexivas, avaliar suas necessidades de aprendizagem e personalizar seus caminhos de aprendizagem?',
      'Espera-se que os professores sejam capazes de explorar o uso de ferramentas de IA para melhorar seu desenvolvimento profissional e suas práticas reflexivas, avaliar suas necessidades de aprendizagem e personalizar seus caminhos de aprendizagem em um cenário educacional em rápida evolução.'],
    ['IA para melhorar a aprendizagem organizacional', 41, 'Você utiliza com confiança ferramentas de IA para participar de comunidades de aprendizagem profissional colaborativa, partilhando recursos e aprendendo entre pares?',
      'Os professores são capazes de utilizar com confiança as ferramentas de IA para uma participação personalizada em comunidades de aprendizagem profissional colaborativa, aproveitando-as para partilhar recursos, participar na aprendizagem entre pares e contribuir para a adaptação dinâmica.'],
    ['IA para apoiar o desenvolvimento profissional', 48, 'Você personaliza e modifica ferramentas de IA para melhorar seu desenvolvimento profissional, testando e validando continuamente estratégias de uso eficaz da IA para atender às suas necessidades e às da sua comunidade?',
      'Os professores podem personalizar e modificar as ferramentas de IA para melhorar seu desenvolvimento profissional e testar e validar continuamente estratégias sobre o uso eficaz da IA para atender às suas próprias necessidades de desenvolvimento profissional e às de suas comunidades.'],
  ] },
];
const CONTEXTOS = { basica: 'Educação básica', superior: 'Ensino superior', pesquisa: 'Pesquisa', gestao: 'Gestão' };

// leituras: fichas do acervo (id: [nome curto, por que ler])
const FICHAS = {
  '2026-mec-referencial-ia-educacao': ['Referencial do MEC para IA na educação', 'Orientações por etapa de ensino, do professor ao gestor.'],
  '2021-unesco-recomendacao-etica-ia': ['Recomendação da UNESCO sobre a ética da IA', 'Acordo internacional, com uma parte dedicada à educação.'],
  '2026-mec-ia-na-educacao-basica': ['IA na educação básica, do MEC', 'Guia prático para escolas e redes, em quatro pilares.'],
  '2026-andifes-diretrizes-uso-ia-ies': ['Diretrizes da Andifes', 'Uso de IA no ensino, na pesquisa, na extensão e na gestão das universidades.'],
  '2026-portaria-cnpq-3004-ia-pesquisa': ['Portaria CNPq nº 3.004/2026', 'O que fazer e o que declarar ao usar IA na pesquisa.'],
  '2021-unesco-ai-and-education-guidance-policymakers': ['IA e educação: guia da UNESCO para gestores', 'Como planejar políticas com equidade e controle humano.'],
  '2018-lei-13709-lgpd': ['Lei Geral de Proteção de Dados (LGPD)', 'As regras para tratar dados pessoais, inclusive de crianças e adolescentes.'],
  '2022-ue-orientacoes-eticas-educadores-ia': ['Orientações éticas da União Europeia para educadores', 'Perguntas para fazer antes de levar uma ferramenta à sala de aula.'],
  '2025-lei-15211-eca-digital': ['ECA Digital (Lei nº 15.211/2025)', 'Proteção de crianças e adolescentes em ambientes digitais.'],
  '2025-resolucao-unesp-13-utilizacao-ia': ['Resolução Unesp nº 13/2025', 'Exemplo de regra de uma universidade para o uso de IA.'],
  '2026-portaria-cnpq-2664-integridade-cientifica': ['Portaria CNPq nº 2.664/2026', 'A política de integridade científica do CNPq.'],
  '2026-resolucao-cne-cp-1-diretrizes-ia': ['Resolução CNE/CP nº 1/2026', 'As diretrizes nacionais para a IA na educação brasileira.'],
  '2022-ue-digcomp-2-2': ['DigComp 2.2', 'Exemplos do que um cidadão precisa saber sobre sistemas de IA.'],
  '2025-oecd-ec-ai-literacy-framework': ['Letramento em IA, da OCDE e da Comissão Europeia', 'O que é ser letrado em IA na escola.'],
  '2022-resolucao-cne-ceb-1-computacao-bncc': ['Resolução CNE/CEB nº 1/2022', 'As normas da Computação na educação básica.'],
  '2023-unesco-iesalc-chatgpt-higher-education-guide': ['ChatGPT e IA no ensino superior, da UNESCO', 'Guia rápido para universidades, professores e estudantes.'],
  '2023-unesco-guidance-generative-ai': ['Guia da UNESCO para a IA generativa', 'Uso de IA generativa na educação e na pesquisa.'],
  '2024-cgu-guia-uso-responsavel-ia': ['Guia de uso responsável de IA, da CGU', 'IA generativa no serviço público.'],
  '2026-portaria-capes-494-ia-pos-graduacao': ['Portaria CAPES nº 494/2026', 'IA na pós-graduação, com formação em literacia em IA.'],
  '2024-resolucao-cne-cp-4-formacao-inicial-magisterio': ['Resolução CNE/CP nº 4/2024', 'Como as licenciaturas formam professores no Brasil.'],
  '2025-resolucao-cne-ceb-2-educacao-digital-midiatica': ['Resolução CNE/CEB nº 2/2025', 'Educação digital e midiática nas escolas.'],
  '2025-uff-guia-uso-ia-generativa': ['Guia de IA generativa da UFF', 'Uso educativo, transparente e crítico na universidade.'],
  '2026-ioc-fiocruz-guia-uso-responsavel-ia': ['Guia do IOC/Fiocruz', 'IA no ensino, na pesquisa e na extensão.'],
  '2026-sec-ba-diretrizes-ia-rede-estadual-bahia': ['Diretrizes da rede estadual da Bahia', 'Exemplo de rede com currículo e formação continuada.'],
};
// por dimensão: duas leituras para todos e uma conforme o contexto
const LEITURAS = [
  { todos: ['2026-mec-referencial-ia-educacao', '2021-unesco-recomendacao-etica-ia'], basica: '2026-mec-ia-na-educacao-basica', superior: '2026-andifes-diretrizes-uso-ia-ies', pesquisa: '2026-portaria-cnpq-3004-ia-pesquisa', gestao: '2021-unesco-ai-and-education-guidance-policymakers' },
  { todos: ['2018-lei-13709-lgpd', '2022-ue-orientacoes-eticas-educadores-ia'], basica: '2025-lei-15211-eca-digital', superior: '2025-resolucao-unesp-13-utilizacao-ia', pesquisa: '2026-portaria-cnpq-2664-integridade-cientifica', gestao: '2026-resolucao-cne-cp-1-diretrizes-ia' },
  { todos: ['2022-ue-digcomp-2-2', '2025-oecd-ec-ai-literacy-framework'], basica: '2022-resolucao-cne-ceb-1-computacao-bncc', superior: '2023-unesco-iesalc-chatgpt-higher-education-guide', pesquisa: '2023-unesco-guidance-generative-ai', gestao: '2024-cgu-guia-uso-responsavel-ia' },
  { todos: ['2023-unesco-guidance-generative-ai', '2026-resolucao-cne-cp-1-diretrizes-ia'], basica: '2026-mec-ia-na-educacao-basica', superior: '2023-unesco-iesalc-chatgpt-higher-education-guide', pesquisa: '2026-portaria-capes-494-ia-pos-graduacao', gestao: '2026-mec-referencial-ia-educacao' },
  { todos: ['2024-resolucao-cne-cp-4-formacao-inicial-magisterio', '2026-mec-referencial-ia-educacao'], basica: '2025-resolucao-cne-ceb-2-educacao-digital-midiatica', superior: '2025-uff-guia-uso-ia-generativa', pesquisa: '2026-ioc-fiocruz-guia-uso-responsavel-ia', gestao: '2026-sec-ba-diretrizes-ia-rede-estadual-bahia' },
];
const REFERENCIA = 'UNESCO. Marco referencial de competências em IA para professores. Paris: UNESCO; Brasília: Representação da UNESCO no Brasil, 2025.\n\nPublicação original, em inglês:\nUNESCO. AI competency framework for teachers. Paris: UNESCO, 2024. DOI: 10.54675/ZJTE2084.';
const AVISO = 'As perguntas, a pontuação e as faixas são desta página, não da UNESCO. Não é teste oficial nem instrumento validado.';

// ---------------------------------------------------------------- contas
const ITENS = DIMENSOES.flatMap((d, di) => d.c.map((c, ni) => ({ di, ni, cod: `${di + 1}.${ni + 1}`, nome: c[0], pag: c[1], frase: c[2], trecho: c[3], nota: c[4] })));
const media = a => Math.round(a.reduce((s, v) => s + v, 0) / a.length);
const faixa = p => p < 34 ? 0 : p < 67 ? 1 : 2; // três partes iguais de 0 a 100
function calcula(resp) { // resp: 15 valores de 0 a 4
  const pts = resp.map(v => v * 25);
  const dims = DIMENSOES.map((_, i) => media(pts.slice(i * 3, i * 3 + 3)));
  return { indice: media(pts), dims };
}
window.MIE_AUTO = { calcula, faixa, ITENS, FICHAS, LEITURAS }; // para conferência

// ---------------------------------------------------------------- telas
const $ = s => document.querySelector(s);
const E = { ctx: null, resp: Array(15).fill(null), i: 0 };
const palco = $('#palco');
const svg = p => `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IDA = svg('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>'), VOLTA = svg('<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>');
const hoje = () => new Date().toLocaleDateString('pt-BR');

function mostra(html, fora) {
  palco.innerHTML = html;
  document.body.dataset.tela = fora;
  const h = palco.querySelector('h2'); h.tabIndex = -1; h.focus({ preventScroll: true });
  const y = palco.getBoundingClientRect().top + scrollY - 90;
  if (fora !== 'pergunta' || scrollY > y) scrollTo({ top: Math.max(0, fora === 'pergunta' ? y : 0), behavior: 'instant' });
}
const erro = t => { const e = $('#erro'); e.textContent = ''; requestAnimationFrame(() => { e.textContent = t; }); };

function telaContexto() {
  mostra(`<form class="aa-cartao" id="f"><h2>Onde você mais atua?</h2>
    <p class="ajuda">As perguntas são as mesmas para todos. A resposta serve só para escolher as leituras do fim.</p>
    <fieldset class="aa-ctx"><legend class="oculto">Onde você mais atua</legend>${Object.entries(CONTEXTOS).map(([k, t]) =>
      `<label class="op"><input type="radio" name="ctx" value="${k}"${E.ctx === k ? ' checked' : ''}><span>${t}</span></label>`).join('')}</fieldset>
    <p id="erro" role="alert"></p>
    <div class="aa-nav"><button type="button" class="btn" id="volta">${VOLTA} Voltar</button><button class="btn primary">Continuar ${IDA}</button></div></form>`, 'contexto');
  $('#volta').onclick = telaInicio;
  $('#f').onsubmit = e => { e.preventDefault(); const v = $('#f').ctx.value; if (!v) return erro('Escolha uma opção para continuar.'); E.ctx = v; telaPergunta(); };
}

function telaPergunta() {
  const q = ITENS[E.i], d = DIMENSOES[q.di];
  const passos = DIMENSOES.map((x, k) => {
    const f = k < q.di ? 3 : k > q.di ? 0 : q.ni + 1;
    return `<li class="${k === q.di ? 'on' : ''}"><span class="tr">${[0, 1, 2].map(n => `<i class="${n < f ? 'ok' : ''}"></i>`).join('')}</span><span class="nm">${k + 1}. ${x.curto}</span></li>`;
  }).join('');
  mostra(`<form class="aa-cartao" id="f">
    <ol class="aa-passos" aria-hidden="true">${passos}</ol>
    <div class="aa-dim"><p><span class="rot">Dimensão ${q.di + 1} de 5</span><b>${d.nome}</b></p><span class="cont">${E.i + 1} de 15</span></div>
    <h2><span class="num">${E.i + 1}.</span> ${q.frase}</h2>${q.nota ? `
    <p class="ajuda">${q.nota}</p>` : ''}
    <p class="aa-fonte">Competência ${q.cod}, ${q.nome} · nível ${NIVEIS[q.ni][0]} · <a href="#fonte">UNESCO, 2025, p. ${q.pag}</a></p>
    <fieldset class="aa-esc"><legend>Quando surge a ocasião, com que frequência você faz isso?</legend>${RESPOSTAS.map((t, v) =>
      `<label class="op"><input type="radio" name="r" value="${v}"${E.resp[E.i] === v ? ' checked' : ''}><span>${t}</span></label>`).join('')}</fieldset>
    <p id="erro" role="alert"></p>
    <div class="aa-nav"><button type="button" class="btn" id="volta">${VOLTA} Anterior</button><button class="btn primary">${E.i === 14 ? 'Ver resultado' : 'Próxima'} ${IDA}</button></div>
    <figure class="aa-trecho com-capa"><img class="capa" src="capa-unesco.jpg" width="360" height="509" alt="Capa do Marco referencial de competências em IA para professores, da UNESCO"><figcaption>O que diz a UNESCO</figcaption><blockquote>“${q.trecho.replace(/“/g, '‘').replace(/”/g, '’')}”</blockquote><p>UNESCO, 2025, p. ${q.pag} (original em inglês: 2024). A pergunta acima foi escrita por nós a partir deste trecho.${q.nota ? ' A definição de dado pessoal resume a LGPD, e os exemplos são nossos.' : ''}</p></figure>
  </form>`, 'pergunta');
  const f = $('#f');
  f.onchange = () => { E.resp[E.i] = +f.r.value; $('#erro').textContent = ''; };
  $('#volta').onclick = () => { if (E.i) { E.i--; telaPergunta(); } else telaContexto(); };
  f.onsubmit = e => { e.preventDefault(); if (E.resp[E.i] === null) return erro('Escolha uma resposta para continuar.'); if (E.i < 14) { E.i++; telaPergunta(); } else telaResultado(); };
}

// cel: desenho do celular, com gráfico menor e letra maior; o CSS mostra um dos dois
function radar(dims, cel) {
  const [cx, cy, R] = cel ? [170, 114, 60] : [210, 158, 104], pt = (k, r) => { const a = -Math.PI / 2 + k * 2 * Math.PI / 5; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
  const pol = f => DIMENSOES.map((_, k) => pt(k, f(k)).map(n => n.toFixed(1)).join(',')).join(' ');
  const anc = ['middle', 'start', 'start', 'end', 'end'], dx = [0, 10, 6, -6, -10], yL = cel ? [-42, -18, 24, 24, -34] : [-42, -2, 20, 20, -18];
  // rótulo: nome completo da dimensão em linhas curtas, com os pontos embaixo
  const rotulo = (k, a, b, l) => `<text x="${a.toFixed(1)}" y="${b.toFixed(1)}" text-anchor="${anc[k]}">${[...l, null].map((t, n) => `<tspan${t === null ? ' class="n"' : ''} x="${a.toFixed(1)}" dy="${n ? 16 : 0}">${t === null ? dims[k] : t}</tspan>`).join('')}</text>`
  return `<svg class="${cel ? 'cel' : 'comp'}" viewBox="${cel ? '0 0 322 222' : '-40 0 480 306'}" role="img" aria-label="Gráfico das cinco dimensões: ${DIMENSOES.map((d, k) => `${k + 1}. ${d.nome}, ${dims[k]}`).join('; ')}.">
    ${[1, 2 / 3, 1 / 3].map(f => `<polygon class="g" points="${pol(() => R * f)}"/>`).join('')}
    ${DIMENSOES.map((_, k) => { const [x, y] = pt(k, R); return `<line class="g" x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`; }).join('')}
    <polygon class="v" points="${pol(k => R * dims[k] / 100)}"/>
    ${DIMENSOES.map((d, k) => { const [x, y] = pt(k, R * dims[k] / 100), [a, b] = pt(k, R);
      return `<circle class="p" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4"/>${rotulo(k, a + dx[k], b + yL[k], [`${k + 1}. ${d.linhas[0]}`, ...d.linhas.slice(1)])}`; }).join('')}
  </svg>`;
}

// miniatura da folha A4, com o gráfico e as barras da própria pessoa
function folha(r) {
  const pt = (k, d) => { const a = -Math.PI / 2 + k * 2 * Math.PI / 5; return (38 + d * Math.cos(a)).toFixed(1) + ',' + (67 + d * Math.sin(a)).toFixed(1); };
  const pol = f => DIMENSOES.map((_, k) => pt(k, f(k))).join(' ');
  const risco = (x, y, w, c) => `<rect${c ? ` class="${c}"` : ''} x="${x}" y="${y}" width="${w}" height="2.4"/>`;
  return `<svg class="folha" viewBox="0 0 140 198" aria-hidden="true"><rect class="papel" x=".5" y=".5" width="139" height="197" rx="3"/>
    ${risco(12, 13, 72, 'f')}${risco(12, 19, 44)}${risco(104, 13, 24)}<path d="M12 28h116M12 40h116"/><text x="12" y="37.5">${r.indice}</text>${risco(34, 33, 60)}
    <polygon class="g" points="${pol(() => 21)}"/><polygon class="g" points="${pol(() => 10.5)}"/><polygon class="v" points="${pol(k => 21 * r.dims[k] / 100)}"/>
    ${r.dims.map((v, k) => `<rect class="t" x="72" y="${50 + k * 9}" width="56" height="3.6"/><rect class="f" x="72" y="${50 + k * 9}" width="${(56 * v / 100).toFixed(1)}" height="3.6"/>`).join('')}
    ${DIMENSOES.map((_, i) => `<path d="M12 ${101 + i * 13}h116"/>${risco(12, 106 + i * 13, 20, 'f')}${[0, 1, 2].map(n => risco(42 + n * 30, 106 + i * 13, 22)).join('')}`).join('')}
    ${[0, 1, 2].map(n => risco(12 + n * 40, 174, 32) + risco(12 + n * 40, 180, 24)).join('')}</svg>`;
}

function leituras(dims) {
  const min = Math.min(...dims), baixas = dims.map((v, k) => v === min ? k : -1).filter(k => k >= 0), iguais = baixas.length === 5, k = baixas[0], L = LEITURAS[k];
  const ids = [...new Set([L[E.ctx], ...L.todos])];
  const intro = iguais ? 'As cinco dimensões ficaram iguais. Comece pela primeira do referencial, <b>1. ' + DIMENSOES[k].nome + '</b>.'
    : baixas.length > 1 ? `Suas dimensões com menos pontos: <b>${baixas.map(b => `${b + 1}. ${DIMENSOES[b].nome}`).join('</b>, <b>')}</b>. Comece pela primeira.`
    : `Sua dimensão com menos pontos é <b>${k + 1}. ${DIMENSOES[k].nome}</b>. Estes documentos do acervo ajudam a começar.`;
  return { k, ids, intro };
}

function texto(r, L) {
  return ['AUTOAVALIAÇÃO DE COMPETÊNCIAS EM IA PARA PROFESSORES', `Marcos da IA na Educação · ${hoje()}`, `Contexto: ${CONTEXTOS[E.ctx]}`, '',
    `Índice geral: ${r.indice} de 100 (faixa ${NIVEIS[faixa(r.indice)][0]})`, '',
    ...DIMENSOES.flatMap((d, i) => [`${i + 1}. ${d.nome}: ${r.dims[i]} (${NIVEIS[faixa(r.dims[i])][0]})`,
      ...ITENS.filter(q => q.di === i).map(q => `   ${i * 3 + q.ni + 1}. ${q.frase}\n       Competência ${q.cod}, ${q.nome} (UNESCO, 2025, p. ${q.pag})\n       Resposta: ${RESPOSTAS[E.resp[i * 3 + q.ni]]}`), '']),
    'O QUE LER PRIMEIRO', ...L.ids.map(id => `- ${FICHAS[id][0]}: https://valantien.github.io/marcos-ia-educacao/#/read/${id}`), '',
    AVISO, `Fonte das competências:\n${REFERENCIA}\n`, 'https://valantien.github.io/marcos-ia-educacao/autoavaliacao/', ''].join('\n');
}

function telaResultado() {
  const r = calcula(E.resp), L = leituras(r.dims), nv = faixa(r.indice);
  mostra(`<div class="aa-res">
    <div class="aa-topo"><h2>Seu resultado</h2><p class="ajuda">${hoje()} · ${CONTEXTOS[E.ctx]}</p></div>
    <section class="aa-rel" aria-labelledby="rel-t">${folha(r)}<div><h3 id="rel-t">Seu relatório em PDF</h3><p>Uma página com seus pontos por dimensão, o gráfico e as 15 competências. Bom para guardar, levar a uma formação ou comparar daqui a alguns meses.</p>
      <button class="btn primary" id="imprimir">Gerar relatório em PDF</button><p class="ajuda">Na janela que abrir, escolha “Salvar como PDF”. Também dá para imprimir.</p></div></section>
    <div class="aa-num aa-cartao"><p><span class="rot">Índice geral</span><b>${r.indice}</b> de 100</p><p><span class="rot">Faixa</span><b>${NIVEIS[nv][0]}</b></p><p class="ajuda">${NIVEIS[nv][1]} <a href="#fonte">UNESCO, 2025, p. ${NIVEIS[nv][2]}</a></p></div>
    <div class="aa-duas">
      <section class="aa-cartao"><h3>As cinco dimensões</h3><div class="aa-radar">${radar(r.dims)}${radar(r.dims, true)}</div></section>
      <section class="aa-cartao"><h3>Pontos por dimensão</h3><ul class="aa-barras">${DIMENSOES.map((d, i) =>
        `<li><span class="nm">${i + 1}. ${d.nome}</span><span class="pt"><b>${r.dims[i]}</b> ${NIVEIS[faixa(r.dims[i])][0]}</span><span class="trilho"><i style="width:${r.dims[i]}%"></i></span></li>`).join('')}</ul><p class="ajuda">Os traços marcam 34 e 67, onde começam Aprofundar e Criar. A numeração das dimensões segue a <a href="#fonte">UNESCO (2025, p. 23)</a>.</p></section>
    </div>
    <section class="aa-cartao"><h3>As 15 competências</h3><p class="ajuda">Suas respostas no quadro da UNESCO (2025, p. 23): cinco dimensões, que o documento chama de aspectos, em três níveis. Quanto mais cheia a barra, mais frequente a prática.</p>
      <table class="aa-quadro"><thead><tr><th scope="col">Dimensão</th>${NIVEIS.map(n => `<th scope="col">${n[0]}</th>`).join('')}</tr></thead><tbody>${DIMENSOES.map((d, i) =>
        `<tr><th scope="row">${i + 1}. ${d.nome}</th>${d.c.map((c, n) => { const v = E.resp[i * 3 + n]; return `<td data-n="${NIVEIS[n][0]}"><span class="cp">${i * 3 + n + 1}. ${c[0]}</span><span class="fr"><span class="br" aria-hidden="true">${[0, 1, 2, 3].map(j => `<i${j < v ? ' class="ok"' : ''}></i>`).join('')}</span><b>${RESPOSTAS[v]}</b><small>p. ${c[1]}</small></span></td>`; }).join('')}</tr>`).join('')}</tbody></table></section>
    <section class="aa-cartao"><h3>O que ler primeiro no acervo</h3><p class="ajuda">${L.intro}</p><ul class="aa-ler">${L.ids.map(id =>
      `<li><a href="../index.html#/read/${id}" target="_blank" rel="noopener">${FICHAS[id][0]}</a><span>${FICHAS[id][1]}</span></li>`).join('')}</ul></section>
    <p class="aa-aviso">Cada resposta vale de 0 (Nunca) a 100 (Sempre), e os pontos são médias simples. ${AVISO}</p>
    <div class="aa-nav aa-fim"><button class="btn" id="copiar">Copiar resultado</button><button class="btn" id="refazer">Refazer</button><span id="sinal" role="status"></span></div>
  </div>`, 'resultado');
  const t = texto(r, L), sinal = m => { $('#sinal').textContent = m; };
  $('#copiar').onclick = async () => {
    try { await navigator.clipboard.writeText(t); sinal('Copiado.'); }
    catch (e) { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); sinal(ok ? 'Copiado.' : 'Não foi possível copiar. Gere o relatório em PDF.'); }
  };
  // o título da página vira o nome sugerido para o arquivo
  $('#imprimir').onclick = () => { const nome = document.title; document.title = 'Relatório de competências em IA para professores - ' + hoje().replace(/\//g, '-'); addEventListener('afterprint', () => { document.title = nome; }, { once: true }); print(); };
  $('#refazer').onclick = () => { E.resp.fill(null); E.i = 0; telaInicio(); };
}

const INICIO = palco.innerHTML;
function liga() { $('#comecar').onclick = telaContexto; }
function telaInicio() { mostra(INICIO, 'inicio'); liga(); }
document.body.dataset.tela = 'inicio'; liga();
// link da fonte: rola até a referência sem mudar o endereço
document.addEventListener('click', e => { const a = e.target.closest('a[href="#fonte"]'); if (!a) return; e.preventDefault(); const f = $('#fonte'); f.scrollIntoView({ block: 'center' }); f.focus({ preventScroll: true }); });
})();
