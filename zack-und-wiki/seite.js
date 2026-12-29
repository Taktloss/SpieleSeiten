(() => {
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Kompass: die Nadel schlägt mit dem Regler aus
  let striche = '';
  for (let i = 0; i < 16; i++) striche += `<path d="M46 9v${i % 4 ? 5 : 9}" transform="rotate(${i * 22.5} 46 46)"/>`;
  const rahmen = `<svg viewBox="0 0 92 92" aria-hidden="true"><circle class="ring" cx="46" cy="46" r="42" fill="#f6e2b3" stroke="#b9791f" stroke-width="7"/><circle cx="46" cy="46" r="45.5" fill="none" stroke="#2c1507" stroke-width="2"/><g stroke="#5a2f12" stroke-width="2.5">${striche}</g><g class="nadel"><path d="M46 13l8 33H38z" fill="#c4251a"/><path d="M46 79l8-33H38z" fill="#2c1507"/></g><circle cx="46" cy="46" r="5" fill="#f2b632" stroke="#2c1507" stroke-width="2"/></svg>`;
  const el = document.getElementById('vergleich'), knoepfe = document.querySelectorAll('.szenen button');
  const v = new Vergleich(el, { lupe: false, rahmen, ...(document.documentElement.lang === 'en' ? { links: 'As on the Wii', rechts: 'On PC' } : { links: 'Wie auf der Wii', rechts: 'Auf dem PC' }) });
  v.szenen(knoepfe);
  v.auftritt(+knoepfe[0].dataset.x, +knoepfe[0].dataset.y);

  // Route von Halt zu Halt bis zum Kreuz, sie wächst beim Rollen mit
  const karte = document.querySelector('.karte'), route = karte.querySelector('.route'), weg = route.querySelector('path');
  let oben = 0, hoehe = 1;
  const zeichne = () => {
    if (ruhig) return;
    const s = Math.min(1, Math.max(0, (scrollY + innerHeight * .72 - oben) / (hoehe - innerHeight * .2)));
    route.style.clipPath = `inset(0 0 ${((1 - s) * 100).toFixed(2)}% 0)`;
  };
  const baue = () => {
    const k = karte.getBoundingClientRect(), mitte = e => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2 - k.x, r.y + r.height / 2 - k.y]; };
    const p = [...karte.querySelectorAll('.marke')].map(mitte), x = mitte(karte.querySelector('.kreuz'));
    let d = `M${p[0][0]} 0`, a = [p[0][0], 0];
    // Am Handy erst am Text vorbei nach unten, dann zum Kreuz
    if (innerWidth <= 820) { const l = [...karte.querySelectorAll('.halt')].pop().getBoundingClientRect(); p.push([p[0][0], l.bottom - k.y + 6]); }
    for (const q of [...p, x]) { const h = (q[1] - a[1]) * .5; d += `C${a[0]} ${a[1] + h} ${q[0]} ${q[1] - h} ${q[0]} ${q === x ? q[1] - 70 : q[1]}`; a = q; }
    weg.setAttribute('d', d); oben = k.y + scrollY; hoehe = k.height; zeichne();
  };
  new ResizeObserver(baue).observe(karte); addEventListener('scroll', zeichne, { passive: true });
  document.fonts.ready.then(baue);
})();
