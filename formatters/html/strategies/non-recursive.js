import Mustache from 'mustache';

import { ByteFormatter } from '../../../byte.js';
import { basename, join } from 'path';
import { readFileSync } from 'fs';

export class NonRecursiveStrategy {
  static #template = null;

  static format(entryData) {
    const [type, path, size] = entryData;
    const name = basename(path);

    return Mustache.render(
      this.template,
      { type, name, size: ByteFormatter.format(size) }
    );
  }

  static get template() {
    if (this.#template === null) {
      this.#template = readFileSync(
        join(import.meta.dirname, '../templates/non-recursive.html'),
        'utf-8'
      ).trimEnd();
    }

    return this.#template;
  }
}
