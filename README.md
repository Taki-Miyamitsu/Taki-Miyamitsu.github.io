# 北白川 · 研究手帖

Personal homepage of 北白川 (Kitashirakawa), built on [Fuwari](https://github.com/saicaca/fuwari) (MIT) with a custom "flowing lines" redesign.

## Write something

Add a Markdown file to `src/content/posts/`:

```yaml
---
title: 标题
published: 2026-12-01
description: 一句话摘要
type: article   # article | project | paper | essay
category: 学习札记
tags: [量化]
# progress: 60          # paper only: reading progress bar
# repo: owner/name      # project only: GitHub link
# draft: true           # hidden on the live site
---
```

Push to `main` and GitHub Actions rebuilds the site.

## Edit the homepage

Hero text, status ticker and toolkit live in `homeConfig` in `src/config.ts`. Avatar: `src/assets/images/avatar.webp`.

## Local preview

```bash
pnpm install
pnpm dev
```
