#!/usr/bin/env node
// Kullanım: node src/cli.js <girdi.pgn> [-o slides.md]
import { readFileSync, writeFileSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parsePgn, PgnError } from './parse.js';
import { toSlides } from './slides.js';

export function compileFile(inPath) {
  return toSlides(parsePgn(readFileSync(inPath, 'utf8')), { source: basename(inPath) });
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const args = process.argv.slice(2);
  const oi = args.indexOf('-o');
  const outPath = oi >= 0 ? args[oi + 1] : null;
  const inPath = args.filter((a, i) => a !== '-o' && (oi < 0 || i !== oi + 1))[0];
  if (!inPath) {
    console.error('Kullanım: pgn2slidev <girdi.pgn> [-o slides.md]');
    process.exit(2);
  }
  try {
    const md = compileFile(inPath);
    if (outPath) writeFileSync(outPath, md);
    else process.stdout.write(md);
  } catch (err) {
    if (err instanceof PgnError) {
      console.error(`${basename(inPath)}: ${err.message}`);
      process.exit(1);
    }
    throw err;
  }
}
