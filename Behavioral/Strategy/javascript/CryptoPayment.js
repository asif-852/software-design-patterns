"use strict";

/**
 * CryptoPayment.js — Concrete Strategy
 *
 * Implements the PaymentStrategy interface for cryptocurrency payments.
 * Simulates wallet address validation, a flat $2.50 network fee,
 * and blockchain confirmation with a transaction hash.
 */

const PaymentStrategy = require("./PaymentStrategy");

// Concrete Strategy: Cryptocurrency Payment
class CryptoPayment extends PaymentStrategy {
  /**
   * @param {string} walletAddress - The destination crypto wallet address.
   */
  constructor(walletAddress) {
    super();
    this.walletAddress = walletAddress;
  }

  /** @override */
  pay(amount) {
    const networkFee = 2.50;
    const total = amount + networkFee;
    const txHash = "0x" + Array.from({ length: 16 }, () =>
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

module.exports = CryptoPayment;
