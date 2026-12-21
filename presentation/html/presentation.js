import Mustache from 'mustache';

import { writeFileSync } from 'fs';
import { execSync } from 'child_process';

export class HtmlPresentation {
  constructor(template, css) {
    this.template = template;
    this.css = css;
  }

  display(scanData, bundle) {
    const data = JSON.stringify(scanData);

    const html = Mustache.render(this.template, {
      css: this.css,
      bundle,
      data
    });

    writeFileSync('report.html', html);
    execSync('open report.html');
  }
}
