"use strict";

/**
 * StockMarket.js — The Subject (Observable)
 *
 * Maintains a list of observers and notifies them whenever a
 * stock price changes. This is the core of the Observer pattern:
 * the subject knows nothing about its observers beyond the
 * update() interface.
 */

class StockMarket {
  constructor() {
    /** @type {EventObserver[]} — The list of subscribed observers */
    this.observers = [];

    /** @type {Map<string, number>} — Current prices keyed by stock symbol */
    this.prices = new Map();
  }

  /**
   * Subscribe an observer to receive price update notifications.
   * @param {EventObserver} observer
   */
  subscribe(observer) {
    this.observers.push(observer);
  }

  /**
   * Unsubscribe an observer so it no longer receives notifications.
   * @param {EventObserver} observer
   */
  unsubscribe(observer) {
    this.observers = this.observers.filter((obs) => obs !== observer);
  }

  /**
   * Notify all subscribed observers of a price change.
   * @param {string} stockSymbol
   * @param {number} price
   */
  notify(stockSymbol, price) {
    for (const observer of this.observers) {
      observer.update(stockSymbol, price);
    }
  }

  /**
   * Set a new price for a stock and broadcast the change.
   * @param {string} stockSymbol
   * @param {number} price
   */
  setPrice(stockSymbol, price) {
    this.prices.set(stockSymbol, price);
    this.notify(stockSymbol, price);
  }
}

module.exports = StockMarket;
