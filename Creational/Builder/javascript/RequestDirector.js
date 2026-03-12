/**
 * RequestDirector.js — The Director
 *
 * This module defines pre-configured builder recipes for common HTTP
 * request types. The Director encapsulates frequently-used construction
 * sequences so client code doesn't have to repeat them.
 */

const HttpRequestBuilder = require("./HttpRequestBuilder");

class RequestDirector {
  // ── Recipe: JSON API GET request ──
  buildJsonApiGet(url) {
    return new HttpRequestBuilder()
      .setUrl(url)
      .setMethod("GET")
      .addHeader("Accept", "application/json")
      .addHeader("Content-Type", "application/json")
      .setTimeout(5000)
      .build();
  }

  // ── Recipe: Form POST request ──
  buildFormPost(url, formData) {
    return new HttpRequestBuilder()
      .setUrl(url)
      .setMethod("POST")
      .addHeader("Content-Type", "application/x-www-form-urlencoded")
      .setBody(formData)
      .setTimeout(10000)
      .build();
  }

  // ── Recipe: Authenticated GET request ──
  buildAuthenticatedGet(url, token) {
    return new HttpRequestBuilder()
      .setUrl(url)
      .setMethod("GET")
      .addHeader("Accept", "application/json")
      .setAuth(`Bearer ${token}`)
      .setTimeout(8000)
      .build();
  }
}

module.exports = RequestDirector;
