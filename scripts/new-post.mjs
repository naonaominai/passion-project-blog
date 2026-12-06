// Usage: npm run new -- "My post title" [category] [phase]
import { writeFileSync, existsSync } from 'node:fs';
const [title = 'Untitled', category = 'reflection', phase] = process.argv.slice(2);
const date = new Date().toISOString().slice(0, 10);
const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const file = `src/content/posts/${date}-${slug}.md`;
if (existsSync(file)) { console.error('Already exists:', file); process.exit(1); }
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
