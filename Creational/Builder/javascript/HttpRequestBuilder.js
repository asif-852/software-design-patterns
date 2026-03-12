/**
 * HttpRequestBuilder.js — The Builder
 *
 * This module defines the Builder that constructs HttpRequest objects
 * step by step through a fluent API. Each setter method returns `this`,
 * enabling clean method chaining. The `build()` method validates the
 * accumulated state and produces an immutable HttpRequest.
 */

const HttpRequest = require("./HttpRequest");

class HttpRequestBuilder {
  // ── Internal state accumulated during building ──
  #url = null;
  #method = "GET";
  #headers = {};
  #body = null;
  #timeout = null;
  #auth = null;

  // ── Fluent Setters (each returns `this` for chaining) ──

  setUrl(url) {
    this.#url = url;
    return this;
  }

  setMethod(method) {
    const validMethods = ["GET", "POST", "PUT", "DELETE", "PATCH"];
    if (!validMethods.includes(method.toUpperCase())) {
      throw new Error(`Invalid HTTP method: ${method}`);
    }
    this.#method = method.toUpperCase();
    return this;
  }

  addHeader(key, value) {
    this.#headers[key] = value;
    return this;
  }

  setBody(body) {
    this.#body = body;
    return this;
  }

  setTimeout(timeout) {
    if (typeof timeout !== "number" || timeout <= 0) {
      throw new Error(`Timeout must be a positive number, got: ${timeout}`);
    }
    this.#timeout = timeout;
    return this;
  }

  setAuth(auth) {
    this.#auth = auth;
    return this;
  }

  // ── Build: validate and produce the immutable Product ──
  build() {
    if (!this.#url) {
      throw new Error("URL is required to build an HttpRequest.");
    }

    return new HttpRequest({
      url: this.#url,
      method: this.#method,
      headers: { ...this.#headers },
      body: this.#body,
      timeout: this.#timeout,
      auth: this.#auth,
    });
  }
}

module.exports = HttpRequestBuilder;
