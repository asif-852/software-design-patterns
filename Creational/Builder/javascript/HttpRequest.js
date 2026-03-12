"use strict";

/**
 * HttpRequest.js — The Product
 *
 * This module defines the immutable HttpRequest object that the Builder
 * constructs. Once created, its properties cannot be changed.
 * It represents the complex object with many optional fields that
 * makes the Builder pattern valuable.
 */

class HttpRequest {
  // ── The Product: an immutable HTTP request ──
  constructor({ url, method, headers, body, timeout, auth }) {
    this.url = url;
    this.method = method;
    this.headers = Object.freeze({ ...headers });
    this.body = body;
    this.timeout = timeout;
    this.auth = auth;

    // Freeze the object to enforce immutability
    Object.freeze(this);
  }

  // ── Pretty-print the request for demonstration ──
  toString() {
    const parts = [
      `  Method:  ${this.method}`,
      `  URL:     ${this.url}`,
    ];

    const headerKeys = Object.keys(this.headers);
    if (headerKeys.length > 0) {
      parts.push(`  Headers:`);
      for (const [key, value] of Object.entries(this.headers)) {
        parts.push(`    ${key}: ${value}`);
      }
    }

    if (this.body) parts.push(`  Body:    ${this.body}`);
    if (this.timeout) parts.push(`  Timeout: ${this.timeout}ms`);
    if (this.auth) parts.push(`  Auth:    ${this.auth}`);

    return `HttpRequest {\n${parts.join("\n")}\n}`;
  }
}

module.exports = HttpRequest;
