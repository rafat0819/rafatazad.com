---
title: "Draft example (not published)"
date: 2026-12-03
summary: "Posts with draft: true are skipped at build time. Copy this file to start a new post."
tags: [template]
draft: true
---

## How posts work

- Each post is a Markdown file in `content/posts/`.
- The file name becomes the URL: `my-post.md` is published at `/blog/my-post/`.
- Required front matter: `title`, `date`, `summary`. Optional: `tags`, `draft`.
- Set `draft: true` to keep a post out of the build until it is ready.
