/**
 * Rhine Lab motion runtime.
 *
 * Every global listener / observer / rAF loop for page effects lives here, so it
 * can be torn down before Swup swaps <main> and rebuilt on the new page.
 * Components (orbit lens, ledger filter) never bind to window/document themselves;
 * they receive targeted CustomEvents from here instead, which keeps Swup visits leak-free.
 *
 *  - [data-sheen]          pointer-tracking specular sheen (--mx / --my / --sheen-o)
 *  - #read-progress        2px reading progress on the dock (--read, scaleX)
 *  - --parallax on :root   ambient light-field drift
 *  - #back-to-top-btn      shown after scrolling
 *  - [data-nav-link]       active route indicator in the persistent navbar
 *  - [data-scramble]       180ms monospace code decode (codes only, never CJK copy)
 *  - .rl-progress          grow to --p when scrolled into view
 *  - [data-focus-chip]     research focus ⇄ [data-orbit] highlight (rhine:focus)
 *  - [data-ledger-filter]  receives rhine:relayout on resize
 *  - html.rl-calibrate     first-visit calibration, removed once played
 */

type Cleanup = () => void;

let cleanups: Cleanup[] = [];
let mounted = false;

const prefersReducedMotion = () =>
	window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- specular sheen ---------- */
function bindSheen(signal: AbortSignal) {
	document.querySelectorAll<HTMLElement>("[data-sheen]").forEach((el) => {
		let frame = 0;
		let x = 0;
		let y = 0;
		el.addEventListener(
			"pointermove",
			(e) => {
				const rect = el.getBoundingClientRect();
				x = e.clientX - rect.left;
				y = e.clientY - rect.top;
				if (frame) return;
				frame = requestAnimationFrame(() => {
					frame = 0;
					el.style.setProperty("--mx", `${x}px`);
					el.style.setProperty("--my", `${y}px`);
					el.style.setProperty("--sheen-o", "1");
				});
			},
			{ signal, passive: true },
		);
		el.addEventListener(
			"pointerleave",
			() => {
				if (frame) cancelAnimationFrame(frame);
				frame = 0;
				el.style.setProperty("--sheen-o", "0");
			},
			{ signal, passive: true },
		);
		cleanups.push(() => frame && cancelAnimationFrame(frame));
	});
}

/* ---------- scroll telemetry: read progress, parallax, back-to-top ---------- */
function bindScroll(signal: AbortSignal) {
	const root = document.documentElement;
	const reduce = prefersReducedMotion();
	let frame = 0;

	const update = () => {
		frame = 0;
		const max = root.scrollHeight - window.innerHeight;
		const y = window.scrollY;
		const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
		document
			.getElementById("read-progress")
			?.style.setProperty("--read", ratio.toFixed(4));
		if (!reduce) root.style.setProperty("--parallax", (y * 0.06).toFixed(1));
		document
			.getElementById("back-to-top-btn")
			?.classList.toggle("is-shown", y > 480);
	};
	const onScroll = () => {
		if (!frame) frame = requestAnimationFrame(update);
	};

	window.addEventListener("scroll", onScroll, { signal, passive: true });
	window.addEventListener("resize", onScroll, { signal, passive: true });
	update();
	cleanups.push(() => frame && cancelAnimationFrame(frame));
}

/* ---------- active route in the persistent dock ---------- */
function markActiveNav() {
	const here = normalize(window.location.pathname);
	document.querySelectorAll<HTMLAnchorElement>("[data-nav-link]").forEach((a) => {
		const target = normalize(new URL(a.href, window.location.href).pathname);
		const active =
			target === "/" ? here === "/" || /^\/(\d+|type)\//.test(here) : here.startsWith(target);
		a.toggleAttribute("data-active", active);
		if (active) a.setAttribute("aria-current", "page");
		else a.removeAttribute("aria-current");
	});
}
const normalize = (p: string) => (p.endsWith("/") ? p : `${p}/`);

/* ---------- monospace code decode ---------- */
const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789";
const KEEP = /[\s/\-·:._×]/;

function scramble(el: HTMLElement) {
	const final = el.dataset.text ?? el.textContent ?? "";
	el.dataset.text = final;
	if (el.dataset.busy === "1") return;
	el.dataset.busy = "1";
	const start = performance.now();
	const duration = 180;
	const tick = (now: number) => {
		const t = Math.min(1, (now - start) / duration);
		const locked = Math.floor(t * final.length);
		let out = "";
		for (let i = 0; i < final.length; i++) {
			const ch = final[i];
			out +=
				i < locked || KEEP.test(ch)
					? ch
					: GLYPHS[(Math.random() * GLYPHS.length) | 0];
		}
		el.textContent = out;
		if (t < 1) requestAnimationFrame(tick);
		else {
			el.textContent = final;
			el.dataset.busy = "0";
		}
	};
	requestAnimationFrame(tick);
}

function bindScramble(signal: AbortSignal) {
	if (prefersReducedMotion()) return;
	const els = document.querySelectorAll<HTMLElement>("[data-scramble]");
	if (!els.length) return;
	const io = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				io.unobserve(entry.target);
				scramble(entry.target as HTMLElement);
			}
		},
		{ threshold: 0.6 },
	);
	els.forEach((el) => {
		io.observe(el);
		const host = el.closest<HTMLElement>("[data-scramble-host]") ?? el;
		host.addEventListener("pointerenter", () => scramble(el), { signal, passive: true });
	});
	cleanups.push(() => io.disconnect());
}

/* ---------- progress bars grow on reveal ---------- */
function bindProgress() {
	const bars = document.querySelectorAll<HTMLElement>(".rl-progress");
	if (!bars.length) return;
	if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
		bars.forEach((b) => b.classList.add("is-visible"));
		return;
	}
	const io = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				entry.target.classList.add("is-visible");
				io.unobserve(entry.target);
			}
		},
		{ threshold: 0.5 },
	);
	bars.forEach((b) => io.observe(b));
	cleanups.push(() => io.disconnect());
}

/* ---------- research focus ⇄ orbit lens ---------- */
function bindFocus(signal: AbortSignal) {
	const chips = document.querySelectorAll<HTMLButtonElement>("[data-focus-chip]");
	if (!chips.length) return;
	let pinned: string | null = null;

	const broadcast = (id: string | null) => {
		document.querySelectorAll<HTMLElement>("[data-orbit]").forEach((orbit) => {
			orbit.dispatchEvent(new CustomEvent("rhine:focus", { detail: { id } }));
		});
	};
	const sync = () =>
		chips.forEach((c) =>
			c.setAttribute("aria-pressed", String(c.dataset.focusChip === pinned)),
		);

	chips.forEach((chip) => {
		const id = chip.dataset.focusChip ?? null;
		chip.addEventListener("pointerenter", () => broadcast(id), { signal });
		chip.addEventListener("focus", () => broadcast(id), { signal });
		chip.addEventListener("pointerleave", () => broadcast(pinned), { signal });
		chip.addEventListener("blur", () => broadcast(pinned), { signal });
		chip.addEventListener(
			"click",
			() => {
				pinned = pinned === id ? null : id;
				sync();
				broadcast(pinned ?? id);
			},
			{ signal },
		);
	});
}

/* ---------- relayout signal for components that measure themselves ---------- */
function bindRelayout(signal: AbortSignal) {
	let frame = 0;
	window.addEventListener(
		"resize",
		() => {
			if (frame) return;
			frame = requestAnimationFrame(() => {
				frame = 0;
				document
					.querySelectorAll<HTMLElement>("[data-ledger-filter]")
					.forEach((el) => el.dispatchEvent(new CustomEvent("rhine:relayout")));
			});
		},
		{ signal, passive: true },
	);
	cleanups.push(() => frame && cancelAnimationFrame(frame));
}

/* ---------- first-visit calibration ---------- */
function settleCalibration() {
	const root = document.documentElement;
	if (!root.classList.contains("rl-calibrate")) return;
	const t = window.setTimeout(() => root.classList.remove("rl-calibrate"), 700);
	cleanups.push(() => {
		window.clearTimeout(t);
		root.classList.remove("rl-calibrate");
	});
}

/* ---------- lifecycle ---------- */
export function cleanupPageEffects() {
	for (const fn of cleanups) fn();
	cleanups = [];
}

export function initPageEffects() {
	cleanupPageEffects(); // idempotent: never double-bind
	const controller = new AbortController();
	cleanups.push(() => controller.abort());
	const { signal } = controller;

	bindSheen(signal);
	bindScroll(signal);
	markActiveNav();
	bindScramble(signal);
	bindProgress();
	bindFocus(signal);
	bindRelayout(signal);
	settleCalibration();
}

export function mountRhineMotion() {
	if (mounted) return;
	mounted = true;

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", initPageEffects, { once: true });
	} else {
		initPageEffects();
	}

	const hook = () => {
		window.swup.hooks.on("content:replace", cleanupPageEffects, { before: true });
		window.swup.hooks.on("page:view", initPageEffects);
	};
	if (window?.swup?.hooks) hook();
	else document.addEventListener("swup:enable", hook, { once: true });
}
