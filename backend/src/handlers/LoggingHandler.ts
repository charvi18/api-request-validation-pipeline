import { Handler } from "../core/Handler";
import { Request } from "../core/types";

export class LoggingHandler extends Handler {
  handle(req: Request) {
    console.log("📌 LOG:", req);

    return this.forward(req);
  }
}