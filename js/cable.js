// Le câble du portfolio : un tube dessiné en SVG (quatre traits superposés), avec son marquage,
// ses attaches et sa fiche au bout. Il vibre comme une corde de guitare quand la souris l'accroche.

// ---------- Tracés ----------
// Chemin orthogonal aux coins arrondis, comme un câble bien rangé. Renvoie une suite de points serrés.
function traceRoute(pts, r) {
	const out = [pts[0]];
	for (let i = 1; i < pts.length - 1; i++) {
		const [ax, ay] = pts[i - 1], [bx, by] = pts[i], [cx, cy] = pts[i + 1];
		const l1 = Math.hypot(bx - ax, by - ay), l2 = Math.hypot(cx - bx, cy - by);
		const q = Math.min(r, l1 / 2, l2 / 2);
		if (q < .5) { out.push(pts[i]); continue; }
		const sx = bx - (bx - ax) / l1 * q, sy = by - (by - ay) / l1 * q, ex = bx + (cx - bx) / l2 * q, ey = by + (cy - by) / l2 * q;
		for (let k = 0; k <= 12; k++) {
			const t = k / 12, u = 1 - t;
			out.push([u * u * sx + 2 * u * t * bx + t * t * ex, u * u * sy + 2 * u * t * by + t * t * ey]);
		}
	}
	out.push(pts.at(-1));
	return out;
}

// Points régulièrement espacés le long d'une suite de points.
function reechantillonne(pts, pas) {
	let total = 0;
	const cumul = [0];
	for (let i = 1; i < pts.length; i++) cumul.push(total += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
	const n = Math.max(2, Math.round(total / pas)), x = new Float32Array(n + 1), y = new Float32Array(n + 1);
	let j = 1;
	for (let i = 0; i <= n; i++) {
		const s = total * i / n;
		while (j < pts.length - 1 && cumul[j] < s) j++;
		const l = cumul[j] - cumul[j - 1] || 1, t = (s - cumul[j - 1]) / l;
		x[i] = pts[j - 1][0] + (pts[j][0] - pts[j - 1][0]) * t;
		y[i] = pts[j - 1][1] + (pts[j][1] - pts[j - 1][1]) * t;
	}
	return { x, y, n, total };
}

const LUMIERE = [-.55, -.835]; // la lumière vient d'en haut à gauche
const arr = (v) => Math.round(v * 10) / 10;

// Quatre chemins (contour, gaine, ombre, reflet) à partir d'une ligne de points.
function traitsDuTube(x, y, n, largeur) {
	let corps = '', ombre = '', reflet = '';
	let pa = 0, pb = 0, oa = 0, ob = 0, ra = 0, rb = 0;
	for (let i = 0; i <= n; i++) {
		const a = i ? i - 1 : 0, b = i < n ? i + 1 : n;
		let tx = x[b] - x[a], ty = y[b] - y[a];
		const l = Math.hypot(tx, ty) || 1;
		tx /= l; ty /= l;
		const nx = -ty, ny = tx, face = nx * LUMIERE[0] + ny * LUMIERE[1];
		const px = arr(x[i]), py = arr(y[i]);
		const k = face * largeur * .36, ox = arr(x[i] - nx * k), oy = arr(y[i] - ny * k), rx = arr(x[i] + nx * k * .82), ry = arr(y[i] + ny * k * .82);
		if (!i) { corps = `M${px} ${py}`; ombre = `M${ox} ${oy}`; reflet = `M${rx} ${ry}`; }
		else if (i < n) {
			// on passe par les milieux : la courbe est lisse partout
			corps += `Q${pa} ${pb} ${arr((pa + px) / 2)} ${arr((pb + py) / 2)}`;
			ombre += `Q${oa} ${ob} ${arr((oa + ox) / 2)} ${arr((ob + oy) / 2)}`;
			reflet += `Q${ra} ${rb} ${arr((ra + rx) / 2)} ${arr((rb + ry) / 2)}`;
		} else { corps += `Q${pa} ${pb} ${px} ${py}`; ombre += `Q${oa} ${ob} ${ox} ${oy}`; reflet += `Q${ra} ${rb} ${rx} ${ry}`; }
		pa = px; pb = py; oa = ox; ob = oy; ra = rx; rb = ry;
	}
	return [corps, corps, ombre, reflet];
}

// ---------- Un tronçon de câble ----------
class Cable {
	static compte = 0;

	constructor(svg) {
		this.svg = svg;
		this.type = svg.dataset.cable;
		this.hote = svg.closest('section');
		this.id = `voie-${Cable.compte++}`;
		svg.innerHTML = `<path class="c0" pathLength="1000"/><path class="c1" id="${this.id}" pathLength="1000"/><path class="c2" pathLength="1000"/><path class="c3" pathLength="1000"/><g class="marquage"></g><g class="bout"><use href="#rj2" width="202" height="310"/></g><g class="attaches"></g>`;
		this.voies = [...svg.querySelectorAll('path')];
		this.marquage = svg.querySelector('.marquage');
		this.attaches = svg.querySelector('.attaches');
		this.bout = svg.querySelector('.bout');
		this.longueur = 0;
		this.tete = -1e4; // longueur déjà déroulée, en px
		this.rang = Cable.compte * 2;
		this.balance = 0; // balancement de la fiche, en degrés
		this.ondes = [];
		this.textes = [];
		this.clips = [];
		this.poses = [];
		this.prise = null;
		this.cote = null;
	}

	// (Re)pose le câble : pts = ligne de points, attaches = positions (px) des colliers.
	pose(pts, largeur, metre, attaches, jeu = () => largeur * 1.9 + 14) {
		this.jeu = jeu; // de combien la souris peut tirer le câble, selon l'endroit
		const e = reechantillonne(pts, 13);
		Object.assign(this, { x: e.x, y: e.y, n: e.n, longueur: e.total, pas: e.total / e.n, largeur });
		this.vx = new Float32Array(e.x);
		this.vy = new Float32Array(e.y);
		this.nx = new Float32Array(e.n + 1);
		this.ny = new Float32Array(e.n + 1);
		this.libre = new Float32Array(e.n + 1); // 0 sur un collier, 1 loin des colliers
		for (let i = 0; i <= e.n; i++) {
			const a = Math.max(0, i - 1), b = Math.min(e.n, i + 1), tx = e.x[b] - e.x[a], ty = e.y[b] - e.y[a], l = Math.hypot(tx, ty) || 1;
			this.nx[i] = -ty / l;
			this.ny[i] = tx / l;
			let d = Math.min(i, e.n - i) * this.pas;
			for (const c of attaches) d = Math.min(d, Math.abs(i * this.pas - c));
			const t = Math.min(1, d / 110);
			this.libre[i] = t * t * (3 - 2 * t);
		}
		this.ondes.length = 0;
		this.prise = null;
		this.marque(metre, attaches);
		this.colliers(attaches);
		this.dessine(this.x, this.y);
		const t = this.tete;
		this.tete = null;
		this.tire(t);
	}

	dessine(x, y) {
		const d = traitsDuTube(x, y, this.n, this.largeur);
		this.voies.forEach((v, i) => v.setAttribute('d', d[i]));
	}

	// Le texte imprimé sur la gaine, comme sur un vrai câble, avec son métrage.
	// Les éléments sont réutilisés quand le câble change de longueur, pour que rien ne clignote.
	marque(metre, colliers) {
		const long = this.largeur * 12.6, marge = this.largeur * 1.6, places = [], bornes = [0, ...colliers, this.longueur];
		if (this.largeur >= 15) for (let i = 1; i < bornes.length; i++) { // entre deux colliers, jamais dessous
			const a = bornes[i - 1] + marge, libre = bornes[i] - marge - a, n = Math.floor(libre / (long * 1.5)) || (libre > long ? 1 : 0);
			for (let k = 0; k < n; k++) places.push(a + libre * (k + .5) / n - long / 2);
		}
		while (this.textes.length > places.length) this.textes.pop().el.remove();
		places.forEach((s, i) => {
			let t = this.textes[i];
			if (!t) {
				this.marquage.insertAdjacentHTML('beforeend', `<text dy=".35em"><textPath href="#${this.id}"></textPath></text>`);
				const el = this.marquage.lastElementChild;
				t = this.textes[i] = { el, dit: el.firstElementChild };
			}
			t.fin = s + long;
			t.dit.setAttribute('startOffset', `${(s / this.longueur * 100).toFixed(3)}%`);
			const m = `\uE000 CAT.6 U/UTP 4 PAIRES  ${String(Math.round((metre + s) / 100)).padStart(3, '0')} M`;
			if (t.dit.textContent !== m) t.dit.textContent = m;
		});
	}

	colliers(liste) {
		const l = this.largeur, b = l * .62, h = l * .36;
		this.poses = liste;
		while (this.clips.length > liste.length) this.clips.pop().parentNode.remove();
		liste.forEach((s, i) => {
			const p = this.point(s), a = Math.atan2(p.ty, p.tx) * 180 / Math.PI;
			if (!this.clips[i]) {
				this.attaches.insertAdjacentHTML('beforeend', '<g><g class="collier"></g></g>');
				this.clips[i] = this.attaches.lastElementChild.firstElementChild;
			}
			const g = this.clips[i];
			g.parentNode.setAttribute('transform', `translate(${arr(p.x)} ${arr(p.y)}) rotate(${arr(a)})`);
			if (g.dataset.l !== String(l)) {
				g.dataset.l = l;
				g.innerHTML = `<path d="M${-h} ${-b - l * .5}q0-${l * .14} ${l * .14}-${l * .14}h${h * 2 - l * .28}q${l * .14} 0 ${l * .14} ${l * .14}v${b * 2 + l * .5}q0 ${l * .14}-${l * .14} ${l * .14}h-${h * 2 - l * .28}q-${l * .14} 0-${l * .14}-${l * .14}z"/><circle r="${l * .17}" cy="${-b - l * .24}"/><line x1="${-l * .1}" x2="${l * .1}" y1="${-b - l * .24}" y2="${-b - l * .24}"/>`;
			}
		});
	}

	// Position et direction à la longueur s (prolongée en ligne droite avant le début et après la fin).
	point(s) {
		const { x, y, n, pas } = this;
		const c = Math.min(Math.max(s, 0), this.longueur), i = Math.min(n - 1, Math.floor(c / pas)), t = c / pas - i;
		const dx = x[i + 1] - x[i], dy = y[i + 1] - y[i], l = Math.hypot(dx, dy) || 1, reste = s - c;
		return { x: x[i] + dx * t + dx / l * reste, y: y[i] + dy * t + dy / l * reste, tx: dx / l, ty: dy / l };
	}

	// Longueur à laquelle le câble atteint une abscisse (ou une ordonnée) pour la première fois.
	atteint(axe, valeur) {
		const v = axe === 'x' ? this.x : this.y;
		for (let i = 1; i <= this.n; i++) if (v[i] >= valeur) return (i - 1 + (valeur - v[i - 1]) / ((v[i] - v[i - 1]) || 1)) * this.pas;
		return this.longueur;
	}

	// Déroule le câble jusqu'à la longueur s.
	tire(s) {
		if (this.tete !== null && Math.abs(s - this.tete) < .05 && Math.abs(this.balance - this.balanceVue) < .05) return;
		this.tete = s;
		this.balanceVue = this.balance;
		const L = this.longueur, c = Math.min(Math.max(s, 0), L), k = c / L * 1000;
		for (const v of this.voies) {
			if (c >= L) v.style.strokeDasharray = 'none';
			else { v.style.strokeDasharray = `${k} 3000`; v.style.strokeDashoffset = 0; }
			v.style.visibility = c <= 0 ? 'hidden' : '';
		}
		for (const t of this.textes) t.el.classList.toggle('vu', c > t.fin);
		this.clips.forEach((g, i) => g.classList.toggle('mis', c > this.poses[i] + this.largeur));
		// la fiche au bout
		const e = this.largeur * 1.95 / 126, vue = s > -310 * e && s < L + 310 * e;
		this.bout.style.display = vue ? '' : 'none';
		if (vue) {
			const p = this.point(s), a = Math.atan2(p.ty, p.tx) * 180 / Math.PI + 90;
			this.bout.setAttribute('transform', `translate(${arr(p.x)} ${arr(p.y)}) rotate(${arr(a + this.balance)}) scale(${e.toFixed(4)}) translate(-101 -302)`);
		}
	}

	// ---------- La corde ----------
	// (mx, my) : souris dans le repère du svg. L'accroche se fait quand elle traverse le câble.
	souris(mx, my) {
		const { x, y, nx, ny, n, pas } = this;
		let k = -1, min = 1e9;
		const fin = Math.min(n, Math.floor(this.tete / pas) - 8);
		for (let i = 0; i <= fin; i++) {
			const d = (x[i] - mx) ** 2 + (y[i] - my) ** 2;
			if (d < min) { min = d; k = i; }
		}
		if (k < 0 || min > 150 * 150) { this.lache(); this.cote = null; return; }
		const s = (mx - x[k]) * nx[k] + (my - y[k]) * ny[k];
		const max = this.jeu(k * pas);
		if (this.prise) {
			this.prise.k += (k - this.prise.k) * .35;
			if (Math.abs(s) > max * 1.25) this.lache();
			else this.prise.but = Math.max(-max, Math.min(max, s));
		} else if (this.cote !== null && Math.sign(s) !== Math.sign(this.cote) && Math.abs(this.cote) < 150 && this.libre[k] > .05) {
			this.prise = { k, but: Math.max(-max, Math.min(max, s)), a: 0 };
		}
		this.cote = s;
	}

	lache() {
		if (!this.prise) return;
		if (Math.abs(this.prise.a) > 1) {
			this.ondes.push({ k: this.prise.k, a: this.prise.a, t: performance.now() });
			this.note(this.prise.k * this.pas, Math.abs(this.prise.a) / 30);
		}
		if (this.ondes.length > 4) this.ondes.shift();
		this.prise = null;
	}

	// Une pichenette donnée par le code.
	pince(s, a) {
		if (!this.longueur) return;
		this.ondes.push({ k: s / this.pas, a, t: performance.now() });
		this.note(s, .6);
	}

	// Chaque tronçon entre deux colliers a sa note, comme une corde.
	note(s, force) {
		Son.note(this.rang + this.poses.filter((p) => p < s).length, force);
	}

	// À appeler à chaque image : ne fait rien quand le câble est au repos.
	vibre(t) {
		const { prise } = this;
		this.ondes = this.ondes.filter((o) => t - o.t < 1700);
		if (!prise && !this.ondes.length) {
			if (this.agite) { this.agite = false; this.dessine(this.x, this.y); }
			return;
		}
		this.agite = true;
		if (prise) prise.a += (prise.but - prise.a) * .45;
		const { x, y, nx, ny, n, pas, vx, vy, libre } = this, w = 105 / pas;
		const forces = this.ondes.map((o) => { const d = (t - o.t) / 1000; return [o.k, o.a * Math.cos(d * 2 * Math.PI * 4.6) * Math.exp(-d / .34)]; });
		if (prise) forces.push([prise.k, prise.a]);
		for (let i = 0; i <= n; i++) {
			let d = 0;
			for (const [k, a] of forces) { const u = (i - k) / w; if (u > -4 && u < 4) d += a * Math.exp(-u * u); }
			d *= libre[i];
			vx[i] = x[i] + nx[i] * d;
			vy[i] = y[i] + ny[i] * d;
		}
		this.dessine(vx, vy);
	}
}
