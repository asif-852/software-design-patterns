/**
 * Decorator Pattern — HTTP Middleware Pipeline (JavaScript)
 *
 * Entry point demonstrating the Decorator pattern by composing middleware
 * decorators around a base HTTP request handler.
 *
 * See README.md for full pattern discussion and scenario details.
 *
 * Language-specific notes:
 * - JavaScript doesn't have abstract classes or interfaces natively, so the
 *   Component (RequestHandler) uses a base class with a throwing default method.
 * - ES6 classes with `extends` and `super` make the decorator chain intuitive.
 * - CommonJS `require()` is used for module loading (no build step needed).
 * - In production, this pattern maps directly to Express.js middleware stacking.
 */

const BaseHandler = require("./BaseHandler");
const LoggingDecorator = require("./LoggingDecorator");
const AuthDecorator = require("./AuthDecorator");
const CompressionDecorator = require("./CompressionDecorator");

// --- Build the decorated pipeline: Compression(Auth(Logging(Base))) ---
const baseHandler = new BaseHandler();
const withLogging = new LoggingDecorator(baseHandler);
const withAuth = new AuthDecorator(withLogging);
const pipeline = new CompressionDecorator(withAuth);

// --- Demo 1: Authorized request ---
console.log("=".repeat(60));
console.log("Demo 1: Authorized Request");
console.log("=".repeat(60));

const authorizedRequest = {
  method: "GET",
  url: "/api/users",
  headers: { Authorization: "Bearer secret-token" },
};

const response1 = pipeline.handle(authorizedRequest);
console.log(`\n  Final Response: ${JSON.stringify(response1, null, 2)}\n`);

// --- Demo 2: Unauthorized request ---
console.log("=".repeat(60));
console.log("Demo 2: Unauthorized Request");
console.log("=".repeat(60));

const unauthorizedRequest = {
  method: "POST",
  url: "/api/admin",
  headers: { Authorization: "Bearer wrong-token" },
};

const response2 = pipeline.handle(unauthorizedRequest);
console.log(`\n  Final Response: ${JSON.stringify(response2, null, 2)}\n`);

// --- Demo 3: Custom decorator composition ---
console.log("=".repeat(60));
console.log("Demo 3: Logging-Only Pipeline (no auth, no compression)");
console.log("=".repeat(60));

const loggingOnlyPipeline = new LoggingDecorator(new BaseHandler());

const simpleRequest = {
  method: "GET",
  url: "/health",
  headers: {},
};

const response3 = loggingOnlyPipeline.handle(simpleRequest);
console.log(`\n  Final Response: ${JSON.stringify(response3, null, 2)}\n`);
