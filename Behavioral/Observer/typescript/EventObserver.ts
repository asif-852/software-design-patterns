/**
 * EventObserver.ts — The Observer Interface
 *
 * Defines the contract that all concrete observers must implement.
 * TypeScript's interface enforces this at compile time.
 */

// The Observer Interface
export interface EventObserver {
  /**
   * Called by the Subject when a stock price changes.
   * @param stockSymbol — the ticker symbol (e.g., "AAPL").
   * @param price — the new price.
   */
  update(stockSymbol: string, price: number): void;
}
