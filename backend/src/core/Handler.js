"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Handler = void 0;
class Handler {
    setNext(handler) {
        this.next = handler;
        return handler;
    }
    forward(req) {
        if (this.next) {
            return this.next.handle(req);
        }
        return {
            success: true,
            message: "✅ Request approved (end of chain)"
        };
    }
}
exports.Handler = Handler;
