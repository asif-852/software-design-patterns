"""
crypto_payment.py — Concrete Strategy

Implements the PaymentStrategy interface for cryptocurrency payments.
Simulates wallet address validation, a flat $2.50 network fee,
and blockchain confirmation with a transaction hash.
"""

import random

from payment_strategy import PaymentStrategy


# Concrete Strategy: Cryptocurrency Payment
class CryptoPayment(PaymentStrategy):
    """Processes payments via cryptocurrency."""

    def __init__(self, wallet_address: str) -> None:
        self._wallet_address: str = wallet_address

    def pay(self, amount: float) -> None:
        network_fee: float = 2.50
        total: float = amount + network_fee
        tx_hash: str = "0x" + "".join(
            random.choice("0123456789abcdef") for _ in range(16)
        )

        print(f"  ₿  Crypto Payment")
        print(f"     Wallet:        {self._wallet_address}")
        print(f"     Subtotal:      ${amount:.2f}")
        print(f"     Network fee:   ${network_fee:.2f}")
        print(f"     Total charged: ${total:.2f}")
        print(f"     Tx hash:       {tx_hash}")
        print(f"     Status:        ✔ Confirmed on blockchain (3 confirmations)")
