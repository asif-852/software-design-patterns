"use strict";

/**
 * PriceDisplay.js — Concrete Observer: Live Price Dashboard
 *
 * Simulates a real-time ticker display that logs every price
 * update it receives from the StockMarket subject.
 */

const EventObserver = require("./EventObserver");

class PriceDisplay extends EventObserver {
  /**
   * @param {string} displayName — identifies this display (e.g., "Main Dashboard").
   */
  constructor(displayName) {
    super();
    /** @type {string} */
    this.displayName = displayName;
  }

  /**
   * The Observer callback — logs the updated stock price.
   * @param {string} stockSymbol
   * @param {number} price
   */
  update(stockSymbol, price) {
    console.log(
      `  [${this.displayName}] ${stockSymbol}: $${price.toFixed(2)}`
    );
  }
}

module.exports = PriceDisplay;
