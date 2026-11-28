<script lang="ts">
import { getPostUrlBySlug } from "../utils/url-utils";

type ArchivePost = {
	slug: string;
	data: { title: string; tags: string[]; category?: string | null; published: Date; type?: string; code?: string };
};

let { sortedPosts = [] }: { sortedPosts?: ArchivePost[] } = $props();

const BADGE: Record<string, string> = { project: "PROJ", paper: "PAPER", article: "NOTE", essay: "ESSAY" };

// ?tag= / ?category= / ?uncategorized filters (links from chips and the index rail)
const params = new URLSearchParams(window.location.search);
const tags = params.getAll("tag");
const categories = params.getAll("category");
const uncategorized = params.has("uncategorized");

const filtered = $derived(
	sortedPosts.filter((p) => {
		if (tags.length && !p.data.tags?.some((t) => tags.includes(t))) return false;
		if (categories.length && !(p.data.category && categories.includes(p.data.category))) return false;
		if (uncategorized && p.data.category) return false;
		return true;
	}),
);

const groups = $derived.by(() => {
	const map = new Map<number, ArchivePost[]>();
	for (const p of filtered) {
		const y = new Date(p.data.published).getUTCFullYear();
		if (!map.has(y)) map.set(y, []);
		map.get(y)?.push(p);
	}
	return [...map.entries()].sort((a, b) => b[0] - a[0]).map(([year, posts]) => ({ year, posts }));
});

const filterLabel = [...tags.map((t) => `#${t}`), ...categories, ...(uncategorized ? ["未分类"] : [])].join(" · ");
const mmdd = (d: Date) => {
	const x = new Date(d);
	return `${String(x.getUTCMonth() + 1).padStart(2, "0")}.${String(x.getUTCDate()).padStart(2, "0")}`;
};
</script>

{#if filterLabel}
    <p class="flex flex-wrap items-center gap-2 py-2 text-sm text-[var(--ink-secondary)]">
        <span class="rl-code">FILTER</span>
        <span class="font-semibold text-[var(--ink)]">{filterLabel}</span>
        <a href="/archive/" class="ml-auto inline-flex items-center h-9 px-2 font-mono text-xs hover:text-[var(--accent-text)]">CLEAR ×</a>
    </p>
{/if}

{#each groups as group}
    <div class="mt-4">
        <div class="flex items-baseline gap-3 pb-1.5 border-b border-[var(--rule-strong)]">
            <span class="font-display text-2xl font-bold text-[var(--ink)] tabular-nums">{group.year}</span>
            <span class="rl-code">{String(group.posts.length).padStart(2, "0")} ENTRIES</span>
        </div>
        <ol>
            {#each group.posts as post}
                <li>
                    <a href={getPostUrlBySlug(post.slug)}
                       class="group grid grid-cols-[3.5rem_4rem_minmax(0,1fr)] md:grid-cols-[3.5rem_4.5rem_minmax(0,1fr)_auto] items-center gap-3 min-h-11 py-2 border-b border-[var(--rule)] hover:bg-[var(--accent-soft)] transition-colors">
                        <span class="font-mono text-xs text-[var(--ink-muted)] tabular-nums">{mmdd(post.data.published)}</span>
                        <span class="rl-badge rl-badge--{post.data.type ?? 'article'} justify-self-start">{BADGE[post.data.type ?? "article"]}</span>
                        <span class="truncate font-medium text-[var(--ink)] group-hover:text-[var(--accent-text)] transition-colors">{post.data.title}</span>
                        <span class="hidden md:block font-mono text-[0.6875rem] text-[var(--ink-muted)] pr-2">{post.data.code ?? ""}</span>
                    </a>
                </li>
            {/each}
        </ol>
    </div>
{:else}
    <p class="py-10 text-center text-sm text-[var(--ink-secondary)]">没有符合条件的条目。</p>
{/each}
