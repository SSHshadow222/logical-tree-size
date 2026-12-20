import { LogicalSizeScanner } from './scanners/logical-size.js';
import { LinuxStrategyFactory } from './scanners/strategies/linux/index.js';
import { HtmlPresentation } from './presentations/html/presentation.js';

const path = process.argv[2];

let start = Date.now();

const scanner = new LogicalSizeScanner(LinuxStrategyFactory);
const result = scanner.scan(path, { recursive: true });

console.log(`Scanned in ${Date.now() - start}ms`);

start = Date.now();

function sort(nestArr) {
  if (!nestArr) return;

  nestArr.sort((a, b) => b[2] - a[2]);
  nestArr.forEach(arr => sort(arr[3]));
}

sort(result[3]);

console.log(`Sorted in ${Date.now() - start}ms`);

start = Date.now();

const presentation = new HtmlPresentation();

presentation.display(result);

console.log(`Presented in ${Date.now() - start}ms`);
