import express, { type Express, type Request, type Response, type NextFunction } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import rateLimit from "express-rate-limit";
import router from "./routes";
import { logger } from "./lib/logger";

const app: Express = express();

// ── Rate limiting ────────────────────────────────────────────────────
// General API limiter: 200 req / 15 min per IP
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests. Please try again later." },
});

// Tighter limiter for mutating endpoints (issue, revoke, verify)
const writeLimiter = rateLimit({
  windowMs: 5 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many write requests. Please slow down." },
});

// ── CORS ─────────────────────────────────────────────────────────────
// Allow the Replit dev domain + any local origin. In production this
// would be locked down to the specific domain.
const allowedOriginPattern = /^https?:\/\/(localhost|127\.0\.0\.1|\S+\.replit\.dev|\S+\.repl\.co)(:\d+)?$/;
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow non-browser requests (curl, server-to-server) and same-origin
      if (!origin) return callback(null, true);
      if (allowedOriginPattern.test(origin)) return callback(null, true);
      callback(new Error(`CORS policy: origin ${origin} not allowed`));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    maxAge: 86400,
  })
);

// ── Logging ──────────────────────────────────────────────────────────
app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return { id: req.id, method: req.method, url: req.url?.split("?")[0] };
      },
      res(res) {
        return { statusCode: res.statusCode };
      },
    },
  })
);

// ── Body parsing (with size limits to prevent DoS) ───────────────────
app.use(express.json({ limit: "50kb" }));
app.use(express.urlencoded({ extended: true, limit: "50kb" }));

// ── Apply rate limiters ───────────────────────────────────────────────
app.use("/api", apiLimiter);
app.use("/api/credentials", writeLimiter);
app.use("/api/verify", writeLimiter);

// ── Routes ────────────────────────────────────────────────────────────
app.use("/api", router);

// ── 404 for unknown routes ────────────────────────────────────────────
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: "Not found" });
});

// ── Global error handler (prevents stack-trace leaks) ────────────────
// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: Error & { status?: number; type?: string }, _req: Request, res: Response, _next: NextFunction) => {
  // Honour HTTP status codes set by middleware (e.g. 413 from body-parser)
  const status = typeof err.status === 'number' && err.status >= 400 && err.status < 600
    ? err.status
    : 500;

  if (status >= 500) {
    logger.error({ err }, "Unhandled error");
  }

  const message =
    err.type === 'entity.too.large' ? 'Request body too large (max 50 KB)' :
    status === 413 ? 'Payload too large' :
    status === 400 ? 'Bad request' :
    'Internal server error';

  res.status(status).json({ error: message });
});

export default app;
