import { defineCollection, z } from "astro:content";

const postsCollection = defineCollection({
	schema: z.object({
		title: z.string(),
		published: z.date(),
		updated: z.date().optional(),
		draft: z.boolean().optional().default(false),
		description: z.string().optional().default(""),
		image: z.string().optional().default(""),
		tags: z.array(z.string()).optional().default([]),
		category: z.string().optional().nullable().default(""),
		lang: z.string().optional().default(""),
		/* Redesign: what kind of entry this is in the ledger feed */
		type: z.enum(["article", "project", "paper", "essay"]).optional().default("article"),
		/* paper: reading progress 0-100; project: GitHub repo "owner/name" */
		progress: z.number().min(0).max(100).optional(),
		repo: z.string().optional(),
		/* Rhine Lab dossier metadata */
		featured: z.boolean().optional().default(false), // pin to homepage "Selected Works"
		code: z.string().optional(), // archive code, e.g. "PRJ-01", "REF-01"
		venue: z.string().optional(), // source / key metric badge, e.g. "arXiv:2506.15961"
		cluster: z.string().optional(), // topic cluster id, e.g. "llm-equivalence"

		/* For internal use */
		prevTitle: z.string().default(""),
		prevSlug: z.string().default(""),
		nextTitle: z.string().default(""),
		nextSlug: z.string().default(""),
	}),
});
const specCollection = defineCollection({
	schema: z.object({}),
});
export const collections = {
	posts: postsCollection,
	spec: specCollection,
};
