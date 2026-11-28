import type {
	ExpressiveCodeConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "北白川",
	subtitle: "研究手帖",
	lang: "zh_CN", // Language code, e.g. 'en', 'zh_CN', 'ja', etc.
	themeColor: {
		hue: 230, // Only feeds Fuwari's code-block tokens; the site palette lives in src/styles/redesign.css
		fixed: true, // Hue picker removed: the Rhine Lab palette is fixed
	},
	banner: {
		enable: false,
		src: "assets/images/demo-banner.png", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
		position: "center", // Equivalent to object-position, only supports 'top', 'center', 'bottom'. 'center' by default
		credit: {
			enable: false, // Display the credit text of the banner image
			text: "", // Credit text to be displayed
			url: "", // (Optional) URL link to the original artwork or artist's page
		},
	},
	toc: {
		enable: true, // Display the table of contents on the right side of the post
		depth: 2, // Maximum heading depth to show in the table, from 1 to 3
	},
	favicon: [
		// Leave this array empty to use the default favicon
		// {
		//   src: '/favicon/icon.png',    // Path of the favicon, relative to the /public directory
		//   theme: 'light',              // (Optional) Either 'light' or 'dark', set only if you have different favicons for light and dark mode
		//   sizes: '32x32',              // (Optional) Size of the favicon, set only if you have favicons of different sizes
		// }
	],
};

export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		LinkPreset.Archive,
		LinkPreset.About,
		{
			name: "GitHub",
			url: "https://github.com/Taki-Miyamitsu", // Internal links should not include the base path, as it is automatically added
			external: true, // Show an external link icon and will open in a new tab
		},
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "assets/images/avatar.webp", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
	name: "北白川",
	bio: "计算机 × 金融工程 双学位。写代码，也写下问题如何被一步步解开。",
	links: [
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com/Taki-Miyamitsu",
		},
		{
			name: "RSS",
			icon: "fa6-solid:rss",
			url: "/rss.xml",
		},
	],
};

/* ---- Homepage (Rhine Lab dossier) ---- */
export type FocusArea = { id: string; code: string; label: string; desc: string };
export type RecordItem = {
	year: string;
	title: string;
	note: string;
	kind: "honor" | "teaching";
	href?: string;
};

export const homeConfig = {
	romaji: "Kitashirakawa",
	handle: "Taki-Miyamitsu",
	dossierCode: "NJU-CS×FE",
	status: "推免准备中",
	statusYear: "2026",
	identity: "南京大学 · 计算机科学与技术 × 金融工程 双学位",
	positioning:
		"聚焦大模型实现等价性验证、机器学习系统与金融量化建模，致力于将理论模型转化为可验证、可复现的可靠实现。",
	// Three research focuses: chips in the dossier, node clusters in the orbit lens
	focusAreas: [
		{ id: "verify", code: "FV", label: "Formal Verification", desc: "大模型等价性验证" },
		{ id: "systems", code: "LS", label: "LLM & Systems", desc: "PyTorch / C++ 工程" },
		{ id: "quant", code: "QM", label: "Quant & ML", desc: "随机过程 / 金融建模" },
	] satisfies FocusArea[],
	// Honors and teaching milestones, newest first (shown in the Telemetry Lens)
	record: [
		{ year: "2026", title: "ICM/MCM Meritorious Winner", note: "美赛 M 奖", kind: "honor" },
		{ year: "2026 秋", title: "《程序设计基础》助教", note: "StardewLite 教学框架", kind: "teaching", href: "/posts/stardewlite-framework/" },
		{ year: "2025", title: "APMCM 国际三等奖", note: "亚太地区大学生数学建模竞赛", kind: "honor" },
	] satisfies RecordItem[],
	// Third "Selected Works" card: aggregates the paper notes of one cluster
	featuredCluster: {
		code: "CLUSTER-01",
		cluster: "llm-equivalence",
		title: "大模型实现的等价性验证",
		desc: "精读专题：如何证明分布式 / 跨框架的大模型实现与参考模型计算等价。",
		tags: ["Formal Verification", "Distributed Training"],
	},
	// Skill matrix in the index rail, grouped by domain
	toolkit: [
		{ group: "Systems", items: ["C / C++", "Python", "Codex Workflow"] },
		{ group: "AI & ML", items: ["PyTorch", "Transformer", "机器学习"] },
		{ group: "Quant", items: ["随机过程", "概率统计", "金融建模"] },
	],
	cv: "", // e.g. "/cv.pdf" after putting the file in /public
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	// Note: Some styles (such as background color) are being overridden, see the astro.config.mjs file.
	// Please select a dark theme, as this blog theme currently only supports dark background color
	theme: "github-dark",
};
