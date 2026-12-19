import { RecursiveStrategy } from './recursive.js';
import { NonRecursiveStrategy } from './non-recursive.js';

export class StrategyFactory {
  static get(entryData) {
    return (entryData[3] !== undefined)
      ? RecursiveStrategy
      : NonRecursiveStrategy;
  }
}
