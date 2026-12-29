(() => {
  // Sägeblatt: 18 Zähne, dreht sich beim Ziehen mit
  const z = 18, p = [];
  for (let i = 0; i < z; i++) for (const [w, r] of [[0, 43], [.18, 55], [.42, 53]]) { const a = (i + w) / z * 2 * Math.PI; p.push(`${(56 + r * Math.cos(a)).toFixed(1)} ${(56 + r * Math.sin(a)).toFixed(1)}`); }
  const rahmen = `<svg viewBox="0 0 112 112" aria-hidden="true"><g class="blatt"><path d="M${p.join('L')}Z" fill="#fff" stroke="#000" stroke-width="5" stroke-linejoin="round" paint-order="stroke"/><circle cx="56" cy="56" r="33" fill="none" stroke="#000" stroke-width="3"/><path d="M56 26v14M56 72v14M26 56h14M72 56h14" stroke="#000" stroke-width="5"/></g><circle cx="56" cy="56" r="15" fill="#d40000" stroke="#000" stroke-width="4"/><path d="M52 49l-7 7 7 7M60 49l7 7-7 7" fill="none" stroke="#fff" stroke-width="3.5"/></svg>`;
  const el = document.getElementById('vergleich'), knoepfe = document.querySelectorAll('.szenen button');
  const v = new Vergleich(el, { lupe: false, rahmen, ...(document.documentElement.lang === 'en' ? { links: 'As on the Wii', rechts: 'On PC' } : { links: 'Wie auf der Wii', rechts: 'Auf dem PC' }) });
  v.szenen(knoepfe);
  v.auftritt(+knoepfe[0].dataset.x, .5, { von: 0, dauer: 1700 });
})();
