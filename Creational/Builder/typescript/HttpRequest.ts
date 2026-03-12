/**
 * HttpRequest.ts — The Product
 *
 * This module defines the immutable HttpRequest object that the Builder
 * constructs. All properties are `readonly`, enforced at compile time
 * by TypeScript.
 */

// ── Type definitions for the HTTP request fields ──
export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";

export interface HttpRequestConfig {
  url: string;
  method: HttpMethod;
  headers: Record<string, string>;
  body: string | null;
  timeout: number | null;
  auth: string | null;
}

// ── The Product: an immutable HTTP request ──
export default class HttpRequest {
  readonly url: string;
  readonly method: HttpMethod;
  readonly headers: Readonly<Record<string, string>>;
  readonly body: string | null;
  readonly timeout: number | null;
  readonly auth: string | null;

  constructor(config: HttpRequestConfig) {
    this.url = config.url;
    this.method = config.method;
    this.headers = Object.freeze({ ...config.headers });
    this.body = config.body;
    this.timeout = config.timeout;
    this.auth = config.auth;

    // Freeze the object to enforce immutability at runtime
    Object.freeze(this);
  }

  // ── Pretty-print the request for demonstration ──
  toString(): string {
    const parts: string[] = [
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
