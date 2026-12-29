/* Gerador de declaração de uso de IA · Marcos da IA na Educação
 *
 * Adaptado do "Gerador de declaração de uso de IA", de Frederico Schmitt Kremer
 * (projeto IA para Pesquisa), código MIT e textos CC BY 4.0:
 * https://github.com/IA-para-Pesquisa-Academica/Gerador-de-declaracao-de-uso-de-IA
 * O que mudou está em LICENSE.md, nesta pasta.
 *
 * Tudo roda no navegador: nada é enviado nem guardado. O index.html ainda proíbe
 * qualquer envio pela página (Content-Security-Policy, connect-src 'none').
 */
"use strict";
(() => {

/* ───── listas ───── [id, português, inglês] */
const FASES = [
  ["concepcao", "concepção", "conception"],
  ["coleta", "coleta de dados", "data collection"],
  ["analise", "análise de dados", "data analysis"],
  ["codigo", "geração de códigos", "code generation"],
  ["redacao", "redação", "writing"],
  ["revisao", "revisão", "revision"],
  ["submissao", "submissão", "submission"],
];
const FINS = [
  ["gramatical", "revisão ortográfica e gramatical", "spelling and grammar checking"],
  ["aprimorar", "aprimoramento da redação", "improvement of the writing"],
  ["texto", "geração de trechos do texto", "generation of passages of the text"],
  ["traducao", "tradução", "translation"],
  ["formatacao", "formatação do texto", "text formatting"],
  ["transcricao", "transcrição de áudio ou vídeo", "transcription of audio or video"],
  ["sumarizar", "sumarização", "summarisation"],
  ["tabelas", "estruturação de tabelas", "structuring of tables"],
  ["consistencia", "análise de consistência", "consistency checking"],
  ["planejar", "organização do planejamento", "organisation of the work plan"],
  ["esbocos", "elaboração de esboços ou mapas conceituais", "preparation of outlines or concept maps"],
  ["ideias", "sugestão de hipóteses ou perguntas", "suggestion of hypotheses or questions"],
  ["busca", "busca preliminar de referências", "preliminary search for references"],
  ["analisar", "apoio à análise de dados", "support for data analysis"],
  ["sinteticos", "geração de dados sintéticos ou simulações", "generation of synthetic data or simulations"],
  ["gerarcodigo", "geração ou correção de código", "generation or correction of code"],
  ["figuras", "criação ou edição de figuras", "creation or editing of figures"],
  ["graficos", "criação de gráficos a partir de dados", "creation of charts from data"],
  ["midia", "criação de áudio ou vídeo", "creation of audio or video"],
];
const FERRAMENTAS = [
  ["Uso geral", ["ChatGPT (OpenAI)", "Claude (Anthropic)", "Copilot (Microsoft)", "DeepSeek", "Gemini (Google)", "Grok (xAI)", "Llama (Meta)", "Mistral", "NotebookLM (Google)", "Qwen (Alibaba)"]],
  ["Busca e literatura", ["ASReview", "Connected Papers", "Consensus", "Elicit", "Litmaps", "Perplexity", "Rayyan", "Research Rabbit", "Scite", "Semantic Scholar"]],
  ["Escrita, revisão e tradução", ["DeepL", "Grammarly", "LanguageTool", "Paperpal", "Trinka", "Writefull"]],
  ["Código", ["Claude Code", "Codex CLI", "Cursor", "Gemini CLI", "GitHub Copilot", "Jupyter AI", "Windsurf"]],
  ["Imagem", ["BioRender (recursos de IA)", "DALL-E", "Midjourney", "Stable Diffusion"]],
  ["Transcrição", ["Otter.ai", "Whisper (OpenAI)"]],
];
const OUTRO = "__outro";

/* Confirmações: nenhuma vem marcada. Só entra na declaração o que a pessoa marcar.
 * "regras" diz em quais modelos a frase aparece e que artigo a sustenta. */
const CONFIRMA = [
  { id: "revisao", rotulo: "Revisei e validei todo o conteúdo produzido com IA",
    regras: { capes: "CAPES 494, arts. 31 e 32", cnpq: "CNPq 3.004, art. 6º, § 1º", cne: "CNE/CP 1, art. 10, § 1º", livre: "" },
    pt: "Todo o conteúdo produzido com esse auxílio foi integralmente revisado e validado por mim. A responsabilidade pelo conteúdo final é integral e indelegável.",
    en: "All content produced with this assistance was fully reviewed and validated by me. Responsibility for the final content is entire and non-delegable." },
  { id: "referencias", rotulo: "Conferi, uma a uma, se as referências existem e estão corretas",
    regras: { capes: "CAPES 494, arts. 29, IV, e 30, IV", cnpq: "CNPq 3.004, art. 6º", cne: "CNE/CP 1, art. 10, § 1º", livre: "" },
    pt: "A existência e a exatidão de cada referência citada foram verificadas individualmente.",
    en: "The existence and accuracy of every cited reference were checked individually." },
  { id: "nucleo", rotulo: "As ideias centrais, a análise e as conclusões são minhas",
    regras: { capes: "CAPES 494, art. 30, I e V", cne: "CNE/CP 1, art. 10", livre: "" },
    pt: "A concepção do trabalho, a interpretação dos resultados e as conclusões são de minha autoria intelectual.",
    en: "The conception of the work, the interpretation of results and the conclusions are my own intellectual work." },
  { id: "autoria", rotulo: "Nenhuma IA aparece como autora ou coautora",
    regras: { capes: "CAPES 494, art. 30, III", cnpq: "CNPq 2.664, art. 9º, I, d", cne: "CNE/CP 1, art. 28, par. único", livre: "" },
    pt: "Nenhuma autoria ou coautoria foi atribuída a sistema de inteligência artificial.",
    en: "No authorship or co-authorship was attributed to an artificial intelligence system." },
  { id: "sigilo", rotulo: "Não inseri conteúdo sigiloso ou restrito nas ferramentas",
    regras: { capes: "CAPES 494, art. 3º, III", cnpq: "CNPq 3.004, art. 7º", livre: "" },
    pt: "Nenhum conteúdo sujeito a sigilo, confidencialidade ou restrição de acesso foi inserido nas ferramentas acima.",
    en: "No confidential or access-restricted content was entered into the tools listed above." },
  { id: "pessoais", rotulo: "Antes de usar, avaliei se era preciso anonimizar dados pessoais",
    regras: { capes: "CAPES 494, art. 2º, par. único (LGPD)", cnpq: "CNPq 3.004, art. 5º, § 1º", livre: "" },
    pt: "Antes do uso das ferramentas, foi avaliada a necessidade de anonimizar dados pessoais ou de adotar outras salvaguardas.",
    en: "Before the tools were used, the need to anonymise personal data or adopt other safeguards was assessed." },
  { id: "termos", rotulo: "Li, nos termos de uso, se meus dados podem treinar modelos",
    regras: { cnpq: "CNPq 3.004, art. 6º, § 2º (planos gratuitos)", livre: "" },
    pt: "Os termos de uso das ferramentas foram consultados quanto à eventual utilização dos dados inseridos para treinamento de modelos.",
    en: "The terms of use of the tools were consulted regarding any use of the submitted data for model training." },
];

/* Finalidades que a CAPES limita: ao marcar, aparece um lembrete ao lado da declaração (não entra no texto). */
const ATENCAO = {
  texto: "A CAPES veda a redação automatizada de seções substantivas, como hipóteses e fundamentação teórica, sem participação intelectual substancial do autor (Portaria 494, art. 30, I).",
  sinteticos: "A CAPES veda apresentar dados sintéticos ou simulações sem declaração e sem fundamentação metodológica explícita. Explique o método no próprio trabalho (Portaria 494, art. 30, II).",
};

/* O que cada regra pede. "ficha" leva à ficha do acervo; "oficial", ao texto na fonte. */
const F = id => "../index.html#/read/" + id;
const DOU = "https://www.in.gov.br/web/dou/-/";
const L = {
  capes: ["Ficha da Portaria CAPES 494/2026", F("2026-portaria-capes-494-ia-pos-graduacao"), "Texto no Diário Oficial", DOU + "portaria-capes-n-494-de-10-de-dezembro-de-2026-750278470"],
  cne: ["Ficha da Resolução CNE/CP 1/2026", F("2026-resolucao-cne-cp-1-diretrizes-ia"), "Texto no Diário Oficial", DOU + "resolucao-cne/cp-n-1-de-11-de-novembro-de-2026-744136563"],
  cnpq: ["Ficha da Portaria CNPq 3.004/2026", F("2026-portaria-cnpq-3004-ia-pesquisa"), "Texto no Diário Oficial", DOU + "portaria-cnpq-n-3.004-de-16-de-novembro-de-2026-745254401"],
};
const PEDE = {
  capes: ["CAPES", () => tipo() === "proposta"
    ? "informar as plataformas, a finalidade do uso e atestar a revisão humana de todo o conteúdo (art. 32). O modelo oficial ainda será publicado pela CAPES: quando sair, use o dela. Em relatórios e prestação de contas, a IA só pode organizar, formatar, revisar a língua e traduzir (art. 33)."
    : "declarar, no próprio trabalho, os sistemas usados e a finalidade (art. 14). A CAPES ainda vai publicar normas sobre o modelo de declaração (art. 39): quando saírem, confira se algo mudou."],
  cnpq: ["CNPq", () => "informar a ferramenta, a versão (quando disponível), a fase da pesquisa e a finalidade (art. 4º). A Portaria CNPq 2.664/2026 já exigia a ferramenta e a finalidade (art. 9º, I, c)."],
  cne: ["CNE", () => "declarar a IA na pesquisa sempre que ela contribuir de forma relevante para textos, análise de dados, revisão bibliográfica, programação ou outras etapas (art. 28). Nos outros trabalhos, pede transparência sobre o uso (art. 10, § 1º). Cada instituição pode definir a forma da declaração (art. 27, § 2º)."],
};

/* Onde colocar: a sugestão é do acervo; a linha "norma" diz o que o documento oficial realmente pede. */
const ONDE = {
  trabalho: "em uma subseção própria da metodologia, com o título “Declaração de uso de IA”. Se o programa tiver formulário, anexe também.",
  artigo: "no lugar que a revista ou o evento indicar. Se não houver indicação, em uma seção curta antes das referências.",
  proposta: "no campo de declaração do formulário ou do sistema. Se não houver campo, em uma seção própria do documento.",
};
const NORMA = {
  capes: () => tipo() === "proposta" ? "prevê um campo obrigatório no formulário (art. 32)." : "pede a declaração no próprio trabalho, sem dizer em qual seção (art. 14).",
  cnpq: () => "pede o campo do sistema; se não houver, uma seção específica no próprio documento (art. 4º, § 1º).",
  cne: () => "não diz onde colocar; a instituição pode definir a forma (art. 27, § 2º).",
};

/* ───── utilidades ───── */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
function el(tag, attrs = {}, ...filhos) {
  const n = document.createElement(tag);
  for (const k in attrs) k === "class" ? n.className = attrs[k] : n.setAttribute(k, attrs[k]);
  n.append(...filhos); return n;
}
const marcado = n => ($(`input[name="${n}"]:checked`) || {}).value;
const regra = () => marcado("regra"), tipo = () => marcado("tipo");
const bases = () => regra() === "capes-cnpq" ? ["capes", "cnpq"] : [regra()];
const tem = b => bases().includes(b);
const idioma = () => marcado("idioma");
const serie = (a, e) => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " " + e + " " + a[a.length - 1];
const semPonto = s => s.trim().replace(/[.;\s]+$/, "");
const v = s => $(s).value.trim();

/* ───── ferramentas ───── */
let conta = 0;
function caixas(grupo, lista) {
  return el("div", { class: "grade" }, ...lista.map(([id, pt]) =>
    el("label", { class: "chk" }, el("input", { type: "checkbox", value: id, "data-grupo": grupo }), el("span", {}, pt))));
}
function grupo(rotulo, lista, nome) {
  const id = "g" + (++conta);
  return el("div", { role: "group", "aria-labelledby": id },
    el("div", { class: "rot", id }, rotulo), caixas(nome, lista));
}
function novaFerramenta(foco) {
  const sel = el("select", { "data-c": "nome" }, el("option", { value: "" }, "Escolha…"),
    ...FERRAMENTAS.map(([t, xs]) => el("optgroup", { label: t }, ...xs.map(x => el("option", { value: x }, x)))),
    el("option", { value: OUTRO }, "Outra (escrever o nome)"));
  const outro = el("input", { type: "text", "data-c": "nome-outro", placeholder: "nome da ferramenta", "aria-label": "Nome da outra ferramenta", hidden: "" });
  sel.addEventListener("change", () => { outro.hidden = sel.value !== OUTRO; if (!outro.hidden) outro.focus(); });
  const rem = el("button", { type: "button", class: "discreto" }, "Remover");
  const bloco = el("div", { class: "cartao ferramenta" },
    el("div", { class: "cab" }, el("h3"), rem),
    el("div", { class: "duas" },
      el("label", { class: "campo" }, "Ferramenta", sel, outro),
      el("label", { class: "campo" }, "Versão ou modelo", el("input", { type: "text", "data-c": "versao", placeholder: "se a ferramenta mostrar" }))),
    grupo("Em que fases da pesquisa?", FASES, "fase"),
    grupo("Para quê?", FINS, "fim"),
    el("label", { class: "campo" }, "Outras finalidades",
      el("input", { type: "text", "data-c": "outros", placeholder: "separe por ponto e vírgula" })));
  rem.addEventListener("click", () => { bloco.remove(); numera(); gerar(); $("#mais").focus(); });
  $("#ferramentas").append(bloco); numera(); mostra();
  if (foco) sel.focus();
}
function numera() {
  const bs = $$(".ferramenta");
  bs.forEach((b, i) => {
    b.querySelector("h3").textContent = "Ferramenta " + (i + 1);
    const r = b.querySelector(".cab button"); r.hidden = bs.length < 2; r.setAttribute("aria-label", "Remover ferramenta " + (i + 1));
  });
}
function lerFerramentas() {
  const l = idioma() === "en" ? 2 : 1;
  return $$(".ferramenta").map(b => {
    const c = k => b.querySelector(`[data-c="${k}"]`).value.trim();
    const g = (k, lista) => [...b.querySelectorAll(`[data-grupo="${k}"]:checked`)].map(i => lista.find(x => x[0] === i.value)[l]);
    return { nome: c("nome") === OUTRO ? c("nome-outro") : c("nome"), versao: c("versao"),
      fases: g("fase", FASES), fins: g("fim", FINS).concat(c("outros").split(";").map(semPonto).filter(Boolean)) };
  }).filter(f => f.nome);
}

/* ───── confirmações ───── */
function montaConfirma() {
  $("#confirma").append(...CONFIRMA.map(c => el("label", { class: "chk", "data-quando": Object.keys(c.regras).join(" ") },
    el("input", { type: "checkbox", value: c.id, "data-confirma": "" }),
    el("span", {}, c.rotulo, el("small", { "data-artigo": c.id })))));
}
const confirmados = () => CONFIRMA.filter(c => bases().some(b => b in c.regras));
const estaMarcado = c => $(`[data-confirma][value="${c.id}"]`).checked;

/* mostra só o que vale para a regra escolhida */
function mostra() {
  const usou = marcado("usou") === "sim", bs = bases();
  $$("[data-quando]").forEach(n => { n.hidden = !n.dataset.quando.split(" ").some(q => bs.includes(q)); });
  $$("[data-usou]").forEach(n => { if (!n.dataset.quando || !n.hidden) n.hidden = !usou; });
  CONFIRMA.forEach(c => { $(`[data-artigo="${c.id}"]`).textContent = bs.map(b => c.regras[b]).filter(Boolean).join(" · "); });
  $("#treino").hidden = !$("#tem-treino").checked;
  const cx = $("#pede"); cx.replaceChildren(...bs.filter(b => PEDE[b]).map(b => {
    const [n, t] = PEDE[b], [f, fu, o, ou] = L[b];
    const p = el("p", {}, el("b", {}, n + ": "), t());
    const lk = el("p", { class: "lk" }, el("a", { href: fu, target: "_blank", rel: "noopener" }, f));
    if (o) lk.append(el("a", { href: ou, target: "_blank", rel: "noopener", class: "ext" }, o));
    return el("div", {}, p, lk);
  }));
  cx.hidden = !cx.childNodes.length;
  const o = el("div", { class: "regra" }, el("p", {}, el("b", {}, "Sugestão: "), ONDE[tipo()]),
    ...bs.filter(b => NORMA[b]).map(b => el("p", {}, el("b", {}, PEDE[b][0] + ": "), NORMA[b]())));
  if (!usou) o.append(el("p", {}, "As normas nacionais tratam de quem usou IA. Se você não usou, declare quando a instituição, a revista ou o formulário pedir."));
  if ($("#onde").textContent !== o.textContent) $("#onde").replaceChildren(o);
}

/* ───── montagem do texto ─────
 * Resultado em partes: [tipo, texto], com tipo "titulo", "p" ou "item". Os três formatos saem delas. */
let PARTES = [];
function fundamento(en) {
  const c = tipo() === "proposta" ? "32" : "14", xs = [];
  if (tem("cnpq")) xs.push(en ? "Portaria CNPq nº 3.004/2026 (art. 4)" : "Portaria CNPq nº 3.004/2026 (art. 4º)");
  if (tem("capes")) xs.push(`Portaria CAPES nº 494/2026 (art. ${c})`);
  if (tem("cne")) xs.push(`Resolução CNE/CP nº 1/2026 (arts. 10 ${en ? "and" : "e"} 28)`);
  if (!xs.length) return "";
  return en ? `, pursuant to ${serie(xs, "and")}, issued by Brazilian federal authorities` : ", nos termos da " + serie(xs, "e da");
}
function treino(en) {
  if (!$("#tem-treino").checked) return "";
  const t = semPonto(v("#tr-tecnica")), d = semPonto(v("#tr-dados")), f = semPonto(v("#tr-fim")), val = semPonto(v("#tr-val"));
  if (!t && !d && !f) return "";
  return en
    ? "This work involved training a predictive artificial intelligence model" + (t && ` (${t})`) + (d && `, on ${d}`) + (f && `, for ${f}`) + "." + (val && ` Validation: ${val}.`)
    : "Este trabalho envolveu o treinamento de modelo de inteligência artificial preditiva" + (t && ` (${t})`) + (d && `, com os dados de ${d}`) + (f && `, para ${f}`) + "." + (val && ` Validação: ${val}.`);
}
function monta() {
  const usou = marcado("usou") === "sim", en = idioma() === "en", falta = [], fs = usou ? lerFerramentas() : [], P = [];
  const tr = usou ? treino(en) : "";
  if (usou && !fs.length && !tr) return { P, falta };
  const sim = confirmados().filter(estaMarcado);
  const nv = f => f.nome + (f.versao ? (en ? ", version " : ", versão ") + f.versao : "");

  P.push(["titulo", en ? "Declaration of use of artificial intelligence" : "Declaração de uso de inteligência artificial"]);
  if (!usou) {
    P.push(["p", en ? "I declare that no artificial intelligence tools were used in the preparation of this work." : "Declaro que não foram utilizadas ferramentas de inteligência artificial na elaboração deste trabalho."]);
    return { P, falta };
  }
  if (fs.length) {
    P.push(["p", (en ? "I declare the use of the following artificial intelligence tools in the preparation of this work" : "Declaro o uso das seguintes ferramentas de inteligência artificial na elaboração deste trabalho") + fundamento(en) + ":"]);
    fs.forEach((f, i) => {
      const um = f.fases.length === 1;
      const partes = [f.fases.length && (en ? "used during " + serie(f.fases, "and") : (um ? "fase de " : "fases de ") + serie(f.fases, "e")),
        f.fins.length && (en ? (f.fins.length === 1 ? "purpose: " : "purposes: ") : (f.fins.length === 1 ? "finalidade: " : "finalidades: ")) + serie(f.fins, en ? "and" : "e")].filter(Boolean);
      P.push(["item", `${i + 1}. **${nv(f)}**` + (partes.length ? ": " + partes.join("; ") : "") + "."]);
      if (!f.fins.length) falta.push(`finalidade de ${f.nome}`);
      if (tem("cnpq") && !f.fases.length) falta.push(`fase da pesquisa em que usou ${f.nome}`);
      if (tem("cnpq") && !f.versao) falta.push(`versão de ${f.nome}, se estiver disponível`);
    });
  } else P.push(["p", tr]);
  sim.forEach(c => P.push(["p", c[en ? "en" : "pt"]]));
  if (fs.length && tr) P.push(["p", tr]);
  if (tem("capes") && tipo() === "proposta" && !sim.some(c => c.id === "revisao")) falta.push("a confirmação de que você revisou todo o conteúdo");
  if ($("#tem-treino").checked && !tr) falta.push("a descrição do modelo treinado");
  return { P, falta };
}

/* ───── formatos ───── */
function texto(P, f) {
  const blocos = [];
  P.forEach(([t, s], i) => {
    if (f === "md") s = t === "titulo" ? "## " + s : s;
    else if (f === "tex") {
      s = s.replace(/[\\&%$#_{}~^]/g, c => ({ "\\": "\\textbackslash{}", "~": "\\textasciitilde{}", "^": "\\textasciicircum{}" })[c] || "\\" + c).replace(/\*\*(.+?)\*\*/g, "\\textbf{$1}");
      if (t === "titulo") s = `\\section*{${s}}`;
    } else s = s.replace(/\*\*(.+?)\*\*/g, "$1");
    if (t === "item" && i && P[i - 1][0] === "item" && f !== "tex") blocos[blocos.length - 1] += "\n" + s; else blocos.push(s);
  });
  return blocos.join("\n\n") + (P.length ? "\n" : "");
}

/* .docx = ZIP com XML dentro, escrito à mão para não depender de biblioteca externa (do gerador original) */
function crc32(bytes) {
  let t = crc32.t; if (!t) { t = crc32.t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } }
  let r = 0xFFFFFFFF; for (const b of bytes) r = (r >>> 8) ^ t[(r ^ b) & 0xFF]; return (r ^ 0xFFFFFFFF) >>> 0;
}
function zip(arqs) {
  const cod = new TextEncoder(), partes = [], central = []; let pos = 0, tam = 0;
  const u16 = x => [x & 255, (x >>> 8) & 255], u32 = x => [x & 255, (x >>> 8) & 255, (x >>> 16) & 255, (x >>> 24) & 255];
  for (const [nome, txt] of arqs) {
    const d = cod.encode(txt), n = cod.encode(nome), info = [...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(33), ...u32(crc32(d)), ...u32(d.length), ...u32(d.length), ...u16(n.length), ...u16(0)];
    const cab = [...u32(0x04034b50), ...info]; partes.push(new Uint8Array(cab), n, d);
    const c = [...u32(0x02014b50), ...u16(20), ...info, ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(pos)]; central.push(new Uint8Array(c), n);
    pos += cab.length + n.length + d.length; tam += c.length + n.length;
  }
  const fim = new Uint8Array([...u32(0x06054b50), ...u16(0), ...u16(0), ...u16(arqs.length), ...u16(arqs.length), ...u32(tam), ...u32(pos), ...u16(0)]);
  return new Blob([...partes, ...central, fim], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
}
function docx(P) {
  const x = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), W = "http://schemas.openxmlformats.org/", H = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
  const par = ([t, s]) => {
    const tit = t === "titulo";
    const runs = s.split(/\*\*(.+?)\*\*/g).map((p, i) => p && `<w:r>${tit || i % 2 ? `<w:rPr><w:b/>${tit ? '<w:sz w:val="26"/>' : ""}</w:rPr>` : ""}<w:t xml:space="preserve">${x(p).replace(/\n/g, '</w:t><w:br/><w:t xml:space="preserve">')}</w:t></w:r>`).join("");
    const pr = tit ? '<w:spacing w:after="240"/>' : t === "item" ? '<w:spacing w:after="80"/><w:ind w:left="567" w:hanging="283"/>' : '<w:spacing w:after="180"/><w:jc w:val="both"/>';
    return `<w:p><w:pPr>${pr}</w:pPr>${runs}</w:p>`;
  };
  const rel = (id, tp, alvo) => `<Relationship Id="${id}" Type="${W}officeDocument/2006/relationships/${tp}" Target="${alvo}"/>`;
  const rels = r => `${H}<Relationships xmlns="${W}package/2006/relationships">${r}</Relationships>`;
  return zip([
    ["[Content_Types].xml", `${H}<Types xmlns="${W}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>`],
    ["_rels/.rels", rels(rel("rId1", "officeDocument", "word/document.xml"))],
    ["word/_rels/document.xml.rels", rels(rel("rId1", "styles", "styles.xml"))],
    ["word/document.xml", `${H}<w:document xmlns:w="${W}wordprocessingml/2006/main"><w:body>${P.map(par).join("")}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1418" w:right="1418" w:bottom="1418" w:left="1418" w:header="709" w:footer="709" w:gutter="0"/></w:sectPr></w:body></w:document>`],
    ["word/styles.xml", `${H}<w:styles xmlns:w="${W}wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/><w:sz w:val="24"/><w:lang w:val="${idioma() === "en" ? "en-US" : "pt-BR"}"/></w:rPr></w:rPrDefault></w:docDefaults></w:styles>`],
  ]);
}

/* ───── tela ───── */
function gerar() {
  mostra();
  const { P, falta } = monta(); PARTES = P;
  const s = $("#saida"), f = v("#formato");
  s.textContent = P.length ? texto(P, f === "docx" ? "txt" : f) : "Escolha ao menos uma ferramenta, e a declaração aparece aqui.";
  s.classList.toggle("vazia", !P.length);
  $("#copiar").disabled = $("#baixar").disabled = !P.length;
  mostraVer();
  const cuidado = P.length && marcado("usou") === "sim" && tem("capes") ? Object.keys(ATENCAO).filter(id => $(`[data-grupo="fim"][value="${id}"]:checked`)).map(id => ATENCAO[id]) : [];
  const a = $("#avisos"), lista = (t, xs) => xs.length ? [el("b", {}, t), el("ul", {}, ...xs.map(x => el("li", {}, x)))] : [];
  a.hidden = !falta.length && !cuidado.length;
  a.replaceChildren(...lista("Ainda falta:", falta), ...lista("Atenção:", cuidado));
}
let tm = 0;
function sinal(t) { $("#sinal").textContent = t; clearTimeout(tm); tm = setTimeout(() => { $("#sinal").textContent = ""; }, 2500); }
function copiar() {
  const t = $("#saida").textContent;
  const velho = () => {
    const c = el("textarea", { style: "position:fixed;opacity:0" }); c.value = t; document.body.append(c); c.select();
    let ok = false; try { ok = document.execCommand("copy"); } catch (e) { } c.remove(); $("#copiar").focus(); sinal(ok ? "Copiado" : "Selecione o texto e copie");
  };
  navigator.clipboard && window.isSecureContext ? navigator.clipboard.writeText(t).then(() => sinal("Copiado"), velho) : velho();
}
function baixar() {
  const f = v("#formato"), b = f === "docx" ? docx(PARTES) : new Blob([$("#saida").textContent], { type: "text/plain;charset=utf-8" });
  const u = URL.createObjectURL(b), a = el("a", { href: u, download: "declaracao-uso-de-ia." + f });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000); sinal("Arquivo gerado");
}

// celular: o resultado fica abaixo das perguntas, então um botão fixo leva até ele (decisão 245).
// Aparece quando já há declaração e ela ainda não chegou à tela; no computador, o CSS o esconde
let abaixo = false;
function mostraVer() { $("#ver").hidden = !(abaixo && !$("#copiar").disabled); }
if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => {
  abaixo = !e.isIntersecting && e.boundingClientRect.top > 0; mostraVer();
}, { rootMargin: "0px 0px -90px 0px" }).observe($(".gd-saida"));
$("#ver").addEventListener("click", () => {
  $(".gd-saida").scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  $("#saida").focus({ preventScroll: true });
});

montaConfirma();
novaFerramenta(false);
$("#mais").addEventListener("click", () => { novaFerramenta(true); gerar(); });
$("#gd").addEventListener("input", gerar);
$("#gd").addEventListener("change", gerar);
$("#gd").addEventListener("submit", e => e.preventDefault());
$("#copiar").addEventListener("click", copiar);
$("#baixar").addEventListener("click", baixar);
gerar();
})();
