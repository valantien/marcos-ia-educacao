/* Autoavaliação de competências em IA para estudantes. Tudo acontece no navegador: nada é enviado nem guardado.
   Conteúdo (perguntas, trechos e páginas) no começo; telas e contas depois. */
(() => {
'use strict';

// ---------------------------------------------------------------- conteúdo
// Fonte dos trechos e das páginas: UNESCO. Marco referencial de competências em IA para estudantes, 2025 (tradução oficial).
// Nomes das competências: Tabela 1, p. 19.
const NIVEIS = [
  ['Compreender', 'Nível destinado a todos os estudantes.', 20],
  ['Aplicar', 'Uso responsável, ativo e eficaz da IA.', 20],
  ['Criar', 'Nível mais especializado, que a UNESCO não exige de todos.', 21],
];
const RESPOSTAS = ['Nunca', 'Raramente', 'Às vezes', 'Quase sempre', 'Sempre'];
// cada competência: [nome no documento, página, pergunta, trecho literal, explicação de um termo (só quando precisa)]
const DIMENSOES = [
  { nome: 'Mentalidade centrada no ser humano', curto: 'Ser humano', linhas: ['Mentalidade centrada', 'no ser humano'], c: [
    ['Autonomia humana', 29, 'Ao usar IA, você reconhece que ela é comandada por seres humanos e que as decisões de seus criadores influenciam os direitos humanos, a interação entre seres humanos e IA, a sua vida e a sociedade?',
      'Espera-se que os estudantes sejam capazes de reconhecer que a IA é comandada por seres humanos e que as decisões tomadas pelos criadores de IA têm influência na forma como os sistemas de IA impactam os direitos humanos, a interação entre seres humanos e IA e suas próprias vidas e sociedades.'],
    ['Responsabilidade humana', 35, 'Ao usar a IA para ajudar em uma decisão, você assume a responsabilidade e não deixa que ela decida no seu lugar quando o risco é alto?',
      'Eles também devem promover a conscientização de que a responsabilidade humana é uma responsabilidade legal e social ao usar a IA para auxiliar decisões que afetam a humanidade e defender o princípio de que os seres humanos não devem ceder a determinação à IA ao tomar decisões de alto risco.'],
    ['Cidadania na era da IA', 42, 'Você constrói uma visão crítica sobre o impacto da IA nas sociedades humanas e promove a elaboração e o uso da IA para o desenvolvimento inclusivo e sustentável?',
      'Espera-se que os estudantes sejam capazes de construir visões críticas sobre o impacto da IA nas sociedades humanas e ampliar seus valores centrados no ser humano para promover a elaboração e o uso da IA para o desenvolvimento inclusivo e sustentável.'],
  ] },
  { nome: 'Ética da IA', curto: 'Ética', linhas: ['Ética da IA'], c: [
    ['Ética incorporada', 30, 'Antes de usar IA, você verifica se aquele uso pode causar dano ou discriminar alguém, se os benefícios compensam os riscos e se uma pessoa continua no controle?',
      'Eles devem entender e internalizar os seguintes princípios éticos fundamentais e traduzi-los em suas práticas reflexivas e usos de ferramentas de IA em suas vidas e aprendizagens: • Não causar dano: Avaliar se a IA está em conformidade com as regulações e o seu risco de infringir os direitos humanos. • Proporcionalidade: Avaliar os benefícios da IA em relação a riscos e custos; avaliar a adequação ao contexto. • Não discriminação: Detectar vieses e promover a inclusão e a sustentabilidade (compreender os impactos ambientais e sociais da IA). • Supervisão e determinação humana: Enfatizar a autonomia e a responsabilidade humanas no uso da IA. • Transparência: Defender os direitos dos usuários de entender as operações e decisões da IA.'],
    ['Uso seguro e responsável', 37, 'Ao usar IA, você toma medidas para que seus dados sejam coletados, usados, compartilhados, arquivados e excluídos apenas com o seu consentimento consciente, e para proteger a sua segurança e a dos seus colegas?',
      'Espera-se que eles estejam conscientes dos riscos de ferir a privacidade dos dados e tomem medidas para garantir que seus dados sejam coletados, usados, compartilhados, arquivados e excluídos apenas com seu consentimento consciente. Espera-se também que eles estejam cientes dos incidentes típicos de IA, bem como dos riscos específicos de certos sistemas de IA, e sejam capazes de proteger sua própria segurança e a de seus colegas ao usar IA.',
      'Dado pessoal é toda informação ligada a alguém que pode ser identificado (<a href="../index.html#/read/2018-lei-13709-lgpd" target="_blank" rel="noopener">LGPD</a>, art. 5º, I). Por exemplo: nome, CPF, endereço, telefone, e-mail, foto, voz ou notas, seus ou de um colega. Tirar só o nome pode não bastar, se o resto do texto ainda mostrar quem é a pessoa.'],
    ['Ética desde a concepção', 43, 'Ao escolher, usar ou criar uma ferramenta de IA, você pensa nas questões éticas desde o começo?',
      'Espera-se que os estudantes sejam capazes de adotar uma abordagem ética desde a concepção para o projeto, a avaliação e o uso de ferramentas de IA, bem como para a revisão e a adaptação das regulações de IA.'],
  ] },
  { nome: 'Técnicas e aplicações de IA', curto: 'Técnicas', linhas: ['Técnicas e', 'aplicações de IA'], c: [
    ['Fundamentos de IA', 32, 'Você conecta seus conhecimentos básicos sobre IA, em especial sobre dados e algoritmos, com suas atividades na sociedade e na vida cotidiana, compreendendo como a IA funciona e como interage com os seres humanos?',
      'Espera-se que os estudantes desenvolvam conhecimentos básicos, compreensão e habilidades em IA, particularmente no que diz respeito a dados e algoritmos, e compreendam a importância do conhecimento fundamental interdisciplinar necessário para aprofundar, de forma gradual, seu entendimento sobre dados e algoritmos. Os estudantes também devem ser capazes de conectar o conhecimento conceitual sobre IA com suas atividades na sociedade e na vida cotidiana, concretizando uma mentalidade centrada no ser humano e em princípios éticos por meio de uma compreensão sobre como a IA funciona e como ela interage com os seres humanos.'],
    ['Habilidades voltadas à aplicação', 38, 'Você avalia de forma crítica as ferramentas de IA gratuitas, vendo o que fazem bem e onde falham, e aproveita as que servem para você?',
      'Espera-se que os estudantes sejam capazes de avaliar criticamente e aproveitar ferramentas de IA gratuitas e/ou de código aberto, bibliotecas de programação e conjuntos de dados.'],
    ['Criação de ferramentas de IA', 45, 'Você personaliza uma ferramenta de IA que já existe para uma tarefa sua, por exemplo, dando a ela instruções e materiais próprios?',
      'Espera-se que os estudantes sejam capazes de aprofundar e aplicar conhecimentos e habilidades em dados e algoritmos para personalizar os conjuntos de ferramentas de IA existentes para criar ferramentas de IA baseadas em tarefas.'],
  ] },
  { nome: 'Projeto de sistemas de IA', curto: 'Projeto', linhas: ['Projeto de', 'sistemas de IA'], c: [
    ['Escopo do problema', 33, 'Antes de usar a IA em um problema, você examina se ela deve ser usada, com base em perspectivas legais, éticas e lógicas, e define os limites, os objetivos e as restrições do problema?',
      'Espera-se que eles sejam capazes de examinar se a IA deve ser usada em certas situações com base em perspectivas legais, éticas e lógicas; os estudantes devem ser capazes de definir limites, objetivos e restrições de um problema antes de tentar treinar um modelo de IA para resolvê-lo'],
    ['Projeto de arquitetura', 40, 'Em um projeto com IA, você reúne dados e experimenta ferramentas para montar uma primeira versão, mesmo simples, pensando em quem vai usar?',
      'Espera-se que os estudantes desenvolvam as habilidades interdisciplinares necessárias para explorar conjuntos de dados, ferramentas de programação e recursos computacionais para construir um protótipo de sistema de IA. Também é esperado que eles apliquem valores aprofundados centrados no ser humano e princípios éticos em sua configuração, construção e otimização.'],
    ['Ciclos de iteração e feedback', 46, 'Você testa o que criou com IA e usa os resultados e os feedbacks para melhorar, pensando também no impacto sobre as pessoas?',
      'Espera-se que os estudantes aprimorem e apliquem seus conhecimentos interdisciplinares e métodos práticos para avaliar a adequação humanística e a robustez metodológica de um modelo de IA e seu impacto nos usuários individuais, nas sociedades e no meio ambiente. Eles devem ser capazes de adquirir habilidades técnicas adequadas à idade para melhorar a qualidade dos conjuntos de dados, reconfigurar algoritmos e aprimorar arquiteturas em resposta aos resultados de testes e aos feedbacks.'],
  ] },
];
const CONTEXTOS = { medio: 'Ensino médio', superior: 'Ensino superior' };

// leituras: fichas do acervo (id: [nome curto, por que ler])
const FICHAS = {
  '2021-unesco-recomendacao-etica-ia': ['Recomendação da UNESCO sobre a ética da IA', 'Acordo internacional, com uma parte dedicada à educação.'],
  '2026-mec-referencial-ia-educacao': ['Referencial do MEC para IA na educação', 'Orientações por etapa de ensino.'],
  '2026-mec-ia-na-educacao-basica': ['IA na educação básica, do MEC', 'Como o MEC orienta as escolas sobre IA.'],
  '2023-unesco-iesalc-chatgpt-higher-education-guide': ['ChatGPT e IA no ensino superior, da UNESCO', 'Guia rápido para universidades, professores e estudantes.'],
  '2018-lei-13709-lgpd': ['Lei Geral de Proteção de Dados (LGPD)', 'Os seus direitos sobre os seus dados pessoais.'],
  '2025-lei-15211-eca-digital': ['ECA Digital (Lei nº 15.211/2025)', 'Proteção de crianças e adolescentes em ambientes digitais.'],
  '2025-uff-guia-uso-ia-generativa': ['Guia de IA generativa da UFF', 'Uso educativo, transparente e crítico na universidade.'],
  '2022-ue-digcomp-2-2': ['DigComp 2.2', 'Exemplos do que um cidadão precisa saber sobre sistemas de IA.'],
  '2025-oecd-ec-ai-literacy-framework': ['Letramento em IA, da OCDE e da Comissão Europeia', 'O que é ser letrado em IA na escola.'],
  '2022-resolucao-cne-ceb-1-computacao-bncc': ['Resolução CNE/CEB nº 1/2022', 'As normas da Computação na educação básica.'],
  '2023-unesco-guidance-generative-ai': ['Guia da UNESCO para a IA generativa', 'Uso de IA generativa na educação e na pesquisa.'],
  '2024-unesco-ai-competency-framework-students': ['Marco da UNESCO para estudantes', 'O documento em que esta autoavaliação se baseia.'],
  '2026-resolucao-cne-cp-1-diretrizes-ia': ['Resolução CNE/CP nº 1/2026', 'As diretrizes nacionais para a IA na educação brasileira.'],
};
// por dimensão: duas leituras para todos e uma conforme a etapa
const LEITURAS = [
  { todos: ['2021-unesco-recomendacao-etica-ia', '2026-mec-referencial-ia-educacao'], medio: '2026-mec-ia-na-educacao-basica', superior: '2023-unesco-iesalc-chatgpt-higher-education-guide' },
  { todos: ['2018-lei-13709-lgpd', '2021-unesco-recomendacao-etica-ia'], medio: '2025-lei-15211-eca-digital', superior: '2025-uff-guia-uso-ia-generativa' },
  { todos: ['2022-ue-digcomp-2-2', '2025-oecd-ec-ai-literacy-framework'], medio: '2022-resolucao-cne-ceb-1-computacao-bncc', superior: '2023-unesco-guidance-generative-ai' },
  { todos: ['2024-unesco-ai-competency-framework-students', '2025-oecd-ec-ai-literacy-framework'], medio: '2022-resolucao-cne-ceb-1-computacao-bncc', superior: '2026-resolucao-cne-cp-1-diretrizes-ia' },
];
const REFERENCIA = 'UNESCO. Marco referencial de competências em IA para estudantes. Paris: UNESCO; Brasília: Representação da UNESCO no Brasil, 2025.\n\nPublicação original, em inglês:\nUNESCO. AI competency framework for students. Paris: UNESCO, 2024. DOI: 10.54675/JKJB9835.';
const AVISO = 'As perguntas, a pontuação e as faixas são desta página, não da UNESCO. Não é teste oficial nem instrumento validado.';

// ---------------------------------------------------------------- contas
const ITENS = DIMENSOES.flatMap((d, di) => d.c.map((c, ni) => ({ di, ni, cod: `${di + 1}.${ni + 1}`, nome: c[0], pag: c[1], frase: c[2], trecho: c[3], nota: c[4] })));
const media = a => Math.round(a.reduce((s, v) => s + v, 0) / a.length);
const faixa = p => p < 34 ? 0 : p < 67 ? 1 : 2; // três partes iguais de 0 a 100
function calcula(resp) { // resp: 12 valores de 0 a 4
  const pts = resp.map(v => v * 25);
  const dims = DIMENSOES.map((_, i) => media(pts.slice(i * 3, i * 3 + 3)));
  return { indice: media(pts), dims };
}
window.MIE_AUTO = { calcula, faixa, ITENS, FICHAS, LEITURAS }; // para conferência

// ---------------------------------------------------------------- telas
const $ = s => document.querySelector(s);
const E = { ctx: null, resp: Array(12).fill(null), i: 0 };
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
  mostra(`<form class="aa-cartao" id="f"><h2>Em que etapa você estuda?</h2>
    <p class="ajuda">As perguntas são as mesmas para todos. A resposta serve só para escolher as leituras do fim.</p>
    <fieldset class="aa-ctx"><legend class="oculto">Em que etapa você estuda</legend>${Object.entries(CONTEXTOS).map(([k, t]) =>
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
    <div class="aa-dim"><p><span class="rot">Dimensão ${q.di + 1} de 4</span><b>${d.nome}</b></p><span class="cont">${E.i + 1} de 12</span></div>
    <h2><span class="num">${E.i + 1}.</span> ${q.frase}</h2>${q.nota ? `
    <p class="ajuda">${q.nota}</p>` : ''}
    <p class="aa-fonte">Competência ${q.cod}, ${q.nome} · nível ${NIVEIS[q.ni][0]} · <a href="#fonte">UNESCO, 2025, p. ${q.pag}</a>${q.ni === 2 ? '. Nível mais especializado: não é exigido de todos os estudantes (p. 21).' : ''}</p>
    <fieldset class="aa-esc"><legend>Quando surge a ocasião, com que frequência você faz isso?</legend>${RESPOSTAS.map((t, v) =>
      `<label class="op"><input type="radio" name="r" value="${v}"${E.resp[E.i] === v ? ' checked' : ''}><span>${t}</span></label>`).join('')}</fieldset>
    <p id="erro" role="alert"></p>
    <div class="aa-nav"><button type="button" class="btn" id="volta">${VOLTA} Anterior</button><button class="btn primary">${E.i === 11 ? 'Ver resultado' : 'Próxima'} ${IDA}</button></div>
    <figure class="aa-trecho com-capa"><img class="capa" src="capa-unesco.jpg" width="360" height="509" alt="Capa do Marco referencial de competências em IA para estudantes, da UNESCO"><figcaption>O que diz a UNESCO</figcaption><blockquote>“${q.trecho.replace(/“/g, '‘').replace(/”/g, '’').replace(/ • /g, '<br>• ')}”</blockquote><p>UNESCO, 2025, p. ${q.pag} (original em inglês: 2024). A pergunta acima foi escrita por nós a partir deste trecho.${q.nota ? ' A definição de dado pessoal resume a LGPD, e os exemplos são nossos.' : ''}</p></figure>
  </form>`, 'pergunta');
  const f = $('#f');
  f.onchange = () => { E.resp[E.i] = +f.r.value; $('#erro').textContent = ''; };
  $('#volta').onclick = () => { if (E.i) { E.i--; telaPergunta(); } else telaContexto(); };
  f.onsubmit = e => { e.preventDefault(); if (E.resp[E.i] === null) return erro('Escolha uma resposta para continuar.'); if (E.i < 11) { E.i++; telaPergunta(); } else telaResultado(); };
}

// cel: desenho do celular, com gráfico menor e letra maior; o CSS mostra um dos dois
function radar(dims, cel) {
  const [cx, cy, R] = cel ? [161, 114, 62] : [210, 158, 104], pt = (k, r) => { const a = -Math.PI / 2 + k * 2 * Math.PI / 4; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
  const pol = f => DIMENSOES.map((_, k) => pt(k, f(k)).map(n => n.toFixed(1)).join(',')).join(' ');
  const anc = ['middle', 'start', 'middle', 'end'], dx = [0, 10, 0, -10], yL = cel ? [-42, -12, 22, -12] : [-42, -2, 22, -10];
  // rótulo: nome completo da dimensão em linhas curtas, com os pontos embaixo
  const rotulo = (k, a, b, l) => `<text x="${a.toFixed(1)}" y="${b.toFixed(1)}" text-anchor="${anc[k]}">${[...l, null].map((t, n) => `<tspan${t === null ? ' class="n"' : ''} x="${a.toFixed(1)}" dy="${n ? 16 : 0}">${t === null ? dims[k] : t}</tspan>`).join('')}</text>`
  return `<svg class="${cel ? 'cel' : 'comp'}" viewBox="${cel ? '0 0 322 246' : '-40 0 480 326'}" role="img" aria-label="Gráfico das quatro dimensões: ${DIMENSOES.map((d, k) => `${k + 1}. ${d.nome}, ${dims[k]}`).join('; ')}.">
    ${[1, 2 / 3, 1 / 3].map(f => `<polygon class="g" points="${pol(() => R * f)}"/>`).join('')}
    ${DIMENSOES.map((_, k) => { const [x, y] = pt(k, R); return `<line class="g" x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`; }).join('')}
    <polygon class="v" points="${pol(k => R * dims[k] / 100)}"/>
    ${DIMENSOES.map((d, k) => { const [x, y] = pt(k, R * dims[k] / 100), [a, b] = pt(k, R);
      return `<circle class="p" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4"/>${rotulo(k, a + dx[k], b + yL[k], [`${k + 1}. ${d.linhas[0]}`, ...d.linhas.slice(1)])}`; }).join('')}
  </svg>`;
}

// miniatura da folha A4, com o gráfico e as barras da própria pessoa
function folha(r) {
  const pt = (k, d) => { const a = -Math.PI / 2 + k * 2 * Math.PI / 4; return (38 + d * Math.cos(a)).toFixed(1) + ',' + (67 + d * Math.sin(a)).toFixed(1); };
  const pol = f => DIMENSOES.map((_, k) => pt(k, f(k))).join(' ');
  const risco = (x, y, w, c) => `<rect${c ? ` class="${c}"` : ''} x="${x}" y="${y}" width="${w}" height="2.4"/>`;
  return `<svg class="folha" viewBox="0 0 140 198" aria-hidden="true"><rect class="papel" x=".5" y=".5" width="139" height="197" rx="3"/>
    ${risco(12, 13, 72, 'f')}${risco(12, 19, 44)}${risco(104, 13, 24)}<path d="M12 28h116M12 40h116"/><text x="12" y="37.5">${r.indice}</text>${risco(34, 33, 60)}
    <polygon class="g" points="${pol(() => 21)}"/><polygon class="g" points="${pol(() => 10.5)}"/><polygon class="v" points="${pol(k => 21 * r.dims[k] / 100)}"/>
    ${r.dims.map((v, k) => `<rect class="t" x="72" y="${50 + k * 11}" width="56" height="3.6"/><rect class="f" x="72" y="${50 + k * 11}" width="${(56 * v / 100).toFixed(1)}" height="3.6"/>`).join('')}
    ${DIMENSOES.map((_, i) => `<path d="M12 ${101 + i * 16}h116"/>${risco(12, 107 + i * 16, 20, 'f')}${[0, 1, 2].map(n => risco(42 + n * 30, 107 + i * 16, 22)).join('')}`).join('')}
    ${[0, 1, 2].map(n => risco(12 + n * 40, 174, 32) + risco(12 + n * 40, 180, 24)).join('')}</svg>`;
}

function leituras(dims) {
  const min = Math.min(...dims), baixas = dims.map((v, k) => v === min ? k : -1).filter(k => k >= 0), iguais = baixas.length === 4, k = baixas[0], L = LEITURAS[k];
  const ids = [...new Set([L[E.ctx], ...L.todos])];
  const intro = iguais ? 'As quatro dimensões ficaram iguais. Comece pela primeira do referencial, <b>1. ' + DIMENSOES[k].nome + '</b>.'
    : baixas.length > 1 ? `Suas dimensões com menos pontos: <b>${baixas.map(b => `${b + 1}. ${DIMENSOES[b].nome}`).join('</b>, <b>')}</b>. Comece pela primeira.`
    : `Sua dimensão com menos pontos é <b>${k + 1}. ${DIMENSOES[k].nome}</b>. Estes documentos do acervo ajudam a começar.`;
  return { k, ids, intro };
}

function texto(r, L) {
  return ['AUTOAVALIAÇÃO DE COMPETÊNCIAS EM IA PARA ESTUDANTES', `Marcos da IA na Educação · ${hoje()}`, `Etapa: ${CONTEXTOS[E.ctx]}`, '',
    `Índice geral: ${r.indice} de 100 (faixa ${NIVEIS[faixa(r.indice)][0]})`, '',
    ...DIMENSOES.flatMap((d, i) => [`${i + 1}. ${d.nome}: ${r.dims[i]} (${NIVEIS[faixa(r.dims[i])][0]})`,
      ...ITENS.filter(q => q.di === i).map(q => `   ${i * 3 + q.ni + 1}. ${q.frase}\n       Competência ${q.cod}, ${q.nome} (UNESCO, 2025, p. ${q.pag})\n       Resposta: ${RESPOSTAS[E.resp[i * 3 + q.ni]]}`), '']),
    'O QUE LER PRIMEIRO', ...L.ids.map(id => `- ${FICHAS[id][0]}: https://valantien.github.io/marcos-ia-educacao/#/read/${id}`), '',
    AVISO, `Fonte das competências:\n${REFERENCIA}\n`, 'https://valantien.github.io/marcos-ia-educacao/autoavaliacao-estudantes/', ''].join('\n');
}

function telaResultado() {
  const r = calcula(E.resp), L = leituras(r.dims), nv = faixa(r.indice);
  mostra(`<div class="aa-res">
    <div class="aa-topo"><h2>Seu resultado</h2><p class="ajuda">${hoje()} · ${CONTEXTOS[E.ctx]}</p></div>
    <section class="aa-rel" aria-labelledby="rel-t">${folha(r)}<div><h3 id="rel-t">Seu relatório em PDF</h3><p>Uma página com seus pontos por dimensão, o gráfico e as 12 competências. Bom para guardar, mostrar a um professor ou comparar daqui a alguns meses.</p>
      <button class="btn primary" id="imprimir">Gerar relatório em PDF</button><p class="ajuda">Na janela que abrir, escolha “Salvar como PDF”. Também dá para imprimir.</p></div></section>
    <div class="aa-num aa-cartao"><p><span class="rot">Índice geral</span><b>${r.indice}</b> de 100</p><p><span class="rot">Faixa</span><b>${NIVEIS[nv][0]}</b></p><p class="ajuda">${NIVEIS[nv][1]} <a href="#fonte">UNESCO, 2025, p. ${NIVEIS[nv][2]}</a></p></div>
    <div class="aa-duas">
      <section class="aa-cartao"><h3>As quatro dimensões</h3><div class="aa-radar">${radar(r.dims)}${radar(r.dims, true)}</div></section>
      <section class="aa-cartao"><h3>Pontos por dimensão</h3><ul class="aa-barras">${DIMENSOES.map((d, i) =>
        `<li><span class="nm">${i + 1}. ${d.nome}</span><span class="pt"><b>${r.dims[i]}</b> ${NIVEIS[faixa(r.dims[i])][0]}</span><span class="trilho"><i style="width:${r.dims[i]}%"></i></span></li>`).join('')}</ul><p class="ajuda">Os traços marcam 34 e 67, onde começam Aplicar e Criar. A numeração das dimensões segue a <a href="#fonte">UNESCO (2025, p. 19)</a>.</p></section>
    </div>
    <section class="aa-cartao"><h3>As 12 competências</h3><p class="ajuda">Suas respostas no quadro da UNESCO (2025, p. 19): quatro dimensões, que o documento chama de aspectos, em três níveis. Quanto mais cheia a barra, mais frequente a prática.</p>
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
  $('#imprimir').onclick = () => { const nome = document.title; document.title = 'Relatório de competências em IA para estudantes - ' + hoje().replace(/\//g, '-'); addEventListener('afterprint', () => { document.title = nome; }, { once: true }); print(); };
  $('#refazer').onclick = () => { E.resp.fill(null); E.i = 0; telaInicio(); };
}

const INICIO = palco.innerHTML;
function liga() { $('#comecar').onclick = telaContexto; }
function telaInicio() { mostra(INICIO, 'inicio'); liga(); }
document.body.dataset.tela = 'inicio'; liga();
// link da fonte: rola até a referência sem mudar o endereço
document.addEventListener('click', e => { const a = e.target.closest('a[href="#fonte"]'); if (!a) return; e.preventDefault(); const f = $('#fonte'); f.scrollIntoView({ block: 'center' }); f.focus({ preventScroll: true }); });
})();
