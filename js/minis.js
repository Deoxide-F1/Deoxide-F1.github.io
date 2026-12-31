// Mini-démos : carte « réseau local », switch, terminal, virtualisation, PC et requête SQL.
{
	const $ = (s, r = document) => r.querySelector(s);
	const $$ = (s, r = document) => [...r.querySelectorAll(s)];
	const clavier = (el, fn) => el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } });
	const survolable = matchMedia('(hover: hover)').matches;

	// Écrit « gras » puis texte normal, sans jamais passer par du HTML.
	function phrase(el, gras, texte) {
		const b = document.createElement('b');
		b.textContent = gras;
		el.replaceChildren(b, document.createTextNode(texte));
	}

	/* ---------- Carte ---------- */
	{
		const carte = $('#carte'), leg = $('#legende'), depart = [...leg.childNodes].map((n) => n.cloneNode(true));
		const infos = {
			Grasse: ['2023 à 2026', 'Bac Pro CIEL au lycée Léon Chiris, à Grasse. Mention Bien.'],
			Antibes: ['2025', 'Six semaines de stage chez IRC France, à Antibes : réparation et montage.'],
			Cannes: ['2026', 'Quatre semaines de stage au Centre hospitalier Simone Veil, à Cannes.'],
			Nice: ['Depuis 2026', 'BTS SIO, option SISR, au lycée Honoré d’Estienne d’Orves, à Nice.'],
			Sophia: ['Stage 2027', 'Sophia Antipolis est dans ma zone de recherche, comme Antibes, Nice et Cannes.'],
		};
		const lieux = $$('.lieu', carte);
		let fixe = null;
		const montre = (l) => {
			lieux.forEach((x) => x.classList.toggle('on', x === l));
			if (!l) { leg.replaceChildren(...depart.map((n) => n.cloneNode(true))); return; }
			const [titre, texte] = infos[l.dataset.lieu], b = document.createElement('b'), s = document.createElement('span');
			b.textContent = titre; s.textContent = texte;
			leg.replaceChildren(b, s);
			l.parentNode.append(l); // au premier plan
		};
		lieux.forEach((l) => {
			if (survolable) {
				l.addEventListener('pointerenter', () => montre(l));
				l.addEventListener('pointerleave', () => montre(fixe));
			}
			const clic = () => { fixe = fixe === l ? null : l; montre(fixe); };
			l.addEventListener('click', clic);
			clavier(l, clic);
		});
	}

	/* ---------- Réseau : suivre un câble ---------- */
	{
		const m = $('#m-reseau'), svg = $('svg', m), info = $('.m-info', m), depart = info.textContent;
		const fils = $$('.branche-m', m), prises = $$('.prise', m);
		const noms = ['Poste 1', 'Poste 2', 'Poste 3', 'Imprimante', 'Serveur'];
		const ips = ['192.168.1.11', '192.168.1.12', '192.168.1.13', '192.168.1.20', '192.168.1.2'];
		let fixe = null;
		const suit = (f) => {
			svg.classList.toggle('suivi', !!f);
			const srv = fils.at(-1);
			fils.forEach((x) => x.classList.toggle('on', !!f && (x === f || x === srv)));
			prises.forEach((p) => p.classList.toggle('on', !!f && (p.dataset.port === f.dataset.port || p.dataset.port === srv.dataset.port)));
			if (!f) { info.textContent = depart; return; }
			const i = +f.dataset.app;
			if (f === srv) phrase(info, 'Serveur', ` : ${ips[i]}, sur le port ${f.dataset.port}. Tout le monde passe par là. Adresses fictives.`);
			else phrase(info, noms[i], ` : ${ips[i]}, sur le port ${f.dataset.port}, puis le serveur sur le port ${srv.dataset.port}. Adresses fictives.`);
		};
		fils.forEach((f) => {
			if (survolable) {
				f.addEventListener('pointerenter', () => suit(f));
				f.addEventListener('pointerleave', () => suit(fixe));
			}
			const clic = () => { fixe = fixe === f ? null : f; suit(fixe); };
			f.addEventListener('click', clic);
			clavier(f, clic);
		});
	}

	/* ---------- Terminal ---------- */
	{
		const sortie = $('#t-sortie'), form = $('#t-ligne'), saisie = $('#t-saisie'), term = $('#m-term');
		const projets = () => $$('template[data-serie=projets]').map((t) => t.dataset.court);
		const jour = () => new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
		const heure = () => new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
		const bonjour = () => [`Bonjour visiteur, bienvenue sur portfolio.`, `Nous sommes le ${jour()}.`];
		const rapport = () => [`Rapport du ${jour()} à ${heure()}`, 'Adresse IP   192.0.2.10', 'Disque       5,0G, utilisé à 1 % (/srv)', 'Mémoire      3,8Gi, libre 2,9Gi', 'Charge       0,08  0,03  0,01', '(valeurs d’exemple)'];
		const aide = () => ['whoami   ls   ls projets   cat profil.txt   cat contact.txt', './bonjour.sh   ./info_systeme.sh   ./back_simple.sh', 'date   pwd   history   clear'];
		const passe = [];
		const fichiers = {
			'profil.txt': () => ['Jibril Zoubagh, BTS SIO option SISR à Nice.', 'Ce que je préfère : le Bash.', 'En ce moment : Linux, SQL, Proxmox, et le mainframe depuis décembre.'],
			'contact.txt': () => ['zoubaghj@gmail.com', 'linkedin.com/in/jibril-zoubagh-344a34358', 'Stage recherché du 24 mai au 25 juin 2027.'],
		};
		function execute(brut) {
			const l = brut.trim().replace(/\s+/g, ' '), [cmd, ...args] = l.split(' '), a = args.join(' ');
			if (!l) return [];
			if (/^(\.\/|bash |sh )bonjour\.sh$/.test(l)) return bonjour();
			if (/^(\.\/|bash |sh )info_systeme\.sh$/.test(l)) return rapport();
			if (/^(\.\/|bash |sh )back_simple\.sh$/.test(l)) return ['Script commencé, à terminer.'];
			switch (cmd) {
				case 'help': case 'aide': return aide();
				case 'whoami': return ['visiteur'];
				case 'pwd': return ['/home/visiteur'];
				case 'date': return [`${jour()}, ${heure()}`];
				case 'echo': return [a.replace(/^["']|["']$/g, '')];
				case 'history': return passe.map((c, i) => `${String(i + 1).padStart(4)}  ${c}`);
				case 'cd': case 'chmod': return [];
				case 'ls': return /^projets\/?$/.test(a) ? projets() : !a || a.startsWith('-') ? ['back_simple.sh   bonjour.sh   contact.txt', 'info_systeme.sh   profil.txt   projets/'] : [`ls: impossible d’accéder à '${a}': Aucun fichier ou dossier de ce nom`];
				case 'cat':
					if (fichiers[a]) return fichiers[a]();
					if (/\.sh$/.test(a)) return ['Le script est sur ma VM : ici, je n’en montre que le résultat.'];
					return [a ? `cat: ${a}: Aucun fichier ou dossier de ce nom` : 'cat quoi ? Essayez cat profil.txt'];
				case 'sudo': return ['visiteur n’apparaît pas dans le fichier sudoers. Cet incident sera signalé.'];
				case 'nano': return ['Pas d’éditeur ici, mais c’est bien nano que j’utilise en TP.'];
				case 'exit': return ['On est bien ici, non ?'];
				default: return [`bash: ${cmd} : commande introuvable. Essayez help.`];
			}
		}
		const ajoute = (txt, classe) => {
			const d = document.createElement('div');
			d.textContent = txt;
			if (classe) d.className = classe;
			sortie.append(d);
			while (sortie.children.length > 160) sortie.firstChild.remove();
		};
		const lance = (l) => {
			if (l.trim() === 'clear') { sortie.replaceChildren(); return; }
			ajoute(`visiteur:~$ ${l}`, 'cmd');
			if (l.trim()) passe.push(l.trim());
			execute(l).forEach((x) => ajoute(x));
			sortie.scrollTop = sortie.scrollHeight;
		};
		let rang = 0;
		form.addEventListener('submit', (e) => { e.preventDefault(); lance(saisie.value); saisie.value = ''; rang = passe.length; });
		saisie.addEventListener('keydown', (e) => {
			if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
			e.preventDefault();
			rang = Math.min(passe.length, Math.max(0, rang + (e.key === 'ArrowUp' ? -1 : 1)));
			saisie.value = passe[rang] || '';
		});
		// les boutons tapent la commande toute seule
		let frappe = 0;
		$$('.puces button', term).forEach((b) => b.addEventListener('click', () => {
			clearInterval(frappe);
			const mot = b.textContent;
			let i = 0;
			saisie.value = '';
			frappe = setInterval(() => {
				saisie.value = mot.slice(0, ++i);
				if (i >= mot.length) { clearInterval(frappe); setTimeout(() => { if (saisie.value === mot) { lance(mot); saisie.value = ''; rang = passe.length; } }, 140); }
			}, 24);
		}));
		// un clic dans la sortie donne la main au clavier (sauf si on sélectionne du texte)
		sortie.addEventListener('click', () => { if (!String(getSelection())) saisie.focus({ preventScroll: true }); });
		// la molette ne fait défiler la sortie que si on s'en sert : sinon elle reste à la page
		const garde = (on) => sortie.toggleAttribute('data-lenis-prevent', on);
		term.addEventListener('pointerdown', () => garde(true));
		term.addEventListener('pointerleave', () => garde(false));
		ajoute('Bienvenue. Cliquez sur une commande ou tapez-la.');
		lance('./bonjour.sh');
	}

	/* ---------- Virtualisation : type 1 ou type 2 ---------- */
	{
		const m = $('#m-virt'), choix = $$('.puces button', m), vms = $('.vms', m), info = $('.m-info', m);
		const hyp = $('.c-hyp', m), hote = $('.hote', m), sys = $('.c-sys span', m), mat = $('.c-mat span', m);
		const cas = [
			{ vms: ['Serveur web', 'GLPI'], hyp: 'Proxmox VE 7', type: 1, sys: null, mat: 'Vieux serveur, mémoire DDR2', dit: ['Type 1.', ' Proxmox s’installe directement sur le serveur, sans système en dessous.'] },
			{ vms: ['Mes VM de TP'], hyp: 'VirtualBox', type: 2, sys: 'Windows', mat: 'PC du lycée', dit: ['Type 2.', ' VirtualBox est un programme : il a besoin de Windows pour tourner.'] },
			{ vms: ['Debian 13', 'Samba AD', 'Windows 11'], hyp: 'UTM', type: 2, sys: 'macOS', mat: 'Mon Mac', dit: ['Type 2.', ' UTM tourne au-dessus de macOS. J’y ai monté mon labo Active Directory.'] },
		];
		const pose = (i) => {
			const c = cas[i];
			choix.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
			vms.replaceChildren(...c.vms.map((n, k) => { const s = document.createElement('span'); s.textContent = n; s.style.setProperty('--i', k); return s; }));
			$('span', hyp).textContent = c.hyp;
			$('small', hyp).textContent = `Hyperviseur de type ${c.type}`;
			hote.classList.toggle('absent', !c.sys);
			if (c.sys) sys.textContent = c.sys;
			mat.textContent = c.mat;
			phrase(info, ...c.dit);
		};
		choix.forEach((b, i) => b.addEventListener('click', () => pose(i)));
		pose(0);
	}

	/* ---------- Support : les pièces d'un PC ---------- */
	{
		const m = $('#m-support'), svg = $('svg', m), pieces = $$('.piece', m), boutons = $$('button', m);
		let fixe = null;
		const montre = (nom) => {
			svg.classList.toggle('cherche', !!nom);
			pieces.forEach((p) => p.classList.toggle('on', p.dataset.piece === nom));
			boutons.forEach((b) => b.setAttribute('aria-pressed', b.dataset.piece === nom));
		};
		[...pieces, ...boutons].forEach((e) => {
			const nom = e.dataset.piece;
			if (survolable) {
				e.addEventListener('pointerenter', () => montre(nom));
				e.addEventListener('pointerleave', () => montre(fixe));
			}
			e.addEventListener('click', () => { fixe = fixe === nom ? null : nom; montre(fixe || (survolable ? nom : null)); });
		});
	}

	/* ---------- Veille : déménager des VM de VMware à Proxmox ---------- */
	{
		const m = $('#migre'), hotes = $$('.hote-m', m), pont = $('.pont', m), info = $('.m-info', m), vms = $$('.vm', m);
		const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
		const bilan = () => {
			const n = $$('.vm', hotes[1]).length;
			hotes.forEach((h) => h.classList.toggle('vide', !$('.vm', h)));
			info.textContent = [
				'Trois VM tournent sur VMware. Faites-les glisser vers Proxmox, ou cliquez dessus.',
				'Une VM sur trois a déménagé. Tant qu’il en reste une sur VMware, l’abonnement reste à payer.',
				'Deux VM sur trois ont déménagé. Tant qu’il en reste une sur VMware, l’abonnement reste à payer.',
				'Tout tourne sur Proxmox : plus d’abonnement VMware à renouveler. En vrai, la transition est plus progressive, surtout pour les très grands comptes.',
			][n];
		};
		const pose = (vm, hote) => {
			const a = vm.getBoundingClientRect(), change = !hote.contains(vm);
			vm.style.transform = '';
			vm.classList.remove('leve');
			if (change) $('.posees', hote).append(vm);
			const b = vm.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top;
			if (!calme && (dx || dy)) vm.animate([{ transform: `translate(${dx}px, ${dy}px)`, zIndex: 5 }, { transform: 'none', zIndex: 5 }], { duration: change ? 460 : 280, easing: 'cubic-bezier(.16, 1, .3, 1)' });
			if (!change) return;
			pont.classList.remove('va', 'vient');
			void pont.getBoundingClientRect();
			pont.classList.add(hote === hotes[1] ? 'va' : 'vient');
			setTimeout(() => Son.clac(.5), 150);
			bilan();
		};
		const autre = (vm) => hotes.find((h) => !h.contains(vm));
		vms.forEach((vm) => {
			let t = null, glisse = false;
			vm.addEventListener('pointerdown', (e) => {
				if (e.button) return;
				t = { x: e.clientX, y: e.clientY };
				glisse = false;
				vm.setPointerCapture(e.pointerId);
			});
			vm.addEventListener('pointermove', (e) => {
				if (!t) return;
				const dx = e.clientX - t.x, dy = e.clientY - t.y;
				if (!glisse && Math.hypot(dx, dy) < 6) return;
				if (!glisse) { glisse = true; vm.classList.add('leve'); document.body.classList.add('occupe'); }
				vm.style.transform = `translate(${dx}px, ${dy}px)`;
				const but = autre(vm), r = but.getBoundingClientRect();
				but.classList.toggle('vise', e.clientX > r.left && e.clientX < r.right && e.clientY > r.top - 30 && e.clientY < r.bottom + 30);
			});
			const fin = () => {
				if (!t) return;
				t = null;
				if (!glisse) return;
				document.body.classList.remove('occupe');
				const but = autre(vm), ok = but.classList.contains('vise');
				but.classList.remove('vise');
				pose(vm, ok ? but : vm.closest('.hote-m'));
			};
			vm.addEventListener('pointerup', fin);
			vm.addEventListener('pointercancel', fin);
			vm.addEventListener('click', () => { if (glisse) { glisse = false; return; } pose(vm, autre(vm)); vm.focus({ preventScroll: true }); });
		});
		bilan();
	}

	/* ---------- SQL : mes projets par état ---------- */
	{
		const b = $('#sql-etat'), res = $('#sql-res'), info = $('#sql-info');
		const lignes = $$('template[data-serie=projets]').map((t) => ({ id: t.id, nom: t.dataset.court, etat: t.dataset.etat === 'fini' ? 'terminé' : 'en cours' }));
		let etat = 'terminé';
		const requete = () => {
			b.textContent = `'${etat}'`;
			const r = lignes.filter((l) => l.etat === etat).sort((x, y) => x.nom.localeCompare(y.nom, 'fr'));
			res.replaceChildren(...r.map((l, i) => {
				const e = document.createElement('button'), n = document.createElement('span'), s = document.createElement('small');
				e.type = 'button';
				e.style.setProperty('--i', i);
				n.textContent = l.nom;
				s.textContent = 'Ouvrir la fiche';
				e.append(n, s);
				e.addEventListener('click', () => document.dispatchEvent(new CustomEvent('ouvre-fiche', { detail: l.id })));
				return e;
			}));
			info.textContent = `${r.length} lignes. Cliquez sur ${b.textContent} dans la requête pour changer d’état.`;
		};
		b.addEventListener('click', () => { etat = etat === 'terminé' ? 'en cours' : 'terminé'; requete(); });
		requete();
	}
}
