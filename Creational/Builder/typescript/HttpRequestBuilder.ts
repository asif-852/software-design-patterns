/**
 * HttpRequestBuilder.ts — The Builder
 *
 * This module defines the Builder that constructs HttpRequest objects
 * step by step through a fluent, type-safe API. TypeScript's type system
 * ensures only valid HTTP methods and properly typed values are accepted.
 */

import HttpRequest, { HttpMethod } from "./HttpRequest";

const VALID_METHODS: HttpMethod[] = ["GET", "POST", "PUT", "DELETE", "PATCH"];

export default class HttpRequestBuilder {
  // ── Internal state accumulated during building ──
  private _url: string | null = null;
  private _method: HttpMethod = "GET";
  private _headers: Record<string, string> = {};
  private _body: string | null = null;
  private _timeout: number | null = null;
  private _auth: string | null = null;

  // ── Fluent Setters (each returns `this` for chaining) ──

  setUrl(url: string): this {
    this._url = url;
    return this;
  }

  setMethod(method: string): this {
    const upper = method.toUpperCase() as HttpMethod;
    if (!VALID_METHODS.includes(upper)) {
      throw new Error(`Invalid HTTP method: ${method}`);
    }
    this._method = upper;
    return this;
  }

  addHeader(key: string, value: string): this {
    this._headers[key] = value;
    return this;
  }

  setBody(body: string): this {
    this._body = body;
    return this;
  }

  setTimeout(timeout: number): this {
    if (timeout <= 0) {
      throw new Error(`Timeout must be a positive number, got: ${timeout}`);
    }
    this._timeout = timeout;
    return this;
  }

  setAuth(auth: string): this {
    this._auth = auth;
    return this;
  }

  // ── Build: validate and produce the immutable Product ──
  build(): HttpRequest {
    if (!this._url) {
      throw new Error("URL is required to build an HttpRequest.");
    }

    return new HttpRequest({
      url: this._url,
      method: this._method,
      headers: { ...this._headers },
      body: this._body,
      timeout: this._timeout,
      auth: this._auth,
    });
  }
}
