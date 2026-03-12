/**
 * Logger.js — The Singleton Class
 *
 * This module defines the Logger singleton. It uses a module-level variable
 * (`instance`) to ensure that only one Logger object ever exists.
 * Every call to `Logger.getInstance()` returns the same object.
 */

class Logger {
  // ── The Singleton Instance (stored as a static property) ──
  static #instance = null;

  /**
   * The constructor is not truly private in JS, but we guard it
   * by checking whether an instance already exists.
   */
  constructor() {
    if (Logger.#instance) {
      throw new Error(
        "Logger is a Singleton! Use Logger.getInstance() instead of 'new'."
      );
    }

    this.logs = [];
    this.logLevel = "INFO"; // default log level
    Logger.#instance = this;
  }

  // ── Global Access Point ──
  static getInstance() {
    if (!Logger.#instance) {
      new Logger();
    }
    return Logger.#instance;
  }

  // ── Configuration ──
  setLogLevel(level) {
    const validLevels = ["DEBUG", "INFO", "WARN", "ERROR"];
    if (!validLevels.includes(level)) {
      throw new Error(`Invalid log level: ${level}`);
    }
    this.logLevel = level;
    console.log(`[Logger] Log level set to ${level}`);
  }

  // ── Core Logging Methods ──
  log(level, message) {
    const timestamp = new Date().toISOString();
    const entry = `[${timestamp}] [${level}] ${message}`;
    this.logs.push(entry);
    console.log(entry);
  }

  info(message) {
    this.log("INFO", message);
  }

  warn(message) {
    this.log("WARN", message);
  }

  error(message) {
    this.log("ERROR", message);
  }

  debug(message) {
    this.log("DEBUG", message);
  }

  // ── Retrieve Full Log History ──
  getHistory() {
    return [...this.logs];
  }
}

module.exports = Logger;
