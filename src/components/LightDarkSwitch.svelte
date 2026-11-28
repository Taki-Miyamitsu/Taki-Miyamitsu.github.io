<script lang="ts">
import { AUTO_MODE, DARK_MODE, LIGHT_MODE } from "@constants/constants.ts";
import I18nKey from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import Icon from "@iconify/svelte";
import {
	applyThemeToDocument,
	getStoredTheme,
	setTheme,
} from "@utils/setting-utils.ts";
import { onMount } from "svelte";
import type { LIGHT_DARK_MODE } from "@/types/config.ts";

let { class: className = "" }: { class?: string } = $props();

const options: { mode: LIGHT_DARK_MODE; icon: string; label: string }[] = [
	{ mode: LIGHT_MODE, icon: "material-symbols:wb-sunny-outline-rounded", label: i18n(I18nKey.lightMode) },
	{ mode: DARK_MODE, icon: "material-symbols:dark-mode-outline-rounded", label: i18n(I18nKey.darkMode) },
	{ mode: AUTO_MODE, icon: "material-symbols:radio-button-partial-outline", label: i18n(I18nKey.systemMode) },
];

let mode: LIGHT_DARK_MODE = $state(AUTO_MODE);
let open = $state(false);
let root: HTMLDivElement | undefined = $state();

const current = $derived(options.find((o) => o.mode === mode) ?? options[2]);

function choose(newMode: LIGHT_DARK_MODE) {
	mode = newMode;
	setTheme(newMode);
	open = false;
}

onMount(() => {
	mode = getStoredTheme();
	const media = window.matchMedia("(prefers-color-scheme: dark)");
	const onScheme = () => applyThemeToDocument(mode);
	media.addEventListener("change", onScheme);

	// The navbar persists across Swup visits, so these bind exactly once.
	const onDocClick = (e: MouseEvent) => {
		if (open && root && e.target instanceof Node && !root.contains(e.target)) open = false;
	};
	const onKey = (e: KeyboardEvent) => {
		if (e.key === "Escape") open = false;
	};
	document.addEventListener("click", onDocClick);
	document.addEventListener("keydown", onKey);
	return () => {
		media.removeEventListener("change", onScheme);
		document.removeEventListener("click", onDocClick);
		document.removeEventListener("keydown", onKey);
	};
});
</script>

<div class={`relative ${className}`} bind:this={root}>
    <button type="button" aria-label={`主题：${current.label}`} aria-haspopup="menu" aria-expanded={open}
            onclick={() => (open = !open)}
            class="tap-sq inline-flex items-center justify-center w-10 h-10 rounded-lg text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--accent-soft)] transition-colors">
        <Icon icon={current.icon} class="text-[1.2rem]"></Icon>
    </button>

    <div role="menu" aria-label="主题" inert={!open}
         class="liquid-glass liquid-glass--menu float-panel absolute right-0 top-[calc(100%+0.6rem)] w-40 p-1.5 z-50"
         class:float-panel-closed={!open}>
        {#each options as o}
            <button type="button" role="menuitemradio" aria-checked={mode === o.mode} onclick={() => choose(o.mode)}
                    class="tap flex items-center gap-2.5 w-full h-10 px-2.5 rounded-lg text-sm transition-colors
                           {mode === o.mode ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] font-semibold' : 'text-[var(--ink)] hover:bg-[var(--surface-subtle)]'}">
                <Icon icon={o.icon} class="text-[1.1rem]"></Icon>
                {o.label}
                {#if mode === o.mode}<span class="ml-auto font-mono text-[0.625rem]">ON</span>{/if}
            </button>
        {/each}
    </div>
</div>
