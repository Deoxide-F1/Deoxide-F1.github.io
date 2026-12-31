// Source lisible de js/plug.js. Pour la reconstruire :
// npm i three@0.180 esbuild && npx esbuild sources/connecteur-3d.js --bundle --minify --format=esm --outfile=js/plug.js

// Connecteur RJ45 en 3D sur l'accueil. 1 unité = 1 px à z = 0, pour que le câble 3D
// se raccorde exactement au câble dessiné dans la section suivante.
// On peut le faire tourner à la souris, et chaque fil dit son nom (norme T568B).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const toile = document.getElementById('plug');
const hote = toile.parentElement;
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FLUO = 0xb8ff2e;
const aplat = () => hote.classList.add('sans3d');

let rendu;
try {
	rendu = new THREE.WebGLRenderer({ canvas: toile, alpha: true, antialias: true, powerPreference: 'high-performance' });
} catch {
	aplat();
	document.dispatchEvent(new Event('plug-pret')); // l'ouverture n'attend pas pour rien
}

if (rendu) {
	toile.addEventListener('webglcontextlost', (e) => { e.preventDefault(); aplat(); });
	let finesse = Math.min(devicePixelRatio, 2);
	rendu.setPixelRatio(finesse);
	rendu.toneMapping = THREE.NoToneMapping;
	rendu.shadowMap.enabled = true;
	rendu.shadowMap.type = THREE.PCFSoftShadowMap;
	const scene = new THREE.Scene();
	const cam = new THREE.PerspectiveCamera(20, 1, 10, 20000);

	/* ---------- Studio photo : deux éclairages, un pour les matières, un (en bandes fines) pour le plastique ---------- */
	const studio = (fond, lampes) => {
		const s = new THREE.Scene();
		s.add(new THREE.Mesh(new THREE.BoxGeometry(44, 44, 44), new THREE.MeshBasicMaterial({ color: fond, side: THREE.BackSide })));
		for (const [w, h, x, y, z, i] of lampes) {
			const l = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(i, i, i * .97), side: THREE.DoubleSide }));
			l.position.set(x, y, z);
			l.lookAt(0, 0, 0);
			s.add(l);
		}
		const pm = new THREE.PMREMGenerator(rendu), t = pm.fromScene(s, .006).texture;
		pm.dispose();
		return t;
	};
	scene.environment = studio(0x33423a, [[11, 20, -15, 7, 10, 9], [2.6, 24, 16, 1, 9, 10], [18, 5, 0, 18, 2, 6], [9, 12, 7, -4, -17, 4]]);
	scene.environmentIntensity = .5;
	const vitrine = studio(0x0c1210, [
		[1.1, 34, -12, 2, 14, 16], [.4, 34, -9.4, 2, 16, 11], [.8, 34, 13, 2, 13, 14], [.35, 34, 15.4, 2, 10, 9],
		[1.4, 34, 2, 3, -19, 10], [24, 1.1, 0, 18, 6, 9], [8, 9, -19, 6, -3, 2.4]]);
	const cle = new THREE.DirectionalLight(0xffffff, 1.7), contre = new THREE.DirectionalLight(0xdcffe6, 1.1);
	cle.castShadow = true;
	cle.shadow.mapSize.set(1024, 1024);
	cle.shadow.radius = 5;
	scene.add(cle, cle.target, contre);

	/* ---------- Matières ---------- */
	const fluo = new THREE.MeshPhysicalMaterial({ color: FLUO, roughness: .46, clearcoat: .35, clearcoatRoughness: .5, emissive: FLUO, emissiveIntensity: .13 });
	const or = new THREE.MeshStandardMaterial({ color: 0xf2bd55, metalness: .95, roughness: .2, emissive: 0x4a2c00, emissiveIntensity: .45 });
	const voile = (o, side = THREE.FrontSide) => new THREE.MeshStandardMaterial({ color: 0xe4f3e9, transparent: true, opacity: o, roughness: .3, side, depthWrite: false });
	// reflets seuls, ajoutés à l'image : c'est ce qui donne l'aspect plastique transparent
	const reflet = (i) => new THREE.MeshPhysicalMaterial({ color: 0, roughness: .05, clearcoat: 1, clearcoatRoughness: .03, envMap: vitrine, envMapIntensity: i, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor });

	/* ---------- Géométrie, en millimètres (pointe vers le haut) ---------- */
	const g = new THREE.Group(), opaques = [];
	const boite = (w, h, d, r, mat, x = 0, y = 0, z = 0, ordre = 0) => {
		const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), mat);
		o.position.set(x, y, z);
		o.renderOrder = ordre;
		g.add(o);
		return o;
	};
	const plein = (o) => { o.castShadow = o.receiveShadow = true; opaques.push(o); return o; };

	// corps transparent : fond, volume, reflets, arêtes
	boite(11.7, 21.5, 7.4, .45, voile(.14, THREE.BackSide), 0, 10.75, 0, 1);
	boite(11.7, 21.5, 7.4, .45, voile(.1), 0, 10.75, 0, 6);
	boite(11.72, 21.52, 7.42, .45, reflet(3.4), 0, 10.75, 0, 7);
	const aretes = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(11.5, 21.3, 7.2)), new THREE.LineBasicMaterial({ color: 0xf6fff6, transparent: true, opacity: .5 }));
	aretes.position.y = 10.75;
	aretes.renderOrder = 8;
	g.add(aretes);
	// cloisons entre les contacts, mors qui serrent les fils et la gaine
	for (let i = 0; i < 9; i++) boite(.2, 6.2, 1.1, .06, voile(.34), (i - 4) * 1.02, 17.9, 3.35, 5);
	boite(10.2, 1.3, 1.5, .25, voile(.4), 0, 13.6, 2.75, 5);
	boite(8.8, 2.9, 2.2, .35, voile(.44), 0, 5.1, 2.6, 5);
	boite(8.8, 2.9, 2.2, .35, reflet(1.6), 0, 5.1, 2.62, 5);
	// languette de verrouillage, au dos
	for (const mat of [voile(.36, THREE.DoubleSide), reflet(2)]) {
		boite(5.6, 9.5, .9, .3, mat, 0, 14.6, -5.05, 3).rotation.x = .16;
		boite(3.3, 9.5, .8, .3, mat, 0, 6, -6.5, 3).rotation.x = .16;
	}

	// huit fils, ordre T568B, du faisceau rond vers les contacts à plat
	const NOMS = ['blanc-orange', 'orange', 'blanc-vert', 'bleu', 'blanc-bleu', 'vert', 'blanc-marron', 'marron'];
	const TEINTES = [['#fff', '#ff7a1a'], ['#ff7a1a'], ['#fff', '#1fa445'], ['#1f63e8'], ['#fff', '#1f63e8'], ['#1fa445'], ['#fff', '#8a5327'], ['#8a5327']];
	const raye = (a, b) => {
		const c = document.createElement('canvas');
		c.width = 64; c.height = 64;
		const x = c.getContext('2d');
		x.fillStyle = a; x.fillRect(0, 0, 64, 64);
		x.fillStyle = b;
		x.beginPath(); x.moveTo(0, 0); x.lineTo(26, 0); x.lineTo(58, 64); x.lineTo(32, 64); x.fill(); // bague en spirale
		const t = new THREE.CanvasTexture(c);
		t.colorSpace = THREE.SRGBColorSpace;
		t.wrapS = t.wrapT = THREE.RepeatWrapping;
		t.repeat.set(9, 1);
		return t;
	};
	const fils = TEINTES.map(([a, b], i) => {
		const x = (i - 3.5) * 1.02, an = i / 8 * Math.PI * 2;
		const co = new THREE.CatmullRomCurve3([[Math.cos(an) * 1.1, 1.5, Math.sin(an) * 1.1], [Math.cos(an) * 1.3 + x * .1, 6.2, Math.sin(an) * .9 + .3], [x, 10.6, 1.3], [x, 14.6, 1.9], [x, 20.3, 1.9]].map((p) => new THREE.Vector3(...p)));
		const mat = new THREE.MeshPhysicalMaterial({ roughness: .36, clearcoat: .5, clearcoatRoughness: .3, color: b ? 0xffffff : a, map: b ? raye(a, b) : null, emissive: b || a, emissiveIntensity: 0 });
		const fil = plein(new THREE.Mesh(new THREE.TubeGeometry(co, 44, .46, 12), mat));
		g.add(fil);
		const orI = or.clone();
		const c1 = plein(boite(.54, 5.5, .9, .1, orI, x, 17.95, 3.45)), c2 = plein(boite(.54, .5, 2.1, .1, orI, x, 20.7, 2.85));
		[fil, c1, c2].forEach((o) => { o.userData.broche = i; });
		return { mat, or: orI, force: 0 };
	});
	const gaineInt = plein(new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.15, 7.4, 28), fluo));
	gaineInt.position.y = 1.4;
	gaineInt.scale.z = .86;
	g.add(gaineInt);

	// manchon fluo, marqué et bagué
	plein(boite(12.9, 7.4, 8.6, 1.1, fluo, 0, -2.6));
	{
		const c = document.createElement('canvas');
		c.width = 512; c.height = 160;
		const x = c.getContext('2d');
		x.fillStyle = '#3f6109';
		x.font = '800 104px Archivo, sans-serif';
		x.textAlign = 'center';
		x.fillText('CAT.6', 256, 116);
		const t = new THREE.CanvasTexture(c);
		t.colorSpace = THREE.SRGBColorSpace;
		t.anisotropy = 8;
		const d = new THREE.Mesh(new THREE.PlaneGeometry(9, 9 * 160 / 512), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }));
		d.position.set(0, -2.7, 4.33);
		d.renderOrder = 2;
		g.add(d);
		const d2 = d.clone();
		d2.position.z = -4.33;
		d2.rotation.y = Math.PI;
		g.add(d2);
	}
	const coeur = plein(new THREE.Mesh(new THREE.CylinderGeometry(3.25, 1.1, 15.6, 32), fluo));
	coeur.position.y = -13;
	g.add(coeur);
	for (let i = 0; i < 5; i++) {
		const k = 1 - i * .125;
		plein(boite(9.6 * k, 1.5, 7.4 * k, .7, fluo, 0, -8 - i * 2.4));
	}
	scene.add(g);

	/* ---------- Câble : reconstruit à chaque image, extrémité basse fixe ---------- */
	const imprime = document.createElement('canvas');
	imprime.width = 2048; imprime.height = 128;
	const texte = new THREE.CanvasTexture(imprime);
	texte.colorSpace = THREE.SRGBColorSpace;
	texte.wrapS = texte.wrapT = THREE.RepeatWrapping;
	texte.anisotropy = 8;
	const gaine = new THREE.MeshPhysicalMaterial({ map: texte, emissiveMap: texte, emissive: 0xffffff, emissiveIntensity: .24, roughness: .42, clearcoat: .4, clearcoatRoughness: .4 });
	const cable = new THREE.Mesh(new THREE.BufferGeometry(), gaine);
	cable.receiveShadow = true;
	scene.add(cable);

	let L = 1, H = 1, S = 1, rayon = 10, base = 0, ecart = 0, lignes = [];
	const moities = [...document.querySelectorAll('.nom > span')].map((l) => [...l.children]);
	function taille() {
		L = hote.clientWidth; H = hote.clientHeight;
		rendu.setPixelRatio(finesse);
		rendu.setSize(L, H, false);
		cam.aspect = L / H;
		cam.position.z = H / 2 / Math.tan(THREE.MathUtils.degToRad(10));
		cam.updateProjectionMatrix();
		const sonde = document.createElement('i');
		sonde.style.cssText = 'position:absolute;width:var(--cable)';
		hote.append(sonde);
		rayon = sonde.getBoundingClientRect().width * .46;
		sonde.remove();
		// le connecteur se loge dans l'espace laissé entre « JIB » et « RIL »
		moities.flat().forEach((m) => { m.style.transform = ''; });
		const h = hote.getBoundingClientRect(), [a, b] = moities[0].map((m) => m.getBoundingClientRect());
		ecart = b.left - a.right;
		lignes = moities.map(([m]) => { const r = m.getBoundingClientRect(); return { haut: H / 2 - (r.top - h.top), bas: H / 2 - (r.bottom - h.top) }; });
		S = Math.min(ecart * .86 / 12.9, (H - 146) / 42.1);
		base = Math.min(H / 2 - (a.top - h.top) - 17.5 * S, H / 2 - 86 - 21.9 * S); // sous le menu
		g.scale.setScalar(S);
		cle.position.set(-34 * S, 48 * S + base, 70 * S);
		cle.target.position.set(0, base, 0);
		contre.position.set(50 * S, 18 * S, -30 * S);
		const o = cle.shadow.camera;
		o.left = o.bottom = -30 * S; o.right = o.top = 30 * S; o.near = 10 * S; o.far = 170 * S;
		o.updateProjectionMatrix();
		cle.shadow.normalBias = S * .06;
		cle.shadow.bias = -.0006;
	}
	function marque() {
		const x = imprime.getContext('2d');
		x.fillStyle = '#b8ff2e';
		x.fillRect(0, 0, 2048, 128);
		x.fillStyle = '#34500a';
		x.font = '750 27px Archivo, sans-serif';
		x.letterSpacing = '3px';
		for (const y of [32, 96]) x.fillText('JZ CAT.6 U/UTP 4 PAIRES  000 M', 60, y + 10);
		texte.needsUpdate = true;
	}

	/* ---------- Souris : inclinaison, rotation à la main, nom des fils ---------- */
	const vise = { x: 0, y: 0, la: false }, pos = { x: 0, y: 0 }, tour = { x: 0, y: 0, vx: 0, vy: 0 };
	const rayonVue = new THREE.Raycaster(), ndc = new THREE.Vector2();
	let tient = null, suit = null, dit = null, broche = -1, compte = 0;
	addEventListener('pointermove', (e) => {
		vise.x = e.clientX / innerWidth * 2 - 1;
		vise.y = e.clientY / innerHeight * 2 - 1;
		vise.la = e.target === toile;
		vise.cx = e.clientX; vise.cy = e.clientY;
		if (tient && e.pointerId === tient.id) {
			const dx = e.clientX - tient.x, dy = e.clientY - tient.y;
			tour.vy = dx * .011; tour.vx = dy * .007;
			tour.y += tour.vy; tour.x = THREE.MathUtils.clamp(tour.x + tour.vx, -.9, .9);
			tient.x = e.clientX; tient.y = e.clientY;
		}
	}, { passive: true });
	const parle = (t) => { if (t !== dit) { dit = t; document.dispatchEvent(new CustomEvent('bulle', { detail: t })); } };
	const touche = () => {
		const r = toile.getBoundingClientRect();
		ndc.set((vise.cx - r.left) / r.width * 2 - 1, 1 - (vise.cy - r.top) / r.height * 2);
		rayonVue.setFromCamera(ndc, cam);
		const p = rayonVue.intersectObjects(g.children, false).filter((h) => h.object.isMesh);
		if (!p.length) return rayonVue.intersectObject(cable, false).length ? -2 : null;
		const f = p.find((h) => h.object.userData.broche !== undefined), devant = p.find((h) => opaques.includes(h.object));
		return f && devant === f ? f.object.userData.broche : -1;
	};
	toile.addEventListener('pointerdown', (e) => {
		if (e.button) return;
		vise.cx = e.clientX; vise.cy = e.clientY;
		const r = touche();
		if (r === null) return;
		if (r === -2) { suit = { x: e.clientX, y: e.clientY }; return; }
		tient = { id: e.pointerId, x: e.clientX, y: e.clientY };
		try { toile.setPointerCapture(e.pointerId); } catch { /* déjà relâché */ }
		toile.classList.add('tient');
		document.body.classList.add('occupe');
		if (e.pointerType === 'mouse') e.preventDefault();
	});
	const lache = (e) => {
		if (suit && Math.hypot(e.clientX - suit.x, e.clientY - suit.y) < 6) document.dispatchEvent(new Event('suivre')); // clic sur le câble : on descend avec lui
		suit = null;
		if (!tient || e.pointerId !== tient.id) return;
		tient = null;
		toile.classList.remove('tient');
		document.body.classList.remove('occupe');
	};
	toile.addEventListener('pointerup', lache);
	toile.addEventListener('pointercancel', lache);
	toile.addEventListener('pointerleave', () => { vise.la = false; });

	/* ---------- Une image ---------- */
	const doux = (v) => { const t = THREE.MathUtils.clamp(v, 0, 1); return t * t * (3 - 2 * t); };
	let depart = calme ? -1e9 : null, separe = !calme && !document.body.dataset.depart && scrollY < 40;
	const haut = new THREE.Vector3(), bas = new THREE.Vector3(), dir = new THREE.Vector3(), mou = new THREE.Vector3(), mouV = new THREE.Vector3();
	let precedent = 0, mouPret = false;
	function dessine(t) {
		const dt = Math.min(.05, Math.max(.001, (t - precedent) / 1000));
		precedent = t;
		const k = 1 - Math.exp(-dt * 4.6);
		pos.x += ((tient ? 0 : vise.x) - pos.x) * k;
		pos.y += ((tient ? 0 : vise.y) - pos.y) * k;
		if (!tient) { // élan, puis retour de face
			tour.y += tour.vy * dt * 60; tour.x += tour.vx * dt * 60;
			const f = Math.exp(-dt * 3);
			tour.vy *= f; tour.vx *= f;
			const face = Math.round(tour.y / (Math.PI * 2)) * Math.PI * 2, rappel = Math.abs(tour.vy) < .012 ? 1 - Math.exp(-dt * 2.6) : 0;
			tour.y += (face - tour.y) * rappel;
			tour.x += (0 - tour.x) * (1 - Math.exp(-dt * 2.6));
		}
		// l'arrivée : le connecteur monte et écarte les lettres
		const e = depart === null ? 0 : Math.max(0, (t - depart) / 1000), w = 5, z = .74, wd = w * Math.sqrt(1 - z * z);
		const s = e > 2.6 ? 1 : 1 - Math.exp(-z * w * e) * (Math.cos(wd * e) + z * w / wd * Math.sin(wd * e));
		const glisse = Math.min(1, scrollY / H), y = base - H * 1.08 * (1 - s) + Math.sin(t / 1400) * S * .32;
		if (separe) {
			const pointe = y + 21.5 * S;
			moities.forEach(([a, b], i) => {
				const o = doux((pointe - lignes[i].bas + 150) / 210), d = (1 - o) * (ecart / 2 - H * .003);
				a.style.transform = d > .3 ? `translateX(${d.toFixed(1)}px)` : '';
				b.style.transform = d > .3 ? `translateX(${(-d).toFixed(1)}px)` : '';
			});
			if (e > 2.6) separe = false;
		}
		g.position.set(pos.x * S * 1.4, y, 0);
		g.rotation.set(.16 + pos.y * .24 + tour.x, -.48 + pos.x * .62 + Math.sin(t / 2300) * .06 + glisse * 2.2 + tour.y + (1 - s) * 2.6, .09 - pos.x * .13);
		g.updateMatrixWorld();

		// survol
		if (vise.la && !tient && s > .9 && compte++ % 3 === 0) {
			const r = touche();
			toile.classList.toggle('prend', r !== null && r !== -2);
			toile.classList.toggle('mene', r === -2);
			if (r !== null && r >= 0 && r !== broche) document.dispatchEvent(new CustomEvent('note', { detail: r })); // chaque fil a sa note
			broche = r === null ? -1 : r;
			parle(r === null ? null : r === -2 ? 'Suivre le câble' : r < 0 ? 'Tourner' : `Broche ${r + 1}, ${NOMS[r]}`);
		} else if (!vise.la && dit) { broche = -1; parle(null); toile.classList.remove('prend', 'mene'); }
		fils.forEach((f, i) => {
			f.force += ((i === broche && !tient ? 1 : 0) - f.force) * (1 - Math.exp(-dt * 14));
			f.mat.emissiveIntensity = f.force * .7;
			f.or.emissiveIntensity = .45 + f.force * 3;
		});

		// le câble suit avec un peu de retard, comme un vrai
		haut.set(0, -17, 0).applyMatrix4(g.matrixWorld);
		bas.set(0, -20.6, 0).applyMatrix4(g.matrixWorld);
		dir.subVectors(bas, haut).normalize();
		const fin = -H / 2 - 40, ec = Math.max(40, haut.y - fin);
		const ideal = haut.clone().addScaledVector(dir, ec * .55);
		if (!mouPret) { mou.copy(ideal); mouPret = true; }
		for (let i = 0; i < 3; i++) {
			mouV.addScaledVector(ideal.clone().sub(mou), 150 * dt / 3).multiplyScalar(Math.exp(-9 * dt / 3));
			mou.addScaledVector(mouV, dt / 3);
		}
		if (calme) mou.copy(ideal);
		const co = new THREE.CubicBezierCurve3(haut, mou, new THREE.Vector3(0, fin + ec * .5, 0), new THREE.Vector3(0, fin, 0));
		cable.geometry.dispose();
		cable.geometry = new THREE.TubeGeometry(co, 48, rayon, 20);
		texte.repeat.x = ec / (rayon * 2.17 * 32);
		rendu.render(scene, cam);
	}

	/* ---------- Boucle : seulement quand l'accueil est visible, et plus légère si la machine peine ---------- */
	let visible = true, tourne = false, images = 0, duree = 0;
	const boucle = (t) => {
		if (!visible) { tourne = false; return; }
		const d = t - precedent;
		dessine(t);
		if (d < 200 && depart !== null && t - depart > 3000 && finesse > 1) {
			duree += d;
			if (++images === 60) {
				if (duree / 60 > 25) { finesse = Math.max(1, finesse - .5); taille(); }
				images = duree = 0;
			}
		}
		requestAnimationFrame(boucle);
	};
	const lance = () => { if (!tourne && !calme) { tourne = true; requestAnimationFrame(boucle); } };
	new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) lance(); else parle(null); }).observe(hote);
	new ResizeObserver(() => { if (H !== 1) { taille(); if (calme) dessine(performance.now()); } }).observe(hote);
	const part = () => { if (depart === null) depart = performance.now() + (separe ? 560 : 0); }; // on laisse le temps de lire le nom entier
	document.fonts.ready.then(() => {
		marque();
		taille();
		if (document.body.dataset.depart) part();
		document.addEventListener('depart', part);
		dessine(performance.now());
		document.body.dataset.plug = 'ok';
		document.dispatchEvent(new Event('plug-pret'));
		lance();
	});
}
