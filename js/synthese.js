// Section Synthèse : un panneau de brassage relie chaque réalisation aux compétences qu'elle a fait travailler.
{
	const $ = (s, r = document) => r.querySelector(s);
	const $$ = (s, r = document) => [...r.querySelectorAll(s)];
	const donnees = JSON.parse($('#liaisons').textContent);
	const panneau = $('#panneau'), svg = $('.liaisons', panneau), preuves = $('.preuves', panneau);
	const reals = $$('.real', panneau), comps = $$('.comp', panneau);

	// un fil par preuve : d'un trou à gauche vers un trou à droite
	const fils = [];
	for (const b of reals) {
		Object.keys(donnees.r[b.dataset.r].p).forEach((c, k) => {
			const arrivee = comps.find((x) => x.dataset.c === c), rang = donnees.c[c].r.indexOf(b.dataset.r);
			fils.push({ r: b.dataset.r, c, famille: b.dataset.famille, de: $$('.trous i', b)[k], vers: $$('.trous i', arrivee)[rang] });
		});
	}

	const dessine = (f, i, vif, inverse) => {
		const k = (f.x1 - f.x0) * .46, d = `M${f.x0} ${f.y0}C${f.x0 + k} ${f.y0 + 12} ${f.x1 - k} ${f.y1 + 12} ${f.x1} ${f.y1}`;
		const manchon = (x, y, s) => `<path class="bout-l" d="M${x} ${y - 5.5}h${11 * s}l${5 * s} 3v5l${-5 * s} 3h${-11 * s}z"/>`;
		return `<g class="liaison ${f.famille}${vif ? ' vif' : ''}${inverse ? ' inverse' : ''}" data-i="${i}" style="--i:${i}"><path class="l0" d="${d}"/><path class="l1" pathLength="1" d="${d}"/>${vif ? `<path class="l2" pathLength="1" d="${d}"/><path class="l3" pathLength="100" d="${d}"/>` : `<path class="prise-souris" d="${d}"/>`}${manchon(f.x0, f.y0, 1)}${manchon(f.x1, f.y1, -1)}</g>`;
	};

	let choix = null;
	function pose() {
		const o = svg.getBoundingClientRect();
		if (!o.width) return; // panneau caché (téléphone, ou vue tableau)
		for (const f of fils) {
			const a = f.de.getBoundingClientRect(), b = f.vers.getBoundingClientRect(), r = (v) => Math.round(v * 10) / 10;
			f.x0 = r(a.right - o.left); f.y0 = r(a.top + a.height / 2 - o.top);
			f.x1 = r(b.left - o.left); f.y1 = r(b.top + b.height / 2 - o.top);
		}
		svg.innerHTML = `<g class="base">${fils.map((f, i) => dessine(f, i)).join('')}</g><g class="actifs"></g>`;
		if (choix) { const [t, cle] = choix; choix = null; active(t, cle, true); }
	}

	// t : 'r' une réalisation, 'c' une compétence, 'l' un seul câble
	function active(t, cle, muet) {
		if (choix && choix[0] === t && choix[1] === cle) return;
		choix = [t, cle];
		const liens = fils.filter((f, i) => (t === 'r' ? f.r === cle : t === 'c' ? f.c === cle : i === cle));
		if ($('.actifs', svg)) $('.actifs', svg).innerHTML = liens.map((f) => dessine(f, fils.indexOf(f), true, t === 'c')).join('');
		if (muet) svg.classList.add('fige'); else svg.classList.remove('fige');
		for (const b of reals) {
			const moi = t === 'r' && b.dataset.r === cle;
			b.classList.toggle('on', moi);
			b.classList.toggle('lie', !moi && liens.some((f) => f.r === b.dataset.r));
			b.setAttribute('aria-pressed', moi);
		}
		for (const b of comps) {
			const moi = t === 'c' && b.dataset.c === cle;
			b.classList.toggle('on', moi);
			b.classList.toggle('lie', !moi && liens.some((f) => f.c === b.dataset.c));
			b.setAttribute('aria-pressed', moi);
		}
		const r = t === 'c' ? null : donnees.r[t === 'r' ? cle : liens[0].r];
		const suite = r ? (r.but[0] === '#' ? `<a class="voir" href="${r.but}">Aller à la veille</a>` : `<button type="button" class="voir" data-ouvre="${r.but}">Ouvrir la fiche</button>`) : '';
		preuves.innerHTML = `<div><h3>${r ? r.nom : donnees.c[cle].nom}</h3>${suite}</div><ul>${liens.length ? liens.map((f) => `<li><b>${t === 'c' ? donnees.r[f.r].nom : donnees.c[f.c].nom}</b><p>${donnees.r[f.r].p[f.c]}</p></li>`).join('') : `<li><b>Port libre</b><p>${donnees.libre}</p></li>`}</ul>`;
	}

	// après « Voir dans la synthèse », la page défile sous la souris : on attend qu'elle bouge vraiment
	let gele = false;
	addEventListener('pointermove', (e) => { if (e.movementX || e.movementY) gele = false; }, { passive: true });
	const ecoute = (b, t, cle) => {
		b.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch' && !gele) active(t, cle); });
		b.addEventListener('focus', () => active(t, cle));
		b.addEventListener('click', () => { active(t, cle); Son.clac(.35); });
	};
	reals.forEach((b) => ecoute(b, 'r', b.dataset.r));
	comps.forEach((b) => ecoute(b, 'c', b.dataset.c));
	svg.addEventListener('pointerover', (e) => { const g = e.target.closest?.('.base .liaison'); if (g && !gele) active('l', +g.dataset.i); });
	preuves.addEventListener('click', (e) => { const b = e.target.closest('[data-ouvre]'); if (b) document.dispatchEvent(new CustomEvent('ouvre-fiche', { detail: b.dataset.ouvre })); });

	// câbles ou tableau
	const vues = { cables: $('.brassage', panneau), tableau: $('.tableau', panneau) };
	const boutons = $$('.synthese [data-vue]');
	const montre = (v) => {
		boutons.forEach((b) => b.setAttribute('aria-pressed', b.dataset.vue === v));
		for (const k in vues) vues[k].hidden = k !== v;
		if (v === 'cables') pose();
	};
	boutons.forEach((b) => b.addEventListener('click', () => montre(b.dataset.vue)));

	// demandé depuis une fiche : « Voir dans la synthèse »
	document.addEventListener('voir-synthese', (e) => {
		if (panneau.offsetWidth) { gele = true; montre('cables'); active('r', e.detail); return; }
		const c = Object.keys(donnees.r[e.detail].p)[0];
		$$('.par-comp details').forEach((d, i) => { d.open = i === Object.keys(donnees.c).indexOf(c); });
	});

	pose();
	active('r', 'linux', true);
	new ResizeObserver(pose).observe(panneau);
	document.fonts.ready.then(pose);
	new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { panneau.classList.add('vu'); o.disconnect(); } }, { threshold: .2 }).observe(panneau);
}
