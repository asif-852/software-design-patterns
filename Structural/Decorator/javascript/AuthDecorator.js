/**
 * AuthDecorator — Concrete Decorator (Authentication Middleware)
 *
 * Checks for a valid Authorization header before allowing the request
 * to proceed. If the token is missing or invalid, it short-circuits the
 * chain and returns a 401 Unauthorized response.
 */

const RequestHandlerDecorator = require("./RequestHandlerDecorator");

// The Concrete Decorator — Authentication
class AuthDecorator extends RequestHandlerDecorator {
  /**
   * @param {import('./RequestHandler')} wrappedHandler
   * @param {string} validToken - The token considered valid
   */
  constructor(wrappedHandler, validToken = "Bearer secret-token") {
    super(wrappedHandler);
    this.validToken = validToken;
  }

  handle(request) {
    const authHeader = request.headers["Authorization"] || "";

    if (authHeader !== this.validToken) {
      console.log(
        `  [AuthDecorator] ✖ Unauthorized — invalid or missing token`
      );
      return {
        status: 401,
        headers: { "Content-Type": "text/plain" },
        body: "Unauthorized",
      };
    }

    console.log(`  [AuthDecorator] ✔ Token validated successfully`);
    return super.handle(request);
  }
}

module.exports = AuthDecorator;
