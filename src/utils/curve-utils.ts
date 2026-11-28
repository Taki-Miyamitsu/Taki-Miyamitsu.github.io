// Deterministic line generators for the "river × price curve" visuals.
// Same input string → same curve, so every post gets its own stable cover.

function hashString(input: string): number {
	let h = 2166136261;
	for (let i = 0; i < input.length; i++) {
		h ^= input.charCodeAt(i);
		h = Math.imul(h, 16777619);
	}
	return h >>> 0;
}

function rng(seed: number) {
	let a = seed || 1;
	return () => {
		a = (a + 0x6d2b79f5) | 0;
		let t = Math.imul(a ^ (a >>> 15), 1 | a);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

function gauss(next: () => number): number {
	const u = Math.max(next(), 1e-9);
	const v = next();
	return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

const fmt = (pts: [number, number][]) =>
	`M${pts.map(([x, y]) => `${x},${y.toFixed(1)}`).join(" L")}`;

/** Contour-like flowing lines that bend around a "river" in the middle. */
export function riverPaths(width = 1440, height = 460, count = 8): string[] {
	const paths: string[] = [];
	const gap = height / count;
	for (let i = 0; i < count; i++) {
		const y0 = gap * 0.6 + i * gap;
		const ph = i * 0.7;
		const pts: [number, number][] = [];
		for (let x = -20; x <= width + 40; x += 40) {
			const bend = 70 * Math.exp(-(((x - width * 0.57) / 380) ** 2));
			const y =
				y0 +
				bend * Math.sin(0.9 + i * 0.1) +
				18 * Math.sin(x / 210 + ph) +
				7 * Math.sin(x / 77 + ph * 2.1);
			pts.push([x, y]);
		}
		paths.push(fmt(pts));
	}
	return paths;
}

/** A random-walk "price" line with a slight upward drift. Returns path + last point. */
export function priceWalk(
	seedText: string,
	width = 1180,
	height = 460,
	step = 12,
): { d: string; end: [number, number] } {
	const next = rng(hashString(seedText));
	let y = height * 0.72;
	const pts: [number, number][] = [];
	for (let x = 0; x <= width; x += step) {
		y += gauss(next) * 6.5 - 0.55;
		y = Math.max(height * 0.33, Math.min(height * 0.87, y));
		pts.push([x, y]);
	}
	return { d: fmt(pts), end: pts[pts.length - 1] };
}

/** Small sparkline for post covers, viewBox 0 0 200 124. */
export function sparkline(seedText: string): { line: string; area: string } {
	const next = rng(hashString(seedText));
	let y = 50 + next() * 30;
	const pts: [number, number][] = [];
	for (let x = 0; x <= 200; x += 8) {
		y += gauss(next) * 5 - 0.6;
		y = Math.max(14, Math.min(110, y));
		pts.push([x, y]);
	}
	const line = fmt(pts);
	return { line, area: `${line} L200,124 L0,124 Z` };
}
