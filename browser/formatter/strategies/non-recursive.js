import Mustache from 'mustache';

import { ByteFormatter } from '../../../shared/formatters/byte.js';

export class NonRecursiveStrategy {
  constructor(template) {
    this.template = template;
  }

  format(entryData) {
    const [type, path, size] = entryData;
    const name = path.replace(/^.*\//, '');

    return Mustache.render(
      this.template,
      { type, name, size: ByteFormatter.format(size) }
    );
  }
}
