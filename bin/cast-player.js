#!/usr/bin/env node

import { resolve, dirname, basename } from 'path';
import { readdirSync, statSync } from 'fs';
import { program } from 'commander';
import open from 'open';
import { createServer } from '../lib/server.js';

program
  .requiredOption('-i, --input <path>', 'path to a .cast file or directory containing .cast files')
  .option('-p, --port <number>', 'port to listen on', '3000')
  .parse();

const opts = program.opts();
const inputPath = resolve(opts.input);
const port = parseInt(opts.port, 10);

let castDir, defaultFile, files;

const stat = statSync(inputPath);
if (stat.isFile()) {
  castDir = dirname(inputPath);
  defaultFile = basename(inputPath);
  files = readdirSync(castDir).filter(f => f.endsWith('.cast')).sort();
} else if (stat.isDirectory()) {
  castDir = inputPath;
  files = readdirSync(castDir).filter(f => f.endsWith('.cast')).sort();
  if (files.length === 0) {
    console.error('No .cast files found in', castDir);
    process.exit(1);
  }
  defaultFile = files[0];
} else {
  console.error('Input must be a file or directory');
  process.exit(1);
}

const app = createServer({ castDir, defaultFile, files });

app.listen(port, () => {
  const url = `http://localhost:${port}`;
  console.log(`cast-player running at ${url}`);
  open(url);
});
