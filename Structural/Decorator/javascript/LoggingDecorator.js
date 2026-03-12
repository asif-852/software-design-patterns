/**
 * LoggingDecorator — Concrete Decorator (Logging Middleware)
 *
 * Logs the incoming request method and URL before passing the request
 * to the next handler in the chain. This is the first layer of middleware.
 */

const RequestHandlerDecorator = require("./RequestHandlerDecorator");

// The Concrete Decorator — Logging
class LoggingDecorator extends RequestHandlerDecorator {
  handle(request) {
    console.log(
      `  [LoggingDecorator] Incoming request: ${request.method} ${request.url}`
    );

    const response = super.handle(request);

    console.log(
      `  [LoggingDecorator] Response status: ${response.status}`
    );

    return response;
  }
}

module.exports = LoggingDecorator;
