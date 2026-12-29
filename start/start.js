(() => {
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches, spiele = [...document.querySelectorAll('.spiel')];
  const breite = new ResizeObserver(l => l.forEach(e => e.target.style.setProperty('--b', e.contentRect.width + 'px')));
  for (const s of spiele) {
    breite.observe(s);
    s.addEventListener('pointermove', e => { const r = s.getBoundingClientRect(); s.dataset.frei = 1; s.style.setProperty('--x', Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)).toFixed(4)); });
    s.addEventListener('pointerleave', () => { s.style.setProperty('--x', .5); });
  }
  if (ruhig) return;
  // Einmal läuft die Trennlinie wie eine Welle durch alle fünf Bilder
  const anfang = performance.now();
  const welle = t => {
    let laeuft = false;
    spiele.forEach((s, i) => {
      const z = (t - anfang - 350 - i * 170) / 1300;
      if (s.dataset.frei) return;
      if (z < 1) laeuft = true;
      const k = Math.min(1, Math.max(0, z));
      s.style.setProperty('--x', (.5 + .42 * Math.sin(k * Math.PI * 2) * (1 - k * .4)).toFixed(4));
    });
    if (laeuft) requestAnimationFrame(welle);
  };
  requestAnimationFrame(welle);
})();
