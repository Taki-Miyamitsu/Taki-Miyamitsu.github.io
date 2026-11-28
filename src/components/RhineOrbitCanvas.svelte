<script lang="ts">
import { onMount } from "svelte";

type Focus = { id: string; code: string; label: string; desc: string };
let { focusAreas = [] }: { focusAreas?: Focus[] } = $props();

let root: HTMLDivElement | undefined = $state();
let active: string | null = $state(null);
let px = $state(0);
let py = $state(0);

const W = 400;
const H = 180;
const C = { x: 200, y: 92 };

// outer scale ring: 72 ticks, majors every 30° with azimuth labels
const ticks = Array.from({ length: 72 }, (_, i) => {
	const a = (i * 5 * Math.PI) / 180;
	const major = i % 6 === 0;
	const r1 = 150;
	const r2 = major ? 141 : 146;
	return {
		x1: C.x + r1 * Math.cos(a),
		y1: C.y + r1 * Math.sin(a),
		x2: C.x + r2 * Math.cos(a),
		y2: C.y + r2 * Math.sin(a),
		major,
	};
});
const azimuths = [0, 90, 180, 270].map((deg) => {
	const a = ((deg - 90) * Math.PI) / 180;
	return {
		deg: String(deg).padStart(3, "0"),
		x: C.x + 126 * Math.cos(a),
		y: C.y + 126 * Math.sin(a) + 3,
	};
});

// cluster anchors (where the link from the core lands)
const anchors: Record<string, { x: number; y: number }> = {
	verify: { x: 98, y: 96 },
	systems: { x: 300, y: 56 },
	quant: { x: 300, y: 130 },
};
const codeOf = (id: string) => focusAreas.find((f) => f.id === id)?.code ?? id.toUpperCase();
const stateOf = (id: string) => (active === null ? "idle" : active === id ? "on" : "dim");

// equivalence: implementation A vs reference B, with mapping edges
const rowA = [62, 90, 118, 146].map((x) => ({ x, y: 78 }));
const rowB = [62, 90, 118, 146].map((x) => ({ x, y: 114 }));

// attention: 4 keys × 3 heads dot matrix, one query attending
const matrix = Array.from({ length: 12 }, (_, i) => ({ x: 280 + (i % 4) * 14, y: 38 + Math.floor(i / 4) * 14 }));
const weights = [0.9, 0.35, 0.6, 0.2];

// stochastic drift: a calm random-walk-like curve over its mean
const drift =
	"M262,140 C272,128 278,138 288,131 S304,120 312,126 S328,116 338,110 S352,114 358,104";

onMount(() => {
	if (!root) return;
	const el = root;
	const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

	const onFocus = (e: Event) => {
		active = (e as CustomEvent<{ id: string | null }>).detail?.id ?? null;
	};
	el.addEventListener("rhine:focus", onFocus);

	// damped micro-parallax (4–6px) while the pointer is inside the lens
	let tx = 0;
	let ty = 0;
	let frame = 0;
	const step = () => {
		px += (tx - px) * 0.12;
		py += (ty - py) * 0.12;
		if (Math.abs(tx - px) > 0.05 || Math.abs(ty - py) > 0.05) {
			frame = requestAnimationFrame(step);
		} else {
			px = tx;
			py = ty;
			frame = 0;
		}
	};
	const kick = () => {
		if (!frame) frame = requestAnimationFrame(step);
	};
	const onMove = (e: PointerEvent) => {
		if (reduce) return;
		const r = el.getBoundingClientRect();
		tx = ((e.clientX - r.left) / r.width - 0.5) * 10;
		ty = ((e.clientY - r.top) / r.height - 0.5) * 8;
		kick();
	};
	const onLeave = () => {
		tx = 0;
		ty = 0;
		kick();
	};
	el.addEventListener("pointermove", onMove, { passive: true });
	el.addEventListener("pointerleave", onLeave, { passive: true });

	return () => {
		el.removeEventListener("rhine:focus", onFocus);
		el.removeEventListener("pointermove", onMove);
		el.removeEventListener("pointerleave", onLeave);
		if (frame) cancelAnimationFrame(frame);
	};
});
</script>

<div bind:this={root} data-orbit class="orbit relative w-full h-full" data-active={active ?? ""}>
    <svg viewBox={`0 0 ${W} ${H}`} class="w-full h-full block overflow-visible" role="img"
         aria-label="研究焦点星轨图：形式化验证、LLM 系统、量化建模三个节点簇">
        <!-- outer Rhine scale rings (slow constant rotation) -->
        <g class="orbit-ring">
            {#each ticks as t}
                <line x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2}
                      stroke="var(--rule-strong)" stroke-width={t.major ? 1 : 0.6}></line>
            {/each}
        </g>
        <circle cx={C.x} cy={C.y} r="150" fill="none" stroke="var(--rule)" stroke-width="0.8"></circle>
        <g class="orbit-ring orbit-ring--rev">
            <circle cx={C.x} cy={C.y} r="112" fill="none" stroke="var(--rule-strong)" stroke-width="0.7" stroke-dasharray="2 6"></circle>
        </g>
        <circle cx={C.x} cy={C.y} r="68" fill="none" stroke="var(--rule)" stroke-width="0.8"></circle>
        {#each azimuths as a}
            <text x={a.x} y={a.y} text-anchor="middle" class="orbit-label">{a.deg}</text>
        {/each}

        <!-- parallax layer: core + clusters -->
        <g style="transform: translate({px}px, {py}px)">
            <!-- core crosshair -->
            <g stroke="var(--ink-muted)" stroke-width="0.8">
                <line x1={C.x - 7} y1={C.y} x2={C.x + 7} y2={C.y}></line>
                <line x1={C.x} y1={C.y - 7} x2={C.x} y2={C.y + 7}></line>
            </g>
            <circle cx={C.x} cy={C.y} r="2.2" fill="var(--accent)"></circle>

            <!-- core → cluster links -->
            {#each Object.entries(anchors) as [id, p]}
                <path d={`M${C.x},${C.y} L${p.x},${p.y}`} pathLength="1"
                      class="orbit-draw orbit-link orbit-link--{stateOf(id)}"></path>
            {/each}

            <!-- FV · equivalence graph: implementation ⇄ reference -->
            <g class="cluster cluster--{stateOf('verify')}">
                <path d={`M${rowA[0].x},${rowA[0].y} L${rowA[3].x},${rowA[3].y}`} pathLength="1" class="orbit-draw c-stroke"></path>
                <path d={`M${rowB[0].x},${rowB[0].y} L${rowB[3].x},${rowB[3].y}`} pathLength="1" class="orbit-draw c-stroke"></path>
                {#each rowA as n, i}
                    <line x1={n.x} y1={n.y + 4} x2={rowB[i].x} y2={rowB[i].y - 4} class="c-map"></line>
                    <rect x={n.x - 3.5} y={n.y - 3.5} width="7" height="7" class="c-node"></rect>
                    <circle cx={rowB[i].x} cy={rowB[i].y} r="3.5" class="c-node"></circle>
                {/each}
                <text x="62" y="66" class="orbit-label">IMPL</text>
                <text x="62" y="134" class="orbit-label">REF</text>
                <text x="160" y="99" class="orbit-code">{codeOf("verify")} ≡</text>
            </g>

            <!-- LS · attention matrix -->
            <g class="cluster cluster--{stateOf('systems')}">
                {#each weights as w, k}
                    <path d={`M262,52 L${matrix[k].x},${matrix[k].y}`} pathLength="1" class="orbit-draw c-stroke" style="stroke-opacity: {0.25 + w * 0.75}"></path>
                {/each}
                <circle cx="262" cy="52" r="3.5" class="c-node c-node--q"></circle>
                {#each matrix as m, i}
                    <circle cx={m.x} cy={m.y} r={i < 4 ? 2.6 : 1.8} class="c-node"></circle>
                {/each}
                <text x="276" y="24" class="orbit-code">{codeOf("systems")} · ATTN</text>
            </g>

            <!-- QM · stochastic drift over its mean -->
            <g class="cluster cluster--{stateOf('quant')}">
                <line x1="262" y1="128" x2="358" y2="108" class="c-map"></line>
                <path d={drift} pathLength="1" class="orbit-draw c-stroke"></path>
                <circle cx="358" cy="104" r="3" class="c-node c-node--q"></circle>
                <text x="268" y="158" class="orbit-code">{codeOf("quant")} · dX=μdt+σdW</text>
            </g>
        </g>
    </svg>
</div>

<style>
.orbit :global(.orbit-label) {
    font-family: "JetBrains Mono Variable", ui-monospace, monospace;
    font-size: 7px;
    letter-spacing: 0.08em;
    fill: var(--ink-muted);
}
.orbit :global(.orbit-code) {
    font-family: "JetBrains Mono Variable", ui-monospace, monospace;
    font-size: 8px;
    letter-spacing: 0.06em;
    fill: var(--ink-secondary);
    transition: fill 240ms var(--ease-precision);
}
.orbit-link {
    fill: none;
    stroke: var(--rule-strong);
    stroke-width: 0.8;
    transition: stroke 240ms var(--ease-precision), opacity 240ms;
}
.orbit-link--on {
    stroke: var(--accent);
    stroke-width: 1.2;
}
.orbit-link--dim {
    opacity: 0.35;
}
.cluster {
    transition: opacity 240ms var(--ease-precision);
}
.cluster--dim {
    opacity: 0.32;
}
.c-stroke {
    fill: none;
    stroke: var(--ink-secondary);
    stroke-width: 1;
    transition: stroke 240ms var(--ease-precision);
}
.c-map {
    stroke: var(--accent-lab);
    stroke-width: 0.8;
    stroke-dasharray: 2 2;
}
.c-node {
    fill: var(--surface-card-solid);
    stroke: var(--ink-secondary);
    stroke-width: 1;
    transition: stroke 240ms var(--ease-precision), fill 240ms;
}
.c-node--q {
    fill: var(--ink-secondary);
}
.cluster--on .c-stroke,
.cluster--on .c-node {
    stroke: var(--accent);
}
.cluster--on .c-node--q {
    fill: var(--accent);
}
.cluster--on :global(.orbit-code) {
    fill: var(--accent-text);
}
</style>
