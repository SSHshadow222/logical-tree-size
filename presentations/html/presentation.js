import Mustache from 'mustache';

import { join } from 'path';
import { execSync } from 'child_process';
import { readFileSync, writeFileSync } from 'fs';
import { LogicalSizeHtmlFormatter } from '../../formatters/html/logical-size.js';

export class HtmlPresentation {
  display(data) {
    const content = LogicalSizeHtmlFormatter.format(data);
    const css = readFileSync(join(import.meta.dirname, 'style.css'), 'utf-8');
    const template = readFileSync(join(import.meta.dirname, 'template.html'), 'utf-8');

    const html = Mustache.render(template, { content, css });

    writeFileSync('report.html', html);
    execSync('open report.html');
  }
}
