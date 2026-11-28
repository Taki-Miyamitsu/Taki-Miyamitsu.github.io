export type EntryType = "article" | "project" | "paper" | "essay";

export const ENTRY_TYPES: Record<
	EntryType,
	{ label: string; mark: string; color: string }
> = {
	article: { label: "文章", mark: "▲", color: "var(--accent)" },
	project: { label: "项目", mark: "◆", color: "var(--seal)" },
	paper: { label: "文献", mark: "§", color: "var(--ink)" },
	essay: { label: "随笔", mark: "○", color: "var(--ink-muted)" },
};

export const ENTRY_TYPE_ORDER: EntryType[] = ["article", "project", "paper", "essay"];
