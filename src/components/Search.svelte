<script lang="ts">
import Icon from "@iconify/svelte";
import { url } from "@utils/url-utils.ts";
import { onMount, tick } from "svelte";
import type { SearchResult } from "@/global";

let { class: className = "" }: { class?: string } = $props();

let open = $state(false);
let keyword = $state("");
let results: SearchResult[] = $state([]);
let selected = $state(0);
let searching = $state(false);
let ready = $state(false);
let isMac = $state(true);
let input: HTMLInputElement | undefined = $state();

const devResults: SearchResult[] = [
	{
		url: url("/"),
		meta: { title: "搜索在开发模式下不可用" },
		excerpt: "Pagefind 索引只在 <mark>pnpm build</mark> 之后生成。",
	},
	{
		url: url("/"),
		meta: { title: "如需测试搜索" },
		excerpt: "请运行 <mark>pnpm build && pnpm preview</mark>。",
	},
];

async function openPanel() {
	open = true;
	await tick();
	input?.focus();
	input?.select();
}

function closePanel() {
	open = false;
}

// The dock uses backdrop-filter, which makes it the containing block for position:fixed
// descendants — so the overlay is moved to <body> to cover the whole viewport.
function portal(node: HTMLElement) {
	document.body.appendChild(node);
	return {
		destroy() {
			node.remove();
		},
	};
}

async function runSearch(q: string) {
	if (!q.trim()) {
		results = [];
		return;
	}
	if (!ready) return;
	searching = true;
	try {
		if (import.meta.env.DEV) {
			results = devResults;
		} else if (window.pagefind?.search) {
			const response = await window.pagefind.search(q);
			const data = await Promise.all(response.results.slice(0, 8).map((r) => r.data()));
			// ignore stale responses
			if (q === keyword) results = data;
		} else {
			results = [];
		}
		selected = 0;
	} catch (error) {
		console.error("Search error:", error);
		results = [];
	} finally {
		searching = false;
	}
}

$effect(() => {
	const q = keyword;
	if (ready) runSearch(q);
});

function go(href: string) {
	closePanel();
	if (window.swup) window.swup.navigate(href);
	else window.location.href = href;
}

function onInputKey(e: KeyboardEvent) {
	if (e.key === "ArrowDown") {
		e.preventDefault();
		selected = Math.min(selected + 1, results.length - 1);
	} else if (e.key === "ArrowUp") {
		e.preventDefault();
		selected = Math.max(selected - 1, 0);
	} else if (e.key === "Enter" && results[selected]) {
		e.preventDefault();
		go(results[selected].url);
	}
}

onMount(() => {
	isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

	const markReady = () => {
		ready = true;
	};
	if (import.meta.env.DEV) {
		markReady();
	} else if (window.pagefind) {
		markReady();
	} else {
		document.addEventListener("pagefindready", markReady, { once: true });
		document.addEventListener("pagefindloaderror", markReady, { once: true });
		setTimeout(markReady, 2000);
	}

	// ⌘K / Ctrl+K toggles, Esc closes. The navbar persists across Swup visits, so this binds once.
	const onKey = (e: KeyboardEvent) => {
		if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
			e.preventDefault();
			open ? closePanel() : openPanel();
		} else if (e.key === "Escape" && open) {
			closePanel();
		}
	};
	window.addEventListener("keydown", onKey);
	return () => window.removeEventListener("keydown", onKey);
});
</script>

<button type="button" onclick={openPanel} aria-label="搜索（⌘K）" aria-haspopup="dialog" aria-expanded={open}
        class={`tap-sq group inline-flex items-center gap-2 h-10 min-w-10 justify-center lg:justify-start lg:w-44 lg:px-3 rounded-lg
                text-[var(--ink-secondary)] hover:text-[var(--ink)] lg:bg-[var(--glass-bg)] lg:border lg:border-[var(--glass-border-outer)]
                hover:bg-[var(--accent-soft)] transition-colors ${className}`}>
    <Icon icon="material-symbols:search-rounded" class="text-[1.2rem] shrink-0"></Icon>
    <span class="hidden lg:inline text-sm">搜索</span>
    <kbd class="hidden lg:inline ml-auto font-mono text-[0.625rem] px-1.5 py-0.5 rounded border border-[var(--rule-strong)] text-[var(--ink-muted)]">{isMac ? "⌘" : "Ctrl"} K</kbd>
</button>

{#if open}
    <div use:portal class="fixed inset-0 z-[60] flex justify-center items-start px-3 pt-20 md:pt-28 bg-[rgba(13,16,21,0.18)] dark:bg-[rgba(0,0,0,0.42)]"
         role="presentation" onclick={(e) => { if (e.target === e.currentTarget) closePanel(); }}>
        <div class="liquid-glass search-panel w-full max-w-xl rounded-2xl p-2" role="dialog" aria-modal="true" aria-label="站内搜索">
            <div class="flex items-center gap-2 h-12 px-3 rounded-xl bg-[var(--surface-card-solid)] border border-[var(--rule)]">
                <Icon icon="material-symbols:search-rounded" class="text-[1.25rem] text-[var(--ink-muted)] shrink-0"></Icon>
                <input bind:this={input} bind:value={keyword} onkeydown={onInputKey}
                       placeholder="搜索文章、项目、论文笔记…" aria-label="搜索关键词" autocomplete="off" spellcheck="false"
                       class="flex-1 min-w-0 h-full bg-transparent outline-none text-[0.95rem] text-[var(--ink)] placeholder:text-[var(--ink-muted)]">
                <span class="font-mono text-[0.625rem] text-[var(--ink-muted)] border border-[var(--rule-strong)] rounded px-1.5 py-0.5">ESC</span>
            </div>

            {#if keyword && results.length === 0 && !searching}
                <p class="px-3 py-6 text-sm text-center text-[var(--ink-secondary)]">没有找到与「{keyword}」相关的内容</p>
            {/if}

            {#if results.length > 0}
                <ul class="mt-2 max-h-[60vh] overflow-y-auto rounded-xl bg-[var(--surface-card-solid)] border border-[var(--rule)] divide-y divide-[var(--rule)]" role="listbox" aria-label="搜索结果">
                    {#each results as item, i}
                        <li role="option" aria-selected={i === selected}>
                            <a href={item.url} onclick={(e) => { e.preventDefault(); go(item.url); }} onmouseenter={() => (selected = i)}
                               class="block px-4 py-3 transition-colors {i === selected ? 'bg-[var(--accent-soft)]' : ''}">
                                <div class="flex items-center gap-2 font-semibold text-[var(--ink)]">
                                    <span class="font-mono text-[0.625rem] text-[var(--ink-muted)]">{String(i + 1).padStart(2, "0")}</span>
                                    {item.meta.title}
                                </div>
                                <div class="mt-1 text-sm text-[var(--ink-secondary)] line-clamp-2">{@html item.excerpt}</div>
                            </a>
                        </li>
                    {/each}
                </ul>
            {/if}

            <div class="flex items-center justify-between px-2 pt-2 font-mono text-[0.625rem] text-[var(--ink-muted)]">
                <span>↑↓ 选择 · ↵ 打开</span>
                <span>PAGEFIND // INDEX</span>
            </div>
        </div>
    </div>
{/if}
