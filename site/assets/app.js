// Marcos da IA na Educação: o mapa.
// O acervo inteiro como um grafo 3D: cada esfera, emissor, marco, palavra-chave e
// página do projeto é uma bolha; cada ligação real entre eles é uma linha.
// Os dados vêm de dados.js, gerado por scripts/site.py.
// Baseado no mapa do Second Brain OS (github.com/undefined-ui/second-brain-os, licença MIT).
(() => {
const ICON = {"menu": "<svg class=\"i\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 5h16\"/> <path d=\"M4 12h16\"/> <path d=\"M4 19h16\"/></svg>", "moon": "<svg class=\"i\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\"/></svg>", "sun": "<svg class=\"i\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4\"/> <path d=\"M12 2v2\"/> <path d=\"M12 20v2\"/> <path d=\"m4.93 4.93 1.41 1.41\"/> <path d=\"m17.66 17.66 1.41 1.41\"/> <path d=\"M2 12h2\"/> <path d=\"M20 12h2\"/> <path d=\"m6.34 17.66-1.41 1.41\"/> <path d=\"m19.07 4.93-1.41 1.41\"/></svg>", "arrow-left": "<svg class=\"i\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m12 19-7-7 7-7\"/> <path d=\"M19 12H5\"/></svg>", "arrow-right": "<svg class=\"i\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h14\"/> <path d=\"m12 5 7 7-7 7\"/></svg>", "arrow-up-right": "<svg class=\"i\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 7h10v10\"/> <path d=\"M7 17 17 7\"/></svg>", "x": "<svg class=\"i\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M18 6 6 18\"/> <path d=\"m6 6 12 12\"/></svg>", "rotate-cw": "<svg class=\"i\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8\"/> <path d=\"M21 3v5h-5\"/></svg>", "house": "<svg class=\"i\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/></svg>"};
'use strict';
const THREE = window.THREE, ForceGraph3D = window.ForceGraph3D;
const { LineSegments2, LineSegmentsGeometry, LineMaterial } = window.THREE_LINES;

const G = window.MIE_GRAPH;
const PAGES = window.MIE_PAGES || {};
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const clip = (s, n) => (s = String(s || '')).length > n ? s.slice(0, n).replace(/\s+\S*$/, '') + '…' : s;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const store = {
  get(k, d) { try { const v = localStorage.getItem('mie:' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('mie:' + k, JSON.stringify(v)); } catch { } },
};
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = () => innerWidth <= 760;
const fogNome = { near: 1, far: 2 }; // distância em que os nomes do mapa se apagam

// ------------------------------------------------------------------ palette
const root = getComputedStyle(document.documentElement);
const tok = n => root.getPropertyValue(n).trim();
const COLOR = {
  root: tok('--c-root'), int: tok('--c-int'), fed: tok('--c-fed'), est: tok('--c-est'), mun: tok('--c-mun'), ent: tok('--c-ent'),
  tag: tok('--c-tag'), proj: tok('--c-proj'),
};
const PAPER = new THREE.Color(tok('--paper'));
function readColors() {
  const r = getComputedStyle(document.documentElement);
  for (const k of Object.keys(COLOR)) COLOR[k] = r.getPropertyValue('--c-' + k).trim();
  PAPER.set(r.getPropertyValue('--paper').trim());
}
const LAYERS = [
  { key: 'int', label: 'Internacional' },
  { key: 'fed', label: 'Federal' },
  { key: 'est', label: 'Estadual' },
  { key: 'mun', label: 'Municipal' },
  { key: 'ent', label: 'Entidades' },
  { key: 'tag', label: 'Palavras-chave', off: true }, // desligadas ao abrir (decisão 227): puxam 63% dos fios
];
const TYPE = { root: 'acervo', esfera: 'esfera', emissor: 'emissor', marco: 'marco', tag: 'palavra-chave', doc: 'página', colecao: 'coleção' };
const SELO = { rascunho: 'Rascunho', parcial: 'Parcial', conferido: 'Conferido', 'em-revisao': 'Em revisão' };
const NAT = { vinculante: 'Vinculante', orientador: 'Orientador', 'não vigente': 'Não vigente' };
const REPO = G.repo;
const fmtData = d => { const m = String(d || '').match(/^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?/); if (!m) return d || ''; return m[3] ? `${m[3]}/${m[2]}/${m[1]}` : m[2] ? `${m[2]}/${m[1]}` : m[1]; };
const isRead = n => !!(n && n.read);

// ------------------------------------------------------------------ data
// "Sobre o projeto" não entra no mapa (decisão 227): as páginas ficam em byId, para o menu, a busca e a leitura
const noMapa = n => n.group !== 'proj';
const nodes = G.nodes.filter(noMapa);
const byId = new Map(G.nodes.map(n => [n.id, n]));
const links = G.edges.map(e => ({ source: e.s, target: e.t, s: e.s, t: e.t, kind: e.k, w: e.w || 1, hidden: !!e.h }));
const nbr = new Map(G.nodes.map(n => [n.id, new Set()]));
const linksOf = new Map(G.nodes.map(n => [n.id, []]));
for (const l of links) {
  nbr.get(l.s).add(l.t); nbr.get(l.t).add(l.s);
  linksOf.get(l.s).push(l); linksOf.get(l.t).push(l);
}
const FLAT = G.flat;
const marcos = nodes.filter(n => n.type === 'marco');
const dotOf = n => COLOR[n.group] || COLOR.root;
// for HTML: a CSS variable, so labels and panels follow a theme switch on their own
const cssDot = n => `var(--c-${COLOR[n.group] ? n.group : 'root'})`;

const layerOn = Object.assign(Object.fromEntries(LAYERS.map(l => [l.key, !l.off])), store.get('camadas', {}));
for (const l of LAYERS) if (l.key !== 'tag') layerOn[l.key] = true; // só as palavras-chave ligam e desligam (decisão 238)
// uma palavra-chave desligada aparece sozinha enquanto está aberta ou sob o mouse
const visible = n => n.group === 'root' || !!layerOn[n.group] || (n.type === 'tag' && (n === S.sel || n === S.preview));
const BAN = '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/></svg>';
// selo de vigência (decisão 149), separado do selo de verificação e sem cor de selo
const vigHTML = n => n.status === 'revogado' ? `<span class="tagr" title="Documento revogado: ${esc(n.situacao || '')}">${BAN}revogado</span>` : '';
const seloHTML = n => (n.referencia ? '' : `<span class="selo ${n.selo}">${SELO[n.selo] || n.selo}</span>`) + vigHTML(n);

// ------------------------------------------------------------------ state
const S = {
  mode: 'boot',       // overview | focus | read
  sel: null,          // selected node
  preview: null,      // node hovered in a list, a label or the graph
  lido: null,         // página do projeto aberta na leitura: não tem lugar no mapa
  focus: null,        // Set of ids around the selection
  spin: store.get('spin', !REDUCED),
  t0: performance.now(),
};

// ------------------------------------------------------------------ graph
const stage = $('#stage');
let graph;
try {
  graph = ForceGraph3D({ controlType: 'orbit', rendererConfig: { antialias: true, alpha: true, powerPreference: 'high-performance' } })(stage);
} catch (err) {
  failed(err);
  throw err;
}
const scene = graph.scene();
const camera = graph.camera();
camera.fov = 28; camera.updateProjectionMatrix(); // lente mais longa: as bolinhas ficam redondas até na borda
const controls = graph.controls();
const renderer = graph.renderer();
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

// where each layer settles: a loose continent per collection around the centre
const R = 230;
const ANCHOR = {
  int: [-.92, .32, .2], fed: [.9, .3, -.1], est: [.5, -.8, .42], mun: [-.5, -.8, -.3], ent: [-.1, .1, .95],
  tag: [0, .95, .2], proj: [.5, .15, -.6],
};
// lugares calculados para as 5 esferas nunca se encostarem na tela enquanto o mapa gira: [distância do centro, altura, lado em graus]
const LUGAR5 = { int: [224, .95, 59], fed: [167, .52, 51], est: [225, -.7, 312], mun: [225, -.71, 66], ent: [214, -.76, 188] };
for (const [g, [, y, lon]] of Object.entries(LUGAR5)) {
  const h = Math.sqrt(1 - y * y), a = lon * Math.PI / 180;
  ANCHOR[g] = [h * Math.cos(a), y, h * Math.sin(a)];
}
ANCHOR.tag = [-.8, .35, -.5];
for (const n of nodes) {
  const a = ANCHOR[n.group] || [0, 0, 0];
  const j = () => (Math.random() - .5) * 8;
  n.x = a[0] * 6 + j(); n.y = a[1] * 6 + j(); n.z = a[2] * 6 + j();
  n._o = 0; n._ot = 0; n._s = REDUCED ? 1 : 0; n._sv = 0; n._st = 1; n._ph = Math.random() * 6.28;
  n._appear = { root: 0, esfera: 250, colecao: 300, emissor: 600, marco: 850, doc: 1000, tag: 1150 }[n.type]
    + (n.type === 'marco' || n.type === 'tag' || n.type === 'doc' ? Math.random() * 700 : Math.random() * 200);
}
const home = byId.get('root');
{
  // nuvem redonda: cada nó repousa num lugar fixo; quem tem mais ligações fica mais perto do centro
  const RN = 250, livres = nodes.filter(n => n !== home);
  // primeiro o que aparece ao abrir; as palavras-chave, desligadas, entram depois nos vãos e não deixam buraco no mapa (decisão 247)
  const fora = n => n.group === 'tag', docs = livres.filter(n => !fora(n)), tags = livres.filter(fora);
  for (const grupo of [docs, tags]) {
    const ordem = [...grupo].sort((a, b) => nbr.get(b.id).size - nbr.get(a.id).size);
    ordem.forEach((n, i) => { n._alvo = RN * (.36 + .64 * Math.cbrt((i + 1) / ordem.length)); });
  }
  let semente = 7; const rnd = () => (semente = (semente * 16807) % 2147483647) / 2147483647 - .5;
  for (const n of livres) {
    const a = ANCHOR[n.group] || [0, 0, 0];
    const v = [a[0] + rnd() * 1.5, a[1] + rnd() * 1.5, a[2] + rnd() * 1.5], m = Math.hypot(...v) || 1;
    [n.x, n.y, n.z] = v.map(c => c / m * n._alvo);
    if (n.type === 'esfera') [n.x, n.y, n.z] = a.map(c => c * (LUGAR5[n.group] || [215])[0]);
  }
  const espalha = (grupo, outros, alcance) => { for (let k = 0; k < 160; k++) {
    for (const n of grupo) {
      if (n.type === 'esfera') continue;
      let x = 0, y = 0, z = 0;
      for (const o of outros) {
        if (o === n) continue;
        const dx = n.x - o.x, dy = n.y - o.y, dz = n.z - o.z, q = dx * dx + dy * dy + dz * dz + 40;
        if (q < alcance) { const f = 420 / q / Math.sqrt(q) * (o.type === 'esfera' ? 70 : 16); x += dx * f; y += dy * f; z += dz * f; }
      }
      const pas = Math.min(1, 7 / (Math.hypot(x, y, z) || 1));
      n.x += x * pas; n.y += y * pas; n.z += z * pas;
      const m = Math.hypot(n.x, n.y, n.z) || 1, e = 1 + (n._alvo / m - 1) * .35;
      n.x *= e; n.y *= e; n.z *= e;
    }
  } };
  espalha(docs, docs, 40000);
  espalha(tags, livres, 16000);
  for (const n of livres) { n.fx = n.x; n.fy = n.y; n.fz = n.z; n._base = [n.x, n.y, n.z]; n._d = [0, 0, 0]; }
}
home.fx = 0; home.fy = 0; home.fz = 0;

const GEO = {
  sphere: new THREE.SphereGeometry(1, 32, 22),
  gem: new THREE.IcosahedronGeometry(1, 0),
  oct: new THREE.OctahedronGeometry(1, 0),
  tet: new THREE.TetrahedronGeometry(1, 0),
  shell: new THREE.SphereGeometry(1, 40, 28),
};
const TOOLISH = new Set(['doc']);
const SHELLED = new Set(['root', 'esfera', 'colecao']);
const SHELL_K = { root: 1.9, marco: 1.38 };
const shellK = n => SHELL_K[n.type] || 1.7;
const coreK = n => n.type === 'root' ? 1.15 : n.type === 'tag' ? .9 : n.type === 'doc' ? 1.1 : 1;
// no modo claro, bolha translúcida sobre o creme fica acinzentada: lá elas são mais cheias, com mais cor própria e menos névoa
const LIGHT = () => document.documentElement.dataset.theme === 'light';
let cheia = false;
const maxO = () => 1;
const brilho = n => n.status === 'revogado' ? .05 : cheia ? .42 : n.type === 'root' ? .22 : .14;
// Escada de tamanhos (teste 21/12/2026): Centro > Esferas > Coleções > Emissores > Marcos > Referências e Palavras-chave
function nodeRadius(n) {
  if (n.type === 'root') return 14.5;
  if (n.type === 'esfera') return 10.5;
  const lig = Math.sqrt(nbr.get(n.id).size);
  return n.type === 'tag' ? 2.4 + Math.min(3.4, lig * .62) : n.type === 'marco' || n.type === 'doc' ? 3.4 + Math.min(4.6, lig * 1.05) : 5.4 + Math.min(6, lig * 1.15);
  if (n.type === 'esfera') return 11.5;
  if (n.type === 'colecao') return 9.0;
  if (n.type === 'emissor') {
    const docs = Math.max(1, Math.round((n.val - 5) / 1.5));
    return 5.0 + Math.min(2.2, Math.log2(1 + docs) * 0.55);
  }
  if (n.type === 'doc') return 4.0;
  if (n.type === 'tag') return 2.6 + Math.min(2.0, Math.log2(1 + (n.count || 1)) * 0.38);
  if (n.type === 'marco') {
    const grau = Math.max(0, (n.val - 3) / 0.9);
    if (n.referencia) return 2.4 + Math.min(0.6, Math.log2(1 + grau) * 0.24);
    return 4.0 + Math.min(0.9, Math.log2(1 + grau) * 0.34);
  }
  return Math.cbrt(n.val) * 3.1;
}

const haloTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,.75)'); g.addColorStop(.3, 'rgba(255,255,255,.32)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
})();
const ringTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d');
  x.strokeStyle = '#fff'; x.lineWidth = 7; x.beginPath(); x.arc(64, 64, 56, 0, Math.PI * 2); x.stroke();
  return new THREE.CanvasTexture(c);
})();
// a soft rim, brighter at the edge than the middle: the "bubble" around hubs
const rimMaterial = color => new THREE.ShaderMaterial({
  uniforms: { color: { value: new THREE.Color(color) }, opacity: { value: 0 } },
  vertexShader: `varying vec3 vN; varying vec3 vV;
    void main(){ vec4 mv = modelViewMatrix * vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `uniform vec3 color; uniform float opacity; varying vec3 vN; varying vec3 vV;
    void main(){ float f = 1. - abs(dot(normalize(vN), normalize(vV))); float a = pow(f, 2.2) * (1. - smoothstep(.78, 1., f)) * .85; gl_FragColor = vec4(color, a * opacity); }`,
  transparent: true, depthWrite: false,
});

// meio-termo entre 2D e 3D (decisão 220): cor quase chapada, sombra suave de um lado só e granulado de papel; sem ponto de brilho
const SOMBRA = { value: .6 }; // quanto da cor sobra no lado escuro; no modo claro a sombra é mais leve (ajustaClaro)
function suaveMaterial(c, n, facetado) {
  const m = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: n._o });
  m.customProgramCacheKey = () => 'suave' + facetado;
  m.onBeforeCompile = sh => {
    sh.uniforms.sombra = SOMBRA;
    sh.vertexShader = 'varying vec3 vNs; varying vec3 vPs;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vNs = normalMatrix * normal; vPs = (modelViewMatrix * vec4(position, 1.)).xyz;`);
    sh.fragmentShader = 'uniform float sombra; varying vec3 vNs; varying vec3 vPs;\n' + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      vec3 ns = normalize(${facetado ? 'cross(dFdx(vPs), dFdy(vPs))' : 'vNs'});
      float luz = smoothstep(-.35, .95, dot(ns, normalize(vec3(-.5, .62, .6))));
      diffuseColor.rgb *= mix(sombra, 1.04, luz);`).replace('#include <dithering_fragment>', `#include <dithering_fragment>
      float gr = fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233))) * 43758.5453);
      gl_FragColor.rgb *= 1. - gr * mix(.12, .07, step(.7, sombra));`);
  };
  return m;
}
function makeNode(n) {
  const g = new THREE.Group();
  const r = nodeRadius(n);
  const geo = n.type === 'root' ? GEO.gem : n.type === 'tag' ? GEO.tet : TOOLISH.has(n.type) ? GEO.oct : GEO.sphere;
  const c = new THREE.Color(dotOf(n));
  const mat = n.type !== 'root' ? suaveMaterial(c, n, geo !== GEO.sphere) : new THREE.MeshStandardMaterial({
    color: c, emissive: c.clone(), emissiveIntensity: .22, roughness: .32, metalness: 0,
    transparent: true, opacity: n._o, flatShading: geo !== GEO.sphere,
  });
  if (n.status === 'revogado') { mat.wireframe = true; mat.emissiveIntensity = .05; } // marco revogado vazado (decisão 149)
  const core = new THREE.Mesh(geo, mat);
  core.scale.setScalar(r * coreK(n));
  if (geo === GEO.tet) core.rotation.set(Math.random() * 6.28, Math.random() * 6.28, 0);
  if (n.type === 'root') {
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, color: c.clone(), transparent: true, depthWrite: false, opacity: 0 }));
    halo.scale.setScalar(r * 7);
    halo.renderOrder = -2;
    g.add(halo);
    n._halo = halo;
  }
  g.add(core);
  if (n.type === 'esfera') mat.fog = false; // sempre na cor cheia, mesmo no fundo da nuvem
  n._core = core; n._r = r; n._shell = null;
  if (SHELLED.has(n.type)) {
    const shell = new THREE.Mesh(GEO.shell, rimMaterial(dotOf(n)));
    shell.scale.setScalar(r * shellK(n));
    shell.renderOrder = 2;
    g.add(shell);
    n._shell = shell;
  }
  return g;
}

graph
  .backgroundColor('rgba(0,0,0,0)')
  .showNavInfo(false)
  .nodeId('id')
  .nodeVal('val')
  .nodeThreeObject(makeNode)
  .nodeLabel(() => '') // o nome aparece no próprio mapa
  .linkVisibility(false)
  .enableNodeDrag(false)
  .warmupTicks(REDUCED ? 110 : 6)
  .cooldownTicks(320)
  .d3AlphaDecay(.016)
  .d3VelocityDecay(.34)
  .onNodeHover(n => { setPreview(n && n._o > .05 ? n : null, 'graph'); })
  .onNodeClick(n => onPick(n))
  .onBackgroundClick(() => { if (S.mode === 'focus') go('root'); })
  .onEngineTick(() => updateLinkPositions())
  .graphData({ nodes, links: links.filter(l => noMapa(byId.get(l.s)) && noMapa(byId.get(l.t))) });

// tira a tooltip de dentro do #stage (z-index 0) para ficar sempre acima dos rótulos do grafo
const ttEl = stage.querySelector('.float-tooltip-kap');
if (ttEl) document.body.appendChild(ttEl);

// forces: structure pulls tight, cross-references loose, every layer to its continent
const CONTAINS = { root: 150, esfera: 58, colecao: 50, emissor: 26 };
const DIST = { link: 80, related: 70, tag: 90 };
const STR = { link: .05, related: .12, tag: .03 };
const CHARGE = { root: -600, esfera: -300, colecao: -260, emissor: -120, marco: -70, doc: -50, tag: -40 };
graph.d3Force('link')
  .distance(l => l.kind === 'contains' ? (l.hidden ? 130 : CONTAINS[byId.get(l.s).type] || 30) : DIST[l.kind] || 60)
  .strength(l => {
    if (l.kind === 'contains') return l.hidden ? .012 : byId.get(l.s).type === 'root' ? .35 : .85;
        return STR[l.kind] ?? .05;
  });
graph.d3Force('charge').strength(n => CHARGE[n.type] ?? -20).distanceMax(360);
graph.d3Force('anchor', (() => {
  let ns = [];
  const f = alpha => {
    for (const n of ns) {
      const a = ANCHOR[n.group]; if (!a) continue;
      const k = (n.type === 'esfera' || n.type === 'colecao' ? .14 : n.type === 'emissor' ? .03 : .011) * alpha;
      n.vx += (a[0] * R - n.x) * k; n.vy += (a[1] * R - n.y) * k; n.vz += (a[2] * R - n.z) * k;
    }
  };
  f.initialize = x => { ns = x; };
  return f;
})());

// lights travel with the camera, so a bubble always reads as round
graph.lights([new THREE.AmbientLight(0xffffff, .75), new THREE.HemisphereLight(0xffffff, 0xA8A7A1, .55)]);
const key = new THREE.DirectionalLight(0xffffff, 1.6);
key.position.set(-.6, 1, .8);
camera.add(key);
scene.add(camera);
scene.fog = new THREE.Fog(PAPER, 400, 1600);

controls.enableDamping = true;
controls.dampingFactor = .085;
controls.rotateSpeed = .55;
controls.zoomSpeed = .9;
controls.minDistance = 18;
controls.maxDistance = 2600;
controls.autoRotateSpeed = .3;

// ------------------------------------------------------------------ edges
// One draw call for every edge, with per-vertex colour and alpha so each edge
// can fade on its own; a second, thicker layer for the edges of the selection.
const VL = links.filter(l => !l.hidden && noMapa(byId.get(l.s)) && noMapa(byId.get(l.t)));
const REPOUSO = .18; // curva de todos os fios em repouso; o mouse não muda a curva, só acende e puxa
for (const l of VL) { l._S = byId.get(l.s); l._T = byId.get(l.t); l._a = 0; l._at = 0; l._bv = 0; l._var = .75 + Math.random() * .5; l._b = REPOUSO * l._var; l._lado = Math.random() < .5 ? -1 : 1; }
const KIND_A = { contains: .3125, link: .3125, related: .625, tag: .1875 }; // fios em repouso: vezes .8 do material = 25%, 50% e 15% (decisão 220)
// each edge is a soft arc of SEG pieces, coloured from one end to the other
const SEG = 28;
const CURVA = .27; // quanto o fio se afasta da reta quando o nó está aberto
const FORA = new THREE.Vector3(), LADO = new THREE.Vector3();
const CTRL = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), D_ = new THREE.Vector3();
function ctrlOf(l) {
  const a = l._S, b = l._T;
  D_.set(b.x - a.x, b.y - a.y, b.z - a.z);
  const len = D_.length() || 1;
  CTRL.set((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
  // o arco se abre para fora da nuvem; um leve desvio lateral evita que algum fio pareça reto
  const b0 = l._b || 0;
  if (!b0) return CTRL;
  const dir = D_.divideScalar(len), fora = FORA.copy(CTRL);
  fora.addScaledVector(dir, -fora.dot(dir));
  const lado = LADO.crossVectors(dir, UP);
  if (fora.length() < 1) fora.copy(lado);
  fora.normalize().addScaledVector(lado.normalize(), .35 * (l._lado || 1)).normalize();
  return CTRL.addScaledVector(fora, len * b0);
}
function arcAt(l, k, c, out, o) {
  const a = l._S, b = l._T, u = 1 - k;
  out[o] = u * u * a.x + 2 * u * k * c.x + k * k * b.x;
  out[o + 1] = u * u * a.y + 2 * u * k * c.y + k * k * b.y;
  out[o + 2] = u * u * a.z + 2 * u * k * c.z + k * k * b.z;
}
const lpos = new Float32Array(VL.length * SEG * 6);
const lcol = new Float32Array(VL.length * SEG * 8);
function paintEdge(l, i) {
  const a = new THREE.Color(dotOf(l._S)), b = new THREE.Color(dotOf(l._T)), m = new THREE.Color();
  for (let s = 0; s < SEG; s++) {
    const o = (i * SEG + s) * 8;
    m.copy(a).lerp(b, s / SEG); lcol[o] = m.r; lcol[o + 1] = m.g; lcol[o + 2] = m.b;
    m.copy(a).lerp(b, (s + 1) / SEG); lcol[o + 4] = m.r; lcol[o + 5] = m.g; lcol[o + 6] = m.b;
  }
}
VL.forEach(paintEdge);
// edges fade a little in the middle, so the web reads as threads between bubbles
const MIDA = new Float32Array(SEG + 1).map((_, s) => 1 - .45 * Math.sin(Math.PI * s / SEG));
const lgeo = new THREE.BufferGeometry();
lgeo.setAttribute('position', new THREE.BufferAttribute(lpos, 3).setUsage(THREE.DynamicDrawUsage));
lgeo.setAttribute('color', new THREE.BufferAttribute(lcol, 4).setUsage(THREE.DynamicDrawUsage));
const lineMesh = new THREE.LineSegments(lgeo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .8, depthWrite: false, fog: true }));
lineMesh.frustumCulled = false;
lineMesh.renderOrder = -1;
scene.add(lineMesh);

function updateLinkPositions() {
  for (let i = 0; i < VL.length; i++) {
    const l = VL[i];
    if (l._a < .003) continue;
    const c = ctrlOf(l);
    for (let s = 0; s < SEG; s++) {
      const o = (i * SEG + s) * 6;
      arcAt(l, s / SEG, c, lpos, o); arcAt(l, (s + 1) / SEG, c, lpos, o + 3);
    }
  }
  lgeo.attributes.position.needsUpdate = true;
  if (hl.list.length) updateHL();
}

const hl = {
  list: [], o: 0, ot: 0,
  mat: new LineMaterial({ linewidth: 1.1, vertexColors: true, transparent: true, opacity: 0, depthWrite: false, worldUnits: false }),
};
hl.mesh = new LineSegments2(new LineSegmentsGeometry(), hl.mat);
hl.mesh.frustumCulled = false;
hl.mesh.renderOrder = 1;
scene.add(hl.mesh);

function buildHL(list) {
  hl.list = list;
  const geo = new LineSegmentsGeometry();
  const pos = new Float32Array(Math.max(list.length, 1) * SEG * 6), col = new Float32Array(Math.max(list.length, 1) * SEG * 6);
  const m = new THREE.Color();
  list.forEach((l, i) => {
    const a = new THREE.Color(dotOf(l._S)), b = new THREE.Color(dotOf(l._T));
    for (let s = 0; s < SEG; s++) {
      const o = (i * SEG + s) * 6;
      m.copy(a).lerp(b, s / SEG); col[o] = m.r; col[o + 1] = m.g; col[o + 2] = m.b;
      m.copy(a).lerp(b, (s + 1) / SEG); col[o + 3] = m.r; col[o + 4] = m.g; col[o + 5] = m.b;
    }
  });
  geo.setPositions(pos); geo.setColors(col);
  hl.mesh.geometry.dispose();
  hl.mesh.geometry = geo;
  hl.mesh.visible = list.length > 0;
  updateHL();
  buildParticles();
}
function updateHL() {
  const buf = hl.mesh.geometry.attributes.instanceStart.data, arr = buf.array;
  hl.list.forEach((l, i) => {
    const c = ctrlOf(l);
    for (let s = 0; s < SEG; s++) {
      const o = (i * SEG + s) * 6;
      arcAt(l, s / SEG, c, arr, o); arcAt(l, (s + 1) / SEG, c, arr, o + 3);
    }
  });
  buf.needsUpdate = true;
}

// signal dots running outwards from the selection along its edges
const PMAX = 900;
const ppos = new Float32Array(PMAX * 3), pcol = new Float32Array(PMAX * 3);
const pgeo = new THREE.BufferGeometry();
pgeo.setAttribute('position', new THREE.BufferAttribute(ppos, 3).setUsage(THREE.DynamicDrawUsage));
pgeo.setAttribute('color', new THREE.BufferAttribute(pcol, 3));
pgeo.setDrawRange(0, 0);
const dotTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.45, 'rgba(255,255,255,.95)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
})();
const pmat = new THREE.PointsMaterial({ size: 4.6, sizeAttenuation: false, map: dotTex, vertexColors: true, transparent: true, depthWrite: false, opacity: 0 });
pgeo.setAttribute('tam', new THREE.BufferAttribute(new Float32Array(PMAX).map(() => .75 + Math.random() * 1.1), 1));
pmat.onBeforeCompile = sh => { sh.vertexShader = 'attribute float tam;\n' + sh.vertexShader.replace('gl_PointSize = size;', 'gl_PointSize = size * tam;'); };
const points = new THREE.Points(pgeo, pmat);
points.frustumCulled = false;
points.renderOrder = 3;
scene.add(points);
let particles = [];
function buildParticles() {
  particles = [];
  if (REDUCED || !(S.sel || S.preview)) { pgeo.setDrawRange(0, 0); return; }
  for (const l of hl.list) {
    const out = S.preview && (l._S === S.preview || l._T === S.preview) ? l._S === S.preview : l._S === S.sel;
    const far = out ? l._T : l._S;
    const c = new THREE.Color(dotOf(far)).lerp(new THREE.Color(LIGHT() ? '#2A1220' : '#ffffff'), .75);
    const k = 4;
    for (let j = 0; j < k && particles.length < PMAX; j++) {
      particles.push({ l, out, ph: Math.random(), sp: .1 + Math.random() * .16 });
      pcol.set([c.r, c.g, c.b], (particles.length - 1) * 3);
    }
  }
  pgeo.attributes.color.needsUpdate = true;
  pgeo.setDrawRange(0, particles.length);
}
function updateParticles(t) {
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    const k = (t * .001 * p.sp + p.ph) % 1, e = k * k * (3 - 2 * k);
    arcAt(p.l, p.out ? e : 1 - e, ctrlOf(p.l), ppos, i * 3);
  }
  pgeo.attributes.position.needsUpdate = true;
}

// ------------------------------------------------------------------ highlight
// ao passar o mouse, os vizinhos deslizam em direção ao nó, como puxados por um ímã, e voltam quando o mouse sai
const PUXA = .32;
let antes = 0, mexendo = false;
function ima(now) {
  const dt = Math.min(60, now - antes); antes = now; mexendo = false;
  const P = S.preview, Q = S.sel;
  const vP = P && nbr.get(P.id), vQ = Q && nbr.get(Q.id);
  for (const n of nodes) {
    if (!n._base) continue;
    // o nó apontado fica parado onde está, para não fugir do mouse
    if (n === P || n === Q) continue;
    const c = vP && vP.has(n.id) ? P : vQ && vQ.has(n.id) ? Q : null;
    const cp = c && [c.x, c.y, c.z], k = REDUCED ? 1 : 1 - Math.exp(-dt / (c ? 400 : 600));
    let anda = 0;
    for (let i = 0; i < 3; i++) {
      const alvo = c && !REDUCED ? (cp[i] - n._base[i]) * PUXA : 0, dif = alvo - n._d[i];
      n._d[i] += dif * k; anda += Math.abs(dif);
    }
    if (anda < .02) continue;
    mexendo = true;
    n.x = n.fx = n._base[0] + n._d[0]; n.y = n.fy = n._base[1] + n._d[1]; n.z = n.fz = n._base[2] + n._d[2];
    if (n.__threeObj) n.__threeObj.position.set(n.x, n.y, n.z);
  }
}
const fiosDe = () => VL.filter(l => [S.sel, S.preview].some(n => n && (l._S === n || l._T === n)) && visible(l._S) && visible(l._T));
function focusSetOf(n) {
  const s = new Set([n.id]);
  for (const id of nbr.get(n.id)) if (visible(byId.get(id))) s.add(id);
  return s;
}
// esfera escolhida na legenda (decisões 226 e 238): acende uma esfera e apaga o resto do mapa; palavras-chave ligadas a ela também acendem
let esferaSel = null;
const naEsfera = n => !esferaSel || n.group === esferaSel || (n.type === 'tag' && [...nbr.get(n.id)].some(id => byId.get(id).group === esferaSel));
function retarget() {
  const now = performance.now() - S.t0;
  const F = S.focus, P = S.preview && S.preview !== S.sel ? S.preview : null;
  const PN = P ? nbr.get(P.id) : null;
  for (const n of nodes) {
    let o = visible(n) && now >= n._appear ? 1 : 0;
    if (o && F && !F.has(n.id)) o = P && (n === P || PN.has(n.id)) ? .55 : .12;
    if (o && !F && P && n !== P && !PN.has(n.id)) o = .26; // o resto recua
    if (o && !F && esferaSel && !naEsfera(n) && !(P && (n === P || PN.has(n.id)))) o = n.type === 'root' ? .35 : .07;
    n._ot = o;
    n._st = n === S.sel ? 1.45 : n === P ? 1.3 : 1;
  }
  for (const l of VL) {
    const on = l._S._ot > 0 && l._T._ot > 0 && visible(l._S) && visible(l._T);
    let a = on ? KIND_A[l.kind] : 0;
    if (on && F) {
      a = l._S === S.sel || l._T === S.sel ? .55 : F.has(l.s) && F.has(l.t) ? .16 : .025;
    }
    if (on && P && (l._S === P || l._T === P)) a = Math.max(a, .7);
    if (on && !F && esferaSel) a = naEsfera(l._S) && naEsfera(l._T) ? Math.min(.8, KIND_A[l.kind] * 1.5) : .012;
    if (on && !F && P) a = l._S === P || l._T === P ? .5 : .03;
    l._at = a;
  }
}

// ------------------------------------------------------------------ labels
const labelBox = $('#labels');
const labels = new Map();
// mapa inteiro: toda bolha tem nome (decisão 225). Documentos, palavras-chave e páginas usam nome curto e pequeno,
// forte na frente e quase apagado no fundo; com um documento aberto, vale a regra do foco
const miudo = n => n.type === 'marco' || n.type === 'tag' || TOOLISH.has(n.type);
const nomeCurto = t => clip(t.split(' — ')[0].split(': ')[0].replace(/(\d[\d.]*), de .* de (\d{4})$/, '$1/$2').replace(/nº /g, ''), 25);
function labelSet() {
  const want = new Set();
  for (const n of nodes) {
    if (!visible(n)) continue;
    if (!S.focus || n.type === 'root' || n.type === 'esfera' || n.type === 'colecao' || n.type === 'emissor') want.add(n);
  }
  if (S.focus) {
    [...S.focus].map(id => byId.get(id)).sort((a, b) => b.val - a.val).slice(0, 70).forEach(n => want.add(n));
  }
  if (S.preview && visible(S.preview)) want.add(S.preview);
  if (S.preview) [...nbr.get(S.preview.id)].map(id => byId.get(id)).filter(visible).sort((a, b) => b.val - a.val).slice(0, 16).forEach(n => want.add(n));
  return want;
}
function labelHTML(n) {
  if (n.type === 'root') return 'Marcos da IA na Educação';
  if (!S.focus && miudo(n) && n !== S.preview && n !== S.sel) return esc(nomeCurto(n.label));
  if (n.type === 'marco') return esc(clip(n.label.split(' — ')[0], n === S.sel ? 64 : 40));
  return esc(clip(n.label, n === S.sel ? 64 : 40));
}
function refreshLabels() {
  const want = labelSet();
  for (const [id, el] of labels) if (!want.has(byId.get(id))) { el.remove(); labels.delete(id); }
  for (const n of want) {
    let el = labels.get(n.id);
    if (!el) {
      el = document.createElement('div');
      el.className = `lb t-${TOOLISH.has(n.type) ? 'tool' : n.type}`;
      el.style.setProperty('--dot', cssDot(n));
      el.dataset.id = n.id;
      el.style.opacity = '0';
      labelBox.appendChild(el);
      labels.set(n.id, el);
      el._n = n;
    }
    el.innerHTML = labelHTML(n);
    el.classList.toggle('sel', n === S.sel);
    el._p = prio(n);
  }
  for (const [, el] of labels) { el._w = el.offsetWidth; el._h = el.offsetHeight; }
}
labelBox.addEventListener('click', e => { const el = e.target.closest('.lb'); if (el) onPick(byId.get(el.dataset.id)); });
labelBox.addEventListener('mouseover', e => { const el = e.target.closest('.lb'); if (el) setPreview(byId.get(el.dataset.id), 'label'); });
labelBox.addEventListener('mouseout', e => { if (e.target.closest('.lb')) setPreview(null, 'label'); });

const ring = $('#ring');
const V = new THREE.Vector3();
function project(n) {
  V.set(n.x, n.y, n.z).project(camera);
  return { x: (V.x + 1) / 2 * innerWidth, y: (1 - V.y) / 2 * innerHeight, front: V.z < 1 && V.z > -1 };
}
function pxRadius(n, dist) {
  return n._r * n._s * (innerHeight / 2) / (dist * Math.tan(camera.fov * Math.PI / 360));
}
// runs inside the renderer, after the controls moved the camera: no lag
const placed = [];
const PRIO = { root: 6, esfera: 5, colecao: 5, emissor: 4, marco: 3, doc: 2, tag: 2 };
function prio(n) { return n === S.sel ? 9 : n === S.preview ? 8 : (PRIO[n.type] || 1) + (S.focus && S.focus.has(n.id) ? 2 : 0); }
scene.onBeforeRender = () => {
  const cam = camera.position;
  placed.length = 0;
  let dn = 1e9, df = 0; // distância da bolha mais próxima e da mais distante
  if (!S.focus) for (const n of nodes) if (n._o > .05) { const d = cam.distanceTo(V.set(n.x, n.y, n.z)); if (d < dn) dn = d; if (d > df) df = d; }
  const order = [...labels.values()].sort((a, b) => b._p - a._p);
  for (const el of order) {
    const n = el._n;
    const p = project(n);
    const d = cam.distanceTo(V.set(n.x, n.y, n.z));
    const depth = clamp(1 - (d - fogNome.near) / (fogNome.far - fogNome.near), .12, 1);
    let o = n._o * (p.front ? 1 : 0) * (n === S.sel || n === S.preview || n.type === 'esfera' ? 1 : depth) * (S.preview && n._o < .6 ? .55 : 1);
    if (S.focus && !S.focus.has(n.id) && n !== S.preview) o = 0;
    if (!S.focus && esferaSel && n._o < .2) o = 0; // fora da esfera escolhida, sem nome
    if (n.type === 'marco' || n.type === 'tag' || TOOLISH.has(n.type)) o *= S.focus ? 1 : .9;
    const mi = !S.focus && miudo(n) && n !== S.preview && !(S.preview && nbr.get(S.preview.id).has(n.id));
    const perto = mi ? clamp(1 - (d - dn) / (df - dn || 1), 0, 1) : 1; // 1 na frente, 0 no fundo
    if (mi) o *= .05 + .8 * perto ** 3;
    const esc3 = clamp((S.focus ? 640 : 1500) / d, .7, 1.35) * (mi ? .58 + .24 * perto : 1);
    const off = -pxRadius(n, d) - 7 - el._h * (1 + esc3) / 2; // nome acima do nó
    const x0 = p.x - el._w / 2, y0 = p.y + off;
    if (o > .05 && !mi) { // os nomes pequenos podem se sobrepor
      const hit = placed.some(r => x0 < r[2] && x0 + el._w > r[0] && y0 < r[3] && y0 + el._h > r[1]);
      if (hit) o *= el._p >= 8 ? 1 : 0;
      else placed.push([x0 - 4, y0 - 1, x0 + el._w + 4, y0 + el._h + 1]);
    }
    el.style.opacity = o.toFixed(3);
    el.style.pointerEvents = mi ? 'none' : ''; // nome pequeno não atrapalha o clique nem o arrasto; a bolha dele continua clicável
    el.style.visibility = o < .03 ? 'hidden' : 'visible';
    el.style.transform = `translate3d(${p.x.toFixed(1)}px,${(p.y + off).toFixed(1)}px,0) translateX(-50%) scale(${esc3.toFixed(3)})`;
    el.style.zIndex = n === S.sel ? 5 : n.type === 'esfera' || n.type === 'colecao' ? 3 : 1;
  }
  const comAnel = S.mode !== 'overview' ? S.sel : S.preview;
  if (comAnel) {
    const p = project(comAnel), d = cam.distanceTo(V.set(comAnel.x, comAnel.y, comAnel.z));
    const size = pxRadius(comAnel, d) * 2 + 14;
    ring.style.transform = `translate3d(${p.x}px,${p.y}px,0)`;
    ring.style.width = ring.style.height = size + 'px';
    ring.classList.toggle('on', p.front);
  } else ring.classList.remove('on');
};

// ------------------------------------------------------------------ camera
const view = { x: 0, y: 0, tx: 0, ty: 0, w: 0, h: 0 };
const panel = { info: 0, reader: 0, hero: 0, heroTop: innerHeight * .6 };
function measure() {
  panel.info = $('#info').offsetWidth; panel.reader = $('#reader').offsetWidth; panel.hero = $('#hero').offsetWidth;
  // celular: topo do bloco da home, para o mapa ocupar o espaço livre acima dele (ajuste fino, 2026-11-24)
  // mede só com a home aberta e dentro de limites seguros, para uma medida ruim (barra do navegador mudando, bloco escondido) não empurrar o mapa para cima
  const h = $('#hero');
  if (isMobile() && h.offsetHeight && (S.mode === 'overview' || S.mode === 'boot')) {
    const top = h.getBoundingClientRect().top;
    panel.heroTop = clamp(top, innerHeight * .4, innerHeight - 160);
    document.documentElement.style.setProperty('--hero-top', panel.heroTop + 'px');
  }
}
const MOBILE_TOP = 58; // altura da barra de cima no celular
let cheio = false; // mapa em tela cheia: sem o texto da home e sem a barra de cima (decisão 219)
function targetOffset() {
  if (cheio && S.mode === 'overview') return { x: 0, y: isMobile() ? 0 : overviewY() };
  if (isMobile()) return { x: 0, y: S.mode === 'focus' ? innerHeight * .25 : S.mode === 'overview' ? innerHeight / 2 - (MOBILE_TOP + panel.heroTop) / 2 : 0 };
  if (S.mode === 'read') return { x: panel.reader / 2, y: 0 };
  if (S.mode === 'focus') return { x: (panel.info + 16) / 2, y: 0 };
  return { x: -(panel.hero + 28) / 2 * .85, y: overviewY() };
}
// computador: deixa o mapa no meio da altura da tela. O grafo é mais comprido para um lado e muda de altura
// enquanto gira, então mede o que aparece (topo e base) e acompanha devagar. Depois que a pessoa arrasta ou
// dá zoom, a posição fica como está, até a próxima volta à página inicial.
let midY = 0, midHeld = false;
function overviewY() {
  if (S.mode !== 'overview' || midHeld || S.preview || mexendo) return midY;
  let top = Infinity, base = -Infinity;
  for (const n of nodes) {
    if (n.x === undefined || !visible(n)) continue;
    const p = project(n);
    if (!p.front) continue;
    top = Math.min(top, p.y); base = Math.max(base, p.y);
  }
  // o meio fica 8 px abaixo do centro exato, por causa da barra de cima
  if (base > top) midY = clamp((top + base) / 2 + view.y - (innerHeight / 2 + 8), -innerHeight * .2, innerHeight * .2);
  return midY;
}
function applyView(force) {
  if (!force && Math.abs(view.x - view.tx) < .3 && Math.abs(view.y - view.ty) < .3 && view.w === innerWidth && view.h === innerHeight) return;
  view.x = Math.abs(view.x - view.tx) < .3 ? view.tx : lerp(view.x, view.tx, .08);
  view.y = Math.abs(view.y - view.ty) < .3 ? view.ty : lerp(view.y, view.ty, .08);
  view.w = innerWidth; view.h = innerHeight;
  camera.setViewOffset(innerWidth, innerHeight, view.x, view.y, innerWidth, innerHeight);
}

let flight = null;
const SPH = new THREE.Spherical();
function fly(target, dist, { ms = 1800, spin = 1.05, phi = null } = {}) {
  if (REDUCED) { ms = 350; spin = 0; }
  const live = typeof dist === 'function' ? dist : null;
  if (live) dist = live();
  if (!isFinite(dist)) dist = 600;
  const off = camera.position.clone().sub(controls.target);
  const from = new THREE.Spherical().setFromVector3(off);
  const to = new THREE.Spherical(dist, phi ?? clamp(lerp(from.phi, 1.18, .55), .45, 2.4), from.theta + spin);
  flight = {
    t0: performance.now(), ms, from, to, target,
    start: controls.target.clone(),
    bump: Math.min(from.radius, dist) * .32 + Math.abs(from.radius - dist) * .1, live,
  };
  controls.autoRotate = false;
}
const nodeVec = n => new THREE.Vector3(n.x || 0, n.y || 0, n.z || 0);
function stepFlight(now) {
  if (!flight) return;
  const f = flight, k = clamp((now - f.t0) / f.ms, 0, 1), e = ease(k);
  if (f.live) { const d = f.live(); if (isFinite(d)) f.to.radius = d; }
  const tgt = typeof f.target === 'function' ? f.target() : f.target.isVector3 ? f.target : nodeVec(f.target);
  const look = f.start.clone().lerp(tgt, e);
  SPH.set(lerp(f.from.radius, f.to.radius, e) + Math.sin(Math.PI * e) * f.bump,
    lerp(f.from.phi, f.to.phi, e), lerp(f.from.theta, f.to.theta, e));
  camera.position.setFromSpherical(SPH).add(look);
  camera.lookAt(look);
  controls.target.copy(look);
  if (k >= 1) { flight = null; resumeSpin(); }
}
// distance at which a sphere of radius r fits the part of the screen the panels leave free
function fitDistance(r) {
  let w = innerWidth, h = innerHeight;
  if (cheio && S.mode === 'overview') h -= 60; // só a faixa dos botões
  else if (isMobile()) h = S.mode === 'focus' ? h * .46 : S.mode === 'overview' ? (panel.heroTop - MOBILE_TOP) : h;
  // the hero veil is translucent, so the overview may run a little behind it
  else w -= S.mode === 'focus' ? panel.info + 32 : S.mode === 'read' ? panel.reader : (panel.hero + 40) * .6;
  return r * innerHeight / (Math.tan(camera.fov * Math.PI / 360) * Math.max(160, Math.min(w, h)));
}
// the overview looks at the middle of what is shown, not at the origin
function homeCenter() {
  const vis = nodes.filter(n => visible(n) && n.x !== undefined);
  const c = new THREE.Vector3();
  for (const n of vis) c.add(V.set(n.x, n.y, n.z));
  return c.divideScalar(vis.length || 1);
}
function homeDistance() {
  const c = homeCenter();
  const d = nodes.filter(n => visible(n) && n.x !== undefined).map(n => Math.hypot(n.x - c.x, n.y - c.y, n.z - c.z)).sort((a, b) => a - b);
  return clamp(fitDistance(d[Math.floor(d.length * .97)] || 300) * (cheio && !isMobile() ? .82 : 1.12), 300, 2400); // em tela cheia o mapa chega mais perto das bordas
}
function focusDistance(n) {
  const d = [...(S.focus || [])].filter(id => id !== n.id).map(id => { const m = byId.get(id); return Math.hypot(m.x - n.x, m.y - n.y, m.z - n.z); }).sort((a, b) => a - b);
  // frame most of the neighbourhood; one far-flung neighbour should not push the camera away
  const r = d.length ? Math.min(d[Math.floor((d.length - 1) * .85)], d[Math.floor((d.length - 1) / 2)] * 2.2) : n._r * 6;
  return clamp(fitDistance(r) * 1.12, n._r * 20, 1100);
}
let spinTimer = 0;
function resumeSpin() {
  clearTimeout(spinTimer);
  controls.autoRotate = S.spin && !flight && S.mode !== 'read';
  controls.autoRotateSpeed = S.mode === 'overview' ? .3 : .16;
}
controls.addEventListener('start', () => { midHeld = true; flight = null; controls.autoRotate = false; clearTimeout(spinTimer); });
controls.addEventListener('end', () => { clearTimeout(spinTimer); spinTimer = setTimeout(resumeSpin, 5000); });

// ------------------------------------------------------------------ frame loop
// started right after the graph, so it runs before the library renders
let lastLinks = 0, lastIntro = 0;
let booted = false;
function frame(now) {
  requestAnimationFrame(frame);
  // the library builds node objects on its first tick; route once they exist
  if (!booted) {
    if (!home._core) return;
    booted = true; S.t0 = now; retarget(); refreshLabels(); route();
  }
  ima(now);
  stepFlight(now);
  for (const l of VL) {
    // mola: o fio se curva, passa um pouco do ponto e assenta curvo
    const alvo = S.sel && (l._S === S.sel || l._T === S.sel) ? CURVA * l._var : REPOUSO * l._var;
    if (l._b === alvo && !l._bv) continue;
    if (REDUCED) { l._b = alvo; continue; }
    l._bv = (l._bv + (alvo - l._b) * .014) * .9; l._b += l._bv;
    if (Math.abs(l._b - alvo) < .001 && Math.abs(l._bv) < .0005) { l._b = alvo; l._bv = 0; }
  }
  const t = now - S.t0;
  if (t < 2600 && now - lastIntro > 80) { retarget(); lastIntro = now; }
  for (const n of nodes) {
    if (!n._core) continue;
    if (Math.abs(n._o - n._ot) > .004) {
      n._o = lerp(n._o, n._ot, .11);
      if (Math.abs(n._o - n._ot) <= .004) n._o = n._ot;
    }
    if (Math.abs(n._s - n._st) > .002 || Math.abs(n._sv) > .0008) {
      // a small spring: the node pops a little past its size and settles
      n._sv = (n._sv + (n._st - n._s) * .09) * .74; n._s += n._sv;
      if (Math.abs(n._s - n._st) <= .002 && Math.abs(n._sv) <= .0008) { n._s = n._st; n._sv = 0; }
    }
    if (!REDUCED && n._o > .01) {
      // barely-there drift, so the still graph is not a still picture
      const fl = n._r * .07 * (n.type === 'root' ? 0 : 1);
      const fx = Math.sin(now * .00052 + n._ph) * fl, fy = Math.cos(now * .00046 + n._ph * 1.7) * fl, fz = Math.sin(now * .00041 + n._ph * .6) * fl;
      n._core.position.set(fx, fy, fz);
      if (n._shell) n._shell.position.set(fx, fy, fz);
    }
    const show = n._o > .01;
    const br = REDUCED ? 1 : 1 + (n.type === 'root' ? .045 : n.type === 'esfera' || n.type === 'colecao' ? .03 : 0) * Math.sin(now * .0016 + n._ph);
    n._core.material.opacity = n._o * maxO(n);
    n._core.layers.set(show ? 0 : 1);
    if (n.type === 'tag' && !REDUCED) n._core.rotation.y += .004;
    if (n.type === 'root' && !REDUCED) { n._core.rotation.y += .003; n._core.rotation.x += .0012; }  // the collection: a slowly turning icosahedron  // the pyramids turn slowly
    n._core.scale.setScalar(n._r * coreK(n) * n._s * br);
    if (n._shell) {
      n._shell.material.uniforms.opacity.value = n._o * (n === S.sel ? 1 : n.type === 'marco' ? .5 : .75);
      n._shell.layers.set(show ? 0 : 1);
      n._shell.scale.setScalar(n._r * shellK(n) * n._s * (2 - br));
    }
    if (n._halo) {
      n._halo.material.opacity = n._o * (REDUCED ? .5 : .42 + .16 * Math.sin(now * .0016 + n._ph));
      n._halo.scale.setScalar(n._r * 7 * n._s * br);
    }
  }
  let lchg = false;
  for (let i = 0; i < VL.length; i++) {
    const l = VL[i];
    if (Math.abs(l._a - l._at) > .002) {
      l._a = lerp(l._a, l._at, .09);
      for (let s = 0; s < SEG; s++) { const o = (i * SEG + s) * 8; lcol[o + 3] = l._a * MIDA[s]; lcol[o + 7] = l._a * MIDA[s + 1]; }
      lchg = true;
    }
  }
  if (lchg) lgeo.attributes.color.needsUpdate = true;
  hl.o = lerp(hl.o, hl.ot, .07); hl.mat.opacity = hl.o; pmat.opacity = hl.o;
  if (now - lastLinks > 32 || flight || S.sel || S.preview || mexendo) { updateLinkPositions(); lastLinks = now; }
  if (particles.length) updateParticles(now);
  updateRipples(now);
  const dist = camera.position.distanceTo(controls.target);
  fogNome.near = Math.max(dist * .5, dist - 230); fogNome.far = dist + (S.focus ? 420 : 340);
  // no creme, a névoa apagava as bolinhas do fundo: no modo claro ela começa mais longe (decisão 246); os nomes seguem a de antes
  scene.fog.near = LIGHT() ? dist - 40 : fogNome.near; scene.fog.far = LIGHT() ? dist + 900 : fogNome.far;
  const to = targetOffset(); view.tx = to.x; view.ty = to.y;
  applyView(false);
}
requestAnimationFrame(frame);

// ------------------------------------------------------------------ selection
function setPreview(n, src) {
  if (n && !noMapa(n)) n = null;
  if (S.preview === n) return;
  if (!n && S.previewSrc && S.previewSrc !== src) return;
  S.preview = n; S.previewSrc = n ? src : null;
  retarget(); refreshLabels();
  if (n || S.sel) buildHL(fiosDe());
  hl.ot = n || S.sel ? 1 : 0;
  if (n) controls.autoRotate = false; else resumeSpin();
  document.querySelectorAll('.li.hot,.chip.hot').forEach(el => el.classList.remove('hot'));
  if (n) document.querySelectorAll(`[data-go="${CSS.escape(n.id)}"]`).forEach(el => el.classList.add('hot'));
}
function onPick(n) {
  if (!n) return;
  if (n.type === 'root') return go('root');
  if (S.mode === 'read' && isRead(n)) return read(n.id);
  go(n.id);
}
const ripples = [];
function ripple(n) {
  if (REDUCED || !n || !n._core) return;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: ringTex, color: new THREE.Color(dotOf(n)), transparent: true, depthWrite: false, opacity: .8 }));
  sp.position.set(n.x, n.y, n.z); sp.renderOrder = 4;
  scene.add(sp);
  ripples.push({ sp, n, t0: performance.now() });
}
function updateRipples(now) {
  for (let i = ripples.length - 1; i >= 0; i--) {
    const rp = ripples[i], k = clamp((now - rp.t0) / 1100, 0, 1), e = 1 - Math.pow(1 - k, 3);
    rp.sp.position.set(rp.n.x, rp.n.y, rp.n.z);
    rp.sp.scale.setScalar(rp.n._r * (2.4 + e * 9));
    rp.sp.material.opacity = .8 * (1 - k);
    if (k >= 1) { scene.remove(rp.sp); rp.sp.material.dispose(); ripples.splice(i, 1); }
  }
}
function select(n) {
  if (n && n !== S.sel) ripple(n);
  S.sel = n;
  S.focus = n ? focusSetOf(n) : null;
  S.preview = null; S.previewSrc = null;
  retarget();
  buildHL(n ? VL.filter(l => (l._S === n || l._T === n) && visible(l._S) && visible(l._T)) : []);
  hl.ot = n ? 1 : 0;
  refreshLabels();
}

// ------------------------------------------------------------------ routing
function go(id) { const h = id === 'root' ? '#/' : '#/n/' + id; if (location.hash !== h) location.hash = h; else route(); }
function read(id) { const h = '#/read/' + id; if (location.hash !== h) location.hash = h; else route(); }
function parse() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (!h || h === '/') return { mode: 'overview' };
  if (h.startsWith('/read/')) { const [id, sec] = h.slice(6).split('@'); if (sec) pendingAnchor = sec; return { mode: 'read', id }; } // "@seção" abre a página já naquele título
  if (h.startsWith('/n/')) return { mode: 'focus', id: h.slice(3) };
  
  return { mode: 'overview' };
}
function route() {
  const r = parse();
  if (r.legacy) history.replaceState(null, '', '#/read/' + r.id);
  let n = r.id ? byId.get(r.id) : null;
  if (r.id && (!n || n.type === 'root')) { r.mode = 'overview'; n = null; }
  if (r.mode === 'read' && !isRead(n)) r.mode = 'focus';
  if (n && !noMapa(n)) { if (isRead(n)) r.mode = 'read'; else { r.mode = 'overview'; n = null; } }
  S.lido = n && !noMapa(n) ? n : null;
  if (n && !S.lido && n.type !== 'tag' && !visible(n)) { layerOn[n.group] = true; store.set('camadas', layerOn); renderLayers(); }
  const prev = S.sel, prevMode = S.mode;
  S.mode = r.mode;
  document.body.classList.remove('m-overview', 'm-focus', 'm-read', 'booting');
  document.body.classList.add('m-' + r.mode);
  closeContents();
  if (r.mode === 'overview') {
    select(null);
    measure(); applyView(true);
    midHeld = false;
    fly(homeCenter, homeDistance, { ms: prevMode === 'boot' ? 3200 : 1900, spin: prevMode === 'boot' ? 1.7 : .9, phi: 1.2 });
    document.title = 'Marcos da IA na Educação';
    return;
  }
  if (S.lido) {
    if (prev || prevMode === 'boot') { select(null); fly(homeCenter, homeDistance, { ms: 1900, spin: .9, phi: 1.2 }); } else resumeSpin();
    renderReader(n);
    document.title = n.label + ' · Marcos da IA na Educação';
    return;
  }
  if (n !== prev) select(n);
  if (r.mode === 'focus') { renderInfo(n); info.insertAdjacentHTML('beforeend', passos(n)); }
  if (r.mode === 'read') renderReader(n);
  if (n !== prev || prevMode === 'boot') fly(n, () => focusDistance(n), { ms: prevMode === 'boot' ? 2600 : 1800, spin: prevMode === 'boot' ? 1.6 : 1.05 });
  else resumeSpin();
  document.title = n.label + ' · Marcos da IA na Educação';
}
addEventListener('hashchange', route);
// painel do documento (decisão 222): resumo que abre no lugar, copiar citação, compartilhar, anterior e próximo
const svg = d => `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC = {
  esq: svg('<path d="m15 18-6-6 6-6"/>'), dir: svg('<path d="m9 18 6-6-6-6"/>'), baixo: svg('<path d="m6 9 6 6 6-6"/>'), ok: svg('<path d="M20 6 9 17l-5-5"/>'),
  copia: svg('<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>'),
  link: svg('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'),
  envia: svg('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98"/><path d="m15.41 6.51-6.82 3.98"/>'),
};
const partes = t => { const i = t.indexOf(' — '); return i < 0 ? [t, ''] : [t.slice(0, i), t.slice(i + 3)]; };
const resumoDe = n => {
  const t = n.resumo || n.desc || '';
  return t.length <= 220 ? `<p class="desc">${esc(t)}</p>`
    : `<div class="desc desc-mais"><p>${esc(clip(t, 220))}</p><p hidden>${esc(t)}</p><button data-mais aria-expanded="false"><span>Ler mais</span>${IC.baixo}</button></div>`;
};
// no celular abre o menu de compartilhar do aparelho; no computador só copia o link, e o nome do botão diz isso
const podeEnviar = () => !!navigator.share && isMobile();
const extras = n => `<div class="acts2">${n.citar ? `<button data-copia="${esc(n.id)}">${IC.copia}<span>Copiar citação</span></button>` : ''}<button data-envia="${esc(n.id)}">${podeEnviar() ? IC.envia + '<span>Compartilhar</span>' : IC.link + '<span>Copiar link</span>'}</button></div>`;
async function copiar(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch { }
  const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch { } a.remove(); return ok;
}
function aviso(b, ok, t) {
  const antes = b._antes || (b._antes = b.innerHTML);
  b.innerHTML = (ok ? IC.ok : '') + `<span>${ok ? t : 'Não deu para copiar'}</span>`; b.classList.toggle('ok', ok);
  clearTimeout(b._t); b._t = setTimeout(() => { b.innerHTML = antes; b.classList.remove('ok'); }, 1800);
}
async function acaoPainel(t) {
  if (t.dataset.mais !== undefined) {
    const [a, b] = t.parentElement.querySelectorAll('p'), abre = b.hidden;
    a.hidden = abre; b.hidden = !abre; t.setAttribute('aria-expanded', abre); t.firstElementChild.textContent = abre ? 'Ler menos' : 'Ler mais'; return;
  }
  if (t.dataset.copia) return aviso(t, await copiar(byId.get(t.dataset.copia).citar), 'Citação copiada');
  const n = byId.get(t.dataset.envia), base = location.protocol.startsWith('http') ? location.origin + location.pathname : 'https://valantien.github.io/marcos-ia-educacao/';
  const url = base + '#/n/' + n.id;
  if (podeEnviar()) { try { await navigator.share({ title: n.label, url }); } catch { } return; }
  aviso(t, await copiar(url), 'Link copiado');
}
function passos(n) {
  const L = FLAT.map(id => byId.get(id)).filter(m => m && m.type === 'marco'), i = L.indexOf(n);
  if (i < 0) return '';
  const bt = (m, nome, k) => `<button data-go="${esc(m.id)}" title="${esc(m.label)}">${k ? '' : `<span class="seta">${IC.esq}</span>`}<span class="pt"><small>${nome}</small><span>${esc(clip(partes(m.label)[0].replace(/, de \d.*\d{4}$/, ''), 34))}</span></span>${k ? `<span class="seta">${IC.dir}</span>` : ''}</button>`;
  return `<nav class="passos" aria-label="Outros documentos">${bt(L[(i - 1 + L.length) % L.length], 'Anterior', 0)}${bt(L[(i + 1) % L.length], 'Próximo', 1)}</nav>`;
}

// ------------------------------------------------------------------ info panel
const info = $('#info');
const li = (id, meta = '', extra = '') => {
  const n = byId.get(id); if (!n) return '';
  return `<button class="li${extra}" data-go="${esc(id)}" style="--dot:${cssDot(n)}"><span class="d"></span><span>${n.type === 'command' || n.type === 'skill' || n.type === 'script' ? `<code>${esc(n.label)}</code>` : partes(n.label)[1] ? `<b>${esc(partes(n.label)[0])}</b> ${esc(partes(n.label)[1])}` : esc(n.label)}</span>${meta ? `<span class="m">${meta}</span>` : ''}</button>`;
};
const chip = id => { const n = byId.get(id); return n ? `<button class="chip${n.type === 'tag' ? ' tag' : ''}" data-go="${esc(id)}" style="--dot:${cssDot(n)}">${n.type === 'tag' ? '' : '<span class="d"></span>'}${esc(n.label)}</button>` : ''; };
const group = (title, body, count) => body ? `<div class="grp"><h3>${title}${count != null ? `<span>${count}</span>` : ''}</h3>${body}</div>` : '';
const listOf = (ids, meta, max = 14) => {
  if (!ids.length) return '';
  const head = ids.slice(0, max).map(id => li(id, meta ? meta(id) : '')).join('');
  const rest = ids.slice(max);
  return head + (rest.length ? `<div class="restwrap" hidden>${rest.map(id => li(id, meta ? meta(id) : '')).join('')}</div><button class="more" data-more>+ mais ${rest.length}</button>` : '');
};
const edgeIds = (n, kind, dir) => linksOf.get(n.id).filter(l => l.kind === kind && (dir === 'out' ? l.s === n.id : dir === 'in' ? l.t === n.id : true)).map(l => l.s === n.id ? l.t : l.s);
// linha de cima da janela de informação: o texto fica num bloco só ao lado da bolinha, para a segunda linha (quando houver)
// começar alinhada com a primeira palavra
const kicker = (n, ctx) => `<div class="ik" style="--dot:${cssDot(n)}"><span class="sw"></span><span class="ikt">${(n.type === 'marco' && n.referencia) ? 'Referência' : TYPE[n.type]}${ctx ? ` <i>· ${ctx}</i>` : ''}</span></div>`;
const ghBtn = (url, label = 'GitHub') => url ? `<a class="btn t-learn" href="${esc(url)}" target="_blank" rel="noopener">${label} <span class="t-learn-chevron diag">${ICON['arrow-up-right']}</span></a>` : '';

// selos e etiquetas; numa referência sem outra marca não sobra nada, porque a linha de cima já diz "Referência"
const selosDe = n => { const h = seloHTML(n) + (n.correlato ? '<span class="tagc">documento correlato</span>' : ''); return h ? `<div class="selos">${h}</div>` : ''; };
// linha de cima igual no painel do grafo e na ficha: tipo · esfera · emissor (o emissor leva ao grupo dele no mapa)
function linhaMarco(n) {
  const em = byId.get(n.em), esf = em && byId.get(edgeIds(em, 'contains', 'in')[0]);
  return kicker(n, `${esc(esf ? esf.label : '')} · <button data-go="${esc(n.em)}">${esc(em ? em.label : '')}</button>`);
}
function renderInfo(n) {
  let h = `<button class="x" data-close aria-label="Voltar ao mapa inteiro">${ICON.x}</button>`;
  const T = n.type;
  if (T === 'marco') {
    const em = byId.get(n.em);
    const rel = edgeIds(n, 'related'), tags = edgeIds(n, 'tag', 'out');
    // painel curto: um resumo só, para os marcos relacionados aparecerem logo; a ementa fica na ficha
    h += linhaMarco(n) + selosDe(n) +
      `<h2>${esc(n.label)}</h2>` + resumoDe(n) +
      `<div class="meta"><span><b>${esc(fmtData(n.data))}</b></span><span>${esc(NAT[n.nat] || n.natureza)}</span></div>` +
      `<div class="acts"><button class="btn primary t-learn" data-read="${esc(n.id)}">Ler a ficha <span class="t-learn-chevron">${ICON['arrow-right']}</span></button><a class="btn t-learn" href="${esc(n.fonte)}" target="_blank" rel="noopener">Link oficial <span class="t-learn-chevron diag">${ICON['arrow-up-right']}</span></a></div>` + extras(n) +
      group('Marcos relacionados', listOf(rel, id => esc(byId.get(id).ano || ''), 5), rel.length) +
      group('Palavras-chave', tags.length ? `<div class="chips">${tags.map(chip).join('')}</div>` : '', tags.length) +
      group('Mesmo emissor', listOf(edgeIds(em, 'contains', 'out').filter(id => id !== n.id), id => esc(byId.get(id).ano || ''), 5), null);
  } else if (T === 'doc') {
    const P = PAGES[n.id];
    const out = edgeIds(n, 'link', 'out');
    h += kicker(n, 'sobre o projeto') + `<h2>${esc(n.label)}</h2><p class="desc">${esc(n.desc)}</p>` +
      `<div class="acts"><button class="btn primary t-learn" data-read="${esc(n.id)}">Ler a página <span class="t-learn-chevron">${ICON['arrow-right']}</span></button></div>` +
      group('Nesta página', P && P.heads.length ? P.heads.map((x, k) => `<button class="li" data-read="${esc(n.id)}" data-anchor="${esc(x.id)}" style="--dot:var(--rule)"><span class="n">${String(k + 1).padStart(2, '0')}</span><span>${esc(x.t)}</span></button>`).join('') : '') +
      group('Leva a', listOf(out), out.length);
  } else if (T === 'emissor') {
    const ms = edgeIds(n, 'contains', 'out');
    h += kicker(n, esc(n.sub || '')) + `<h2>${esc(n.label)}</h2>` +
      `<div class="meta"><span><b>${ms.length}</b> documento${ms.length !== 1 ? 's' : ''} no acervo</span></div>` +
      group('Marcos', ms.map(id => { const m = byId.get(id); const dot = m.referencia ? '<span class="sd" style="background:var(--soft)" title="Documento de referência"></span>' : `<span class="sd ${m.selo}" title="${SELO[m.selo]}"></span>`; return `<button class="li" data-go="${esc(id)}" style="--dot:${cssDot(m)}">${dot}<span${m.status === 'revogado' ? ' class="rev"' : ''}>${esc(m.label)}</span><span class="m">${esc(m.ano)}${m.status === 'revogado' ? ' · revogado' : ''}</span></button>`; }).join(''), ms.length);
  } else if (T === 'esfera') {
    const ems = edgeIds(n, 'contains', 'out');
    const total = ems.reduce((a, id) => a + edgeIds(byId.get(id), 'contains', 'out').length, 0);
    h += kicker(n) + `<h2>${esc(n.label)}</h2><p class="desc">${esc(n.desc)}</p>` +
      `<div class="meta"><span><b>${total}</b> documentos</span><span><b>${ems.length}</b> emissores</span></div>` +
      `<div class="acts"><a class="btn t-learn" href="acervo.html#esfera=${esc(byId.get(edgeIds(byId.get(ems[0]), 'contains', 'out')[0]).esfera)}">Ver na lista do Acervo <span class="t-learn-chevron">${ICON['arrow-right']}</span></a></div>` +
      group('Emissores', (() => { const c = ems.map(id => edgeIds(byId.get(id), 'contains', 'out').length), mx = Math.max(1, ...c);
        return ems.map((id, k) => li(id, `<span class="bar" style="width:${Math.round(18 + 70 * c[k] / mx)}px"></span>${c[k]}`)).join(''); })(), ems.length);
  } else if (T === 'tag') {
    const ms = edgeIds(n, 'tag', 'in');
    const co = {};
    for (const id of ms) for (const t of edgeIds(byId.get(id), 'tag', 'out')) if (t !== n.id) co[t] = (co[t] || 0) + 1;
    const rel = Object.entries(co).sort((a, b) => b[1] - a[1]).slice(0, 10).map(x => x[0]);
    h += kicker(n) + `<h2>#${esc(n.label)}</h2>` +
      `<div class="meta"><span>em <b>${ms.length}</b> marco${ms.length !== 1 ? 's' : ''}</span></div>` +
      `<div class="acts"><a class="btn t-learn" href="acervo.html#tag=${esc(n.slug)}">Ver na lista do Acervo <span class="t-learn-chevron">${ICON['arrow-right']}</span></a></div>` +
      group('Marcos com esta palavra-chave', listOf(ms, id => esc(byId.get(id).ano || '')), ms.length) +
      group('Aparece junto com', rel.length ? `<div class="chips">${rel.map(chip).join('')}</div>` : '');
  } else if (T === 'colecao') {
    const members = edgeIds(n, 'contains', 'out');
    h += kicker(n) + `<h2>${esc(n.label)}</h2><p class="desc">${esc(n.desc)}</p>` +
      (n.id === 'col:tag'
        ? group('Palavras-chave, das mais usadas', `<div class="chips">${members.sort((a, b) => byId.get(b).count - byId.get(a).count).map(chip).join('')}</div>`, members.length)
        : group('Páginas', listOf(members, null, 20), members.length));
  }
  info.innerHTML = h;
  info.scrollTop = 0;
}
info.addEventListener('click', e => {
  const t = e.target.closest('[data-go],[data-read],[data-close],[data-more],[data-mais],[data-copia],[data-envia]');
  if (!t) return;
  if (t.dataset.mais !== undefined || t.dataset.copia || t.dataset.envia) return void acaoPainel(t);
  if (t.dataset.more !== undefined) { const r = t.previousElementSibling; r.hidden = false; t.remove(); return; }
  if (t.dataset.close !== undefined) return go('root');
  if (t.dataset.read) { pendingAnchor = t.dataset.anchor || null; return read(t.dataset.read); }
  go(t.dataset.go);
});
for (const box of [info, $('#hero'), $('#contents'), $('#reader')]) {
  box.addEventListener('mouseover', e => { const t = e.target.closest('[data-go],[data-node]'); if (t) setPreview(byId.get(t.dataset.go || t.dataset.node), 'list'); });
  box.addEventListener('mouseout', e => { const t = e.target.closest('[data-go],[data-node]'); if (t && !t.contains(e.relatedTarget)) setPreview(null, 'list'); });
}

// ------------------------------------------------------------------ reader
const reader = $('#reader'), rBody = $('#r-body'), rScroll = $('#r-scroll'), rCrumb = $('#r-crumb');
let pendingAnchor = null;
// nomes por extenso dos códigos que a ficha guarda sem acento
const NIVEL = { todos: 'todos os níveis', basica: 'educação básica', 'educacao-infantil': 'educação infantil', 'fundamental-anos-iniciais': 'ensino fundamental (anos iniciais)', 'fundamental-anos-finais': 'ensino fundamental (anos finais)', medio: 'ensino médio', tecnico: 'ensino técnico', 'educacao-profissional': 'educação profissional', superior: 'ensino superior', 'pos-graduacao': 'pós-graduação' };
const LUGAR = { BR: 'Brasil', UE: 'União Europeia', FR: 'França', UK: 'Reino Unido', US: 'Estados Unidos', SP: 'São Paulo', RJ: 'Rio de Janeiro', BA: 'Bahia', PR: 'Paraná', INT: '' };
const maiuscula = t => t ? t[0].toUpperCase() + t.slice(1) : t;
const ondeVale = n => { const [uf, cid] = (n.jurisdicao || '').split('/'); return [maiuscula(n.esfera), cid ? `${cid} (${uf})` : LUGAR[uf] ?? uf].filter(Boolean).join(' · '); };
function fichaHead(n) {
  const em = byId.get(n.em);
  const row = (k, v) => v ? `<tr><th>${k}:</th><td>${v}</td></tr>` : '';
  const tags = (n.temas || []).map(t => `<button class="chip tag" data-go="tag:${esc(t)}" style="--dot:var(--c-tag)">${esc(byId.get('tag:' + t)?.label || t)}</button>`).join(' ');
  return (n.capa ? `<img class="ficha-capa" src="${esc(n.capa)}" alt="Capa do documento: ${esc(n.label)}">` : '') +
    selosDe(n) +
    `<h1>${esc(n.label)}</h1>` +
    (n.referencia
      ? '<p class="verif" style="--sc:var(--soft)"><b>Documento de referência:</b> catalogado pelo maintainer (a conferência em dupla pela curadoria aplica-se apenas aos Marcos).</p>'
      : `<p class="verif" style="--sc:var(--s-${n.selo})"><b>Verificação:</b> ${esc(n.verificacao)}</p>`) + extras(n) +
    `<table class="quadro"><tbody>` +
    row('Ementa', esc(n.desc)) + row('Tipo', esc(n.tipo)) + row('Órgão', esc(n.orgao)) +
    row('ID', esc([n.numero && n.numero !== '—' ? n.numero : '', fmtData(n.data)].filter(Boolean).join(' · '))) +
    row('Esfera', `<button class="chip" data-go="${esc(n.em)}" style="--dot:${cssDot(n)}"><span class="d"></span>${esc(em ? em.label : '')}</button> ${esc(ondeVale(n))}`) +
    row('Natureza', esc(NAT[n.nat] || n.natureza)) + row('Situação', esc(n.situacao)) +
    row('Nível de ensino', esc(maiuscula((n.niveis || []).map(v => NIVEL[v] || v).join(', ')))) +
    row('Palavras-chave', tags) +
    row('Link', `<a class="ext" href="${esc(n.fonte)}" target="_blank" rel="noopener">${esc(n.fonte.replace(/^https?:\/\/(www\.)?/, '').slice(0, 60))}${n.fonte.length > 70 ? '…' : ''}</a>`) +
    `</tbody></table>`;
}
// Glossário: cada parágrafo "**Termo.** definição" vira um verbete (termo à esquerda, definição à direita)
function glossify(root) {
  let dl = null;
  [...root.children].forEach(el => {
    const t = el.tagName === 'P' && el.firstElementChild && el.firstElementChild.tagName === 'STRONG' && el.firstChild === el.firstElementChild ? el.firstElementChild : null;
    if (!t) { dl = null; return; }
    if (!dl) { dl = document.createElement('dl'); dl.className = 'gloss'; el.before(dl); }
    const dt = document.createElement('dt'); dt.textContent = t.textContent.replace(/[.:]\s*$/, '');
    t.remove(); if (el.firstChild && el.firstChild.nodeType === 3) el.firstChild.textContent = el.firstChild.textContent.replace(/^\s+/, '');
    const dd = document.createElement('dd'); while (el.firstChild) dd.appendChild(el.firstChild);
    const row = document.createElement('div'); row.className = 'verbete'; row.append(dt, dd); dl.appendChild(row); el.remove();
  });
}
// páginas do projeto: a abertura é sempre igual, e as que têm quatro seções ou mais ganham o índice "Nesta página", numerado
function abrirPagina(root, P) {
  const abre = root.querySelector('h1 + p:not(.frase-cor), h1 + .frase-cor + p');
  if (abre) abre.classList.add('lede');
  const numera = P.heads.length >= 4; // o Glossário, com duas partes, fica sem índice
  root.classList.toggle('numerada', numera); // o índice e os títulos das seções levam os mesmos números
  if (!numera) return;
  const nav = document.createElement('nav');
  nav.className = 'indice'; nav.setAttribute('aria-label', 'Nesta página');
  nav.innerHTML = '<b>Nesta página</b><ol>' + P.heads.map(x => `<li><a href="#" data-anchor="${esc(x.id)}">${esc(x.t)}</a></li>`).join('') + '</ol>';
  (abre || root.querySelector('h1')).after(nav); // logo depois da abertura, para aparecer sem rolar
}
// anterior e próximo no fim da ficha, com o mesmo desenho do painel (decisão 224)
const passosFicha = (a, b) => {
  const bt = (id, nome, k) => id ? `<a href="#/read/${esc(id)}" data-node="${esc(id)}" title="${esc(byId.get(id).label)}">${k ? '' : `<span class="seta">${IC.esq}</span>`}<span class="pt"><small>${nome}</small><span>${esc(partes(byId.get(id).label)[0].replace(/, de \d.*\d{4}$/, ''))}</span></span>${k ? `<span class="seta">${IC.dir}</span>` : ''}</a>` : '<span></span>';
  return `<nav class="passos na-ficha" aria-label="Outros documentos">${bt(a, 'Anterior', 0)}${bt(b, 'Próximo', 1)}</nav>`;
};
function renderReader(n) {
  const P = PAGES[n.id];
  const i = FLAT.indexOf(n.id), prev = FLAT[i - 1], next = FLAT[i + 1];
  if (n.type === 'marco') {
    rCrumb.innerHTML = linhaMarco(n);
  } else {
    rCrumb.innerHTML = `<b style="color:${cssDot(n)}">sobre o projeto</b>`;
  }
  const rel = n.type === 'marco' ? edgeIds(n, 'related') : [];
  rBody.innerHTML = !P ? '<p>Esta página não carregou. Tente recarregar.</p>' :
    (n.type === 'marco' ? fichaHead(n) : `<h1>${esc(n.label)}</h1>`) + P.html +
    (rel.length ? `<div class="rel"><h4>marcos relacionados</h4>${rel.map(id => li(id, esc(byId.get(id).ano || ''))).join('')}</div>` : '') +
    passosFicha(prev, next) +
    `<div class="src"><a class="ext" href="${esc(REPO)}/blob/main/${esc(n.arquivo || n.src)}" target="_blank" rel="noopener">${n.type === 'marco' ? 'Ver esta ficha no GitHub' : 'Ver esta página no GitHub'}</a></div>`;
  rBody.dataset.doc = n.id;
  if (n.citar) {
    const h = [...rBody.querySelectorAll('h2')].find(x => x.textContent.trim() === 'Como citar'), c = h && h.nextElementSibling;
    if (c) c.insertAdjacentHTML('afterend', `<div class="acts2 cita"><button data-copia="${esc(n.id)}">${IC.copia}<span>Copiar citação</span></button></div>`);
  }
  if (n.id === 'doc:glossario') glossify(rBody);
  rBody.classList.remove('numerada');
  if (P && n.type === 'doc') abrirPagina(rBody, P);
  rScroll.style.scrollBehavior = 'auto';
  rScroll.scrollTop = 0;
  if (pendingAnchor) { const el = rBody.querySelector('#' + CSS.escape(pendingAnchor)); if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 450); pendingAnchor = null; }
  rScroll.style.scrollBehavior = '';
}
reader.addEventListener('click', e => {
  const c = e.target.closest('[data-copia],[data-envia]');
  if (c) return void acaoPainel(c);
  const a = e.target.closest('a[data-anchor]');
  if (a) { e.preventDefault(); const el = rBody.querySelector('#' + CSS.escape(a.dataset.anchor)); if (el) el.scrollIntoView({ behavior: 'smooth' }); return; }
  const g = e.target.closest('[data-go]');
  if (g) { const n = byId.get(g.dataset.go); if (n) return isRead(n) ? read(n.id) : go(n.id); }
});
$('#r-close').onclick = () => go(S.sel ? S.sel.id : 'root');
$('#r-graph').onclick = () => go(S.sel ? S.sel.id : 'root');

// ------------------------------------------------------------------ hero
// três caminhos da página inicial (proposta C, maintainer, 17/11/2026): "Explorar" em destaque, os outros dois menores, lado a lado
const VIA_ICON = {
  busca: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  declara: '<path d="M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z"/><path d="M14.487 7.858A1 1 0 0 1 14 7V2"/><path d="M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516"/><path d="M8 18h1"/>',
  bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
  seta: '<path d="m9 18 6-6-6-6"/>',
};
const viaSvg = k => `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${VIA_ICON[k]}</svg>`;
const PATHS = [
  ['busca', 'Explorar os marcos', 'A lista completa, com busca e filtros por esfera, natureza e selo.', 'acervo.html'],
  ['declara', 'Declaração de IA', 'Monte a declaração de uso de IA do seu trabalho.', 'gerador/index.html'],
  ['bot', 'Acervo na sua IA', 'Entregue o acervo ao seu assistente, com prompts de exemplo.', '#/read/doc:usar-com-ia'],
];
$('#paths').innerHTML = PATHS.map(([ic, label, p, href], n) =>
  `<a class="via${n === 0 ? ' via-main' : ''}" href="${href}"><span class="via-ic">${viaSvg(ic)}</span>` +
  `<span class="via-tx"><b>${label}</b><span class="via-d">${p}</span></span>${n === 0 ? `<span class="via-seta">${viaSvg('seta')}</span>` : ''}</a>`).join('');
const st = G.stats;
// números da home medem o mapa como ele abre: marcos, referências, emissores e conexões, sem palavras-chave (decisões 227 e 240); dica ao passar o mouse
const fios = VL.filter(l => l._S.group !== 'tag' && l._T.group !== 'tag').length;
$('#stats').innerHTML = [[st.marcos, 'marcos', 'Documentos que regulam ou orientam o uso da IA'],
  [st.referencias, 'referências', 'Documentos que ajudam a entender os marcos'],
  [st.emissores, 'emissores', 'Instituições que publicaram os documentos'],
  [fios, 'conexões', 'Ligações desenhadas no mapa']]
  .map(([b, s, d]) => `<div class="stat" tabindex="0" data-dica="${d}" aria-label="${b} ${s}. ${d}"><b>${b}</b><span>${s}</span></div>`).join('');

// ------------------------------------------------------------------ layers
// legenda (decisão 238): clicar numa esfera acende só ela; clicar de novo ou Esc volta ao mapa inteiro. "Palavras-chave" liga e desliga
const layersBox = $('#layers'), dock = $('.dock');
function pintaEsferas() {
  layersBox.classList.toggle('tem-esfera', !!esferaSel);
  dock.classList.toggle('tem-esfera', !!esferaSel);
  dock.style.setProperty('--dot', esferaSel ? `var(--c-${esferaSel})` : '');
  layersBox.querySelectorAll('.lyr.esf').forEach(b => b.setAttribute('aria-pressed', b.dataset.layer === esferaSel));
}
function escolheEsfera(k) {
  esferaSel = k && k !== esferaSel ? k : null;
  setPreview(null, 'list');
  pintaEsferas(); retarget(); refreshLabels();
  if (esferaSel && S.mode === 'focus') go('root'); // com um documento aberto, volta ao mapa para mostrar a esfera
}
document.addEventListener('keydown', e => { if (e.key === 'Escape' && esferaSel && S.mode === 'overview') escolheEsfera(null); });
function renderLayers() {
  layersBox.innerHTML = LAYERS.map(L => {
    const c = nodes.filter(n => n.group === L.key && (n.type === 'marco' || n.type === 'tag' || n.type === 'doc')).length;
    const esf = L.key !== 'tag';
    return `<button class="lyr${esf ? ' esf' : ''}" data-layer="${L.key}" aria-pressed="${esf ? L.key === esferaSel : !!layerOn[L.key]}" style="--dot:var(--c-${L.key})" title="${esf ? 'Mostrar só' : 'Mostrar ou esconder'}: ${L.label}"><span class="d"></span>${L.label}<span class="n">${c}</span></button>`;
  }).join('');
}
renderLayers();
pintaEsferas();
layersBox.addEventListener('click', e => {
  const b = e.target.closest('[data-layer]'); if (!b) return;
  const k = b.dataset.layer;
  if (k !== 'tag') return escolheEsfera(k);
  layerOn[k] = !layerOn[k];
  store.set('camadas', layerOn);
  renderLayers();
  if (S.sel) { S.focus = focusSetOf(S.sel); buildHL(VL.filter(l => (l._S === S.sel || l._T === S.sel) && visible(l._S) && visible(l._T))); if (S.mode === 'focus') renderInfo(S.sel); }
  retarget(); refreshLabels();
});
layersBox.addEventListener('mouseover', e => {
  if (esferaSel) return; // com uma esfera escolhida, passar o mouse não muda o mapa
  const b = e.target.closest('[data-layer]'); if (b) setPreview(byId.get({ tag: 'col:tag' }[b.dataset.layer] || 'esf:' + b.dataset.layer), 'list');
});
layersBox.addEventListener('mouseout', () => setPreview(null, 'list'));

const spinBtn = $('#btn-spin');
const paintSpin = () => { spinBtn.setAttribute('aria-pressed', S.spin); spinBtn.title = S.spin ? 'Pausar rotação' : 'Retomar rotação'; };
paintSpin();
spinBtn.onclick = () => { S.spin = !S.spin; store.set('spin', S.spin); paintSpin(); resumeSpin(); };
$('#btn-home').onclick = () => go('root');
// tela cheia: o mapa ocupa a página toda e, onde o navegador deixa, o monitor inteiro. Sai pelo mesmo botão ou com Esc
const fullBtn = $('#btn-full');
function telaCheia(liga) {
  if (cheio === liga) return;
  cheio = liga;
  document.body.classList.toggle('mapa-cheio', liga);
  fullBtn.title = liga ? 'Sair da tela cheia' : 'Tela cheia';
  fullBtn.setAttribute('aria-label', fullBtn.title);
  const doc = document.documentElement;
  if (liga) doc.requestFullscreen?.().catch(() => { });
  else if (document.fullscreenElement) document.exitFullscreen().catch(() => { });
  if (S.mode === 'overview') { midHeld = false; fly(homeCenter, homeDistance, { ms: 1200, spin: .3, phi: 1.2 }); }
}
fullBtn.onclick = () => telaCheia(!cheio);
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) telaCheia(false); });
// o logo do topo também recentraliza quando o mapa inteiro já está aberto (o link "#/" sozinho não faz nada nesse caso)
document.querySelector('.top .brand')?.addEventListener('click', e => { e.preventDefault(); go('root'); });

// ------------------------------------------------------------------ contents
const contents = $('#contents'), cBtn = $('#btn-contents');
// tira acentos e maiúsculas, para "educacao" achar "Educação"
const semAcento = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const SETA = '<span class="t-acc-chevron" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M4 6.5L8 10.5L12 6.5"/></svg></span>';
// Menu "Documentos": abre só com as esferas; dentro de cada uma, os emissores em ordem alfabética; dentro do emissor, os documentos.
// Com o filtro preenchido, mostra só o que combina com o nome do emissor ou com o título.
function renderContents(filtro = '') {
  const cur = S.sel?.id, f = semAcento(filtro.trim());
  const nome = id => byId.get(id).label, bate = id => semAcento(nome(id)).includes(f);
  let h = '';
  for (const L of LAYERS.slice(0, 5)) {
    const esf = byId.get('esf:' + L.key); if (!esf) continue;
    let total = 0, dentro = '', temAtual = cur === esf.id, chave = '';
    const ems = edgeIds(esf, 'contains', 'out').sort((x, y) => nome(x).localeCompare(nome(y), 'pt-BR'));
    for (const eid of ems) {
      const todos = edgeIds(byId.get(eid), 'contains', 'out');
      chave ||= byId.get(todos[0])?.esfera || '';
      const docs = f && !bate(eid) ? todos.filter(bate) : todos;
      if (!docs.length) continue;
      total += docs.length;
      const atual = cur === eid || docs.includes(cur), open = f ? !bate(eid) : atual;
      temAtual ||= atual;
      // transição 4, "accordion" (transitions.dev): a seção cresce para baixo e a setinha vira
      dentro += `<div class="cs t-acc" data-open="${!!open}"><button class="t-acc-head" data-sec="${esc(eid)}" aria-expanded="${!!open}">` +
        `<span class="k">${SETA}</span>${esc(nome(eid))}<span class="n">${docs.length}</span></button>` +
        `<div class="t-acc-panel"><div class="t-acc-panel-inner"><ol>` +
        docs.map(pid => `<li><button data-page="${esc(pid)}" data-node="${esc(pid)}" class="${pid === cur ? 'cur' : ''}">${esc(nome(pid))}</button></li>`).join('') + '</ol></div></div></div>';
    }
    if (!total) continue;
    const aberta = !!f || temAtual;
    h += `<div class="cg" data-open="${aberta}" style="--dot:var(--c-${L.key})"><button class="cgh" data-esf="${esc(esf.id)}" aria-expanded="${aberta}">` +
      `<span class="d"></span>${L.label}<span class="n">${total}</span>${SETA}</button>` +
      `<div class="cgp"><div>${dentro}` +
      (f || !chave ? '' : `<a class="cga" href="acervo.html#esfera=${encodeURIComponent(chave)}">ver no Acervo</a>`) + '</div></div></div>';
  }
  $('#c-lista').innerHTML = h || '<p class="cvazio">Nenhum emissor ou título com esse nome. A busca do topo também lê o texto das fichas.</p>';
}
$('#c-body').innerHTML = '<input id="c-filtro" type="search" placeholder="filtrar por nome" autocomplete="off" spellcheck="false" aria-label="Filtrar documentos por emissor ou título"><div id="c-lista"></div>';
$('#c-filtro').addEventListener('input', e => renderContents(e.target.value));
function openContents() { $('#c-filtro').value = ''; renderContents(); document.body.classList.add('c-open'); cBtn.setAttribute('aria-expanded', 'true'); }
function closeContents() { document.body.classList.remove('c-open'); cBtn.setAttribute('aria-expanded', 'false'); }
cBtn.onclick = () => document.body.classList.contains('c-open') ? closeContents() : openContents();
contents.addEventListener('click', e => {
  const s = e.target.closest('[data-sec]'), p = e.target.closest('[data-page]'), g = e.target.closest('[data-esf]');
  if (p) return read(p.dataset.page);
  if (g) {
    const box = g.parentElement, open = box.getAttribute('data-open') === 'true';
    box.setAttribute('data-open', String(!open)); g.setAttribute('aria-expanded', String(!open));
    setPreview(open ? null : byId.get(g.dataset.esf), 'list');
  }
  if (s) {
    const box = s.parentElement, open = box.getAttribute('data-open') === 'true';
    box.setAttribute('data-open', String(!open)); s.setAttribute('aria-expanded', String(!open));
    setPreview(byId.get(s.dataset.sec), 'list');
  }
});

// ------------------------------------------------------------------ search
const q = $('#q'), hits = $('#hits');
let hitIdx = 0, hitList = [];
function search(v) {
  v = v.trim().toLowerCase(); if (v.length < 2) return [];
  const out = [];
  for (const n of G.nodes) {
    if (n.type === 'root' || n.id === 'col:proj') continue;
    const l = n.label.toLowerCase();
    let sc = l === v ? 120 : l.startsWith(v) ? 70 : l.includes(v) ? 45 : 0;
    let snip = '';
    if (isRead(n)) {
      const t = PAGES[n.id]?.text || '', tl = t.toLowerCase();
      const at = tl.indexOf(v);
      if (at >= 0) {
        sc += 10 + Math.min(tl.split(v).length - 1, 8) * 2;
        if (!l.includes(v)) snip = (at > 40 ? '…' : '') + esc(t.slice(Math.max(0, at - 40), at)) + '<mark>' + esc(t.slice(at, at + v.length)) + '</mark>' + esc(t.slice(at + v.length, at + v.length + 70)) + '…';
      }
    } else if (sc === 0 && (n.desc || '').toLowerCase().includes(v)) sc = 8;
    if (!sc) continue;
    sc += { marco: 8, tag: 6, emissor: 5, esfera: 5, doc: 4, colecao: 2 }[n.type] || 0;
    out.push({ n, sc, snip });
  }
  return out.sort((a, b) => b.sc - a.sc).slice(0, 12);
}
function paintHits() {
  hits.innerHTML = hitList.length ? hitList.map((h, i) => {
    const n = h.n, em = n.em ? byId.get(n.em) : null;
    const ctx = em ? `${em.label} · ${n.ano}` : n.sub || '';
    return `<button class="hit${i === hitIdx ? ' on' : ''}" data-i="${i}" style="--dot:${cssDot(n)}"><span class="d"></span><span><b>${esc(n.label)}</b><i>${TYPE[n.type]}${ctx ? ' · ' + esc(ctx) : ''}</i>${h.snip ? `<em>${h.snip}</em>` : ''}</span></button>`;
  }).join('') : '<div class="none">nada no acervo corresponde a essa busca</div>';
  hits.classList.add('open');
}
function pickHit(i) {
  const h = hitList[i]; if (!h) return;
  q.value = ''; hits.classList.remove('open'); q.blur();
  isRead(h.n) ? read(h.n.id) : go(h.n.id);
}
q.addEventListener('input', () => {
  hitList = search(q.value); hitIdx = 0;
  if (q.value.trim().length < 2) { hits.classList.remove('open'); setPreview(null, 'list'); return; }
  paintHits();
  setPreview(hitList[0]?.n || null, 'list');
});
q.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    if (!hitList.length) return;
    hitIdx = (hitIdx + (e.key === 'ArrowDown' ? 1 : -1) + hitList.length) % hitList.length;
    paintHits(); setPreview(hitList[hitIdx].n, 'list');
  } else if (e.key === 'Enter') { e.preventDefault(); pickHit(hitIdx); }
  else if (e.key === 'Escape') { q.value = ''; hits.classList.remove('open'); setPreview(null, 'list'); q.blur(); e.stopPropagation(); }
});
hits.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) pickHit(+b.dataset.i); });
hits.addEventListener('mouseover', e => { const b = e.target.closest('[data-i]'); if (b) setPreview(hitList[+b.dataset.i].n, 'list'); });
document.addEventListener('click', e => { if (!e.target.closest('.search')) hits.classList.remove('open'); });

// ------------------------------------------------------------------ keys
document.addEventListener('keydown', e => {
  if (e.target instanceof Element && e.target.matches('input,textarea')) return;
  if (e.key === '/' && document.body.classList.contains('m-overview')) { e.preventDefault(); q.focus(); return; }  // a busca só existe na visão geral do mapa
  if (e.key === 'Escape') {
    if (document.body.classList.contains('c-open')) return closeContents();
    if (S.mode === 'read') return go(S.sel ? S.sel.id : 'root');
    if (S.mode === 'focus') return go('root');
    if (cheio) return telaCheia(false);
  }
  if (S.mode === 'read' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
    const i = FLAT.indexOf((S.sel || S.lido).id), t = FLAT[i + (e.key === 'ArrowRight' ? 1 : -1)];
    if (t) read(t);
  }
});

// ------------------------------------------------------------------ theme
// The page follows the system theme until the visitor picks one; the pick is
// shared with the resources and tree pages through the same storage key.
const themeBtn = $('#btn-theme');
const sysDark = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => (document.documentElement.dataset.theme || 'dark') === 'dark';
function paintThemeBtn() {
  // a page cached from before the button existed has no button: carry on without it
  if (!themeBtn) return;
  const d = isDark();
  // transição 5, "icon swap" (transitions.dev): lua e sol ficam no mesmo lugar e um se dissolve no outro
  let sw = themeBtn.querySelector('.t-icon-swap');
  if (!sw) {
    themeBtn.innerHTML = `<span class="t-icon-swap"><span class="t-icon" data-icon="a">${ICON.moon}</span><span class="t-icon" data-icon="b">${ICON.sun}</span></span>`;
    sw = themeBtn.querySelector('.t-icon-swap');
  }
  sw.dataset.state = d ? 'b' : 'a';
  themeBtn.title = d ? 'Modo claro' : 'Modo escuro';
  themeBtn.setAttribute('aria-pressed', String(d));
}
function ajustaClaro() {
  cheia = LIGHT();
  SOMBRA.value = cheia ? .8 : .6;
  for (const n of nodes) if (n._core) n._core.material.emissiveIntensity = brilho(n);
}
ajustaClaro();
function recolor() {
  readColors();
  scene.fog.color.copy(PAPER);
  for (const n of nodes) {
    if (!n._core) continue;
    n._core.material.color.set(dotOf(n)); n._core.material.emissive?.set(dotOf(n));
    if (n._halo) n._halo.material.color.set(dotOf(n));
    if (n._shell) n._shell.material.uniforms.color.value.set(dotOf(n));
  }
  ajustaClaro();
  VL.forEach(paintEdge);
  lgeo.attributes.color.needsUpdate = true;
  if (hl.list.length) buildHL(hl.list);
  document.querySelectorAll('meta[name="theme-color"]').forEach(m => { m.content = '#' + PAPER.getHexString(); });
}
if (themeBtn) themeBtn.onclick = () => {
  const next = isDark() ? 'light' : 'dark';
  if (window.mieSaveTheme) window.mieSaveTheme(next);
  document.documentElement.dataset.theme = next;
  store.set('tema', next);
  paintThemeBtn(); recolor();
};
sysDark.addEventListener('change', () => { if (!document.documentElement.dataset.theme) { paintThemeBtn(); recolor(); } });
paintThemeBtn();

// ------------------------------------------------------------------ resize
addEventListener('resize', () => {
  graph.width(innerWidth).height(innerHeight);
  hl.mat.resolution.set(innerWidth, innerHeight);
  measure();
  applyView(true);
});
measure();
if (isMobile()) $('#q').placeholder = 'buscar';
document.fonts?.ready.then(() => { measure(); applyView(true); });
window.visualViewport?.addEventListener('resize', () => { measure(); applyView(true); });
graph.width(innerWidth).height(innerHeight);
hl.mat.resolution.set(innerWidth, innerHeight);

// ------------------------------------------------------------------ go
camera.position.set(0, 120, 2200);
controls.target.set(0, 0, 0);

function failed(err) {
  console.error(err);
  document.body.classList.remove('booting');
  const d = document.createElement('div');
  d.className = 'fail';
  d.innerHTML = '<div><p>O mapa 3D precisa de WebGL, que não está disponível neste navegador.</p><p><a href="acervo.html">Abrir a lista do acervo</a></p></div>';
  document.body.appendChild(d);
}
})();