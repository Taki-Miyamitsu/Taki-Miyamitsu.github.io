<script lang="ts">
import { onMount, tick } from "svelte";

type Key = "all" | "project" | "paper" | "article" | "essay";
type Props = {
	counts: Record<string, number>;
	total: number;
	active?: Key;
	/** "filter": instant in-place filtering of #listId; "links": static /type/* routes */
	mode?: "filter" | "links";
	listId?: string;
	hrefs?: Record<string, string>;
};

let { counts, total, active = "all", mode = "filter", listId = "ledger-list", hrefs = {} }: Props = $props();

const items: { key: Key; label: string }[] = [
	{ key: "all", label: "全部" },
	{ key: "project", label: "项目" },
	{ key: "paper", label: "文献" },
	{ key: "article", label: "文章" },
	{ key: "essay", label: "随笔" },
];

let current: Key = $state(active);
let root: HTMLDivElement | undefined = $state();
let track: HTMLDivElement | undefined = $state();
let indicator: HTMLSpanElement | undefined = $state();
let last = { x: 0, w: 0 };

const countOf = (k: Key) => (k === "all" ? total : (counts[k] ?? 0));

/** FLIP the glass pill: snap to the new box, then animate the inverse transform away. */
function place(animate: boolean) {
	if (!track || !indicator) return;
	const btn = track.querySelector<HTMLElement>(`[data-key="${current}"]`);
	if (!btn) return;
	const x = btn.offsetLeft;
	const w = btn.offsetWidth;
	const el = indicator;
	const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

	el.style.width = `${w}px`;
	if (!animate || reduce || last.w === 0) {
		el.style.transition = "none";
		el.style.transform = `translateX(${x}px)`;
	} else {
		el.style.transition = "none";
		el.style.transform = `translateX(${last.x}px) scaleX(${last.w / w})`;
		void el.offsetWidth; // commit the inverted frame
		el.style.transition = "";
		el.style.transform = `translateX(${x}px)`;
	}
	el.style.opacity = "1";
	last = { x, w };
}

function applyFilter(key: Key) {
	const list = document.getElementById(listId);
	if (!list) return;
	const rows = list.querySelectorAll<HTMLElement>("[data-ledger-item]");
	let shown = 0;
	rows.forEach((row) => {
		const match = key === "all" || row.dataset.type === key;
		row.hidden = !match;
		row.classList.remove("is-entering");
		if (match) {
			row.style.setProperty("--i", String(shown++));
			void row.offsetWidth;
			row.classList.add("is-entering");
		}
	});
	const empty = list.parentElement?.querySelector<HTMLElement>("[data-ledger-empty]");
	if (empty) empty.hidden = shown > 0;
}

async function select(key: Key) {
	if (key === current) return;
	current = key;
	await tick();
	place(true);
	applyFilter(key);
}

onMount(() => {
	place(false);
	const el = root;
	const onRelayout = () => place(false);
	el?.addEventListener("rhine:relayout", onRelayout);
	// fonts can shift widths after first paint
	document.fonts?.ready.then(() => place(false));
	return () => el?.removeEventListener("rhine:relayout", onRelayout);
});
</script>

<div bind:this={root} data-ledger-filter class="max-w-full overflow-x-auto hide-scrollbar">
    <div bind:this={track} data-sheen class="liquid-glass-pill relative inline-flex items-center p-[3px] whitespace-nowrap"
         role={mode === "filter" ? "group" : "navigation"} aria-label="按类型筛选研究日志">
        <span bind:this={indicator} class="glass-indicator" style="opacity: 0" aria-hidden="true"></span>
        {#each items as item}
            {#if mode === "filter"}
                <button type="button" data-key={item.key} aria-pressed={current === item.key} onclick={() => select(item.key)}
                        class="tap relative z-[1] inline-flex items-center gap-1 h-10 px-3.5 rounded-full text-sm transition-colors
                               {current === item.key ? 'text-[var(--ink)] font-semibold' : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'}">
                    {item.label}
                    <span class="font-mono text-[0.6875rem] {current === item.key ? 'text-[var(--accent-text)]' : 'text-[var(--ink-muted)]'}">({countOf(item.key)})</span>
                </button>
            {:else}
                <a href={hrefs[item.key]} data-key={item.key} aria-current={current === item.key ? "page" : undefined}
                   class="tap relative z-[1] inline-flex items-center gap-1 h-10 px-3.5 rounded-full text-sm transition-colors
                          {current === item.key ? 'text-[var(--ink)] font-semibold' : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'}">
                    {item.label}
                    <span class="font-mono text-[0.6875rem] {current === item.key ? 'text-[var(--accent-text)]' : 'text-[var(--ink-muted)]'}">({countOf(item.key)})</span>
                </a>
            {/if}
        {/each}
    </div>
</div>
