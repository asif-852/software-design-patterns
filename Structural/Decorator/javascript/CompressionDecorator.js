/**
 * CompressionDecorator — Concrete Decorator (Compression Middleware)
 *
 * After the inner handler produces a response, this decorator adds a
 * Content-Encoding: gzip header to simulate response compression.
 * In production, this would actually compress the response body.
 */

const RequestHandlerDecorator = require("./RequestHandlerDecorator");

// The Concrete Decorator — Compression
class CompressionDecorator extends RequestHandlerDecorator {
  handle(request) {
    const response = super.handle(request);

    // Only compress successful responses
    if (response.status === 200) {
      console.log(
        `  [CompressionDecorator] Compressing response body (gzip)`
      );
      response.headers["Content-Encoding"] = "gzip";
      response.body = `[compressed] ${response.body}`;
    }

    return response;
  }
}

module.exports = CompressionDecorator;
