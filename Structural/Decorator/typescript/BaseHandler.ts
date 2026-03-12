/**
 * BaseHandler — The Concrete Component
 *
 * The core request handler that produces a simple 200 OK response.
 * Decorators wrap this handler to add additional behavior (logging, auth, etc.)
 * without modifying this class.
 */

import { IRequestHandler, HttpRequest, HttpResponse } from "./IRequestHandler";

// The Concrete Component
export class BaseHandler implements IRequestHandler {
  handle(request: HttpRequest): HttpResponse {
    console.log(`  [BaseHandler] Processing ${request.method} ${request.url}`);
    return {
      status: 200,
      headers: { "Content-Type": "text/plain" },
      body: `Hello from ${request.url}`,
    };
  }
}
