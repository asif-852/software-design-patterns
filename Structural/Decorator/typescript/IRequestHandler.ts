/**
 * IRequestHandler — The Component Interface
 *
 * Defines the contract for handling HTTP requests. Both the base handler
 * and all decorators implement this interface to ensure type-safe composition.
 *
 * See README.md for full pattern discussion and scenario details.
 */

// The Component Interface
export interface HttpRequest {
  method: string;
  url: string;
  headers: Record<string, string>;
}

export interface HttpResponse {
  status: number;
  headers: Record<string, string>;
  body: string;
}

export interface IRequestHandler {
  handle(request: HttpRequest): HttpResponse;
}
