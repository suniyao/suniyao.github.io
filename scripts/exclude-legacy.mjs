import { rm } from 'node:fs/promises';

// Next copies all of public/ into the static site, including archived drafts.
await rm(new URL('../out/posts/legacy/', import.meta.url), { recursive: true, force: true });
