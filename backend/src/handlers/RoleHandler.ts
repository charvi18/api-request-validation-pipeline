import { Handler } from "../core/Handler";
import { Request } from "../core/types";

export class RoleHandler extends Handler {
  handle(req: Request) {

    if (req.role === "ADMIN") {
      console.log("✔ Admin access granted");
      return this.forward(req);
    }

    if (req.role === "USER") {
      console.log("✔ User access granted (limited permissions)");
      return this.forward(req);
    }

    return {
      success: false,
      message: "❌ Invalid role"
    };
  }
}