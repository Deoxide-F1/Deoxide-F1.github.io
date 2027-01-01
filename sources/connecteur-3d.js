// Source lisible de js/plug.js. Pour la reconstruire :
// npm i three@0.180 esbuild && npx esbuild sources/connecteur-3d.js --bundle --minify --define:ESSAI=false --loader:.bin=binary --format=esm --target=es2022 --outfile=js/plug.js

// Connecteur RJ45 en 3D sur l'accueil, modélisé dans Blender (connecteur.bin, lu par modele.js).
// 1 unité = 1 px à z = 0, pour que le câble 3D se raccorde exactement au câble dessiné dans la section suivante.
// On peut le faire tourner à la souris, et chaque fil dit son nom (norme T568B).
import * as THREE from 'three';
import { charge } from './modele.js';
import MODELE from './connecteur.bin'; // rangé dans ce fichier : une page partagée ne peut pas le perdre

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
	rendu.toneMapping = THREE.NeutralToneMapping; // garde la teinte de l'or dans les reflets ; le fluo, lui, reste exact
	rendu.shadowMap.enabled = true;
	rendu.shadowMap.type = THREE.PCFSoftShadowMap;
	const scene = new THREE.Scene();
	const cam = new THREE.PerspectiveCamera(20, 1, 10, 20000);

	/* ---------- Studio photo : trois éclairages, pour les matières, pour l'or et pour le plastique ---------- */
	const fondu = document.createElement('canvas'); // une lampe douce : pleine au centre, éteinte au bord
	fondu.width = fondu.height = 64;
	{
		const x = fondu.getContext('2d'), im = x.createImageData(64, 64), f = (v) => { const t = Math.min(1, (1 - Math.abs(v / 31.5 - 1)) * 2.4); return t * t * (3 - 2 * t); };
		for (let i = 0; i < 4096; i++) { im.data.fill(255, i * 4, i * 4 + 3); im.data[i * 4 + 3] = 255 * f(i % 64) * f(i >> 6); }
		x.putImageData(im, 0, 0);
	}
	const doucette = new THREE.CanvasTexture(fondu);
	const studio = (fond, lampes, flou = .006, size = 256) => {
		const s = new THREE.Scene();
		s.add(new THREE.Mesh(new THREE.BoxGeometry(48, 48, 48), new THREE.MeshBasicMaterial({ color: fond, side: THREE.BackSide })));
		for (const [w, h, x, y, z, i, c, biais = 0] of lampes) {
			const l = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c ?? 0xfffffa).multiplyScalar(i), map: doucette, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
			l.position.set(x, y, z);
			l.lookAt(0, 0, 0);
			l.rotateZ(biais);
			s.add(l);
		}
		const pm = new THREE.PMREMGenerator(rendu), t = pm.fromScene(s, flou, .1, 100, { size }).texture;
		pm.dispose();
		return t;
	};
	scene.environment = studio(0x1c2721, [[16, 26, -16, 8, 10, 8], [5, 28, 17, 1, 8, 8], [26, 10, 0, 19, 3, 7], [14, 16, 8, -4, -18, 4], [30, 30, 0, -20, 0, 1, 0xb8ff2e]]);
	scene.environmentIntensity = .6;
	const barres = []; // des bandes à toutes les hauteurs : l'or passe de l'ambre au clair sur sa longueur
	for (const [e, i] of [[-62, .5], [-34, 1.1], [-6, .7], [22, 1.7], [50, 1.1]]) for (const t of [-90, -30, 30, 90, 180]) {
		const h = e * Math.PI / 180, q = t * Math.PI / 180;
		barres.push([26, 6.5, Math.cos(h) * Math.sin(q) * 21, Math.sin(h) * 21, Math.cos(h) * Math.cos(q) * 21, i * (t === -30 ? 1.15 : t === 30 ? .85 : .7), 0xfff4e2]);
	}
	const bijou = studio(0x3a2c1c, barres);
	const vitrine = studio(0x030504, [
		[.4, 34, -17, -2, 11.5, 5, , .3], [2.4, 34, -14, -2, 14.6, .9, , .3], [.4, 34, 18, -2, 9, 4.2, , .3], [2.4, 34, 15, -2, 13.2, .8, , .3], [.35, 34, 1, 0, 20, 3.2, , .3],
		[.5, 34, -8, 3, -18, 4, , .2], [34, 1.3, 0, 19, 7, 6], [34, 7, 0, 20, -6, .8], [1.4, 34, -21, 0, -5, .9], [1.4, 34, 21, 0, -5, .8], [26, 26, 0, -20, 0, .5, 0xb8ff2e]], .004, 512);
	// reflets « de près » : une lampe à deux pas se déplace sur une face plate, au lieu de l'allumer d'un bloc
	const centre = { value: new THREE.Vector3() }, loin = { value: 1 }, court = { value: 1 };
	const proche = (s, portee = loin) => {
		Object.assign(s.uniforms, { centre, portee });
		s.fragmentShader = s.fragmentShader.replace('#include <envmap_physical_pars_fragment>', 'uniform vec3 centre;\nuniform float portee;\n' + THREE.ShaderChunk.envmap_physical_pars_fragment.replace('reflectVec = inverseTransformDirection( reflectVec, viewMatrix );', 'reflectVec = inverseTransformDirection( reflectVec, viewMatrix ) + ( cameraPosition - vViewPosition - centre ) / portee;'));
	};
	const cle = new THREE.DirectionalLight(0xffffff, 1.6), contre = new THREE.DirectionalLight(0xdcffe6, .9);
	cle.castShadow = true;
	cle.shadow.mapSize.set(1024, 1024);
	cle.shadow.radius = 5;
	scene.add(cle, cle.target, contre);

	/* ---------- Matières ---------- */
	// les couleurs des sommets portent l'ombre douce calculée dans Blender ; elle s'applique aussi à la lueur
	const ombre = (m, portee, grain = 0) => {
		m.vertexColors = true;
		m.onBeforeCompile = (s) => {
			proche(s, portee);
			s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n\ttotalEmissiveRadiance *= vColor.rgb;');
			if (!grain) return;
			// grain fin du plastique moulé, calculé dans la matière (en millimètres)
			s.vertexShader = s.vertexShader.replace('void main() {', 'varying vec3 vMat;\nvoid main() {\n\tvMat = position;');
			s.fragmentShader = s.fragmentShader.replace('void main() {', `varying vec3 vMat;
float brin(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float grain(vec3 p) { vec3 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); vec2 e = vec2(0, 1);
	return mix(mix(mix(brin(i), brin(i + e.yxx), f.x), mix(brin(i + e.xyx), brin(i + e.yyx), f.x), f.y), mix(mix(brin(i + e.xxy), brin(i + e.yxy), f.x), mix(brin(i + e.xyy), brin(i + e.yyy), f.x), f.y), f.z); }
void main() {`).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
	{ vec3 p = vMat * 5.5 + 200.; float o = grain(p); vec2 e = vec2(.35, 0);
	normal = normalize(normal - ${grain.toFixed(3)} * (normalMatrix_f * (vec3(grain(p + e.xyy), grain(p + e.yxy), grain(p + e.yyx)) - o))); }`).replace('varying vec3 vMat;', 'varying vec3 vMat;\nuniform mat3 normalMatrix_f;');
			s.uniforms.normalMatrix_f = tournure;
		};
		m.customProgramCacheKey = () => `${portee === court} ${grain}`;
		return m;
	};
	const tournure = { value: new THREE.Matrix3() };
	const M = {
		fluo: ombre(new THREE.MeshPhysicalMaterial({ color: FLUO, roughness: .52, clearcoat: .4, clearcoatRoughness: .34, envMap: scene.environment, envMapIntensity: .5, emissive: FLUO, emissiveIntensity: .13, toneMapped: false }), loin, .8),
		encre: ombre(new THREE.MeshStandardMaterial({ color: 0x35530a, roughness: .55 })),
		or: ombre(new THREE.MeshStandardMaterial({ color: new THREE.Color(1, .70, .245), metalness: 1, roughness: .15, envMap: bijou, envMapIntensity: 1.05, emissive: 0x6a4300, emissiveIntensity: .3 }), court),
		cuivre: ombre(new THREE.MeshStandardMaterial({ color: 0xf0986a, metalness: 1, roughness: .3, emissive: 0x4a1c08, emissiveIntensity: .5 })),
		croix: ombre(new THREE.MeshStandardMaterial({ color: 0xe6ece6, roughness: .5 })),
	};
	// un plastique poli conduit la lumière jusqu'à ses arêtes : elles brillent plus que ses faces
	// un reflet posé sur du vide est aussi opaque qu'il est lumineux : sans cela, certaines cartes (Mac) ne l'affichent pas
	function tranche(m, face, arete, eclat = 1, interieur = false) {
		m.vertexColors = true;
		m.customProgramCacheKey = () => [face, arete, eclat, interieur, m.transmission].join();
		m.onBeforeCompile = (s) => {
			proche(s);
			s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', '').replace('#include <emissivemap_fragment>', `
	float bord = vColor.r, jour = .5 + .5 * dot(normalize(vNormal), normalize(vec3(-.45, .62, .64)));
	totalEmissiveRadiance *= mix(${face.toFixed(3)}, ${arete.toFixed(3)} * mix(.22, 1., jour * jour), bord);`).replace('#include <opaque_fragment>', `outgoingLight *= mix(1., ${eclat.toFixed(2)}, vColor.r) * (1. - .92 * vColor.g)${interieur ? ' * vColor.b' : ''};\n#include <opaque_fragment>`).replace('#include <dithering_fragment>', `#include <dithering_fragment>
	{ float eclat = max(gl_FragColor.r, max(gl_FragColor.g, gl_FragColor.b)); gl_FragColor.a = ${m.transmission ? 'max(gl_FragColor.a, eclat)' : 'eclat'}; }`);
		};
	}
	// le plastique : la face avant réfracte ce qu'il y a dedans, les faces arrière n'ajoutent que leurs reflets
	const plastique = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .012, ior: 1.5, transmission: 1, thickness: 2.2, envMap: vitrine, envMapIntensity: 1.9, emissive: 0xe8fff2, emissiveIntensity: 1 });
	tranche(plastique, .012, 1.15);
	{ // l'intérieur vu à travers la face avant reste net : une lecture directe au lieu d'un filtre qui floute
		const avantNet = plastique.onBeforeCompile;
		plastique.onBeforeCompile = (s) => {
			avantNet(s);
			s.fragmentShader = s.fragmentShader.replace('#include <transmission_pars_fragment>', THREE.ShaderChunk.transmission_pars_fragment.replace('return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );', 'return textureLod( transmissionSamplerMap, fragCoord.xy, 0. );'));
		};
	}
	const LUEUR = 1.5, parois = new THREE.MeshPhysicalMaterial({ color: 0, roughness: .06, ior: 1.5, envMap: vitrine, envMapIntensity: LUEUR, side: THREE.BackSide, depthWrite: false, toneMapped: false, emissive: 0xe8fff2, emissiveIntensity: 1, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor });
	tranche(parois, .005, .5, .3);
	// les creux du moule (fentes, volets, conduits) vus à travers la face avant
	const creux = parois.clone();
	creux.side = THREE.FrontSide;
	tranche(creux, .006, .75, .5, true);
	// version légère, pour une machine qui peine : mêmes reflets, sans la réfraction (qui redessine l'intérieur à chaque image)
	const leger = parois.clone();
	leger.side = THREE.FrontSide; leger.transparent = leger.toneMapped = true; leger.envMapIntensity = .7;
	tranche(leger, .006, .75);
	let avant = null, dedans = null;
	// three efface la passe de réfraction en blanc à moitié opaque : il nous faut du vide, la page est derrière
	const efface = rendu.setClearColor;
	rendu.setClearColor = (c, o) => (c === 0xffffff && o === .5 ? efface(0, 0) : efface(c, o));

	/* ---------- Géométrie, en millimètres (pointe vers le haut) ---------- */
	const g = new THREE.Group(), opaques = [], fils = [];
	// huit fils, ordre T568B
	const NOMS = ['blanc-orange', 'orange', 'blanc-vert', 'bleu', 'blanc-bleu', 'vert', 'blanc-marron', 'marron'];
	const TEINTES = [['#f7f7f2', '#ff7a1a'], ['#ff7a1a'], ['#f7f7f2', '#1fa445'], ['#1f63e8'], ['#f7f7f2', '#1f63e8'], ['#1fa445'], ['#f7f7f2', '#8a5327'], ['#8a5327']];
	const raye = (a, b) => { // une bague en spirale, raccordée sur les quatre bords
		const c = document.createElement('canvas');
		c.width = c.height = 128;
		const x = c.getContext('2d');
		x.fillStyle = a; x.fillRect(0, 0, 128, 128);
		x.fillStyle = b;
		for (const d of [-128, 0, 128]) { x.beginPath(); x.moveTo(d, 0); x.lineTo(d + 46, 0); x.lineTo(d + 174, 128); x.lineTo(d + 128, 128); x.fill(); }
		const t = new THREE.CanvasTexture(c);
		t.colorSpace = THREE.SRGBColorSpace;
		t.wrapS = t.wrapT = THREE.RepeatWrapping;
		t.repeat.set(1, 1 / 2.7);
		t.anisotropy = 4;
		return t;
	};
	TEINTES.forEach(([a, b], i) => fils.push({
		mat: ombre(new THREE.MeshPhysicalMaterial({ roughness: .34, clearcoat: .5, clearcoatRoughness: .25, color: b ? 0xffffff : a, map: b ? raye(a, b) : null, emissive: b || a, emissiveIntensity: 0 })),
		or: ombre(M.or.clone(), court), force: 0 }));
	function monte(pieces) {
		for (const { nom, forme, x, y, z } of pieces) {
			const [, quoi, n] = nom.match(/^([a-z_]+?)_?(\d?)$/), i = n - 1;
			if (quoi === 'corps') {
				const arriere = new THREE.Mesh(forme, parois);
				dedans = new THREE.Mesh(forme, creux);
				avant = new THREE.Mesh(forme, plastique);
				arriere.renderOrder = dedans.renderOrder = 9;
				g.add(arriere, dedans, avant);
				continue;
			}
			const o = new THREE.Mesh(forme, quoi === 'fil' ? fils[i].mat : quoi === 'contact' ? fils[i].or : quoi.startsWith('texte') ? M.encre : quoi === 'cuivre' ? M.cuivre : quoi === 'croisillon' ? M.croix : M.fluo);
			o.position.set(x, y, z);
			o.castShadow = o.receiveShadow = true;
			if (n) o.userData.broche = i;
			opaques.push(o);
			g.add(o);
		}
	}
	scene.add(g);

	/* ---------- Câble : reconstruit à chaque image, extrémité basse fixe ---------- */
	const imprime = document.createElement('canvas');
	imprime.width = 2048; imprime.height = 128;
	const texte = new THREE.CanvasTexture(imprime);
	texte.colorSpace = THREE.SRGBColorSpace;
	texte.wrapS = texte.wrapT = THREE.RepeatWrapping;
	texte.anisotropy = 8;
	const gaine = new THREE.MeshPhysicalMaterial({ toneMapped: false, map: texte, emissiveMap: texte, emissive: 0xffffff, emissiveIntensity: .24, roughness: .42, clearcoat: .4, clearcoatRoughness: .4 });
	const cable = new THREE.Mesh(new THREE.BufferGeometry(), gaine);
	cable.receiveShadow = true;
	scene.add(cable);

	let W = 1, H = 1, S = 1, rayon = 10, base = 0, ecart = 0, lignes = [];
	const moities = [...document.querySelectorAll('.nom > span')].map((l) => [...l.children]);
	function taille() {
		const L = hote.clientWidth;
		H = hote.clientHeight;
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
		// la toile ne couvre que la colonne où le connecteur peut tourner : trois fois moins de points à calculer
		const bord = Math.max(0, Math.floor((L - S * 32) / 2));
		W = L - bord * 2;
		toile.style.cssText = `left:${bord}px;width:${W}px`;
		rendu.setPixelRatio(finesse);
		rendu.setSize(W, H, false);
		cam.aspect = W / H;
		cam.position.z = H / 2 / Math.tan(THREE.MathUtils.degToRad(10));
		cam.updateProjectionMatrix();
		g.scale.setScalar(S);
		loin.value = S * 34;
		court.value = S * 7;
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
		const logo = new Path2D('M79.41 0L9.99 0L29.99 11.18L57.06 11.18L31.17 33.53L16.5 33.53L21.19 22.36L7.66 22.36L-0 40.59L3.57 44.71L74.7 44.71L100 33.53L48.82 33.53L74.71 11.18Z');
		for (const y of [32, 96]) {
			x.save(); x.translate(58, y - 10.5); x.scale(.47, .47); x.fill(logo); x.restore();
			x.fillText('CAT.6 U/UTP 4 PAIRES  000 M', 118, y + 10);
		}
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
		return p.find((h) => opaques.includes(h.object))?.object.userData.broche ?? -1; // le plastique ne cache rien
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
	// Sans visiteur actif, le connecteur se balance deux fois moins souvent, puis s'arrête : plus aucun calcul jusqu'au prochain geste.
	let eveil = performance.now(), balance = 0, ampleur = 1;
	function dessine(t) {
		const dt = Math.min(.05, Math.max(.001, (t - precedent) / 1000));
		ampleur += ((t - eveil > 12000 ? 0 : 1) - ampleur) * (1 - Math.exp(-dt * 2.5));
		balance += dt * 1000 * ampleur;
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
		const glisse = Math.min(1, scrollY / H), y = base - H * 1.08 * (1 - s) + Math.sin(balance / 1400) * S * .32;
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
		if (ESSAI && globalThis.__pose) g.rotation.set(...globalThis.__pose); else g.rotation.set(.16 + pos.y * .24 + tour.x, -.48 + pos.x * .62 + Math.sin(balance / 2300) * .06 + glisse * 2.2 + tour.y + (1 - s) * 2.6, .09 - pos.x * .13);
		centre.value.copy(g.position).y += S * 6;
		g.updateMatrixWorld();
		tournure.value.getNormalMatrix(g.matrixWorld);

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
			f.or.emissiveIntensity = .3 + f.force * 3;
		});

		// le câble suit avec un peu de retard, comme un vrai
		haut.set(0, -18.5, 0).applyMatrix4(g.matrixWorld);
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
		if (ESSAI) for (let i = 1; i < (globalThis.__fois ?? 1); i++) rendu.render(scene, cam);
	}

	/* ---------- Boucle : seulement quand l'accueil est visible, et plus légère si la machine peine ---------- */
	let pret = false, visible = true, tourne = false, mort = false;
	// du plus beau au plus léger : finesse, puis sans réfraction, puis une simple image
	const dpr = finesse, CRANS = [[dpr, false], ...(dpr > 1.5 ? [[1.5, false]] : []), [Math.min(dpr, 1.5), true], ...(dpr > 1 ? [[1, true]] : [])];
	let cran = 0, plafond = 0, remonte = false;
	function regle(n) {
		cran = n;
		const simple = CRANS[n][1];
		finesse = CRANS[n][0];
		avant.material = simple ? leger : plastique;
		dedans.visible = !simple;
		parois.envMapIntensity = simple ? LUEUR * .5 : LUEUR;
		rendu.transmissionResolutionScale = finesse > 1.5 ? .8 : 1;
	}
	// On n'allège que si l'affichage est lent ET que le calcul de l'image l'explique : un écran bridé à 30 images
	// par seconde (batterie faible) ou une fenêtre qu'on redimensionne ne disent rien de la machine.
	const gl = rendu.getContext();
	let couts = [], jalon = null, attend = 0, images = 0, depuis = 0, calmes = 0;
	const oublie = (ms) => { couts = []; images = calmes = 0; attend = performance.now() + ms; };
	function change(n) { regle(n); taille(); oublie(800); }
	function juge(t) {
		if (document.hidden || t < attend) { images = 0; couts = []; return; }
		if (!images++) { depuis = t; return; }
		if (t - depuis < 1000 || images < 4 || !couts.length) return;
		const rythme = (t - depuis) / (images - 1), cout = couts.sort((x, y) => x - y)[couts.length >> 1];
		if (ESSAI) (globalThis.__juge ??= []).push([cran, +rythme.toFixed(1), +cout.toFixed(1)]);
		images = 0; couts = [];
		if (rythme > 22 && cout > Math.max(26, rythme * .9)) {
			if (cran === CRANS.length - 1) { if (rythme > 70) { mort = true; aplat(); } return; }
			if (remonte) { plafond = cran + 1; remonte = false; } // déjà essayé : on ne remontera plus jusque-là
			change(cran + 1);
		} else if (cran > plafond && ++calmes > 5) { change(cran - 1); remonte = true; } // le coup de mou est passé
	}
	function chrono(t0) { // du début de l'image à la fin de son calcul par la carte graphique
		if (jalon || document.hidden) return;
		const j = jalon = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
		if (!j) return;
		gl.flush();
		const guette = () => {
			const e = gl.clientWaitSync(j, 0, 0);
			if (e === gl.TIMEOUT_EXPIRED) { setTimeout(guette, 1); return; }
			gl.deleteSync(j);
			jalon = null;
			if (e !== gl.WAIT_FAILED) couts.push(performance.now() - t0);
		};
		setTimeout(guette, 1);
	}
	const boucle = (t) => {
		if (!visible || mort) { tourne = false; return; }
		const repos = t - eveil;
		if (repos > 15000 && !tient) { tourne = false; return; }
		if (repos > 3000 && !tient) {
			images = 0; couts = []; // au ralenti exprès : on ne juge pas la machine là-dessus
			if (t - precedent > 30) dessine(t);
		} else {
			const t0 = performance.now();
			dessine(t);
			if (!ESSAI || globalThis.__chrono) { chrono(t0); juge(t); }
		}
		requestAnimationFrame(boucle);
	};
	const lance = () => { if (pret && !tourne && !calme) { tourne = true; requestAnimationFrame(boucle); } };
	const reveille = () => { eveil = performance.now(); lance(); };
	for (const n of ['pointermove', 'pointerdown', 'scroll', 'keydown', 'touchstart', 'focus', 'depart']) addEventListener(n, reveille, { passive: true, capture: true });
	new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) lance(); else parle(null); }).observe(hote);
	new ResizeObserver(() => { if (pret) { eveil = performance.now(); oublie(1200); taille(); lance(); if (calme) dessine(performance.now()); } }).observe(hote);
	const part = () => { if (depart === null) depart = performance.now() + (separe ? 560 : 0); }; // on laisse le temps de lire le nom entier
	document.addEventListener('visibilitychange', () => oublie(1200));
	Promise.all([charge(MODELE), document.fonts.ready]).then(([pieces]) => {
		monte(pieces);
		marque();
		regle(ESSAI ? globalThis.__cran ?? 0 : 0);
		if (ESSAI) globalThis.__regle = (n) => { regle(n); taille(); };
		taille();
		oublie(1500);
		pret = true;
		if (document.body.dataset.depart) part();
		document.addEventListener('depart', part);
		eveil = performance.now();
		dessine(performance.now());
		document.body.dataset.plug = 'ok';
		document.dispatchEvent(new Event('plug-pret'));
		lance();
	}).catch((e) => { console.warn(e); aplat(); document.dispatchEvent(new Event('plug-pret')); });
}
