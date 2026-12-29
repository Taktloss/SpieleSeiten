(() => {
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Kristall: sechs geschliffene Kanten um das Glas
  const a = [[100, 0], [200, 58], [200, 182], [100, 240], [0, 182], [0, 58]];
  const i = [[100, 18], [184, 67], [184, 173], [100, 222], [16, 173], [16, 67]];
  const ton = ['#f4fffdcc', '#62d8cdb0', '#1f7f7bc0', '#13615fd0', '#4cc2b8b0', '#c9fff9c0'];
  const p = l => l.map(q => q.join()).join(' ');
  const rahmen = `<svg viewBox="0 0 200 240" preserveAspectRatio="none" aria-hidden="true">${
    a.map((_, n) => { const m = (n + 1) % 6; return `<polygon points="${p([a[n], a[m], i[m], i[n]])}" fill="${ton[n]}"/>`; }).join('')
  }<g class="kern"><polygon points="${p([i[0], i[1], i[2], i[3]])}" fill="#46c4b9"/><polygon points="${p([i[3], i[4], i[5], i[0]])}" fill="#b5fff6"/><polygon points="${p([i[0], i[1], [100, 120], i[5]])}" fill="#e6fffc"/></g><polygon class="umriss" points="${p(i)}"/></svg>`;

  const el = document.getElementById('vergleich');
  const v = new Vergleich(el, { zoom: 3, rahmen });
  const lupenknopf = document.querySelector('.lupenknopf');
  lupenknopf.addEventListener('click', () => v.schalteLupe());
  el.addEventListener('lupe', e => { lupenknopf.setAttribute('aria-pressed', e.detail); if (e.detail) leuchte(); });
  const knoepfe = [...document.querySelectorAll('.szenen button')];
  const schein = document.querySelector('.schein');
  const glut = { g: .35 };
  const leuchte = () => {
    if (ruhig || !window.anime) return;
    anime.animate(glut, { g: [1, .35], duration: 1400, ease: 'out(2)', onUpdate: () => v.lupe.style.setProperty('--glut', glut.g) });
  };

  for (const k of knoepfe) k.addEventListener('click', async () => {
    const { bild, x, y, text } = k.dataset;
    knoepfe.forEach(b => b.setAttribute('aria-pressed', b === k));
    let da = false;
    try { da = await v.zeige({ original: `bilder/${bild}-original.webp`, verbessert: `bilder/${bild}-verbessert.webp`, beschreibung: text, x: +x, y: +y }); } catch { return; }
    if (!da) return;
    leuchte();
    // der Fels nimmt das Licht der neuen Szene an
    const neu = new Image(); neu.src = `bilder/${bild}-klein.webp`; neu.alt = ''; neu.style.opacity = 0;
    schein.append(neu); neu.offsetWidth; neu.style.opacity = 1;
    setTimeout(() => { while (schein.children.length > 1 && schein.firstChild !== neu) schein.firstChild.remove(); }, 1000);
  });

  // Auftritt: der Kristall fährt einmal quer durchs Bild und bleibt an der Marktfrau stehen
  const { x, y } = knoepfe[0].dataset;
  if (ruhig) v.setze(+x, +y);
  else { v.setze(.06, .3); Promise.all([v.alt.decode(), v.neu.decode()]).catch(() => {}).then(() => { v.gleite(+x, +y, 2200, 'inOut(3)'); leuchte(); }); }
})();
