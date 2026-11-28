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
		hue: 155, // Default hue for the theme color, from 0 to 360. e.g. red: 0, teal: 200, cyan: 250, pink: 345
		fixed: false, // Hide the theme color picker for visitors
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

/* ---- Homepage redesign: hero, status ticker and toolkit ---- */
export const homeConfig = {
	romaji: "Kitashirakawa",
	handle: "Taki-Miyamitsu",
	seal: "研究手帖",
	kicker: "CS × FINANCIAL ENGINEERING · NANJING UNIVERSITY",
	headline: ["在计算与金融之间，", "寻找可解释的答案。"],
	intro:
		"南京大学计算机科学与技术系本科生，修读计算机科学与技术、金融工程双学位。关注算法、机器学习与金融建模，希望把模型转化为可靠、可复现的实现。",
	status: "推免准备中",
	// Scrolling ticker under the navbar. Edit freely; leave `text` empty to hide an item.
	ticker: [
		{ label: "STATUS", text: "推免准备中", accent: true },
		{ label: "READING", text: "大模型实现的等价性验证 · Emerge / TrainVerify / GraphGuard / Scalify" },
		{ label: "BUILDING", text: "" },
		{ label: "TEACHING", text: "《程序设计基础》2026 秋 助教" },
		{ label: "LEARNING", text: "随机过程 · 机器学习" },
		{ label: "LOC", text: "南京 · 32.06°N 118.78°E" },
	],
	// Sidebar "履历" card: honors and teaching, newest first
	record: [
		{ year: "2026", title: "ICM/MCM Meritorious Winner", note: "美国大学生数学建模竞赛", kind: "honor" },
		{ year: "2026 秋", title: "《程序设计基础》助教", note: "设计课程大作业框架 StardewLite", kind: "teaching", href: "/posts/stardewlite-framework/" },
		{ year: "2025", title: "APMCM 国际三等奖", note: "亚太地区大学生数学建模竞赛", kind: "honor" },
	],
	toolkit: ["C / C++", "Python", "PyTorch", "金融建模", "概率统计", "机器学习", "Codex"],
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
