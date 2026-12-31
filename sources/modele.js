// Lit le modèle fait dans Blender : canaux codés par différences, compressés en gzip.
import * as THREE from 'three';

export async function charge(octets) {
	const b = new Uint8Array(await new Response(new Blob([octets]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
	const n = new DataView(b.buffer).getUint32(0, true), t = JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + n)));
	let p = 4 + n;
	const canal = (m, large, sortie, k = 0, pas = 1, f = 1) => {
		for (let i = 0, v = 0; i < m; i++) {
			const z = b[p + i] | (large ? b[p + m + i] << 8 : 0);
			v += (z >>> 1) ^ -(z & 1);
			sortie[i * pas + k] = (large ? (sortie instanceof Uint16Array ? v & 65535 : v << 16 >> 16) : (sortie instanceof Uint8Array ? v & 255 : v << 24 >> 24)) * f;
		}
		p += large ? m * 2 : m;
	};
	const formes = t.m.map((m) => {
		const g = new THREE.BufferGeometry(), pos = new Float32Array(m.v * 3), nor = new Int8Array(m.v * 4);
		for (let k = 0; k < 3; k++) canal(m.v, true, pos, k, 3, t.e / 32767);
		for (let k = 0; k < 3; k++) canal(m.v, false, nor, k, 4);
		g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
		g.setAttribute('normal', new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(nor, 4), 3, 0, true));
		if (m.c) {
			const c = new Uint8Array(m.v * 4).fill(255);
			for (let k = 0; k < 3; k++) canal(m.v, false, c, k, 4);
			g.setAttribute('color', new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(c, 4), 3, 0, true));
		}
		if (m.u) {
			const u = new Float32Array(m.v * 2);
			for (let k = 0; k < 2; k++) canal(m.v, true, u, k, 2, 1 / 1024);
			g.setAttribute('uv', new THREE.BufferAttribute(u, 2));
		}
		const i = new Uint16Array(m.i);
		canal(m.i, true, i);
		g.setIndex(new THREE.BufferAttribute(i, 1));
		return g;
	});
	return t.o.map(([nom, m, x, y, z]) => ({ nom, forme: formes[m], x, y, z }));
}
