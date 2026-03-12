/**
 * PriceDisplay.ts — Concrete Observer: Live Price Dashboard
 *
 * Simulates a real-time ticker display that logs every price
 * update it receives from the StockMarket subject.
 */

import { EventObserver } from "./EventObserver";

// Concrete Observer — Live Dashboard
export class PriceDisplay implements EventObserver {
  private readonly displayName: string;

  constructor(displayName: string) {
    this.displayName = displayName;
  }

  /** The Observer callback — logs the updated stock price. */
  update(stockSymbol: string, price: number): void {
    console.log(
      `  [${this.displayName}] ${stockSymbol}: $${price.toFixed(2)}`
    );
  }
}
