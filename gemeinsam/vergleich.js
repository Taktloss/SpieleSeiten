/* Vergleich alt gegen neu: ein Griff, der auf Wunsch zugleich Lupe ist (lupe: false schaltet sie ganz ab).
   Maus und Finger: ziehen oder ins Bild tippen. Tastatur: Pfeiltasten, Umschalt für große Schritte, Pos1 und Ende. */
(() => {
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const grenze = (v, a, b) => Math.min(b, Math.max(a, v));

  const de = document.documentElement.lang !== 'en';

  window.Vergleich = class {
    constructor(el, { zoom = 3, rahmen = '', lupe = true, links = 'Original', rechts = de ? 'Verbessert' : 'Improved' } = {}) {
      this.el = el; this.zoom = zoom; this.mitLupe = lupe; this.namen = [links, rechts]; this.x = .5; this.y = .5; this.lauf = null; this.nr = 0;
      this.alt = el.querySelector('.v-alt'); this.neu = el.querySelector('.v-neu');
      el.insertAdjacentHTML('beforeend',
        `<div class="v-kante"></div>
         <span class="v-schild links">${links}</span><span class="v-schild rechts">${rechts}</span>
         <div class="v-lupe" role="slider" tabindex="0" aria-label="${de ? `Vergleich: links ${links}, rechts ${rechts}` : `Comparison: ${links} on the left, ${rechts} on the right`}"
              aria-valuemin="0" aria-valuemax="100">${lupe ? '<div class="v-glas"><i class="g-alt"></i><i class="g-neu"></i></div>' : ''}${rahmen}</div>`);
      this.lupe = el.querySelector('.v-lupe');
      this.gAlt = el.querySelector('.g-alt'); this.gNeu = el.querySelector('.g-neu');
      this.links = el.querySelector('.links'); this.rechts = el.querySelector('.rechts');
      this.lupenbilder();
      const ro = new ResizeObserver(() => this.messen()); ro.observe(el); ro.observe(this.lupe);
      this.messen(); this.eingabe();
    }
    lupenbilder() {
      if (!this.mitLupe) return;
      this.gAlt.style.backgroundImage = `url("${this.alt.currentSrc || this.alt.src}")`;
      this.gNeu.style.backgroundImage = `url("${this.neu.currentSrc || this.neu.src}")`;
    }
    messen() {
      this.b = this.el.clientWidth; this.h = this.el.clientHeight;
      this.lb = this.lupe.offsetWidth; this.lh = this.lupe.offsetHeight;
      if (this.mitLupe) this.gAlt.style.backgroundSize = this.gNeu.style.backgroundSize = `${this.b * this.zoom}px ${this.h * this.zoom}px`;
      this.setze(this.x, this.y);
    }
    setze(x, y) {
      this.x = grenze(x, 0, 1); this.y = grenze(y, 0, 1);
      this.el.style.setProperty('--x', this.x); this.el.style.setProperty('--y', this.y);
      if (this.mitLupe) {
        // am Bildrand bleibt der Ausschnitt im Bild, damit die Lupe nie ins Leere schaut
        const rb = this.lb / 2 / this.zoom / this.b, rh = this.lh / 2 / this.zoom / this.h;
        const mx = grenze(this.x, rb, 1 - rb), my = grenze(this.y, rh, 1 - rh);
        const p = `${this.lb / 2 - mx * this.b * this.zoom}px ${this.lh / 2 - my * this.h * this.zoom}px`;
        this.gAlt.style.backgroundPosition = this.gNeu.style.backgroundPosition = p;
      }
      const proz = Math.round(this.x * 100);
      this.lupe.setAttribute('aria-valuenow', proz);
      this.lupe.setAttribute('aria-valuetext', `${proz} % ${this.namen[0]}, ${100 - proz} % ${this.namen[1]}`);
      this.links.style.opacity = this.x < .16 ? 0 : 1; this.rechts.style.opacity = this.x > .84 ? 0 : 1;
    }
    // Ohne Lupe ist der Griff klein und verdeckt fast nichts
    schalteLupe(an = !this.el.classList.contains('mit-lupe')) {
      if (!this.mitLupe) return;
      this.el.classList.toggle('mit-lupe', an);
      this.el.dispatchEvent(new CustomEvent('lupe', { detail: an }));
    }
    halt() { this.lauf?.pause(); this.lauf = null; }
    gleite(x, y, dauer = 450, ease = 'out(3)') {
      this.halt();
      if (ruhig || !window.anime) return this.setze(x, y);
      const p = { x: this.x, y: this.y };
      this.lauf = anime.animate(p, { x, y, duration: dauer, ease, onUpdate: () => this.setze(p.x, p.y) });
    }
    eingabe() {
      let griff = null;
      const ort = e => { const r = this.el.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
      this.el.addEventListener('pointerdown', e => {
        if (e.button) return;
        const [x, y] = ort(e), amGriff = this.lupe.contains(e.target);
        this.halt();
        griff = { dx: amGriff ? this.x - x : 0, dy: amGriff ? this.y - y : 0, cx: e.clientX, cy: e.clientY, tippen: amGriff };
        this.el.setPointerCapture(e.pointerId);
        if (!amGriff) this.gleite(x, y, 260);
        this.lupe.focus({ preventScroll: true });
        e.preventDefault();
      });
      this.el.addEventListener('pointermove', e => {
        if (!griff || (e.clientX === griff.cx && e.clientY === griff.cy)) return;
        if (griff.tippen && Math.hypot(e.clientX - griff.cx, e.clientY - griff.cy) < 5) return;
        griff.tippen = false; griff.cx = e.clientX; griff.cy = e.clientY;
        this.halt(); const [x, y] = ort(e); this.setze(x + griff.dx, y + griff.dy);
      });
      this.el.addEventListener('pointerup', () => { if (griff?.tippen) this.schalteLupe(); griff = null; });
      this.el.addEventListener('pointercancel', () => { griff = null; });
      this.lupe.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); return this.schalteLupe(); }
        const s = e.shiftKey ? .1 : .02;
        const z = { ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s], Home: [-1, 0], End: [1, 0] }[e.key];
        if (!z) return;
        e.preventDefault(); this.halt(); this.setze(this.x + z[0], this.y + z[1]);
      });
    }
    async zeige({ original, verbessert, beschreibung, x, y }) {
      const nr = ++this.nr, laden = src => { const i = new Image(); i.src = src; return i.decode(); };
      await Promise.all([laden(original), laden(verbessert)]);
      if (nr !== this.nr) return false; // inzwischen wurde eine andere Szene gewählt
      this.alt.src = original; this.neu.src = verbessert; this.alt.alt = beschreibung;
      this.lupenbilder(); this.gleite(x, y, 900, 'inOut(3)');
      return true;
    }
    // Szenenknöpfe: data-bild, data-x, data-y, data-text; danach() läuft, sobald die neue Szene zu sehen ist
    szenen(knoepfe, danach = () => {}) {
      knoepfe = [...knoepfe];
      for (const k of knoepfe) k.addEventListener('click', async () => {
        const { bild, x, y = .5, text } = k.dataset;
        knoepfe.forEach(b => b.setAttribute('aria-pressed', b === k));
        try { if (await this.zeige({ original: `bilder/${bild}-original.webp`, verbessert: `bilder/${bild}-verbessert.webp`, beschreibung: text, x: +x, y: +y })) danach(k); } catch { /* Bild fehlt: die alte Szene bleibt stehen */ }
      });
    }
    // Auftritt: der Griff fährt einmal durchs Bild und bleibt an der Stelle des ersten Knopfs stehen
    async auftritt(x, y, { von = .04, dauer = 2000 } = {}) {
      if (ruhig) return this.setze(x, y);
      this.setze(von, y);
      await Promise.all([this.alt.decode(), this.neu.decode()]).catch(() => {});
      this.gleite(x, y, dauer, 'inOut(3)');
    }
  };
})();
