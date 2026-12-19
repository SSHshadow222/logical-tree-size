import { StrategyFactory } from './strategies/index.js';

export class LogicalSizeHtmlFormatter {
  static format(entryData) {
    const strategy = StrategyFactory.get(entryData);

    return strategy.format(entryData, this);
  }
}
