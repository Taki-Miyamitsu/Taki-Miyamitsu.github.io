# 北白川 · Kitashirakawa // Lab

Personal academic homepage of 北白川 (Kitashirakawa), built on [Fuwari](https://github.com/saicaca/fuwari) (MIT) — Astro 5 · Tailwind · Svelte 5 · Swup · KaTeX · Pagefind — redesigned as *Rhine Lab × Liquid Glass × academic archive*.

## Write something

Add a Markdown file to `src/content/posts/`:

```yaml
---
title: 标题
published: 2026-12-01
description: 一句话摘要
type: article        # article | project | paper | essay
category: 学习札记
tags: [量化]
code: "REF-05"       # optional archive code shown in the ledger
venue: "arXiv:2601.00001"  # optional source badge (arXiv IDs become links)
# cluster: llm-equivalence # groups paper notes into the Selected Works topic card
# featured: true           # pin a project to homepage Selected Works
# progress: 60             # paper only: verification/reading progress bar
# repo: owner/name         # project only: GitHub link
# draft: true              # hidden on the live site
---
```

Push to `main` and GitHub Actions rebuilds the site.

## Edit the homepage

Dossier text, research focus chips, honors, the topic card and the toolkit live in `homeConfig` in `src/config.ts`. Avatar: `src/assets/images/avatar.webp`.

Design tokens: `src/styles/redesign.css` (palette, blueprint backdrop, cards, motion) and `src/styles/liquid-glass.css` (glass materials). Page effects and their Swup lifecycle: `src/utils/rhine-motion.ts`.

## Local preview

```bash
pnpm install
pnpm dev
```
