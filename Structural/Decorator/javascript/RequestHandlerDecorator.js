/**
 * RequestHandlerDecorator — The Abstract Decorator
 *
 * Wraps a RequestHandler and delegates the `handle()` call to it.
 * Concrete decorators extend this class to inject additional behavior
 * before or after delegation.
 */

const RequestHandler = require("./RequestHandler");

// The Abstract Decorator
class RequestHandlerDecorator extends RequestHandler {
  /**
   * @param {RequestHandler} wrappedHandler - The handler to wrap
   */
  constructor(wrappedHandler) {
    super();
    this.wrappedHandler = wrappedHandler;
  }

  handle(request) {
    return this.wrappedHandler.handle(request);
  }
}

module.exports = RequestHandlerDecorator;
