"use strict";

/**
 * PriceAlert.js — Concrete Observer: Threshold Alert System
 *
 * Monitors stock prices and fires a warning when a price
 * crosses above the configured high threshold or below the
 * configured low threshold.
 */

const EventObserver = require("./EventObserver");

class PriceAlert extends EventObserver {
  /**
   * @param {string} alertName — identifies this alert (e.g., "Portfolio Alert").
   * @param {number} highThreshold — price above which a HIGH warning fires.
   * @param {number} lowThreshold — price below which a LOW warning fires.
   */
  constructor(alertName, highThreshold, lowThreshold) {
    super();
    /** @type {string} */
    this.alertName = alertName;
    /** @type {number} */
    this.highThreshold = highThreshold;
    /** @type {number} */
    this.lowThreshold = lowThreshold;
  }

  /**
   * The Observer callback — checks price against thresholds.
   * @param {string} stockSymbol
   * @param {number} price
   */
  update(stockSymbol, price) {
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

module.exports = PriceAlert;
