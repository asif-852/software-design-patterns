"use strict";

/**
 * EventObserver.js — The Observer Interface
 *
 * Defines the contract that all concrete observers must follow.
 * Any class that wants to receive stock price notifications must
 * extend this class and override the update() method.
 */

class EventObserver {
  /**
   * Called by the Subject when a stock price changes.
   * @param {string} stockSymbol — the ticker symbol (e.g., "AAPL").
   * @param {number} price — the new price.
   */
  update(stockSymbol, price) {
    throw new Error("Subclasses must override update()");
  }
}

module.exports = EventObserver;
