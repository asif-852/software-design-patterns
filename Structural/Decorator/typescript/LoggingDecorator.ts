/**
 * LoggingDecorator — Concrete Decorator (Logging Middleware)
 *
 * Logs the incoming request method and URL before passing the request
 * to the next handler in the chain. This is the first layer of middleware.
 */

import { HttpRequest, HttpResponse } from "./IRequestHandler";
import { RequestHandlerDecorator } from "./RequestHandlerDecorator";

// The Concrete Decorator — Logging
export class LoggingDecorator extends RequestHandlerDecorator {
  handle(request: HttpRequest): HttpResponse {
    console.log(
      `  [LoggingDecorator] Incoming request: ${request.method} ${request.url}`
    );

    const response: HttpResponse = super.handle(request);

    console.log(
      `  [LoggingDecorator] Response status: ${response.status}`
    );

    return response;
  }
}
