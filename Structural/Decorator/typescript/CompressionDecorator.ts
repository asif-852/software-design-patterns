/**
 * CompressionDecorator — Concrete Decorator (Compression Middleware)
 *
 * After the inner handler produces a response, this decorator adds a
 * Content-Encoding: gzip header to simulate response compression.
 * In production, this would actually compress the response body.
 */

import { HttpRequest, HttpResponse } from "./IRequestHandler";
import { RequestHandlerDecorator } from "./RequestHandlerDecorator";

// The Concrete Decorator — Compression
export class CompressionDecorator extends RequestHandlerDecorator {
  handle(request: HttpRequest): HttpResponse {
    const response: HttpResponse = super.handle(request);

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
