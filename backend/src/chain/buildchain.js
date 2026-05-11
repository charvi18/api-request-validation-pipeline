"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildChain = buildChain;
const AuthHandler_1 = require("../handlers/AuthHandler");
const RoleHandler_1 = require("../handlers/RoleHandler");
const RateLimitHandler_1 = require("../handlers/RateLimitHandler");
const LoggingHandler_1 = require("../handlers/LoggingHandler");
function buildChain() {
    const auth = new AuthHandler_1.AuthHandler();
    const role = new RoleHandler_1.RoleHandler();
    const rate = new RateLimitHandler_1.RateLimitHandler();
    const log = new LoggingHandler_1.LoggingHandler();
    auth.setNext(role).setNext(rate).setNext(log);
    return auth;
}
