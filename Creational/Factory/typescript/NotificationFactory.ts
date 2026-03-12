/**
 * NotificationFactory.ts — The Factory (TypeScript)
 *
 * Central factory that maps notification type strings to concrete classes.
 * Client code calls createNotification(type) and receives a ready-to-use
 * INotification instance without knowing which concrete class was instantiated.
 */

import { INotification } from "./INotification";
import { EmailNotification } from "./EmailNotification";
import { SmsNotification } from "./SmsNotification";
import { PushNotification } from "./PushNotification";

/** Supported notification channel types. */
export type NotificationType = "email" | "sms" | "push";

// The Factory — maps type strings to Concrete Products
export class NotificationFactory {
  /**
   * Create a notification instance for the given channel type.
   * @param type — One of "email", "sms", or "push".
   * @returns A concrete INotification instance.
   * @throws Error if the type is not recognized.
   */
  createNotification(type: string): INotification {
    switch (type.toLowerCase() as NotificationType) {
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
