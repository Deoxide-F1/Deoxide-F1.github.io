// Portfolio Jibril Zoubagh : défilement, câble, parcours, menu, projets, fiches et branchement final.
// Une seule boucle (image) lit la position de la page puis met tout à jour, une fois par image.
{
	const $ = (s, r = document) => r.querySelector(s);
	const $$ = (s, r = document) => [...r.querySelectorAll(s)];
	const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
	const souple = matchMedia('(hover: hover) and (pointer: fine)').matches; // vraie souris
	const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
	const lerp = (a, b, t) => a + (b - a) * t;
	const attente = (ms) => new Promise((r) => setTimeout(r, ms));
	const largeur = () => document.documentElement.clientWidth; // sans la barre de défilement
	const css = (n) => { // valeur en px d'une variable CSS
		const d = document.createElement('i');
		d.style.cssText = `position:absolute;width:var(${n})`;
		document.body.append(d);
		const w = d.getBoundingClientRect().width;
		d.remove();
		return w;
	};
	history.scrollRestoration = 'manual';

	const souris = { x: -1e4, y: -1e4, la: false };
	addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') { souris.x = e.clientX; souris.y = e.clientY; souris.la = true; } }, { passive: true });
	document.documentElement.addEventListener('pointerleave', () => { souris.la = false; });

	if (!matchMedia('(hover: hover)').matches) $$('.m-info, #legende span').forEach((x) => { x.textContent = x.textContent.replace('Survolez', 'Touchez').replace('cliquez dessus', 'touchez-les'); });

	/* ==================== Compte à rebours du stage ==================== */
	{
		const auj = new Date();
		const j = Math.round((new Date(2027, 4, 24) - new Date(auj.getFullYear(), auj.getMonth(), auj.getDate())) / 864e5);
		if (j > 1) $('#jours').textContent += `, dans ${j} jours`;
		// frise de la veille : où en est-on aujourd'hui ?
		const dates = $$('.frise li'), k = dates.findLastIndex((li) => new Date(li.dataset.date) <= auj), suivante = dates[k + 1];
		if (k >= 0 && suivante) {
			const a = new Date(dates[k].dataset.date), b = new Date(suivante.dataset.date);
			dates[k].insertAdjacentHTML('beforeend', `<span class="auj" style="--k:${clamp((auj - a) / (b - a), .3, .8).toFixed(3)}">Aujourd’hui</span>`);
		}
	}

	/* ==================== Circuit imprimé (fond de l'accueil) ==================== */
	function pistes() {
		const fond = $('.pistes'), lampe = $('.lampe'), w = fond.clientWidth, h = fond.clientHeight;
		let graine = 11, d = '', trous = '', puces = '', trajets = [];
		const rnd = () => (graine = (graine * 16807) % 2147483647) / 2147483647;
		const c = 12;
		for (let b = 0; b < Math.round(w * h / 52000) + 6; b++) { // des nappes de pistes parallèles
			const n = 2 + Math.floor(rnd() * 5), sx = rnd() > .5 ? 1 : -1, sy = rnd() > .5 ? 1 : -1;
			const x = Math.round(rnd() * w / c) * c, y = Math.round(rnd() * h / c) * c;
			const a = 60 + rnd() * 190, k = 24 + Math.round(rnd() * 7) * 12, z = 60 + rnd() * 210;
			for (let i = 0; i < n; i++) {
				const y0 = y + i * c, coude = a - i * 5 * sy * 1, long = z + (rnd() * 40 - 20);
				const t = `M${x} ${y0}h${sx * coude}l${sx * k} ${sy * k}h${sx * long}`;
				d += t;
				if (i === 1) trajets.push(t);
				trous += `<circle cx="${x}" cy="${y0}" r="3.500"/><circle cx="${x + sx * (coude + k + long)}" cy="${y0 + sy * k}" r="3.500"/>`;
			}
		}
		for (const [fx, fy, l] of [[.09, .16, 5], [.86, .3, 6], [.2, .8, 6], [.72, .9, 5]]) { // quelques composants
			const x = w * fx, y = h * fy, lw = l * 14 + 10;
			puces += `<rect class="puce" x="${x}" y="${y}" width="${lw}" height="42" rx="4"/>` + Array.from({ length: l }, (_, i) => `<path d="M${x + 12 + i * 14} ${y}v-9M${x + 12 + i * 14} ${y + 42}v9"/>`).join('') + `<circle cx="${x + 9}" cy="${y + 33}" r="2.500"/>`;
		}
		fond.innerHTML = lampe.innerHTML = `<g><path d="${d}"/>${trous}${puces}</g>`;
		if (!calme) trajets.slice(0, 7).forEach((t, i) => { // des paquets qui circulent
			fond.insertAdjacentHTML('beforeend', `<circle r="3.500" fill="#8fd016" opacity=".8"><animateMotion dur="${3.4 + i * .7}s" begin="-${i * 1.3}s" repeatCount="indefinite" path="${t}"/></circle>`);
		});
	}

	/* ==================== Le câble, section par section ==================== */
	const fil = $$('.cable').map((s) => new Cable(s));
	const cable = (t) => fil.find((c) => c.type === t);
	const cPar = cable('parcours');
	const par = $('.parcours'), cadre = $('.cadre'), rail = $('.rail'), arrets = $$('.arret'), vues = $$('.vue');
	let course = 0, m = 30, epais = 20, dejaPose = 0;

	// Le câble sort de l'accueil, fait trois boucles puis file dans la marge.
	function traceProfil(w, h, haut) {
		const R = Math.min(haut * .24, w * .085), p = [[w / 2, 0], [w / 2, haut * .06]], n = 90;
		for (let i = 1; i <= n; i++) {
			const t = i / n, a = t * Math.PI * 6, u = clamp(Math.min(t, 1 - t) * 3.4), env = u * u * (3 - 2 * u);
			const k = clamp(t / .11), f = k * k * (3 - 2 * k), j = clamp((t - .74) / .26), e = j * j * (3 - 2 * j);
			let x = w / 2 + (m + R - w / 2) * t + Math.sin(a) * R * 1.25 * env, y = haut * (.16 + .3 * t) + (1 - Math.cos(a)) * R * .8 * env;
			x = w / 2 + (x - w / 2) * f; y = haut * (.06 + t * 1.3) * (1 - f) + y * f;
			x += (m - x) * e; y += (haut * (.5 + j * .36) - y) * e;
			p.push([x, y]);
		}
		p.push([m, haut], [m, haut + 30]);
		const out = [];
		for (let i = 0; i < p.length - 1; i++) { // courbe souple (Catmull-Rom)
			const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c;
			for (let k = 0; k < 5; k++) {
				const t = k / 5, t2 = t * t, t3 = t2 * t;
				out.push([0, 1].map((q) => .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t3)));
			}
		}
		out.push([m, haut + 30], [m, h]);
		return out;
	}

	function traceParcours(w, h) {
		if (!course) return traceRoute([[m, 0], [m, h - 60], [largeur() - m, h - 60], [largeur() - m, h]], 30);
		const o = cPar.svg.getBoundingClientRect(), p = [[m, 0]];
		for (const v of vues) {
			const r = v.getBoundingClientRect(), y = r.top - o.top + r.height / 2, x = r.left - o.left, avant = p.at(-1);
			const pas = p.length === 1 ? m : x - Math.min(90, largeur() * .05);
			p.push([pas, avant[1]], [pas, y]);
		}
		p.push([w - m, p.at(-1)[1]], [w - m, h]);
		return traceRoute(p.filter((q, i) => !i || q[0] !== p[i - 1][0] || q[1] !== p[i - 1][1]), 54);
	}

	function poseCables() {
		m = css('--m');
		epais = css('--cable');
		const o = cPar.svg.getBoundingClientRect(), dims = fil.map((c) => [c.svg.clientWidth, c.svg.clientHeight]);
		let deb = 0;
		fil.forEach((c, i) => {
			// un collier tous les 430 px, comptés depuis un bout fixe
			const [w, h] = dims[i], regulier = (a, b) => { const r = []; for (let s = a + 215; s < b - 90; s += 430) r.push(s); return r; };
			const cle = `${w}|${h}|${m}|${epais}|${course}|${dejaPose}`;
			c.debut = deb;
			if (c.cle === cle) { deb += c.longueur; return; } // rien n'a bougé pour ce tronçon
			c.cle = cle;
			let pts, col;
			if (c.type === 'profil') {
				const haut = parseFloat(getComputedStyle(c.hote).paddingTop);
				pts = traceProfil(w, h, haut);
				c.boucles = haut;
				let L = 0;
				for (let k = 1; k < pts.length; k++) L += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]);
				// pas de collier juste à côté du boîtier de dérivation
				const j = L - (h - ($('.deja ul').getBoundingClientRect().top - c.hote.getBoundingClientRect().top));
				col = regulier(L - (h - haut) + 60, L).filter((s) => Math.abs(s - j) > 90);
			} else if (c.type === 'parcours') {
				pts = traceParcours(w, h);
				col = course ? [h * .2] : regulier(60, h - 120);
			} else {
				pts = [[w - m, 0], [w - m, h]];
				col = regulier(0, h);
			}
			const serre = Math.min(m / .45 - m - epais / 2 - 2, m - epais * .5), large = epais * 1.9 + 14, boucles = c.type === 'profil' ? pts.length && c.hote.clientHeight - parseFloat(getComputedStyle(c.hote).paddingTop) : 0;
			c.pose(pts, epais, deb, col, c.type === 'parcours' ? undefined : (s) => (boucles && s < c.longueur - boucles - 80 ? large : serre));
			deb += c.longueur;
		});
		// à partir de quelle longueur chaque dessin du parcours est-il alimenté ?
		cPar.seuils = vues.map((v) => {
			const r = v.getBoundingClientRect();
			return course ? cPar.atteint('x', r.left - o.left + 4) : cPar.atteint('y', r.top - o.top + r.height * .5);
		});
		cPar.la = course ? cPar.atteint('x', largeur() * .62) : 0;
		cPar.lb = course ? cPar.atteint('x', rail.scrollWidth - m - 1) : 0;
	}

	// Jusqu'où le câble doit-il être déroulé pour la position actuelle de la page ?
	function cibleDuCable(vh, vl, sy, rects) {
		const seuil = vh * .72;
		let T = -200;
		for (const c of fil) {
			const r = rects.get(c.hote), a = c === fil[0] ? vh - vh * .28 * clamp(sy / (vh * .6)) : seuil;
			if (r.top >= a) break;
			let l;
			if (c === cPar && course) {
				const p = -r.top / course;
				if (p <= 0) l = c.la * (1 - r.top / seuil);
				else if (p < 1) l = c.atteint('x', Math.min(p * course + lerp(vl * .62, vl - m, p), rail.scrollWidth - m - 1));
				else l = c.lb + (c.longueur - c.lb) * clamp((vh - r.bottom) / (vh * .28));
			} else if (c.boucles) { // les boucles se déroulent en tête, puis la fiche descend au même rythme que la page
				const y = clamp(a - r.top, 0, r.height), Lb = c.longueur - (r.height - c.boucles);
				l = y < c.boucles ? Lb * (y / c.boucles) : Lb + y - c.boucles;
			} else l = c.longueur * clamp((a - r.top) / r.height);
			T = c.debut + l;
			if (r.bottom > seuil) break;
			if (c === fil.at(-1)) T += Math.min(400, seuil - r.bottom); // la fiche plonge dans la section suivante
		}
		return T;
	}

	/* ==================== Mesures ==================== */
	const sections = $$('section[data-ton]'), $contact = $('#contact'), $lecture = $('.lecture'), fonds = new Map();
	let hVoile = 108;
	const escales = $$('.escales button'), trace = $('.escales i'), centres = [], reperes = [], places = [];
	function mesure() {
		document.body.classList.toggle('empile', calme || largeur() <= 700 || innerHeight < 540);
		if (document.body.classList.contains('empile')) {
			course = 0; par.style.height = ''; rail.style.transform = '';
		} else {
			course = Math.max(0, rail.scrollWidth - largeur());
			par.style.height = `${course + innerHeight}px`;
			const o = rail.getBoundingClientRect(), bw = trace.parentNode.clientWidth;
			vues.forEach((v, i) => {
				const r = v.getBoundingClientRect(), b = escales[i];
				places[i] = { x: r.left - o.left, w: r.width };
				centres[i] = clamp((places[i].x + r.width / 2 - largeur() / 2) / course);
				reperes[i] = (i === escales.length - 1 ? bw - 10 : b.offsetLeft + 10) / bw;
			});
		}
		pistes();
		poseCables();
		poseBrins();
		branchement.taille();
		{ // l'image de secours prend la place exacte du connecteur en 3D
			const [a, b] = $$('.nom > span:first-child > span').map((x) => x.getBoundingClientRect()), h = $('.accueil'), r = h.getBoundingClientRect(), S = Math.min((b.left - a.right) * .86 / 12.9, (r.height - 146) / 42.1);
			h.style.setProperty('--lg', `${(19 * S).toFixed(1)}px`);
			h.style.setProperty('--ht', `${Math.max(a.top - r.top - 6.5 * S, 86 - 2.1 * S).toFixed(1)}px`);
		}
		hVoile = voile.offsetHeight;
		// où commence le texte de chaque section, et sur quel fond (pour le voile sous l'en-tête)
		for (const s of sections) {
			const debut = s === par ? (course ? Infinity : 90) : s.id === 'accueil' ? Infinity : s === $contact ? $('#branche').offsetHeight : parseFloat(getComputedStyle(s).paddingTop);
			fonds.set(s, { debut, couleur: getComputedStyle(s).backgroundColor });
		}
	}

	/* ==================== Défilement adouci ==================== */
	const lenis = calme || !window.Lenis ? null : new Lenis({ lerp: .115, wheelMultiplier: 1, autoRaf: false });
	document.addEventListener('suivre', () => va(posDe('#profil')));
	const defile = (y) => (lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y));
	function va(y, options) {
		if (!lenis) { scrollTo(0, y); return; }
		const d = Math.abs(y - scrollY);
		lenis.scrollTo(y, { duration: clamp(.8 + d / 7000, .8, 2.4), easing: (t) => (t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2), force: true, ...options });
	}
	function posDe(hash) {
		const s = document.getElementById(hash.slice(1));
		if (!s) return null;
		const h = s.getBoundingClientRect().top + scrollY;
		if (hash === '#accueil') return 0;
		if (hash === '#contact') return h + $('#branche').offsetHeight - innerHeight * .4; // le boîtier et l'adresse dans le même écran
		return h;
	}
	document.addEventListener('click', (e) => {
		const a = e.target.closest('a[href^="#"]');
		if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
		const y = posDe(a.hash);
		if (y === null) return;
		e.preventDefault();
		menu.bascule(false);
		va(y);
		try { history.replaceState(null, '', a.hash === '#accueil' ? '#' : a.hash); } catch { /* cadre isolé */ }
		const s = document.getElementById(a.hash.slice(1));
		if (e.detail === 0 && s) { s.tabIndex = -1; s.focus({ preventScroll: true }); } // au clavier, le focus suit
	});

	/* ==================== Boucle ==================== */
	const tete = $('.tete'), voile = $('.voile'), accueil = $('.accueil'), ports = $$('.commut a'), ici = $('.ici'), bulle = $('.bulle'), lampe = $('.lampe');
	const pend = { a: 0, v: 0, d: 0 };
	let T = -200, vuT = -200, avant = 0, nomIci = 'Accueil', survolIci = null;

	function image(t) {
		const dt = Math.min(.05, (t - avant) / 1000 || .016);
		avant = t;
		lenis?.raf(t);
		const vh = innerHeight, vl = largeur(), sy = scrollY, occupe = document.body.classList.contains('occupe');
		const rects = new Map(sections.map((s) => [s, s.getBoundingClientRect()]));

		// parcours
		const r = rects.get(par), p = course ? clamp(-r.top / course) : clamp((vh * .5 - r.top) / r.height);
		// le fond bascule d'un coup entre deux étapes : on ne s'arrête jamais sur un gris
		const jour = p > (par.classList.contains('jour') ? .35 : .39), present = r.top < vh && r.bottom > 0;
		if (present) {
			if (course) {
				rail.style.transform = `translate3d(${-p * course}px,0,0)`;
				let k = 0;
				while (k < centres.length - 2 && p > centres[k + 1]) k++;
				trace.style.setProperty('--av', lerp(reperes[k], reperes[k + 1], clamp((p - centres[k]) / (centres[k + 1] - centres[k]))).toFixed(4));
				escales.forEach((b, i) => b.classList.toggle('on', p >= centres[i] - .02));
				if (!calme) places.forEach((v, i) => vues[i].style.setProperty('--px', (((v.x + v.w / 2 - p * course) / vl - .5) * -v.w * .055).toFixed(1)));
			}
			par.classList.toggle('jour', jour);
		}
		par.dataset.ton = jour ? 'clair' : 'nuit';

		// câble
		const but = calme ? 1e6 : cibleDuCable(vh, vl, sy, rects);
		T += (but - T) * (calme ? 1 : 1 - Math.exp(-dt * 8.5));
		if (Math.abs(but - T) < .4) T = but;
		// la fiche au bout du câble se balance quand elle accélère ou freine
		const v = clamp((T - vuT) / dt, -5000, 5000);
		vuT = T;
		pend.v += (clamp(v - pend.d, -900, 900) * .13 - pend.a * 130 - pend.v * 8) * dt;
		pend.d = v;
		pend.a = clamp(pend.a + pend.v * dt, -13, 13);
		for (const c of fil) {
			const q = rects.get(c.hote);
			if (c.longueur && q.bottom > -50 && q.top < vh + 50) {
				c.balance = calme ? 0 : pend.a;
				c.tire(T - c.debut);
				if (souple && !calme) {
					// position du tracé à l'écran, sans relire la page
					const x = c === cPar && course ? -p * course : q.left, y = c === cPar && course ? (q.top > 0 ? q.top : Math.min(0, q.bottom - vh)) : q.top;
					if (souris.la && !occupe) c.souris(souris.x - x, souris.y - y); else c.lache();
					c.vibre(t);
				}
			}
		}
		cPar.seuils?.forEach((s, i) => vues[i].classList.toggle('allume', T - cPar.debut >= s));

		// en-tête
		let ton = 'nuit', nom = 'Accueil';
		const lu = $lecture.getBoundingClientRect().top <= 40; // la partie claire de la veille est sous l'en-tête
		for (const s of sections) {
			const q = rects.get(s);
			if (q.top <= 40 && q.bottom > 40) ton = s.id === 'veille' && lu ? 'clair' : s.dataset.ton;
			if (q.top <= vh * .45) nom = s.dataset.nom;
		}
		if (sy + vh >= document.documentElement.scrollHeight - 4) nom = 'Contact';
		tete.classList.toggle('loin', sy > vh * .5);
		accueil.classList.toggle('quitte', sy > vh * .3);
		// le voile : le texte s'efface avant de passer sous le logo et les boutons
		const dessus = sections.find((s) => rects.get(s).bottom > 0), q = rects.get(dessus), f = fonds.get(dessus);
		const voir = !!f && (dessus === par && course ? q.bottom - vh < -8 : q.top + f.debut < hVoile - 4); // le parcours, lui, ne bouge verticalement qu'à la fin
		voile.classList.toggle('on', voir);
		voile.classList.toggle('bord', dessus === par && !!course);
		if (voir) {
			voile.style.setProperty('--c', dessus === par ? (jour ? 'var(--craie)' : 'var(--nuit)') : dessus.id === 'veille' && lu ? 'var(--craie)' : f.couleur);
			voile.style.clipPath = q.bottom < hVoile ? `inset(0 0 ${hVoile - q.bottom}px 0)` : '';
		}
		tete.dataset.ton = menu.ouvert ? 'nuit' : ton;
		if (nom !== nomIci) {
			nomIci = nom;
			tete.classList.toggle('arrive', nom === 'Contact' && !menu.ouvert);
			ports.forEach((a) => (a.dataset.n === nom ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
			if (!survolIci) diIci(nom);
		}

		branchement.image(rects.get($contact), dt, vh);
		etiquette(dt);
		if (souple && sy < vh) { lampe.style.setProperty('--lx', `${souris.x}px`); lampe.style.setProperty('--ly', `${souris.y + sy}px`); }
		lampe.classList.toggle('on', souple && souris.la && sy < vh * .9);
		requestAnimationFrame(image);
	}

	// Le nom affiché dans le petit switch de l'en-tête.
	function diIci(nom) {
		const vieux = ici.lastElementChild;
		if (vieux.textContent === nom) return;
		const s = document.createElement('span');
		s.textContent = nom;
		s.className = 'entre';
		ici.append(s);
		void s.offsetWidth;
		s.className = '';
		[...ici.children].slice(0, -1).forEach((x) => { x.className = 'sort'; setTimeout(() => x.remove(), 380); });
	}
	ports.forEach((a) => {
		a.addEventListener('pointerenter', () => { survolIci = a; diIci(a.dataset.n); });
		a.addEventListener('pointerleave', () => { survolIci = null; diIci(nomIci); });
		a.addEventListener('focus', () => diIci(a.dataset.n));
		a.addEventListener('blur', () => diIci(nomIci));
	});

	/* ==================== Étiquette qui suit la souris ==================== */
	const eti = { x: 0, y: 0, dit: '', force: null };
	let sous = null;
	addEventListener('pointerover', (e) => { sous = e.target; }, { passive: true });
	document.addEventListener('bulle', (e) => { eti.force = e.detail; }); // demandée par la scène 3D
	function etiquette(dt) {
		if (!souple) return;
		const hote = sous?.closest?.('[data-bulle]');
		const dit = !souris.la || document.body.classList.contains('occupe') ? '' : eti.force || hote?.dataset.bulle || '';
		const vl = largeur();
		if (dit && !eti.dit) { eti.x = souris.x; eti.y = souris.y; }
		const k = calme ? 1 : 1 - Math.exp(-dt * 20);
		eti.x += (souris.x - eti.x) * k;
		eti.y += (souris.y - eti.y) * k;
		if (dit !== eti.dit) {
			eti.dit = dit;
			if (dit) { bulle.firstChild.textContent = dit; eti.l = bulle.offsetWidth; }
			bulle.classList.toggle('on', !!dit);
		}
		if (dit) {
			bulle.classList.toggle('nuit', tete.dataset.ton === 'fluo' || !!hote?.closest('.veille'));
			bulle.style.transform = `translate3d(${Math.min(eti.x + 17, vl - (eti.l || 90) - 10)}px,${eti.y + 19}px,0)`;
		}
	}

	/* ==================== Son ==================== */
	{
		const b = $('#son');
		b.addEventListener('click', () => {
			const on = Son.bascule();
			b.setAttribute('aria-pressed', on);
			b.dataset.bulle = on ? 'Couper le son' : 'Activer le son';
			if (on) { const c = fil.find((x) => { const r = x.hote.getBoundingClientRect(); return r.top < innerHeight * .5 && r.bottom > innerHeight * .5; }); if (c?.longueur && c.tete > 200) c.ondes.push({ k: c.tete / c.pas * .6, a: 16, t: performance.now() }); }
		});
		// « guitare électrique » fait vibrer le câble
		const g = $('.corde');
		g.addEventListener('pointerenter', () => {
			const c = cable('profil'), r = c.hote.getBoundingClientRect();
			[.25, .45, .65].forEach((k, i) => setTimeout(() => c.pince(c.longueur - (r.bottom - innerHeight * k), i % 2 ? -17 : 17), i * 90));
		});
	}

	/* ==================== Lettres qui roulent, boutons aimantés ==================== */
	function lettres(el, texte = el.textContent.trim()) {
		el.setAttribute('aria-label', texte);
		const s = document.createElement('span');
		s.className = 'rl';
		s.setAttribute('aria-hidden', 'true');
		[...texte].forEach((c, i) => { const l = document.createElement('i'); l.style.setProperty('--i', i); l.textContent = c; s.append(l); });
		el.replaceChildren(s);
	}
	if (!calme && souple) {
		$$('.btn, .voir').forEach((b) => lettres(b));
		const aimants = $$('.aimant');
		addEventListener('pointermove', (e) => {
			for (const a of aimants) {
				const r = a.getBoundingClientRect();
				if (!r.width || r.bottom < -60 || r.top > innerHeight + 60) continue;
				const ax = parseFloat(a.style.getPropertyValue('--ax')) || 0, ay = parseFloat(a.style.getPropertyValue('--ay')) || 0;
				const dx = e.clientX - (r.left - ax + r.width / 2), dy = e.clientY - (r.top - ay + r.height / 2);
				const pres = Math.abs(dx) < r.width / 2 + 18 && Math.abs(dy) < r.height / 2 + 18;
				if (pres) { a.style.setProperty('--ax', `${dx * .16}px`); a.style.setProperty('--ay', `${dy * .22}px`); } else if (ax || ay) { a.style.removeProperty('--ax'); a.style.removeProperty('--ay'); }
			}
		}, { passive: true });
	}

	/* ==================== Titres révélés par des blocs ==================== */
	function decoupe(el) {
		const texte = el.textContent.trim();
		el.setAttribute('aria-label', texte);
		el.innerHTML = '';
		texte.split(/[ \n\t]+/).forEach((mot, i) => { if (i) el.append(' '); const s = document.createElement('span'); s.textContent = mot; el.append(s); });
		const lignes = [];
		let y = null;
		for (const s of el.children) {
			if (y === null || Math.abs(s.offsetTop - y) > 6) { lignes.push([]); y = s.offsetTop; }
			lignes.at(-1).push(s.textContent);
		}
		el.replaceChildren(...lignes.flatMap((l, i) => {
			const g = document.createElement('span'), s = document.createElement('span');
			g.className = 'lg'; g.setAttribute('aria-hidden', 'true'); g.style.setProperty('--i', i);
			s.textContent = l.join(' ');
			g.append(s);
			return i ? [document.createElement('br'), g] : [g];
		}));
		el.dataset.texte = texte;
	}
	const guet = new IntersectionObserver((es) => es.forEach((e) => {
		if (!e.isIntersecting) return;
		guet.unobserve(e.target);
		e.target.classList.add('vu');
		if (e.target.dataset.texte) setTimeout(() => { e.target.textContent = e.target.dataset.texte; e.target.removeAttribute('aria-label'); }, 2300); // redevient du texte normal
	}), { threshold: .3 });

	/* ==================== Menu plein écran ==================== */
	const menu = {
		ouvert: false,
		el: $('#menu'),
		bouton: $('#ouvre'),
		bascule(on) {
			if (on === this.ouvert) return;
			this.ouvert = on;
			this.el.classList.toggle('on', on);
			this.bouton.setAttribute('aria-expanded', on);
			$('main').inert = on;
			if (on) lenis?.stop(); else lenis?.start();
		},
	};
	menu.bouton.addEventListener('click', () => menu.bascule(!menu.ouvert));
	addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.ouvert) { menu.bascule(false); menu.bouton.focus(); } });
	{
		const vignettes = $$('.vignette', menu.el);
		const montre = (i) => vignettes.forEach((v, k) => {
			if (k === i) { if (!v.classList.contains('on')) { v.classList.remove('passe'); void v.offsetWidth; v.classList.add('on'); } } else if (v.classList.contains('on')) {
				v.classList.remove('on'); v.classList.add('passe');
				setTimeout(() => { if (!v.classList.contains('on')) { v.style.transition = 'none'; v.classList.remove('passe'); void v.offsetWidth; v.style.transition = ''; } }, 520);
			}
		});
		$$('.liens a', menu.el).forEach((a) => a.insertAdjacentHTML('afterbegin', '<svg class="amorce" viewBox="0 0 420 202" aria-hidden="true"><path d="M-900 101H130" stroke="#43660c" stroke-width="54"/><path d="M-900 101H130" stroke="#b8ff2e" stroke-width="46"/><path d="M-900 90H130" stroke="#f0ffd0" stroke-width="7"/><g transform="translate(420 0) rotate(90)"><use href="#rj" width="202" height="310"/></g></svg>'));
		$$('.liens a', menu.el).forEach((a) => ['pointerenter', 'focus'].forEach((ev) => a.addEventListener(ev, () => montre(+a.dataset.v))));
	}

	/* ==================== Parcours : glisser, escales, clavier ==================== */
	{
		const haut = () => par.getBoundingClientRect().top + scrollY;
		let tir = null, bloque = false;
		cadre.addEventListener('pointerdown', (e) => {
			bloque = false;
			if (!course || e.button || e.target.closest('button, a')) return;
			tir = { id: e.pointerId, x: e.clientX, y: scrollY, h: haut(), pts: [[e.timeStamp, e.clientX]] };
		});
		addEventListener('pointermove', (e) => {
			if (!tir || e.pointerId !== tir.id) return;
			const dx = e.clientX - tir.x;
			if (!tir.actif) {
				if (Math.abs(dx) < 5) return;
				tir.actif = true;
				getSelection()?.removeAllRanges();
				cadre.classList.add('tire');
				document.body.classList.add('occupe');
				try { cadre.setPointerCapture(tir.id); } catch { /* pointeur déjà relâché */ }
			}
			tir.pts.push([e.timeStamp, e.clientX]);
			while (tir.pts.length > 2 && e.timeStamp - tir.pts[0][0] > 90) tir.pts.shift();
			defile(clamp(tir.y - dx * 1.25, Math.min(tir.h, tir.y), Math.max(tir.h + course, tir.y)));
		});
		const fin = (e) => {
			if (!tir || e.pointerId !== tir.id) return;
			if (tir.actif) {
				bloque = true;
				const [t0, x0] = tir.pts[0], [t1, x1] = tir.pts.at(-1), v = e.timeStamp - t1 > 70 ? 0 : (x1 - x0) / Math.max(16, t1 - t0);
				if (Math.abs(v) > .08 && lenis) lenis.scrollTo(clamp(scrollY - v * 420, tir.h, tir.h + course), { lerp: .065, force: true });
			}
			cadre.classList.remove('tire');
			document.body.classList.remove('occupe');
			tir = null;
		};
		addEventListener('pointerup', fin);
		addEventListener('pointercancel', fin);
		cadre.addEventListener('click', (e) => { if (bloque) { e.preventDefault(); e.stopPropagation(); bloque = false; } }, true);
		cadre.addEventListener('dragstart', (e) => e.preventDefault());

		// balayage horizontal (pavé tactile, molette inclinée)
		cadre.addEventListener('wheel', (e) => {
			if (!course || !lenis || menu.ouvert || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
			const h = haut();
			if (scrollY < h - 2 || scrollY > h + course + 2) return;
			e.preventDefault();
			lenis.scrollTo(clamp(lenis.targetScroll + e.deltaX, h, h + course), { lerp: .2, force: true });
		}, { passive: false });

		const rejoint = (i) => va(haut() + centres[i] * course);
		escales.forEach((b, i) => b.addEventListener('click', () => rejoint(i)));
		addEventListener('keydown', (e) => {
			if (!course || menu.ouvert || $('#fenetre').open || !['ArrowLeft', 'ArrowRight'].includes(e.key) || e.target.closest?.('input, textarea')) return;
			const r = par.getBoundingClientRect();
			if (r.top > innerHeight * .4 || r.bottom < innerHeight * .6) return;
			const p = clamp(-r.top / course), i = e.key === 'ArrowRight' ? centres.findIndex((c) => c > p + .015) : centres.findLastIndex((c) => c < p - .015);
			if (i < 0) return;
			e.preventDefault();
			rejoint(i);
		});
		// au clavier (tabulation), l'étape qui contient le focus vient à l'écran
		arrets.forEach((a, i) => a.addEventListener('focusin', (e) => {
			if (!course || !e.target.matches(':focus-visible') || !i) return;
			cadre.scrollLeft = 0;
			rejoint(i - 1);
		}));
	}

	/* ==================== Compétences : un seul tiroir ouvert ==================== */
	{
		const tous = $$('.savoir');
		let suivi = 0;
		tous.forEach((s) => {
			const b = $('h3 button', s);
			b.addEventListener('click', () => {
				const ouvert = s.classList.contains('on'), y0 = b.getBoundingClientRect().top, n = ++suivi;
				tous.forEach((x) => { const on = x === s && !ouvert; x.classList.toggle('on', on); $('h3 button', x).setAttribute('aria-expanded', on); });
				// le titre cliqué reste sous la souris pendant que celui du dessus se referme
				const fin = performance.now() + (calme ? 0 : 680);
				const arret = () => { suivi++; };
				addEventListener('wheel', arret, { once: true, passive: true });
				const tient = () => {
					if (n !== suivi) return;
					const d = b.getBoundingClientRect().top - y0;
					if (Math.abs(d) > .5) defile(scrollY + d);
					if (performance.now() < fin) { requestAnimationFrame(tient); return; }
					removeEventListener('wheel', arret);
					if (ouvert) return;
					const r = s.getBoundingClientRect(), manque = r.bottom - innerHeight + 24; // on montre tout le tiroir si possible
					if (manque > 0) va(scrollY + Math.min(manque, r.top - 86), { duration: .7 });
				};
				requestAnimationFrame(tient);
			});
		});
		new ResizeObserver(() => poseCables()).observe($('.competences'));
	}

	/* ==================== Projets : bascule et dérivations du câble ==================== */
	const cartes = $$('.port'), brins = $('.brins');
	function poseBrins() {
		const grille = $('.switch'), s = $('.projets'), cols = getComputedStyle(grille).gridTemplateColumns.split(' ').length;
		if (!souple || cols < 4) { brins.innerHTML = ''; return; }
		const w = s.clientWidth, gx = parseFloat(getComputedStyle(grille).columnGap), gy = parseFloat(getComputedStyle(grille).rowGap);
		const boites = cartes.map((c) => ({ x: grille.offsetLeft + c.offsetLeft, y: grille.offsetTop + c.offsetTop, w: c.offsetWidth, h: c.offsetHeight }));
		const ep = epais * .6, k = ep / 15, pied = 34 * k;
		brins.innerHTML = boites.map((b, i) => {
			const rang = Math.floor(i / cols), droite = [];
			for (let j = (rang + 1) * cols - 1; j > i; j--) if (boites[j]) droite.push(boites[j]);
			const sousCarte = (c) => c.y + c.h * .985 + Math.max(pied + ep, gy * .62);
			const pts = [[w - m, sousCarte(droite[0] || b)]];
			droite.forEach((c, q) => { const suivante = droite[q + 1] || b, x = c.x - gx / 2; pts.push([x, sousCarte(c)], [x, sousCarte(suivante)]); });
			const cx = b.x + b.w * .503, bas = b.y + b.h * .972;
			pts.push([cx, sousCarte(b)], [cx, bas + pied - 2]);
			const route = traceRoute(pts, 16).map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');
			return `<g class="brin">${['b0', 'b1', 'b2'].map((c) => `<path class="${c}" pathLength="1" d="M${route}"/>`).join('')}<g transform="translate(${cx} ${bas}) scale(${k})"><g class="embout"><path style="stroke:none;fill:#e2ecd9;fill-opacity:.55" d="M-15-26h30V3h-30z"/><path style="stroke:none;fill:#b8ff2e" d="M-18 0h36v13l-6 22h-24l-6-22z"/><path style="stroke:#43660c;stroke-width:3;stroke-dasharray:none" d="M-15 15h30M-13 22h26M-11 29h22"/></g></g></g>`;
		}).join('');
	}
	cartes.forEach((c, i) => {
		let clac = 0;
		const branche = (on) => {
			const b = brins.children[i];
			if (!b) return;
			b.classList.toggle('on', on);
			clearTimeout(clac);
			if (on) clac = setTimeout(() => Son.clac(.45), 470);
		};
		c.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') branche(true); });
		c.addEventListener('pointerleave', () => { if (!c.matches(':focus-visible')) branche(false); c.classList.remove('vif'); ['--rx', '--ry', '--dx', '--dy'].forEach((v) => c.style.removeProperty(v)); });
		c.addEventListener('focus', () => { if (c.matches(':focus-visible')) branche(true); });
		c.addEventListener('blur', () => branche(false));
		if (souple && !calme) c.addEventListener('pointermove', (e) => {
			const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
			c.style.setProperty('--ry', `${(x * 13).toFixed(2)}deg`);
			c.style.setProperty('--rx', `${(y * -11).toFixed(2)}deg`);
			c.style.setProperty('--dx', `${(x * 13).toFixed(1)}px`);
			c.style.setProperty('--dy', `${(y * 11).toFixed(1)}px`);
			if (!c.classList.contains('vif')) setTimeout(() => { if (c.matches(':hover')) c.classList.add('vif'); }, 160);
		});
	});

	/* ==================== Fiches ==================== */
	{
		const fen = $('#fenetre'), boite = $('#fiche'), grand = $('#grandimage'), avantB = $('#f-avant'), apresB = $('#f-apres');
		let ordre = [], ici2 = 0, source = null;
		const remplit = (sens) => {
			const t = document.getElementById(ordre[ici2]);
			boite.replaceChildren(t.content.cloneNode(true));
			const corps = $('.f-corps', boite), h = $('.f-tete > div', boite);
			[corps, h].forEach((x) => { if (sens) { x.style.setProperty('--sens', sens); x.classList.add('f-anim'); } });
			fen.scrollTop = 0;
			const n = ordre.length;
			$('span', avantB).textContent = document.getElementById(ordre[(ici2 - 1 + n) % n]).dataset.court;
			$('span', apresB).textContent = document.getElementById(ordre[(ici2 + 1) % n]).dataset.court;
			// deux stages seulement : un bouton suffit
			avantB.hidden = n < 3;
			$('small', apresB).textContent = n < 3 ? 'L’autre stage' : 'Suivant';
			avantB.parentNode.classList.toggle('seul', n < 3);
			$('[data-synthese]', boite)?.addEventListener('click', (e) => {
				const cle = e.currentTarget.dataset.synthese;
				source = null;
				fen.addEventListener('close', () => { // une fois la fiche refermée
					document.dispatchEvent(new CustomEvent('voir-synthese', { detail: cle }));
					va(posDe('#synthese'));
				}, { once: true });
				ferme();
			});
			const cmp = $('.compare', boite);
			if (cmp) $('input', cmp).addEventListener('input', (e) => cmp.style.setProperty('--p', `${e.target.value}%`));
			$('.loupe', boite)?.addEventListener('click', (e) => {
				const i = $('img', e.currentTarget), g = $('img', grand);
				g.src = i.currentSrc || i.src; g.alt = i.alt;
				grand.classList.add('on');
			});
		};
		const change = (d) => { ici2 = (ici2 + d + ordre.length) % ordre.length; remplit(d); };
		const ouvre = (id, el) => {
			const serie = document.getElementById(id).dataset.serie;
			ordre = $$(`template[data-serie=${serie}]`).map((t) => t.id);
			ici2 = ordre.indexOf(id);
			source = el || document.activeElement;
			remplit(0);
			fen.classList.remove('part');
			fen.showModal();
			lenis?.stop();
		};
		const ferme = async () => {
			if (!fen.open || fen.classList.contains('part')) return;
			grand.classList.remove('on');
			if (!calme) { fen.classList.add('part'); await attente(280); }
			fen.close();
		};
		$$('[data-fiche]').forEach((b) => b.addEventListener('click', () => ouvre(b.dataset.fiche, b)));
		document.addEventListener('ouvre-fiche', (e) => ouvre(e.detail));
		avantB.addEventListener('click', () => change(-1));
		apresB.addEventListener('click', () => change(1));
		$('form', fen).addEventListener('submit', (e) => { e.preventDefault(); ferme(); });
		fen.addEventListener('cancel', (e) => { e.preventDefault(); if (grand.classList.contains('on')) grand.classList.remove('on'); else ferme(); });
		fen.addEventListener('close', () => { fen.classList.remove('part'); lenis?.start(); source?.focus?.({ preventScroll: true }); });
		fen.addEventListener('pointerdown', (e) => { if (e.target === fen && e.clientX < fen.getBoundingClientRect().left) ferme(); });
		fen.addEventListener('keydown', (e) => { if (e.target.matches('input') || grand.classList.contains('on')) return; if (e.key === 'ArrowRight') change(1); if (e.key === 'ArrowLeft') change(-1); });
		grand.addEventListener('click', () => grand.classList.remove('on'));
	}

	/* ==================== Contact : la fiche se branche, et on peut la reprendre en main ==================== */
	const branchement = (() => {
		const hote = $('#branche'), svg = $('svg', hote), section = hote.parentNode, main = $('.main', svg), coffrets = $$('.coffret', svg);
		const voies = [...svg.children].filter((x) => x.tagName === 'path');
		const f = { x: 0, y: 0, vx: 0, vy: 0, r: 0 };
		let images = $$('image[data-src]', svg);
		let w = 0, h = 0, k = 7, e = 1, dehors = 0, fond = 0, etat = 'defile', tenue = null, lien = false, sale = true, ep = 20;

		function taille() {
			w = hote.clientWidth; h = hote.clientHeight; ep = css('--cable');
			k = Math.min(clamp(w * .43, 330, 640) / 88, h / 84); // pixels par millimètre : le switch fait 88 mm de large
			e = k / 8.4;
			const y = h - 10 * k;
			coffrets.forEach((c) => c.setAttribute('transform', `translate(${w / 2} ${y}) scale(${k})`));
			fond = y - 43.71 * k; // bout du câble quand la fiche est enfoncée
			dehors = fond - 20.6 * k; // la pointe est juste au-dessus du port
			sale = true;
		}
		function allume(on) {
			if (on === lien) return;
			lien = on;
			section.classList.toggle('lien-ok', on);
			main.dataset.bulle = on ? 'Débrancher' : '';
			if (on) Son.clac();
		}
		function dessine() {
			const a = f.r * Math.PI / 180, ux = Math.sin(a), uy = -Math.cos(a), d = Math.hypot(f.x - w / 2, f.y + 20);
			const p0 = [w / 2, -20], p1 = [w / 2, f.y * .4], p2 = [f.x + ux * d * .42, f.y + uy * d * .42], p3 = [f.x - ux * k * .8, f.y - uy * k * .8], pts = []; // le bout entre dans la bague
			for (let i = 0; i <= 30; i++) {
				const t = i / 30, u = 1 - t;
				pts.push([0, 1].map((q) => u * u * u * p0[q] + 3 * u * u * t * p1[q] + 3 * u * t * t * p2[q] + t * t * t * p3[q]));
			}
			const r = reechantillonne(pts, 13);
			traitsDuTube(r.x, r.y, r.n, ep).forEach((c, i) => voies[i].setAttribute('d', f.y > 4 ? c : ''));
			main.setAttribute('transform', `translate(${f.x.toFixed(1)} ${f.y.toFixed(1)}) rotate(${f.r.toFixed(2)}) scale(${k.toFixed(4)}) translate(0 43.71)`);
		}
		function ressort(tx, ty, k, c, dt) {
			for (let i = 0; i < 4; i++) {
				const d = dt / 4;
				f.vx += ((tx - f.x) * k - f.vx * c) * d; f.vy += ((ty - f.y) * k - f.vy * c) * d;
				f.x += f.vx * d; f.y += f.vy * d;
			}
		}
		function image(b, dt, vh) { // b : cadre de la section, dont le branchement occupe le haut
			if (b.top < vh * 4 && images) { images.forEach((i) => i.setAttribute('href', i.dataset.src)); images = null; } // rendus Blender, chargés à l'approche
			if (b.top + h < -40 || b.top > vh + 40 || !w) return;
			const q = calme ? 1 : clamp((vh * .8 - b.top) / (h * .96));
			if (etat === 'defile') {
				const y = lerp(-42 * k - 20, fond, q), bouge = Math.abs(y - f.y) > .1 || f.x !== w / 2 || f.r;
				if (bouge || sale) { f.x = w / 2; f.y = y; f.r = 0; f.vx = f.vy = 0; sale = false; dessine(); }
				allume(q > .992);
				return;
			}
			if (etat === 'tenue') {
				let tx = clamp(souris.x - b.left - tenue.dx, 60 * e, w - 60 * e), ty = souris.y - b.top - tenue.dy;
				const face = Math.abs(tx - w / 2) < 26 * e;
				if (face && ty > dehors) tx = w / 2;
				if (Math.abs(f.x - w / 2) < 5 * e && f.y > dehors) tx = w / 2; // encore dans le port : on tire droit
				ty = clamp(ty, -150 * e, Math.abs(f.x - w / 2) < 7 * e ? fond : dehors);
				ressort(tx, ty, 420, 34, dt);
			} else if (etat === 'retour') {
				ressort(w / 2, dehors, 130, 15, dt);
				if (Math.hypot(f.x - w / 2, f.y - dehors) < 9 && Math.abs(f.vx) < 60) { etat = 'enfonce'; f.x = w / 2; f.vx = 0; }
			} else if (etat === 'enfonce') {
				f.vy += 5200 * e * dt; f.y += f.vy * dt; f.x = w / 2;
				if (f.y >= fond) { f.y = fond; f.vx = f.vy = 0; f.r = 0; dessine(); allume(true); etat = 'defile'; return; }
			}
			const dedans = f.y > dehors + 4, but = dedans ? 0 : clamp(-(f.x - w / 2) / (w * .5) * 46 - f.vx * .035, -48, 48);
			f.r += (but - f.r) * (1 - Math.exp(-dt * 14));
			allume(f.y > fond - 7 * e);
			dessine();
		}
		main.addEventListener('pointerdown', (ev) => {
			if (ev.button || (etat === 'defile' && !lien)) return;
			ev.preventDefault();
			const b = hote.getBoundingClientRect();
			souris.x = ev.clientX; souris.y = ev.clientY;
			tenue = { dx: ev.clientX - b.left - f.x, dy: ev.clientY - b.top - f.y };
			etat = 'tenue';
			main.setPointerCapture(ev.pointerId);
			main.classList.add('tient');
			document.body.classList.add('occupe');
		});
		main.addEventListener('pointermove', (ev) => { if (etat === 'tenue') { souris.x = ev.clientX; souris.y = ev.clientY; } });
		const lache = () => {
			if (etat !== 'tenue') return;
			etat = Math.abs(f.x - w / 2) < 9 * e && f.y > dehors ? 'enfonce' : 'retour';
			main.classList.remove('tient');
			document.body.classList.remove('occupe');
		};
		main.addEventListener('pointerup', lache);
		main.addEventListener('pointercancel', lache);
		return { taille, image };
	})();

	// Copier l'adresse
	{
		const b = $('#copie'), adresse = 'zoubaghj@gmail.com', dit = (t) => (b.firstElementChild ? lettres(b, t) : (b.textContent = t));
		let retour = 0;
		b.addEventListener('click', async () => {
			let ok = true;
			try { await navigator.clipboard.writeText(adresse); } catch {
				const z = document.createElement('textarea');
				z.value = adresse; z.style.cssText = 'position:fixed;opacity:0';
				document.body.append(z); z.select();
				try { ok = document.execCommand('copy'); } catch { ok = false; }
				z.remove(); b.focus({ preventScroll: true });
			}
			clearTimeout(retour);
			dit(ok ? 'Adresse copiée' : 'Copie bloquée');
			retour = setTimeout(() => dit('Copier l’adresse'), 1900);
		});
	}

	/* ==================== Version papier : deux pages A4 à l'écran, puis à l'imprimante ==================== */
	{
		const d = $('#feuilles'), lance = $('#lance'), dit = (t) => (lance.firstElementChild ? lettres(lance, t) : (lance.textContent = t));
		const echelle = () => {
			const duo = innerWidth > 1000, w = duo ? 1612 : 794;
			d.style.setProperty('--z', Math.min(1, (innerWidth - (duo ? 96 : 32)) / w).toFixed(4));
			d.classList.toggle('duo', duo);
		};
		$('#imprime').addEventListener('click', () => {
			const p = $('body > .papier').cloneNode(true);
			d.append(p);
			echelle();
			d.showModal();
			d.scrollTop = 0;
			lenis?.stop();
		});
		d.addEventListener('close', () => { $('.papier', d)?.remove(); lenis?.start(); $('#imprime').focus({ preventScroll: true }); });
		d.addEventListener('click', (e) => { if (e.target === d || e.target.classList.contains('papier')) d.close(); });
		addEventListener('resize', () => { if (d.open) echelle(); });
		lance.addEventListener('click', () => {
			let parti = false;
			addEventListener('beforeprint', () => { parti = true; }, { once: true });
			print();
			if (parti) return;
			dit('Impression bloquée dans cet aperçu'); // cadre isolé : sur le site en ligne, la fenêtre d'impression s'ouvre
			setTimeout(() => dit('Imprimer ou enregistrer en PDF'), 2600);
		});
	}

	/* ==================== Départ ==================== */
	// la scène 3D (le fichier le plus lourd) attend que la page soit déjà affichée
	requestAnimationFrame(() => setTimeout(() => import('./plug.js?v=60c70f21').catch(() => $('.accueil').classList.add('sans3d')), 0));
	const pret3d = new Promise((r) => { if (document.body.dataset.plug) r(); document.addEventListener('plug-pret', r, { once: true }); });
	// image de secours si la 3D ne démarre pas : cinq secondes de page visible (un onglet ouvert en arrière-plan ne compte pas), et la 3D reprend sa place si elle finit par arriver
	let attendu = 0;
	const veille3d = setInterval(() => {
		if (document.body.dataset.plug) clearInterval(veille3d);
		else if (!document.hidden && ++attendu > 20) { clearInterval(veille3d); $('.accueil').classList.add('sans3d'); }
	}, 250);
	document.addEventListener('plug-pret', () => { if (document.body.dataset.plug) $('.accueil').classList.remove('sans3d'); });

	document.fonts.ready.then(async () => {
		mesure();
		lenis?.resize();
		if (!calme) $$('.rv').forEach((el) => { decoupe(el); guet.observe(el); });
		$$('.carte, .barres').forEach((el) => guet.observe(el));
		const h = location.hash.length > 1 ? posDe(location.hash) : null;
		if (h) { defile(h); document.body.classList.add('direct'); }
		requestAnimationFrame(image);
		await Promise.all([attente(calme || h ? 0 : 980), h ? 0 : Promise.race([pret3d, attente(2400)])]);
		$('.ouverture').classList.add('go');
		document.body.dataset.depart = 'ok';
		document.dispatchEvent(new Event('depart'));
	});

	addEventListener('load', () => setTimeout(() => $$('template').forEach((t) => t.content.querySelectorAll('img').forEach((i) => { new Image().src = i.getAttribute('src'); })), 3500)); // images des fiches, sans se presser

	let dl = largeur(), dh = innerHeight, minuteur = 0;
	addEventListener('resize', () => {
		clearTimeout(minuteur);
		minuteur = setTimeout(() => {
			if (largeur() === dl && Math.abs(innerHeight - dh) < 90) return; // barre d'adresse mobile
			const repere = sections.findLast((s) => s.getBoundingClientRect().top <= 60), avance = repere ? -repere.getBoundingClientRect().top / repere.offsetHeight : 0;
			dl = largeur(); dh = innerHeight; dejaPose++;
			mesure();
			lenis?.resize();
			if (repere && scrollY > dh) defile(repere.getBoundingClientRect().top + scrollY + avance * repere.offsetHeight); // on reste au même endroit
		}, 120);
	});
}
