(() => {
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg';
  // Zielflagge: vier mal drei Felder an der Stange, die das Bild teilt
  let felder = '';
  for (let y = 0; y < 3; y++) for (let x = 0; x < 4; x++) if ((x + y) % 2 === 0) felder += `<rect x="${52 + x * 13}" y="${22 + y * 13}" width="13" height="13"/>`;
  const rahmen = `<svg viewBox="0 0 104 84" aria-hidden="true"><circle cx="52" cy="42" r="19" fill="#ff6b12" stroke="#fff" stroke-width="5"/><rect class="tuch" x="52" y="22" width="52" height="39" rx="3" fill="#fff" stroke="#12264a" stroke-width="3"/><g fill="#12264a">${felder}</g><path d="M46 35l-7 7 7 7" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const el = document.getElementById('vergleich'), knoepfe = document.querySelectorAll('.szenen button');
  const v = new Vergleich(el, { lupe: false, rahmen, links: 'PlayStation', rechts: 'PC' });

  const bahn = document.querySelector('.bahn'), wege = bahn.querySelector('svg').querySelectorAll('path'), ziel = bahn.querySelector('.ziel'), murmel = bahn.querySelector('.murmel');
  const stand = { t: 0 };
  let laenge = 0;
  const lege = () => { const p = wege[0].getPointAtLength((stand.t % 1) * laenge); murmel.setAttribute('cx', p.x); murmel.setAttribute('cy', p.y); };
  const baue = () => {
    const b = bahn.clientWidth, h = bahn.clientHeight, w = parseFloat(getComputedStyle(bahn).paddingLeft), m = w / 2, r = w;
    const d = `M${b / 2} ${h - m}H${m + r}Q${m} ${h - m} ${m} ${h - m - r}V${m + r}Q${m} ${m} ${m + r} ${m}H${b - m - r}Q${b - m} ${m} ${b - m} ${m + r}V${h - m - r}Q${b - m} ${h - m} ${b - m - r} ${h - m}Z`;
    wege.forEach(p => p.setAttribute('d', d));
    const f = w * .8 / 6; ziel.replaceChildren();
    for (let y = 0; y < 6; y++) for (let x = 0; x < 3; x++) { const q = document.createElementNS(NS, 'rect'); for (const [k, z] of Object.entries({ x: b / 2 + 16 + x * f, y: h - m - 3 * f + y * f, width: f + .3, height: f + .3, fill: (x + y) % 2 ? '#fff' : '#12264a' })) q.setAttribute(k, z); ziel.append(q); }
    laenge = wege[0].getTotalLength(); lege();
  };
  new ResizeObserver(baue).observe(bahn); baue();
  let fahrt;
  const runde = () => { if (ruhig || !window.anime) return; fahrt?.pause(); stand.t %= 1; fahrt = anime.animate(stand, { t: 1, duration: 2300 * (1 - stand.t) + 200, ease: 'inOut(2)', onUpdate: lege, onComplete: () => { stand.t = 0; lege(); } }); };

  v.szenen(knoepfe, runde);
  v.auftritt(+knoepfe[0].dataset.x, +knoepfe[0].dataset.y).then(runde);
})();

// Bilder vom Strecken-Editor umschalten; der letzte Klick gewinnt
(() => {
  const bild = document.getElementById('editorbild'), knoepfe = [...document.querySelectorAll('.reiter button')];
  let wunsch;
  for (const k of knoepfe) k.addEventListener('click', async () => {
    wunsch = k; knoepfe.forEach(b => b.setAttribute('aria-pressed', b === k));
    const neu = new Image(); neu.src = `bilder/editor-${k.dataset.bild}.webp`;
    try { await neu.decode(); } catch { return; }
    if (wunsch === k) { bild.src = neu.src; bild.alt = k.dataset.text; }
  });
})();
