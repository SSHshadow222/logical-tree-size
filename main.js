import { LogicalSizeScanner } from './scanners/logical-size.js';
import { LinuxStrategyFactory } from './scanners/strategies/linux/index.js';
import { LogicalSizeHtmlFormatter } from './formatters/logical-size/html/formatter.js';

const path = process.argv[2];

const scanner = new LogicalSizeScanner(LinuxStrategyFactory);
const formatter = LogicalSizeHtmlFormatter;
const result = scanner.scan(path, { recursive: true });

console.log(`<style>* { font-family: monospace; background-color: black; color: white; margin: 0; padding: 0 } details details, p, strong, u { margin-left: 32px } strong { display: inline-block; margin-top: 8px }</style>`);
console.log(formatter.format(result));
