/**
 * CryptoPayment.ts — Concrete Strategy
 *
 * Implements IPaymentStrategy for cryptocurrency payments.
 * Simulates wallet address validation, a flat $2.50 network fee,
 * and blockchain confirmation with a transaction hash.
 */

import { IPaymentStrategy } from "./IPaymentStrategy";

// Concrete Strategy: Cryptocurrency Payment
export class CryptoPayment implements IPaymentStrategy {
  private walletAddress: string;

  constructor(walletAddress: string) {
    this.walletAddress = walletAddress;
  }

  public pay(amount: number): void {
    const networkFee: number = 2.50;
    const total: number = amount + networkFee;
    const txHash: string = "0x" + Array.from({ length: 16 }, () =>
      Math.floor(Math.random() * 16).toString(16)
    ).join("");

    console.log(`  ₿  Crypto Payment`);
    console.log(`     Wallet:        ${this.walletAddress}`);
    console.log(`     Subtotal:      $${amount.toFixed(2)}`);
    console.log(`     Network fee:   $${networkFee.toFixed(2)}`);
    console.log(`     Total charged: $${total.toFixed(2)}`);
    console.log(`     Tx hash:       ${txHash}`);
    console.log(`     Status:        ✔ Confirmed on blockchain (3 confirmations)`);
  }
}
