import { lstatSync } from 'fs';

export class LogicalSizeScanner {
  #errors = [];
  visited = new Set();

  constructor(strategyFactory) {
    this.strategyFactory = strategyFactory;
  }

  scan(path, { recursive = false } = {}) {
    try {
      const strategy = this.strategyFactory.create(path);

      const entryStats = lstatSync(path);
      const entryId = `${entryStats.dev}:${entryStats.ino}`;

      this.visited.add(entryId);

      return strategy.scan(path, this, { recursive });
    } catch (error) {
      this.#errors.push([path, error.code]);

      return null;
    }
  }

  resetErrors() {
    this.#errors.length = 0;
  }

  get errors() {
    return this.#errors;
  }
}
