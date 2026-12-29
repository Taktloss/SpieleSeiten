// Aufzug: Türen zu, fahren, Türen auf. Ein neuer Wunsch während der Fahrt gilt sofort als nächstes Ziel.
(() => {
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches || !window.anime;
  const lobby = document.querySelector('.lobby'), kabine = document.querySelector('.kabine'), bild = document.getElementById('kulisse');
  const etage = document.getElementById('etage'), pfeil = document.getElementById('pfeil'), knoepfe = [...document.querySelectorAll('.tafel button')];
  const nr = k => k.dataset.etage === 'e' ? 0 : +k.dataset.etage, name = n => n ? String(n) : 'E';
  const warte = ms => new Promise(r => setTimeout(r, ms));
  let hier = 4, ziel = null, faehrt = false, zu = 0;

  const tueren = wert => {
    const p = { zu };
    return new Promise(r => anime.animate(p, { zu: wert, duration: 420, ease: 'inOut(2)', onUpdate: () => { zu = p.zu; kabine.style.setProperty('--zu', zu); }, onComplete: r }));
  };
  const laden = async k => { const i = new Image(); i.src = `bilder/${k.dataset.etage}.webp`; await i.decode(); return i.src; };

  async function fahre() {
    faehrt = true; lobby.classList.add('faehrt');
    if (!ruhig) await tueren(1);
    while (ziel) {
      const k = ziel, bis = nr(k);
      pfeil.classList.toggle('ab', bis < hier);
      let src = null;
      const holt = laden(k).then(s => { src = s; }, () => {});
      while (hier !== bis && ziel === k) {
        if (!ruhig) await warte(130);
        hier += Math.sign(bis - hier); etage.textContent = name(hier);
      }
      await holt;
      if (ziel !== k) continue; // unterwegs umentschieden
      if (src) { bild.src = src; bild.alt = k.dataset.text; }
      if (!ruhig) { await warte(120); await tueren(0); }
      if (ziel === k) ziel = null; else if (!ruhig) await tueren(1);
    }
    faehrt = false; lobby.classList.remove('faehrt');
  }
  for (const k of knoepfe) k.addEventListener('click', () => {
    if (!faehrt && nr(k) === hier) return;
    knoepfe.forEach(b => b.setAttribute('aria-pressed', b === k));
    ziel = k;
    if (!faehrt) fahre();
  });
})();
