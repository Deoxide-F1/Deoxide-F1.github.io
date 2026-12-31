// Le son (coupé par défaut) : le câble et les fils du connecteur jouent comme des cordes de guitare.
// Tout est synthétisé ici (Karplus-Strong), aucun fichier audio.
const Son = {
	actif: false,
	ctx: null,
	cordes: new Map(),
	dernier: 0,
	gamme: [82.41, 98, 110, 123.47, 146.83, 164.81, 196, 220, 246.94, 293.66, 329.63, 392], // mi mineur pentatonique

	bascule() {
		this.actif = !this.actif;
		if (this.actif && !this.ctx) {
			const C = window.AudioContext || window.webkitAudioContext;
			if (!C) { this.actif = false; return false; }
			this.ctx = new C();
			this.sortie = this.ctx.createGain();
			this.sortie.gain.value = .5;
			const doux = this.ctx.createBiquadFilter();
			doux.type = 'lowpass';
			doux.frequency.value = 3400;
			this.sortie.connect(doux).connect(this.ctx.destination);
		}
		if (this.actif) { this.ctx.resume(); [0, 3, 5].forEach((n, i) => setTimeout(() => this.note(n, .7, true), i * 110)); }
		return this.actif;
	},

	// Une corde pincée : un bruit bref qui tourne dans une boucle et s'adoucit à chaque tour.
	corde(f) {
		if (this.cordes.has(f)) return this.cordes.get(f);
		const sr = this.ctx.sampleRate, n = Math.floor(sr * 2), tampon = this.ctx.createBuffer(1, n, sr), d = tampon.getChannelData(0);
		const p = Math.round(sr / f), l = new Float32Array(p);
		for (let i = 0; i < p; i++) l[i] = Math.random() * 2 - 1;
		for (let q = 0; q < 2; q++) for (let i = 0; i < p; i++) l[i] = (l[i] + l[(i + 1) % p]) / 2; // attaque ronde
		for (let i = 0, j = 0; i < n; i++, j = (j + 1) % p) {
			d[i] = l[j] * Math.min(1, (n - i) / 4000);
			l[j] = (l[j] + l[(j + 1) % p]) * .4985;
		}
		this.cordes.set(f, tampon);
		return tampon;
	},

	note(i, force = .6, libre = false) {
		if (!this.actif) return;
		const t = performance.now();
		if (!libre && t - this.dernier < 45) return;
		this.dernier = t;
		const s = this.ctx.createBufferSource(), g = this.ctx.createGain();
		s.buffer = this.corde(this.gamme[((i % this.gamme.length) + this.gamme.length) % this.gamme.length]);
		g.gain.value = Math.min(1, Math.max(.12, force));
		s.connect(g).connect(this.sortie);
		s.start();
	},

	// Le « clac » de la languette d'une fiche RJ45.
	clac(force = .8) {
		if (!this.actif) return;
		const sr = this.ctx.sampleRate, n = Math.floor(sr * .07), b = this.ctx.createBuffer(1, n, sr), d = b.getChannelData(0);
		for (let i = 0; i < n; i++) {
			const x = i / sr;
			d[i] = (Math.random() * 2 - 1) * Math.exp(-x * 420) + .7 * Math.sin(x * 2 * Math.PI * 1900) * Math.exp(-x * 300) + (x > .02 ? .8 * (Math.random() * 2 - 1) * Math.exp(-(x - .02) * 520) : 0);
		}
		const s = this.ctx.createBufferSource(), g = this.ctx.createGain();
		s.buffer = b;
		g.gain.value = force * .55;
		s.connect(g).connect(this.sortie);
		s.start();
	},
};
document.addEventListener('note', (e) => Son.note(e.detail + 2, .5));
