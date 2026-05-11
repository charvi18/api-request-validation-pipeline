"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoggingHandler = void 0;
const Handler_1 = require("../core/Handler");
class LoggingHandler extends Handler_1.Handler {
    handle(req) {
        console.log("📌 LOG:", req);
        return this.forward(req);
    }
}
exports.LoggingHandler = LoggingHandler;
