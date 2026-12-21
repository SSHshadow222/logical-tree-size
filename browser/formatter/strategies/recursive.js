import Mustache from 'mustache';

import { ByteFormatter } from '../../../shared/formatters/byte.js';

export class RecursiveStrategy {
  constructor(template) {
    this.template = template;
  }

  format(entryData, formatter) {
    const [type, path, size] = entryData.slice(0, 3);
    let name = path.replace(/^.*\//, '');

    const formattedChildren = entryData[3].map(
      data => formatter.format(data)
    ).join('\n');

    return Mustache.render(
      this.template,
      {
        type,
        name,
        size: ByteFormatter.format(size),
        children: formattedChildren
      }
    );
  }
}
