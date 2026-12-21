import { Scanner } from './scanner/scanner.js';
import { LinuxStrategyFactory } from './scanner/strategies/linux/factory.js'
import { HtmlPresentation } from './presentation/html/presentation.js';
import { readFileSync } from 'fs';
import { join } from 'path';
import { buildSync } from 'esbuild';

const path = process.argv[2];

const scanner = new Scanner(LinuxStrategyFactory);

let start = Date.now();
const result = scanner.scan(path, { recursive: true });
let end = Date.now();
console.log(`Scanned in ${end - start}ms`);

function sort(nestArr) {
  if (!nestArr) return;

  nestArr.sort((a, b) => b[2] - a[2]);
  nestArr.forEach(arr => sort(arr[3]));
}

start = Date.now();
sort(result[3]);
end = Date.now();
console.log(`Sorted in ${end - start}ms`);

start = Date.now();
const css = readFileSync(join(import.meta.dirname, './browser/style.css'), 'utf-8');
const template = readFileSync(join(import.meta.dirname, './browser/templates/index.html'), 'utf-8')
const bundle = buildSync({
  entryPoints: ['browser/js/main.js'],
  bundle: true,
  format: 'esm',
  loader: { '.html': 'text' },
  write: false,
  outfile: 'bundle.mjs',
  minify: true
}).outputFiles[0].text;
const presentation = new HtmlPresentation(template, css);
presentation.display(result, bundle);
end = Date.now();
console.log(`Presented in ${end - start}ms`);
