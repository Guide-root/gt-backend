import type { RequestHandler } from "express";
import * as rateLimitModule from "express-rate-limit";
import type { Options as RateLimitOptions, RateLimitRequestHandler } from "express-rate-limit";
import * as helmetModule from "helmet";
import type { HelmetOptions } from "helmet";
import * as pinoHttpModule from "pino-http";
import type { HttpLogger, Options as PinoHttpOptions } from "pino-http";

function callableExport<T>(module: unknown, name: string): T {
  let value = module;
  for (let depth = 0; depth < 3; depth++) {
    if (typeof value === "function") return value as T;
    if (typeof value !== "object" || value === null || !("default" in value)) break;
    value = value.default;
  }
  throw new TypeError(`${name} does not export a callable middleware factory`);
}

export const rateLimit = callableExport<(options?: Partial<RateLimitOptions>) => RateLimitRequestHandler>(rateLimitModule, "express-rate-limit");
export const helmet = callableExport<(options?: Readonly<HelmetOptions>) => RequestHandler>(helmetModule, "helmet");
export const pinoHttp = callableExport<(options?: PinoHttpOptions) => HttpLogger>(pinoHttpModule, "pino-http");
