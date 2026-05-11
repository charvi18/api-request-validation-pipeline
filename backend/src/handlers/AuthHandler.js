"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthHandler = void 0;
const Handler_1 = require("../core/Handler");
class AuthHandler extends Handler_1.Handler {
    handle(req) {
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
exports.AuthHandler = AuthHandler;
