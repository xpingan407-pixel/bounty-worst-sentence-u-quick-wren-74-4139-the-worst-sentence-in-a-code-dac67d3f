import { readdirSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';

const entry = 'Your variable is called `data2`, which tells me `data1` was the one that worked.';
const inputFiles = readdirSync('/input');
if (inputFiles.length > 0) readFileSync(`/input/${inputFiles[0]}`);
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry, 'utf8');
