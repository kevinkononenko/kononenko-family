/* ──────────────────────────────────────────────────────────────
   APP — tabs, tree rendering, timeline rendering, document panel.
   ────────────────────────────────────────────────────────────── */
(function () {
'use strict';

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]));

/* ───────────────── document panel ───────────────── */

const dlg = $('doc'), body = $('docbody');

const pics = r => (r.img || []).map(i =>
  `<img src="assets/img/${esc(i[0])}" alt="${esc(i[1])}">`);

function facsimile(r) {
  if (r.table) {
    const t = r.table;
    const head = '<tr>' + t.head.map(h => `<th>${esc(h)}</th>`).join('') + '</tr>';
    const rows = t.rows.map((row, i) => {
      const cls = (t.redacted || []).includes(i) ? ' class="redacted"' : '';
      return `<tr${cls}>` + row.map(c => `<td>${esc(c)}</td>`).join('') + '</tr>';
    }).join('');
    return `<div class="facs">${r.head ? `<div class="fh">${esc(r.head)}</div>` : ''}
      <div class="fb" style="padding:0 16px"><table><thead>${head}</thead><tbody>${rows}</tbody></table></div></div>`;
  }
  if (r.text) {
    return `<div class="facs"><div class="fh">${r.seen === 'original'
      ? 'Read from the document image'
      : 'Details from the index, not a transcription'}</div><div class="fb">${esc(r.text)}</div></div>`;
  }
  return '';
}

function openDoc(id) {
  const r = RECORDS[id];
  if (!r) return;
  body.innerHTML =
    `<h2>${esc(r.t)}</h2>
     <p class="docmeta"><b>${esc(r.d)}</b> &middot; ${esc(r.r)}</p>
     ${r.img ? `<div class="docpics">${pics(r).join('')}</div>` : ''}
     ${facsimile(r)}
     ${r.note ? `<div class="docnote">${r.note}</div>` : ''}
     <p class="doccite"><b>Citation.</b> ${esc(r.c)}${r.u ? `<br>
       <a href="${esc(r.u)}" target="_blank" rel="noopener noreferrer">Open the original at ${esc(r.r.split(' (')[0].split(',')[0])} &rarr;</a>` : ''}</p>`;
  dlg.showModal();
  body.parentElement.scrollTop = 0;
}

$('docx').onclick = () => dlg.close();
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-doc]');
  if (b) { e.preventDefault(); openDoc(b.dataset.doc); }
});

/* ───────────────── tree ───────────────── */

const tree = $('tree'), view = $('view'), size = $('size');
const row = (a, b) => b ? `<dt>${a}</dt><dd>${esc(b)}</dd>` : '';

const linkBits = l => l.map(x =>
  `<a href="${esc(x[1])}" target="_blank" rel="noopener noreferrer">${esc(x[0])}</a>` +
  (x[2] ? `<button class="docbtn" data-doc="${esc(x[2])}" title="Read the transcription">Doc</button>` : '')
).join('');

const person = p => typeof p === 'string'
  ? `<div class="w">${esc(p)}</div>`
  : `<div class="p"><b>${esc(p.n)}</b>` + (p.live
      ? (p.t ? `<i>${esc(p.t)}</i>` : '') + '<small>Living</small>'
      : (p.s ? `<i>${esc(p.s)}</i>` : '')
        + (p.b ? `<dl>${row('Born', p.b)}${row('Died', p.d)}${row('Buried', p.g)}</dl>` : '')
        + (p.t ? `<small>${esc(p.t)}</small>` : '')
        + (p.l ? `<nav>${linkBits(p.l)}</nav>` : '')
    ) + '</div>';

tree.innerHTML = '<svg aria-hidden="true"></svg>' + cards.map(([id, c, r, col, ps]) =>
  `<article class="c ${c}" id="c-${id}" style="grid-row:${r};grid-column:${col}">${ps.map(person).join('')}</article>`
).join('');

const svg = tree.firstChild;
const box = i => { const e = $('c-' + i); return {
  x: e.offsetLeft, y: e.offsetTop, w: e.offsetWidth, h: e.offsetHeight,
  cx: e.offsetLeft + e.offsetWidth / 2, b: e.offsetTop + e.offsetHeight }; };
const dash = ['', '9 6', '2 6'];
let z = 1;

function draw() {
  if (!tree.offsetWidth) return;            // panel hidden — nothing to measure
  let s = '';
  const pa = (d, k) => s += `<path d="${d}" fill="none" stroke="var(--line)" stroke-width="2.5" stroke-dasharray="${dash[k]}"/>`;
  for (const [f, kids, k] of links) {
    let x, y;
    if (f.includes('+')) {
      const [a, b] = f.split('+').map(box);
      x = (a.x + a.w + b.x) / 2; y = a.y + 40;
      pa(`M${a.x + a.w} ${y}H${b.x}`, 0);
    } else { const a = box(f); x = a.cx; y = a.b; }
    for (const c of kids) {
      const t = box(c), m = t.y - (f === 'vas' ? 22 + k * 11 : 30);
      pa(`M${x} ${y}V${m}H${t.cx}V${t.y}`, k);
    }
  }
  const a = box('mar'), b = box('sem');
  pa(`M${a.x + a.w} ${a.y + 40}H${b.x}`, 0);
  svg.innerHTML = s;
  scale(z);
}

function scale(n, cx, cy) {
  const o = z;
  z = Math.min(1.6, Math.max(.12, n));
  const mx = cx ?? view.clientWidth / 2, my = cy ?? view.clientHeight / 2;
  const px = (view.scrollLeft + mx) / o, py = (view.scrollTop + my) / o;
  tree.style.transform = `scale(${z})`;
  size.style.width = tree.offsetWidth * z + 'px';
  size.style.height = tree.offsetHeight * z + 'px';
  if (o !== z) { view.scrollLeft = px * z - mx; view.scrollTop = py * z - my; }
}

function findMykola() {
  scale(innerWidth < 600 ? .85 : .9);
  const a = box('myk'), v = box('vol');
  view.scrollLeft = (a.cx + (innerWidth < 600 ? 0 : 250)) * z - view.clientWidth / 2;
  view.scrollTop = 0;
  if (view.scrollHeight > view.clientHeight + 4) view.scrollTop = v.y * z - 20;
}
function fitAll() { scale(view.clientWidth / tree.offsetWidth); view.scrollTo(0, 0); }

$('inn').onclick = () => scale(z * 1.25);
$('out').onclick = () => scale(z / 1.25);
$('fit').onclick = fitAll;
$('myk').onclick = findMykola;

let drag = null;
view.addEventListener('pointerdown', e => {
  if (e.pointerType === 'mouse' && !e.target.closest('a,button'))
    drag = [e.clientX, e.clientY, view.scrollLeft, view.scrollTop];
});
addEventListener('pointermove', e => {
  if (!drag) return;
  if (getSelection().isCollapsed === false) return;
  view.scrollLeft = drag[2] - (e.clientX - drag[0]);
  view.scrollTop = drag[3] - (e.clientY - drag[1]);
});
addEventListener('pointerup', () => drag = null);
view.addEventListener('dragstart', e => e.preventDefault());

$('dis').innerHTML = disagreements.map(r =>
  `<tr><td>${esc(r[0])}</td><td data-l="Used">${esc(r[1])}</td><td data-l="Others">${esc(r[2])}</td></tr>`
).join('');

/* ───────────────── timeline ───────────────── */

$('legend').innerHTML = LEGEND.map(([c, t]) =>
  `<span><i class="dot ${c}"></i>${esc(t)}</span>`).join('');

const thumbs = id => pics(RECORDS[id]).map(i =>
  `<button class="thumb" data-doc="${esc(id)}">${i}</button>`).join('');

document.querySelectorAll('[data-thumbs]').forEach(e => { e.innerHTML = thumbs(e.dataset.thumbs); });

$('tl').innerHTML = TIMELINE.map(s => {
  const tag = { proven: 'Document', likely: 'Inferred', none: 'No document' }[s.ev];
  const docs = (s.docs || []).map(id => RECORDS[id]
    ? `<button class="docbtn" data-doc="${esc(id)}">${esc(RECORDS[id].t.split(' — ')[0].split(',')[0])}</button>` : ''
  ).join('');
  return `<li class="${s.ev}">
    <p class="when">${esc(s.when)}</p>
    <h3>${esc(s.t)}</h3>
    <p class="where">${esc(s.where)}</p>
    <p class="body">${esc(s.body)}</p>
    ${s.fact ? `<p class="fact"><span>${esc(s.fact[0])}</span> <b>${esc(s.fact[1])}</b> <small>${esc(s.fact[2])}</small></p>` : ''}
    ${s.pics ? `<div class="thumbs">${s.pics.map(thumbs).join('')}</div>` : ''}
    <p class="ev"><span class="tag ${s.ev}">${tag}</span>${docs}</p>
  </li>`;
}).join('');

/* ───────────────── tabs ───────────────── */

const tabs = [...document.querySelectorAll('[role=tab]')];
let drawn = false;

function show(name, push) {
  tabs.forEach(t => {
    const on = t.dataset.view === name;
    t.setAttribute('aria-selected', on);
    t.tabIndex = on ? 0 : -1;
    $('panel-' + t.dataset.view).hidden = !on;
  });
  if (name === 'tree') {
    // the tree can only be measured once its panel is on screen
    draw();
    if (!drawn) { drawn = true; innerWidth >= 1000 ? fitAll() : findMykola(); }
  }
  if (push) history.replaceState(null, '', '#' + name);
}

tabs.forEach(t => {
  t.onclick = () => show(t.dataset.view, true);
  t.onkeydown = e => {
    const i = tabs.indexOf(t);
    const n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : -1;
    if (n < 0 || n >= tabs.length) return;
    e.preventDefault();
    tabs[n].focus(); show(tabs[n].dataset.view, true);
  };
});

show(['#path', '#next'].includes(location.hash) ? 'path' : 'tree', false);
// Wait for the pictures, so the section does not move after the jump.
if (location.hash === '#next') addEventListener('load', () => document.getElementById('next').scrollIntoView({ behavior: 'instant' }));
new ResizeObserver(draw).observe(tree);

})();
