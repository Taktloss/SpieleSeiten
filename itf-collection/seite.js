(() => {
  // Griff: eine Stoppuhr, deren Zeiger beim Ziehen mitläuft
  let striche = '';
  for (let i = 0; i < 12; i++) striche += `<path d="M52 ${i % 3 ? 30 : 28}v${i % 3 ? 4 : 8}" transform="rotate(${i * 30} 52 62)"/>`;
  const rahmen = `<svg viewBox="0 0 104 112" aria-hidden="true"><path d="M45 8h14v14H45zM78 22l8 8-7 7-8-8z" fill="#fff" stroke="#12204a" stroke-width="3"/><circle class="ring" cx="52" cy="62" r="40" fill="#12204a" stroke="#fff" stroke-width="6"/><g stroke="#fff" stroke-width="3">${striche}</g><g class="zeiger"><path d="M52 70V32" stroke="#ffd34d" stroke-width="5" stroke-linecap="round"/></g><circle cx="52" cy="62" r="6" fill="#ffd34d"/></svg>`;
  const el = document.getElementById('vergleich'), knoepfe = document.querySelectorAll('.szenen button');
  const v = new Vergleich(el, { lupe: false, rahmen, links: 'PlayStation', rechts: 'PC' });
  v.szenen(knoepfe);
  v.auftritt(+knoepfe[0].dataset.x, +knoepfe[0].dataset.y, { von: 0, dauer: 1900 });

  // Das Rennen: 100 Meter, abwechselnd links und rechts
  const figur = '<svg viewBox="140 96 262 300" fill="none" stroke="currentColor" stroke-width="36" stroke-linecap="round" stroke-linejoin="round"><g class="a"><path d="M300 186L252 276M292 196L342 232L380 196M286 198L236 206L206 248M252 276L322 300L312 372M252 276L214 334L150 352"/></g><g class="b"><path d="M300 186L252 276M292 196L300 252L348 244M286 198L250 238L272 284M252 276L298 322L270 384M252 276L240 342L180 330"/></g><circle cx="326" cy="136" r="34" fill="currentColor" stroke="none"/></svg>';
  const feld = document.querySelector('.hammer'), du = feld.querySelector('.du'), com = feld.querySelector('.com');
  const zeit = feld.querySelector('.zeit'), ruf = feld.querySelector('.ruf'), los = feld.querySelector('.los'), fuesse = [...feld.querySelectorAll('.fuss')];
  du.innerHTML = com.innerHTML = figur;
  const en = document.documentElement.lang === 'en';
  const T = en
    ? { nochmal: 'Try again', neu: 'Restart', plaetze: 'On your marks', fertig: 'Set', los: 'Go!', fehl: 'False start! Wait for “Go!”.', ja: z => `${z} seconds, qualified!`, nein: z => `${z} seconds, not enough yet.` }
    : { nochmal: 'Noch einmal', neu: 'Neu starten', plaetze: 'Auf die Plätze', fertig: 'Fertig', los: 'Los!', fehl: 'Fehlstart! Warte auf „Los!“.', ja: z => `${z} Sekunden, qualifiziert!`, nein: z => `${z} Sekunden, das reicht noch nicht.` };
  const QUALI = 12.5, komma = s => en ? s.toFixed(2) : s.toFixed(2).replace('.', ',');
  let phase = 'bereit', weg = 0, tempo = 0, letzter = -1, beginn = 0, vorher = 0, uhr = 0, bild = 0;
  const stelle = (e, m) => { e.style.setProperty('--m', Math.min(1, m / 100)); e.classList.toggle('schritt', m > 0 && m < 100 && Math.floor(m / 1.7) % 2 === 1); };
  const ende = text => { phase = 'bereit'; clearTimeout(uhr); cancelAnimationFrame(bild); ruf.textContent = text; los.textContent = T.nochmal; };
  const laufe = t => {
    const dt = Math.min(.1, (t - vorher) / 1000), s = (t - beginn) / 1000; vorher = t;
    // Ohne Drücken trabt der Läufer nur, wie im Spiel; jeder Wechsel gibt Schwung, der wieder nachlässt
    tempo += (4 - tempo) * Math.min(1, dt * .75);
    const alt = weg; weg += tempo * dt;
    stelle(com, 100 * Math.pow(Math.min(1, s / QUALI), 1.12)); stelle(du, weg);
    if (weg >= 100) {
      const z = s - (weg - 100) / Math.max(.01, weg - alt) * dt;
      zeit.textContent = komma(z);
      // verglichen wird, was auf der Tafel steht
      const q = Math.round(z * 100) <= QUALI * 100;
      return ende(q ? T.ja(komma(z)) : T.nein(komma(z)));
    }
    zeit.textContent = komma(s);
    bild = requestAnimationFrame(laufe);
  };
  const starte = () => {
    clearTimeout(uhr); cancelAnimationFrame(bild);
    weg = tempo = 0; letzter = -1; stelle(du, 0); stelle(com, 0); zeit.textContent = komma(0);
    phase = 'warten'; los.textContent = T.neu; ruf.textContent = T.plaetze;
    uhr = setTimeout(() => {
      ruf.textContent = T.fertig;
      uhr = setTimeout(() => { phase = 'lauf'; ruf.textContent = T.los; tempo = 4; beginn = vorher = performance.now(); bild = requestAnimationFrame(laufe); }, 900 + Math.random() * 1000);
    }, 1300);
  };
  const tritt = f => {
    if (phase === 'warten') return ende(T.fehl);
    if (phase !== 'lauf' || f === letzter) return;
    letzter = f; tempo = Math.min(13.9, tempo + .55);
  };
  los.addEventListener('click', starte);
  fuesse.forEach((k, i) => {
    k.addEventListener('pointerdown', e => { if (!e.button) tritt(i); });
    k.addEventListener('click', e => { if (!e.detail) tritt(i); }); // Eingabetaste auf dem Knopf
  });
  const pfeile = ['ArrowLeft', 'ArrowRight'];
  addEventListener('keydown', e => {
    const i = pfeile.indexOf(e.key);
    if (i < 0 || phase === 'bereit' || e.target.closest?.('.v-lupe')) return;
    e.preventDefault(); if (e.repeat) return;
    fuesse[i].classList.add('an'); tritt(i);
  });
  addEventListener('keyup', e => fuesse[pfeile.indexOf(e.key)]?.classList.remove('an'));
})();
