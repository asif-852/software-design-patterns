/**
 * RequestHandlerDecorator — The Abstract Decorator
 *
 * Wraps an IRequestHandler and delegates the `handle()` call to it.
 * Concrete decorators extend this class to inject additional behavior
 * before or after delegation.
 */

import { IRequestHandler, HttpRequest, HttpResponse } from "./IRequestHandler";

// The Abstract Decorator
export abstract class RequestHandlerDecorator implements IRequestHandler {
  protected wrappedHandler: IRequestHandler;

  constructor(wrappedHandler: IRequestHandler) {
    this.wrappedHandler = wrappedHandler;
  }

  handle(request: HttpRequest): HttpResponse {
    return this.wrappedHandler.handle(request);
  }
}
