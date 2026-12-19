import Mustache from 'mustache';

import { ByteFormatter } from '../../../byte.js';
import { basename, join } from 'path';
import { readFileSync } from 'fs';

export class RecursiveStrategy {
  static #template = null;

  static format(entryData, formatter) {
    const [type, path, size] = entryData.slice(0, 3);
    let name = basename(path);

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

  static get template() {
    if (this.#template === null) {
      this.#template = readFileSync(
        join(import.meta.dirname, '../templates/recursive.html'),
        'utf-8'
      ).trimEnd();
    }

    return this.#template;
  }
}
