/**
 * TradeBot.ts — Concrete Observer: Automated Trading Agent
 *
 * Executes automated buy/sell orders based on configured price
 * targets. Buys when the price drops below a target floor and
 * sells when it rises above a target ceiling.
 */

import { EventObserver } from "./EventObserver";

// Concrete Observer — Automated Trader
export class TradeBot implements EventObserver {
  private readonly botName: string;
  private readonly buyBelow: number;
  private readonly sellAbove: number;

  constructor(botName: string, buyBelow: number, sellAbove: number) {
    this.botName = botName;
    this.buyBelow = buyBelow;
    this.sellAbove = sellAbove;
  }

  /** The Observer callback — evaluates price against trading rules. */
  update(stockSymbol: string, price: number): void {
    if (price < this.buyBelow) {
      console.log(
        `  🤖 [${this.botName}] BUY order: ${stockSymbol} at $${price.toFixed(2)} (target below $${this.buyBelow.toFixed(2)})`
      );
    } else if (price > this.sellAbove) {
      console.log(
        `  🤖 [${this.botName}] SELL order: ${stockSymbol} at $${price.toFixed(2)} (target above $${this.sellAbove.toFixed(2)})`
      );
    }
  }
}
