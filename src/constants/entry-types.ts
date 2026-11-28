export type EntryType = "article" | "project" | "paper" | "essay";

/** label: Chinese tab name · badge: monospace type mark in the ledger */
export const ENTRY_TYPES: Record<EntryType, { label: string; badge: string }> = {
	article: { label: "文章", badge: "NOTE" },
	project: { label: "项目", badge: "PROJ" },
	paper: { label: "文献", badge: "PAPER" },
	essay: { label: "随笔", badge: "ESSAY" },
};

export const ENTRY_TYPE_ORDER: EntryType[] = ["project", "paper", "article", "essay"];
