( function () {
	'use strict';

	var items = Array.prototype.slice.call( document.querySelectorAll( '.p5-menu__item' ) );
	var desc = document.getElementById( 'p5-desc' );
	var stage = document.querySelector( '.p5-stage' );
	var trans = document.getElementById( 'p5-trans' );
	var transLabel = trans ? trans.querySelector( '.p5-trans__label' ) : null;
	if ( ! items.length ) {
		return;
	}

	var reduce = !! ( window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches );
	var T_SWAP = reduce ? 0 : 500; // moment où le monde apparaît sous la transition
	var T_END = reduce ? 0 : 1000; // fin de la transition

	var current = 0; // option sélectionnée du menu principal
	var openW = null; // monde ouvert
	var lastTrigger = null;
	var busy = false;
	var worlds = {};

	function pad( n ) {
		return ( n < 10 ? '0' : '' ) + n;
	}

	/* ---------- Menu principal ---------- */

	function selectMain( index ) {
		current = ( index + items.length ) % items.length;
		items.forEach( function ( el, k ) {
			var on = k === current;
			el.classList.toggle( 'is-active', on );
			el.setAttribute( 'aria-current', on ? 'true' : 'false' );
		} );
		if ( desc ) {
			desc.textContent = items[ current ].getAttribute( 'data-desc' ) || '';
		}
	}

	/* ---------- Construction des mondes ---------- */

	Array.prototype.forEach.call( document.querySelectorAll( '.p5-world' ), function ( el ) {
		var id = el.getAttribute( 'data-world' );
		var nav = el.querySelector( '.p5-submenu' );
		var subs = Array.prototype.slice.call( el.querySelectorAll( '.p5-sub' ) );
		if ( ! nav || ! subs.length ) {
			return;
		}
		nav.style.setProperty( '--n', subs.length );
		nav.setAttribute( 'data-hub', el.getAttribute( 'data-hub' ) || '' );

		var world = { el: el, id: id, nav: nav, subs: subs, btns: [], cur: -1 };

		subs.forEach( function ( sub, i ) {
			sub.id = 'sub-' + id + '-' + i;
			var b = document.createElement( 'button' );
			b.type = 'button';
			b.className = 'p5-sm';
			b.style.setProperty( '--i', i );
			b.setAttribute( 'aria-controls', sub.id );

			var n = document.createElement( 'span' );
			n.className = 'p5-sm__n';
			n.textContent = sub.getAttribute( 'data-tag' ) || pad( i + 1 );
			var t = document.createElement( 'span' );
			t.className = 'p5-sm__t';
			t.textContent = sub.getAttribute( 'data-label' ) || '';
			b.appendChild( n );
			b.appendChild( t );

			var when = sub.getAttribute( 'data-when' );
			if ( when ) {
				var w = document.createElement( 'span' );
				w.className = 'p5-sm__w';
				w.textContent = when;
				b.appendChild( w );
			}

			b.addEventListener( 'click', function () {
				selectSub( world, i, false );
			} );
			nav.appendChild( b );
			world.btns.push( b );
		} );

		worlds[ id ] = world;

		var closeBtn = el.querySelector( '.p5-world__close' );
		if ( closeBtn ) {
			closeBtn.addEventListener( 'click', closeWorld );
		}
	} );

	function selectSub( world, index, focus ) {
		var n = world.subs.length;
		index = ( index + n ) % n;
		world.cur = index;
		world.subs.forEach( function ( sub, k ) {
			sub.classList.toggle( 'is-on', k === index );
		} );
		world.btns.forEach( function ( b, k ) {
			var on = k === index;
			b.classList.toggle( 'is-active', on );
			b.setAttribute( 'aria-current', on ? 'true' : 'false' );
		} );
		var box = world.el.querySelector( '.p5-stagebox' );
		if ( box ) {
			box.scrollTop = 0;
		}
		if ( focus ) {
			world.btns[ index ].focus( { preventScroll: true } );
		}
	}

	/* ---------- Transitions ---------- */

	function runTrans( world, swap, trigger ) {
		busy = true;
		if ( trans && ! reduce ) {
			var accent = window.getComputedStyle( world.el ).getPropertyValue( '--accent' ).trim() || '#e60012';
			var ox = '50%';
			var oy = '50%';
			if ( trigger && trigger.getBoundingClientRect ) {
				var r = trigger.getBoundingClientRect();
				ox = ( ( r.left + r.width / 2 ) / window.innerWidth * 100 ).toFixed( 1 ) + '%';
				oy = ( ( r.top + r.height / 2 ) / window.innerHeight * 100 ).toFixed( 1 ) + '%';
			}
			trans.setAttribute( 'data-t', world.el.getAttribute( 'data-trans' ) || 'slash' );
			trans.style.setProperty( '--tc', accent );
			trans.style.setProperty( '--ox', ox );
			trans.style.setProperty( '--oy', oy );
			if ( transLabel ) {
				transLabel.textContent = '';
				Array.prototype.forEach.call( ( world.el.getAttribute( 'data-title' ) || '' ), function ( ch ) { var li = document.createElement( 'span' ); li.textContent = ch; transLabel.appendChild( li ); } );
			}
			trans.classList.remove( 'on' );
			void trans.offsetWidth;
			trans.classList.add( 'on' );
			window.setTimeout( function () {
				trans.classList.remove( 'on' );
			}, T_END );
		}
		window.setTimeout( swap, T_SWAP );
		window.setTimeout( function () {
			busy = false;
		}, reduce ? 0 : T_END - 150 );
	}

	var histSync = false;

	function openWorld( id, trigger ) {
		var world = worlds[ id ];
		if ( ! world || busy || openW ) {
			return;
		}
		lastTrigger = trigger || items[ current ];
		openW = world;
		runTrans( world, function () {
			world.el.hidden = false;
			world.cur = -1;
			selectSub( world, 0, false );
			world.el.classList.add( 'is-open' );
			if ( stage ) {
				stage.inert = true;
			}
			document.body.classList.add( 'in-world' );
			world.btns[ 0 ].focus( { preventScroll: true } );
		}, trigger );
		if ( ! histSync ) {
			try {
				history.pushState( { p5: id }, '', '#' + id );
			} catch ( e ) {}
		}
	}

	function closeWorld() {
		var world = openW;
		if ( ! world || busy ) {
			return;
		}
		runTrans( world, function () {
			world.el.hidden = true;
			world.el.classList.remove( 'is-open' );
			if ( stage ) {
				stage.inert = false;
			}
			document.body.classList.remove( 'in-world' );
			openW = null;
			if ( lastTrigger ) {
				lastTrigger.focus( { preventScroll: true } );
			}
		}, world.el.querySelector( '.p5-world__close' ) );
		if ( ! histSync ) {
			try {
				history.pushState( { p5: null }, '', window.location.pathname + window.location.search );
			} catch ( e ) {}
		}
	}

	/* ---------- Événements ---------- */

	items.forEach( function ( el, k ) {
		el.addEventListener( 'mouseenter', function () {
			if ( ! openW ) {
				selectMain( k );
			}
		} );
		el.addEventListener( 'focus', function () {
			selectMain( k );
		} );
		el.addEventListener( 'click', function () {
			selectMain( k );
			openWorld( el.getAttribute( 'data-target' ), el );
		} );
	} );

	document.addEventListener( 'keydown', function ( e ) {
		if ( openW ) {
			if ( e.key === 'Escape' ) {
				e.preventDefault();
				closeWorld();
				return;
			}
			// Les flèches pilotent le sous-menu, sauf quand le focus est dans le contenu.
			var ae = document.activeElement;
			var inNav = ! ae || ae === document.body || ( ae.classList && ae.classList.contains( 'p5-sm' ) );
			if ( ! inNav ) {
				return;
			}
			var d = 0;
			if ( e.key === 'ArrowRight' || e.key === 'ArrowDown' ) {
				d = 1;
			} else if ( e.key === 'ArrowLeft' || e.key === 'ArrowUp' ) {
				d = -1;
			}
			if ( d ) {
				e.preventDefault();
				selectSub( openW, openW.cur + d, true );
				return;
			}
			if ( /^[1-9]$/.test( e.key ) && +e.key <= openW.subs.length ) {
				selectSub( openW, +e.key - 1, true );
			}
			return;
		}
		if ( e.key === 'ArrowDown' ) {
			e.preventDefault();
			items[ ( current + 1 ) % items.length ].focus();
		} else if ( e.key === 'ArrowUp' ) {
			e.preventDefault();
			items[ ( current - 1 + items.length ) % items.length ].focus();
		}
	} );

	selectMain( 0 );

	window.addEventListener( 'popstate', function () {
		if ( busy ) {
			return;
		}
		var id = window.location.hash.replace( '#', '' );
		histSync = true;
		if ( id && worlds[ id ] && ! openW ) {
			var btn = null;
			items.forEach( function ( el, k ) {
				if ( el.getAttribute( 'data-target' ) === id ) {
					selectMain( k );
					btn = el;
				}
			} );
			openWorld( id, btn );
		} else if ( ( ! id || ! worlds[ id ] ) && openW ) {
			closeWorld();
		}
		histSync = false;
	} );

	var hash = window.location.hash.replace( '#', '' );
	if ( hash && worlds[ hash ] ) {
		items.forEach( function ( el, k ) {
			if ( el.getAttribute( 'data-target' ) === hash ) {
				selectMain( k );
				openWorld( hash, el );
			}
		} );
	}
} )();

/* Lecteur de musique avec liste déroulante : lecture au clic (les navigateurs bloquent l'autoplay). */
( function () {
	var box = document.getElementById( 'p5-music' );
	if ( ! box ) { return; }
	var tracks = [];
	try { tracks = JSON.parse( box.getAttribute( 'data-tracks' ) ) || []; } catch ( e ) {}
	if ( ! tracks.length ) { return; }
	var btn = document.getElementById( 'p5-music-btn' );
	var more = document.getElementById( 'p5-music-more' );
	var list = document.getElementById( 'p5-music-list' );
	var label = btn.querySelector( '.p5-music__txt' );
	var audio = new Audio();
	audio.volume = 0.35;
	audio.preload = 'none';
	var cur = 0;
	try { var s = parseInt( window.localStorage.getItem( 'p5-track' ), 10 ); if ( s >= 0 && s < tracks.length ) { cur = s; } } catch ( e ) {}

	var rows = tracks.map( function ( t, i ) {
		var li = document.createElement( 'li' );
		var b = document.createElement( 'button' );
		b.type = 'button';
		b.innerHTML = '<span class="p5-music__n"></span><span class="p5-music__t"></span>';
		b.querySelector( '.p5-music__n' ).textContent = ( i + 1 < 10 ? '0' : '' ) + ( i + 1 );
		b.querySelector( '.p5-music__t' ).textContent = t.title;
		b.addEventListener( 'click', function () { load( i ); play(); close(); } );
		li.appendChild( b );
		list.appendChild( li );
		return b;
	} );

	function mark() {
		rows.forEach( function ( b, i ) { b.classList.toggle( 'is-cur', i === cur ); } );
		label.textContent = tracks.length > 1 ? tracks[ cur ].title : 'Musique';
	}
	function load( i ) {
		cur = ( i + tracks.length ) % tracks.length;
		audio.src = tracks[ cur ].src;
		try { window.localStorage.setItem( 'p5-track', String( cur ) ); } catch ( e ) {}
		mark();
	}
	function state( on ) {
		btn.setAttribute( 'aria-pressed', on ? 'true' : 'false' );
		box.classList.toggle( 'is-on', on );
		try { window.localStorage.setItem( 'p5-music', on ? '1' : '0' ); } catch ( e ) {}
	}
	function play() {
		if ( ! audio.src ) { load( cur ); }
		var p = audio.play();
		if ( p && p.catch ) { p.catch( function () { state( false ); } ); }
		state( true );
	}
	function close() { list.hidden = true; more.setAttribute( 'aria-expanded', 'false' ); box.classList.remove( 'is-open' ); }
	function open() { list.hidden = false; more.setAttribute( 'aria-expanded', 'true' ); box.classList.add( 'is-open' ); }

	btn.addEventListener( 'click', function () {
		if ( audio.paused ) { play(); } else { audio.pause(); state( false ); }
	} );
	more.addEventListener( 'click', function () { if ( list.hidden ) { open(); } else { close(); } } );
	if ( tracks.length < 2 ) { more.hidden = true; }
	document.addEventListener( 'pointerdown', function ( e ) { if ( ! box.contains( e.target ) ) { close(); } } );
	document.addEventListener( 'keydown', function ( e ) { if ( e.key === 'Escape' ) { close(); } } );
	audio.addEventListener( 'ended', function () { load( cur + 1 ); play(); } );

	mark();
	var saved = null;
	try { saved = window.localStorage.getItem( 'p5-music' ); } catch ( e ) {}
	if ( saved === '1' ) {
		var once = function ( e ) {
			if ( box.contains( e.target ) ) { document.removeEventListener( 'pointerdown', once ); return; }
			document.removeEventListener( 'pointerdown', once );
			if ( audio.paused ) { play(); }
		};
		document.addEventListener( 'pointerdown', once );
	}
} )();

/* ---------- Sons d'interface (générés, aucun fichier audio) ---------- */
( function () {
	'use strict';
	var KEY = 'p5-sfx';
	var ctx = null;
	var on = true;
	try { on = window.localStorage.getItem( KEY ) !== 'off'; } catch ( e ) {}

	function ac() {
		if ( ! on ) { return null; }
		if ( ! ctx ) {
			var C = window.AudioContext || window.webkitAudioContext;
			if ( ! C ) { return null; }
			ctx = new C();
		}
		if ( ctx.state === 'suspended' ) { ctx.resume(); }
		return ctx;
	}
	function tone( f1, f2, dur, type, vol, delay ) {
		var c = ac();
		if ( ! c ) { return; }
		var t = c.currentTime + ( delay || 0 );
		var o = c.createOscillator();
		var g = c.createGain();
		o.type = type;
		o.frequency.setValueAtTime( f1, t );
		o.frequency.exponentialRampToValueAtTime( f2, t + dur );
		g.gain.setValueAtTime( 0.0001, t );
		g.gain.exponentialRampToValueAtTime( vol, t + 0.008 );
		g.gain.exponentialRampToValueAtTime( 0.0001, t + dur );
		o.connect( g ); g.connect( c.destination );
		o.start( t ); o.stop( t + dur + 0.02 );
	}
	function whoosh() {
		var c = ac();
		if ( ! c ) { return; }
		var len = Math.floor( c.sampleRate * 0.6 );
		var buf = c.createBuffer( 1, len, c.sampleRate );
		var d = buf.getChannelData( 0 );
		for ( var i = 0; i < len; i++ ) { d[ i ] = Math.random() * 2 - 1; }
		var s = c.createBufferSource();
		s.buffer = buf;
		var f = c.createBiquadFilter();
		f.type = 'bandpass'; f.Q.value = 1.2;
		var t = c.currentTime;
		f.frequency.setValueAtTime( 300, t );
		f.frequency.exponentialRampToValueAtTime( 3600, t + 0.45 );
		var g = c.createGain();
		g.gain.setValueAtTime( 0.0001, t );
		g.gain.exponentialRampToValueAtTime( 0.12, t + 0.12 );
		g.gain.exponentialRampToValueAtTime( 0.0001, t + 0.55 );
		s.connect( f ); f.connect( g ); g.connect( c.destination );
		s.start( t );
	}
	var S = {
		tick: function () { tone( 1100, 1500, 0.05, 'square', 0.03 ); },
		ok: function () { tone( 620, 930, 0.1, 'triangle', 0.09 ); tone( 1240, 1860, 0.16, 'triangle', 0.07, 0.07 ); },
		back: function () { tone( 520, 260, 0.16, 'triangle', 0.09 ); },
		open: function () { S.ok(); whoosh(); }
	};
	window.p5sfx = S;

	var lastEl = null;
	document.addEventListener( 'mouseover', function ( e ) {
		var el = e.target.closest ? e.target.closest( '.p5-menu__item, .p5-sm' ) : null;
		if ( el && el !== lastEl ) { S.tick(); }
		lastEl = el;
	} );
	document.addEventListener( 'click', function ( e ) {
		var t = e.target.closest ? e.target.closest( '.p5-menu__item, .p5-sm, .p5-world__close, .p5-music__btn, .p5-music__list button' ) : null;
		if ( ! t ) { return; }
		if ( t.classList.contains( 'p5-menu__item' ) ) { S.open(); }
		else if ( t.classList.contains( 'p5-world__close' ) ) { S.back(); whoosh(); }
		else { S.ok(); }
	} );
	document.addEventListener( 'keydown', function ( e ) {
		if ( e.key === 'Escape' ) { S.back(); }
		else if ( e.key.indexOf( 'Arrow' ) === 0 ) { S.tick(); }
		else if ( e.key === 'Enter' && document.activeElement && document.activeElement.classList.contains( 'p5-menu__item' ) ) { /* géré au clic */ }
	} );

	/* bouton on/off */
	var box = document.getElementById( 'p5-music' );
	if ( ! box && document.querySelector( '.p5-stage' ) ) {
		box = document.createElement( 'div' );
		box.className = 'p5-music';
		document.body.appendChild( box );
	}
	if ( box ) {
		var b = document.createElement( 'button' );
		b.type = 'button'; b.className = 'p5-music__more p5-sfx';
		function paint() { b.textContent = on ? 'Son ✓' : 'Son ✕'; b.setAttribute( 'aria-pressed', on ? 'true' : 'false' ); b.title = 'Sons du menu'; }
		paint();
		b.addEventListener( 'click', function ( e ) {
			e.stopPropagation();
			on = ! on;
			try { window.localStorage.setItem( KEY, on ? 'on' : 'off' ); } catch ( er ) {}
			paint();
			if ( on ) { S.ok(); }
		} );
		box.appendChild( b );
	}
}() );

/* ---------- Effets : date, parallaxe, pause quand l'onglet est masqué ---------- */
( function () {
	'use strict';
	var cal = document.getElementById( 'p5-cal' );
	if ( cal ) {
		var d = new Date();
		var wd = [ 'DIM', 'LUN', 'MAR', 'MER', 'JEU', 'VEN', 'SAM' ][ d.getDay() ];
		cal.querySelector( '.p5-cal__m' ).textContent = d.getMonth() + 1;
		cal.querySelector( '.p5-cal__d' ).textContent = d.getDate();
		cal.querySelector( '.p5-cal__w' ).textContent = wd;
	}
	var stage = document.querySelector( '.p5-stage' );
	var fine = window.matchMedia && window.matchMedia( '(pointer: fine)' ).matches;
	var reduce = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
	if ( stage && fine && ! reduce ) {
		var raf = 0, nx = 0, ny = 0;
		window.addEventListener( 'pointermove', function ( e ) {
			nx = e.clientX / window.innerWidth - 0.5;
			ny = e.clientY / window.innerHeight - 0.5;
			if ( ! raf ) {
				raf = window.requestAnimationFrame( function () {
					raf = 0;
					stage.style.setProperty( '--px', nx.toFixed( 3 ) );
					stage.style.setProperty( '--py', ny.toFixed( 3 ) );
				} );
			}
		}, { passive: true } );
	}
	document.addEventListener( 'visibilitychange', function () {
		document.documentElement.classList.toggle( 'is-paused', document.hidden );
	} );
}() );

/* =====================================================================
   v4 — mouvement : pulsation au clic, déploiement, élastique, mise au point
   ===================================================================== */
( function () {
	var reduce = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;

	/* -- Le bouton Retour devient le dernier bouton du menu du monde. -- */
	Array.prototype.forEach.call( document.querySelectorAll( '.p5-world' ), function ( w ) {
		var nav = w.querySelector( '.p5-submenu' );
		var btn = w.querySelector( '.p5-world__close' );
		if ( nav && btn ) {
			btn.innerHTML = '<span>' + btn.textContent.trim() + '</span>';
			nav.appendChild( btn );
		}
	} );

	/* -- Pulsation au point cliqué : confirme l'action. -- */
	function pulse( x, y ) {
		if ( reduce ) { return; }
		var p = document.createElement( 'span' );
		p.className = 'p5-pulse';
		p.style.left = x + 'px';
		p.style.top = y + 'px';
		for ( var i = 0; i < 6; i++ ) { p.appendChild( document.createElement( 'i' ) ); }
		document.body.appendChild( p );
		window.setTimeout( function () { p.remove(); }, 460 );
	}
	document.addEventListener( 'pointerdown', function ( e ) {
		if ( e.pointerType === 'mouse' && e.button !== 0 ) { return; }
		var t = e.target.closest ? e.target.closest( '.p5-menu__item, .p5-sm, .p5-btn, .p5-world__close, .p5-cv, .p5-music__btn' ) : null;
		if ( t ) { pulse( e.clientX, e.clientY ); }
	}, { passive: true } );

	/* -- Le panneau se déploie depuis l'onglet choisi. -- */
	document.addEventListener( 'click', function ( e ) {
		var b = e.target.closest ? e.target.closest( '.p5-sm' ) : null;
		if ( ! b ) { return; }
		var w = b.closest( '.p5-world' );
		var box = w && w.querySelector( '.p5-stagebox' );
		if ( ! box ) { return; }
		w.classList.add( 'is-reading' );
		if ( reduce ) { return; }
		var rb = b.getBoundingClientRect();
		var rx = box.getBoundingClientRect();
		var oy = Math.max( 0, Math.min( 100, ( rb.top + rb.height / 2 - rx.top ) / rx.height * 100 ) );
		box.style.setProperty( '--oy', oy.toFixed( 1 ) + '%' );
		box.classList.remove( 'is-swap' );
		void box.offsetWidth;
		box.classList.add( 'is-swap' );
		window.setTimeout( function () { box.classList.remove( 'is-swap' ); }, 260 );
	} );
	document.addEventListener( 'keydown', function ( e ) {
		if ( e.key === 'Escape' ) {
			Array.prototype.forEach.call( document.querySelectorAll( '.p5-world.is-reading' ), function ( w ) { w.classList.remove( 'is-reading' ); } );
		}
	} );

	/* -- Élastique quand la liste est au bout. -- */
	if ( ! reduce ) {
		var timer = null;
		document.addEventListener( 'wheel', function ( e ) {
			var el = e.target.closest ? e.target.closest( '.p5-stagebox, .p5-submenu' ) : null;
			if ( ! el ) { return; }
			var top = el.scrollTop <= 0;
			var bottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
			if ( ( e.deltaY < 0 && ! top ) || ( e.deltaY > 0 && ! bottom ) ) { return; }
			var cur = parseFloat( el.dataset.band || 0 );
			var next = Math.max( -26, Math.min( 26, cur - e.deltaY * .14 ) );
			el.dataset.band = next;
			el.classList.add( 'p5-rubber' );
			el.style.transform = 'translateY(' + next.toFixed( 1 ) + 'px)';
			window.clearTimeout( timer );
			timer = window.setTimeout( function () {
				el.dataset.band = 0;
				el.style.transform = '';
			}, 110 );
		}, { passive: true } );
	}
}() );

/* =====================================================================
   v5 — écran titre : le menu n'apparaît qu'après une action
   ===================================================================== */
( function () {
	var title = document.getElementById( 'p5-title' );
	if ( ! title ) { return; }
	var intro = document.querySelector( '.p5-intro' );
	if ( intro ) { intro.remove(); }
	var root = document.documentElement;
	root.classList.add( 'p5-titled' );
	var done = false;
	function start() {
		if ( done ) { return; }
		done = true;
		title.classList.add( 'is-gone' );
		root.classList.remove( 'p5-titled' );
		document.removeEventListener( 'keydown', start, true );
		window.setTimeout( function () {
			title.remove();
			var first = document.querySelector( '.p5-menu__item' );
			if ( first ) { first.focus(); }
		}, 560 );
	}
	title.addEventListener( 'click', start );
	document.addEventListener( 'keydown', start, true );
	var btn = document.getElementById( 'p5-start' );
	if ( btn ) { window.setTimeout( function () { btn.focus(); }, 120 ); }
}() );

/* =====================================================================
   v6 — anneau de focus : clavier seulement, jamais à la souris
   ===================================================================== */
( function () {
	var root = document.documentElement;
	function mouse() { root.classList.add( 'p5-mouse' ); }
	function keyboard( e ) {
		if ( e.metaKey || e.ctrlKey || e.altKey ) { return; }
		if ( e.key === 'Tab' || e.key === 'Escape' || e.key.indexOf( 'Arrow' ) === 0 ||
			e.key === 'Enter' || e.key === ' ' || e.key === 'Home' || e.key === 'End' ) {
			root.classList.remove( 'p5-mouse' );
		}
	}
	mouse();
	document.addEventListener( 'pointerdown', mouse, true );
	document.addEventListener( 'mousedown', mouse, true );
	document.addEventListener( 'touchstart', mouse, { capture: true, passive: true } );
	document.addEventListener( 'keydown', keyboard, true );
}() );
