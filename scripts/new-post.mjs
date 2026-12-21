// Usage: npm run new -- "My post title" [category] [phase]
import { writeFileSync, existsSync, mkdirSync } from 'node:fs';
const [title = 'Untitled', category = 'reflection', phase] = process.argv.slice(2);
const date = new Date().toISOString().slice(0, 10);
const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// Each post gets its own folder so images can live next to it
const dir = `src/content/posts/${date}-${slug}`;
const file = `${dir}/index.md`;
if (existsSync(file)) { console.error('Already exists:', file); process.exit(1); }
mkdirSync(dir, { recursive: true });
const autoPhase = phase ?? (date >= '2027-01-08' ? 'passion' : 'explore');
writeFileSync(file, `---
title: "${title}"
date: ${date}
phase: ${autoPhase}
category: ${category}
outcomes: []
tags: []
summary: ""
---

`);
console.log('Created', file);
