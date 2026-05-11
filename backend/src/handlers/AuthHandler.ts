import { Handler } from "../core/Handler";
import { Request } from "../core/types";

export class AuthHandler extends Handler {
  handle(req: Request) {
    if (!req.authenticated) {
      return {
        success: false,
        message: "❌ Authentication failed"
      };
    }

    console.log("✔ Auth passed");
    return this.forward(req);
  }
}