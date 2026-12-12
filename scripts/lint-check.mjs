import { readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';
import { transform } from 'esbuild';

const ROOTS = ['server.ts', 'server', 'src'];
const EXTS = new Set(['.ts', '.tsx', '.js', '.mjs']);

function collectFiles(entry) {
  const out = [];
  let st;
  try {
    st = statSync(entry);
  } catch {
    return out;
  }
  if (st.isFile()) {
    if (EXTS.has(extname(entry))) out.push(entry);
    return out;
  }
  for (const name of readdirSync(entry)) {
    const full = join(entry, name);
    const child = statSync(full);
    if (child.isDirectory()) {
      out.push(...collectFiles(full));
    } else if (EXTS.has(extname(full))) {
      out.push(full);
    }
  }
  return out;
}

const files = ROOTS.flatMap(collectFiles);
let errors = 0;

for (const file of files) {
  const source = readFileSync(file, 'utf8');
  const loader = file.endsWith('.ts') ? 'ts' : file.endsWith('.tsx') ? 'tsx' : 'js';
  try {
    await transform(source, { loader, sourcefile: file });
  } catch (err) {
    errors += 1;
    console.error(`Syntax/parse error in ${file}:`, err?.message || err);
  }
}

if (errors > 0) {
  console.error(`Lint failed with ${errors} error(s).`);
  process.exit(1);
}

console.log(`Lint passed (${files.length} source files checked).`);
