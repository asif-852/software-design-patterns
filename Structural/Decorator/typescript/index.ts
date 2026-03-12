/**
 * Decorator Pattern — HTTP Middleware Pipeline (TypeScript)
 *
 * Entry point demonstrating the Decorator pattern by composing middleware
 * decorators around a base HTTP request handler.
 *
 * See README.md for full pattern discussion and scenario details.
 *
 * Language-specific notes:
 * - TypeScript's `interface` and `abstract class` enforce the Decorator
 *   contract at compile time — the compiler catches missing `handle()` methods.
 * - Explicit types for HttpRequest/HttpResponse eliminate runtime type errors.
 * - The `protected` modifier on `wrappedHandler` lets concrete decorators
 *   access the wrapped object while hiding it from external consumers.
 * - ES module imports (`import`/`export`) are used for clean dependency management.
 */

import { HttpRequest, HttpResponse } from "./IRequestHandler";
import { BaseHandler } from "./BaseHandler";
import { LoggingDecorator } from "./LoggingDecorator";
import { AuthDecorator } from "./AuthDecorator";
import { CompressionDecorator } from "./CompressionDecorator";

// --- Build the decorated pipeline: Compression(Auth(Logging(Base))) ---
const baseHandler = new BaseHandler();
const withLogging = new LoggingDecorator(baseHandler);
const withAuth = new AuthDecorator(withLogging);
const pipeline = new CompressionDecorator(withAuth);

// --- Demo 1: Authorized request ---
console.log("=".repeat(60));
console.log("Demo 1: Authorized Request");
console.log("=".repeat(60));

const authorizedRequest: HttpRequest = {
  method: "GET",
  url: "/api/users",
  headers: { Authorization: "Bearer secret-token" },
};

const response1: HttpResponse = pipeline.handle(authorizedRequest);
console.log(`\n  Final Response: ${JSON.stringify(response1, null, 2)}\n`);

// --- Demo 2: Unauthorized request ---
console.log("=".repeat(60));
console.log("Demo 2: Unauthorized Request");
console.log("=".repeat(60));

const unauthorizedRequest: HttpRequest = {
  method: "POST",
  url: "/api/admin",
  headers: { Authorization: "Bearer wrong-token" },
};

const response2: HttpResponse = pipeline.handle(unauthorizedRequest);
console.log(`\n  Final Response: ${JSON.stringify(response2, null, 2)}\n`);

// --- Demo 3: Custom decorator composition ---
console.log("=".repeat(60));
console.log("Demo 3: Logging-Only Pipeline (no auth, no compression)");
console.log("=".repeat(60));

const loggingOnlyPipeline = new LoggingDecorator(new BaseHandler());

const simpleRequest: HttpRequest = {
  method: "GET",
  url: "/health",
  headers: {},
};

const response3: HttpResponse = loggingOnlyPipeline.handle(simpleRequest);
console.log(`\n  Final Response: ${JSON.stringify(response3, null, 2)}\n`);
