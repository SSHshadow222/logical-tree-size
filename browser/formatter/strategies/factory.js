import { RecursiveStrategy } from './recursive.js';
import { NonRecursiveStrategy } from './non-recursive.js';

export class StrategyFactory {
  constructor(templates) {
    this.templates = templates;

    this.nonRecursiveStrategy = new NonRecursiveStrategy(this.templates[0]);
    this.recursiveStrategy = new RecursiveStrategy(this.templates[1]);
  }

  get(entryData) {
    return (entryData[3] === undefined)
      ? this.nonRecursiveStrategy
      : this.recursiveStrategy;
  }
}
