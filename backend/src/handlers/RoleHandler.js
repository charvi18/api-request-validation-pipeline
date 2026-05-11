"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoleHandler = void 0;
const Handler_1 = require("../core/Handler");
class RoleHandler extends Handler_1.Handler {
    handle(req) {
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
exports.RoleHandler = RoleHandler;
