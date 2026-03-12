/**
 * RequestDirector.ts — The Director
 *
 * This module defines pre-configured builder recipes for common HTTP
 * request types. The Director uses the Builder's fluent API internally
 * to construct fully-configured HttpRequest objects.
 */

import HttpRequest from "./HttpRequest";
import HttpRequestBuilder from "./HttpRequestBuilder";

export default class RequestDirector {
  // ── Recipe: JSON API GET request ──
  buildJsonApiGet(url: string): HttpRequest {
    return new HttpRequestBuilder()
      .setUrl(url)
      .setMethod("GET")
      .addHeader("Accept", "application/json")
      .addHeader("Content-Type", "application/json")
      .setTimeout(5000)
      .build();
  }

  // ── Recipe: Form POST request ──
  buildFormPost(url: string, formData: string): HttpRequest {
    return new HttpRequestBuilder()
      .setUrl(url)
      .setMethod("POST")
      .addHeader("Content-Type", "application/x-www-form-urlencoded")
      .setBody(formData)
      .setTimeout(10000)
      .build();
  }

  // ── Recipe: Authenticated GET request ──
  buildAuthenticatedGet(url: string, token: string): HttpRequest {
    return new HttpRequestBuilder()
      .setUrl(url)
      .setMethod("GET")
      .addHeader("Accept", "application/json")
      .setAuth(`Bearer ${token}`)
      .setTimeout(8000)
      .build();
  }
}
