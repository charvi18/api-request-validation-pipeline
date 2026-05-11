import { AuthHandler } from "../handlers/AuthHandler";
import { RoleHandler } from "../handlers/RoleHandler";
import { RateLimitHandler } from "../handlers/RateLimitHandler";
import { LoggingHandler } from "../handlers/LoggingHandler";

export function buildChain() {
  const auth = new AuthHandler();
  const role = new RoleHandler();
  const rate = new RateLimitHandler();
  const log = new LoggingHandler();

  auth.setNext(role).setNext(rate).setNext(log);

  return auth;
}