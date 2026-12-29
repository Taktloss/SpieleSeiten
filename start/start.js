// Das Bild rechts gehört immer zum zuletzt gezeigten Spiel
(() => {
  const spiele = [...document.querySelectorAll('.spiel')];
  const zeige = s => spiele.forEach(e => e.classList.toggle('an', e === s));
  for (const s of spiele) for (const art of ['pointerenter', 'focus']) s.addEventListener(art, () => zeige(s));
})();
