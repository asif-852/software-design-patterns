/**
 * PriceAlert.ts — Concrete Observer: Threshold Alert System
 *
 * Monitors stock prices and fires a warning when a price
 * crosses above the configured high threshold or below the
 * configured low threshold.
 */

import { EventObserver } from "./EventObserver";

// Concrete Observer — Threshold Alert
export class PriceAlert implements EventObserver {
  private readonly alertName: string;
  private readonly highThreshold: number;
  private readonly lowThreshold: number;

  constructor(alertName: string, highThreshold: number, lowThreshold: number) {
    this.alertName = alertName;
    this.highThreshold = highThreshold;
    this.lowThreshold = lowThreshold;
  }

  /** The Observer callback — checks price against thresholds. */
  update(stockSymbol: string, price: number): void {
    if (price >= this.highThreshold) {
      console.log(
        `  ⚠ [${this.alertName}] HIGH ALERT: ${stockSymbol} reached $${price.toFixed(2)} (threshold: $${this.highThreshold.toFixed(2)})`
      );
    } else if (price <= this.lowThreshold) {
      console.log(
        `  ⚠ [${this.alertName}] LOW ALERT: ${stockSymbol} dropped to $${price.toFixed(2)} (threshold: $${this.lowThreshold.toFixed(2)})`
      );
    }
  }
}
