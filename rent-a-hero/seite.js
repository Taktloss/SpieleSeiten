(() => {
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches, de = document.documentElement.lang !== 'en';
  // Abreißzettel: der gewählte hängt schief, das Bild dahinter wechselt
  const bild = document.getElementById('szene'), zettel = [...document.querySelectorAll('.zettel button')];
  let nr = 0;
  for (const z of zettel) z.addEventListener('click', async () => {
    const n = ++nr, neu = new Image();
    neu.src = `bilder/${z.dataset.bild}.webp`;
    zettel.forEach(b => b.setAttribute('aria-pressed', b === z));
    if (!ruhig && window.anime) anime.animate(z, { rotate: [0, 13, -4, 5], translateY: [0, 0], duration: 620, ease: 'out(2)', onComplete: () => { z.style.transform = z.style.rotate = ''; } });
    try { await neu.decode(); } catch { return; }
    if (n !== nr) return; // inzwischen wurde ein anderer Zettel gewählt
    bild.src = neu.src; bild.alt = z.dataset.text;
    if (!ruhig && window.anime) anime.animate(bild, { opacity: [.35, 1], duration: 380, ease: 'out(2)' });
  });

  const taste = `<svg viewBox="0 0 84 64" aria-hidden="true"><rect x="3" y="3" width="78" height="58" rx="9" fill="#9a6a10"/><rect x="3" y="3" width="78" height="50" rx="9" fill="#ffc13b"/><text x="42" y="37" text-anchor="middle" font-family="Alegreya Sans" font-weight="700" font-size="27" fill="#221307">Tab</text></svg>`;
  const el = document.getElementById('vergleich'), v = new Vergleich(el, { rahmen: taste, lupe: false, links: de ? 'Ohne Hilfe' : 'No help', rechts: de ? 'Tab gedrückt' : 'Holding Tab' });
  v.setze(ruhig ? .46 : .97, .86);
  if (!ruhig) new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); v.gleite(.46, .86, 1500, 'inOut(3)'); } }, { threshold: .5 }).observe(el);
})();
