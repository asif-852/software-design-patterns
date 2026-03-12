"use strict";

/**
 * TradeBot.js — Concrete Observer: Automated Trading Agent
 *
 * Executes automated buy/sell orders based on configured price
 * targets. Buys when the price drops below a target floor and
 * sells when it rises above a target ceiling.
 */

const EventObserver = require("./EventObserver");

class TradeBot extends EventObserver {
  /**
   * @param {string} botName — identifies this bot (e.g., "AlphaBot").
   * @param {number} buyBelow — price below which the bot issues a BUY order.
   * @param {number} sellAbove — price above which the bot issues a SELL order.
   */
  constructor(botName, buyBelow, sellAbove) {
    super();
    /** @type {string} */
    this.botName = botName;
    /** @type {number} */
    this.buyBelow = buyBelow;
    /** @type {number} */
    this.sellAbove = sellAbove;
  }

  /**
   * The Observer callback — evaluates price against trading rules.
   * @param {string} stockSymbol
   * @param {number} price
   */
  update(stockSymbol, price) {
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

module.exports = TradeBot;
