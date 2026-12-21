import { StrategyFactory } from './strategies/index.js';

export class Formatter {
  constructor(templates) {
    this.factory = new StrategyFactory(templates);
  }

  format(data) {
    const strategy = this.factory.get(data);

    return strategy.format(data, this);
  }
}
