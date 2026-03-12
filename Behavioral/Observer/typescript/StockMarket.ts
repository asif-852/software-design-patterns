/**
 * StockMarket.ts — The Subject (Observable)
 *
 * Maintains a list of observers and notifies them whenever a
 * stock price changes. Uses the EventObserver interface to
 * remain fully decoupled from concrete observer implementations.
 */

import { EventObserver } from "./EventObserver";

// The Subject
export class StockMarket {
  private observers: EventObserver[] = [];
  private prices: Map<string, number> = new Map();

  /** Subscribe an observer to receive price update notifications. */
  subscribe(observer: EventObserver): void {
    this.observers.push(observer);
  }

  /** Unsubscribe an observer so it no longer receives notifications. */
  unsubscribe(observer: EventObserver): void {
    this.observers = this.observers.filter((obs) => obs !== observer);
  }

  /** Notify all subscribed observers of a price change. */
  private notify(stockSymbol: string, price: number): void {
    for (const observer of this.observers) {
      observer.update(stockSymbol, price);
    }
  }

  /** Set a new price for a stock and broadcast the change. */
  setPrice(stockSymbol: string, price: number): void {
    this.prices.set(stockSymbol, price);
    this.notify(stockSymbol, price);
  }
}
