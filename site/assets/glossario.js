// Página Glossário: cada parágrafo "**Termo.** definição" de site/pages/glossario.md vira uma caixa. Lê window.MIE_PAGES (dados.js).
(() => {
  const P = window.MIE_PAGES['doc:glossario'], box = document.getElementById('verbetes');
  const limpo = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const el = (tag, cls) => { const e = document.createElement(tag); if (cls) e.className = cls; return e; };
  const src = el('div'); src.innerHTML = P.html.replace(/href="#\/read\//g, 'href="index.html#/read/');
  let sec = null, dl = null, total = 0;
  [...src.children].forEach(p => {
    if (p.tagName === 'H2') {
      sec = el('section', 'gl-sec'); dl = el('dl', 'gl-grade');
      sec.append(p, dl); box.append(sec); return;
    }
    if (!sec) { document.getElementById('abre').textContent = p.textContent; return; }
    const t = p.firstElementChild;
    if (p.tagName !== 'P' || !t || t.tagName !== 'STRONG' || p.firstChild !== t) return;
    const card = el('div', 'gl-verbete'), dt = el('dt'), dd = el('dd');
    t.remove(); dt.append(...t.childNodes);
    const fim = dt.lastChild; if (fim.nodeType === 3) fim.textContent = fim.textContent.replace(/[.:]\s*$/, '');
    dd.append(...p.childNodes);
    card.id = limpo(dt.textContent).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); // endereço direto do termo: glossario.html#soft-law
    // número fixo, na ordem da página: não muda quando a busca esconde caixas
    const num = el('span', 'num'); num.textContent = ++total + '. '; dt.prepend(num);
    card.append(dt, dd); dl.append(card);
  });
  // busca: esconde as caixas que não trazem as palavras digitadas
  const q = document.getElementById('q'), n = document.getElementById('achados'), cards = [...box.querySelectorAll('.gl-verbete')];
  const textos = cards.map(c => limpo(c.textContent));
  const filtra = () => {
    const ps = limpo(q.value).split(/\s+/).filter(Boolean); let k = 0;
    cards.forEach((c, i) => { c.hidden = !ps.every(w => textos[i].includes(w)); if (!c.hidden) k++; });
    box.querySelectorAll('.gl-sec').forEach(s => { s.hidden = !s.querySelector('.gl-verbete:not([hidden])'); });
    n.textContent = !k ? 'Nenhum termo encontrado. Tente outra palavra.' : k === 1 ? '1 termo' : k + ' termos';
  };
  q.addEventListener('input', filtra); filtra();
  // o termo do endereço só existe depois de montar a lista
  const alvo = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (alvo) location.replace(location.hash);
})();
