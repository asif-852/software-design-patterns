/**
 * AuthDecorator — Concrete Decorator (Authentication Middleware)
 *
 * Checks for a valid Authorization header before allowing the request
 * to proceed. If the token is missing or invalid, it short-circuits the
 * chain and returns a 401 Unauthorized response.
 */

import { IRequestHandler, HttpRequest, HttpResponse } from "./IRequestHandler";
import { RequestHandlerDecorator } from "./RequestHandlerDecorator";

// The Concrete Decorator — Authentication
export class AuthDecorator extends RequestHandlerDecorator {
  private validToken: string;

  constructor(
    wrappedHandler: IRequestHandler,
    validToken: string = "Bearer secret-token"
  ) {
    super(wrappedHandler);
    this.validToken = validToken;
  }

  handle(request: HttpRequest): HttpResponse {
    const authHeader: string = request.headers["Authorization"] || "";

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
