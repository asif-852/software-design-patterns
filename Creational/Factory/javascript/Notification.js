"use strict";

/**
 * Notification.js — The Product Interface (JavaScript)
 *
 * Base class that defines the contract all concrete notifications must follow.
 * Acts as the "interface" in the Factory pattern — client code depends on this
 * abstraction rather than on any specific notification channel.
 */

class Notification {
  /**
   * Send a notification to the given recipient.
   * @param {string} recipient — The target (email address, phone number, device token).
   * @param {string} message   — The message body to deliver.
   */
  send(recipient, message) {
    throw new Error(
      `${this.constructor.name}.send() is not implemented. ` +
        "Subclasses must override this method."
    );
  }
}

module.exports = Notification;
