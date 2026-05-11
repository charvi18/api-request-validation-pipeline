"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RateLimitHandler = void 0;
const Handler_1 = require("../core/Handler");
class RateLimitHandler extends Handler_1.Handler {
    handle(req) {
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
exports.RateLimitHandler = RateLimitHandler;
