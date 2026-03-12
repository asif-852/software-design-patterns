/**
 * BaseHandler — The Concrete Component
 *
 * The core request handler that produces a simple 200 OK response.
 * Decorators wrap this handler to add additional behavior (logging, auth, etc.)
 * without modifying this class.
 */

const RequestHandler = require("./RequestHandler");

// The Concrete Component
class BaseHandler extends RequestHandler {
  handle(request) {
    console.log(`  [BaseHandler] Processing ${request.method} ${request.url}`);
    return {
      status: 200,
      headers: { "Content-Type": "text/plain" },
      body: `Hello from ${request.url}`,
    };
  }
}

module.exports = BaseHandler;
