/**
 * RequestHandler — The Component Base Class
 *
 * Defines the interface for handling HTTP requests. Both the base handler
 * and all decorators extend this class to ensure a uniform `handle(request)` API.
 *
 * See README.md for full pattern discussion and scenario details.
 */

// The Component Interface
class RequestHandler {
  /**
   * @param {{ method: string, url: string, headers: Record<string, string> }} request
   * @returns {{ status: number, headers: Record<string, string>, body: string }}
   */
  handle(request) {
    throw new Error("handle() must be implemented by subclasses");
  }
}

module.exports = RequestHandler;
