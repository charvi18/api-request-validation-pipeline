import { Handler } from "../core/Handler";
import { Request } from "../core/types";

export class RateLimitHandler extends Handler {
  handle(req: Request) {
    if (req.requestCount > 5) {
      return {
        success: false,
        message: "❌ Too many requests"
      };
    }

    console.log("✔ Rate limit OK");
    return this.forward(req);
  }
}