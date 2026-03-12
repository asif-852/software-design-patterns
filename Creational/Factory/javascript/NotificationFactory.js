"use strict";

/**
 * NotificationFactory.js — The Factory (JavaScript)
 *
 * Central factory that maps notification type strings to concrete classes.
 * Client code calls createNotification(type) and receives a ready-to-use
 * Notification instance without knowing which concrete class was instantiated.
 */

const EmailNotification = require("./EmailNotification");
const SmsNotification = require("./SmsNotification");
const PushNotification = require("./PushNotification");

// The Factory — maps type strings to Concrete Products
class NotificationFactory {
  /**
   * Create a notification instance for the given channel type.
   * @param {string} type — One of "email", "sms", or "push".
   * @returns {Notification} A concrete notification instance.
   * @throws {Error} If the type is not recognized.
   */
  createNotification(type) {
    switch (type.toLowerCase()) {
      case "email":
        return new EmailNotification();
      case "sms":
        return new SmsNotification();
      case "push":
        return new PushNotification();
      default:
        throw new Error(
          `Unknown notification type: "${type}". ` +
            `Supported types: email, sms, push`
        );
    }
  }
}

module.exports = NotificationFactory;
