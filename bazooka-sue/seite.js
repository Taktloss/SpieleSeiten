(() => {
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rakete = `<svg class="rakete" viewBox="0 0 118 58" aria-hidden="true"><g stroke="#160826" stroke-width="4" stroke-linejoin="round">
    <path class="feuer" d="M34 29 2 14l12 13L0 29l14 3L2 45z" fill="#ffd84a"/>
    <path d="M44 16 28 3l2 18zM44 42 28 55l2-18z" fill="#4a2280"/>
    <path d="M30 17h48c18 0 30 7 37 12-7 5-19 12-37 12H30z" fill="#ff3d9a"/>
    <path d="M82 17c16 1 26 7 33 12-7 5-17 11-33 12 5-8 5-16 0-24z" fill="#ffd84a"/>
    <circle cx="60" cy="29" r="6" fill="#fff"/></g></svg>`;
  const visier = `<svg class="visier" viewBox="0 0 210 210" aria-hidden="true"><circle cx="105" cy="105" r="99" fill="none" stroke="#160826" stroke-width="12"/><circle cx="105" cy="105" r="99" fill="none" stroke="#ff3d9a" stroke-width="5"/><path d="M105 4v26M105 180v26M4 105h26M180 105h26" stroke="#ffd84a" stroke-width="5"/></svg>`;

  const el = document.getElementById('vergleich'), v = new Vergleich(el, { zoom: 3.2, rahmen: rakete + visier });
  const knopf = document.querySelector('.lupenknopf');
  knopf.addEventListener('click', () => v.schalteLupe());
  el.addEventListener('lupe', e => knopf.setAttribute('aria-pressed', e.detail));
  const feuer = () => { if (!ruhig && window.anime) anime.animate(el.querySelector('.feuer'), { scaleX: [1, 2.2, .8, 1.9, 1], transformOrigin: ['34px 29px', '34px 29px'], duration: 1100, ease: 'inOut(2)' }); };
  const knoepfe = document.querySelectorAll('.szenen button');
  v.szenen(knoepfe, feuer);
  v.auftritt(+knoepfe[0].dataset.x, +knoepfe[0].dataset.y, { von: 0, dauer: 1600 }).then(feuer);

  const taste = `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="4" y="4" width="56" height="56" fill="#ffd84a" stroke="#160826" stroke-width="5"/><text x="32" y="41" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="24" fill="#160826">F12</text></svg>`;
  const s = new Vergleich(document.getElementById('suchbild'), { rahmen: taste, lupe: false, links: 'Ohne Hilfe', rechts: 'Mit F12' });
  s.setze(.5, .5);
})();
