import { Request } from "./types";

export abstract class Handler {
  protected next?: Handler;

  setNext(handler: Handler): Handler {
    this.next = handler;
    return handler;
  }

  abstract handle(req: Request): { success: boolean; message: string };

  protected forward(req: Request) {
    if (this.next) {
      return this.next.handle(req);
    }

    return {
      success: true,
      message: "✅ Request approved (end of chain)"
    };
  }
}