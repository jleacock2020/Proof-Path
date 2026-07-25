---
name: ProofPath API security hardening
description: Security fixes and patterns applied to the ProofPath API server; rules to preserve in future edits.
---

## Rules applied

**Input sanitization** — `artifacts/api-server/src/lib/sanitize.ts` exports `sanitizeObject()` (strips HTML tags and null bytes from all string leaves of an object) and `formatZodError()` (returns clean field:message strings instead of raw Zod JSON). Both must be used in every route that accepts POST/PATCH body input.

**Why:** XSS payload `<script>alert(1)</script>` was stored verbatim before the fix. Raw Zod errors leaked internal schema field names.

**Rate limiting** — `express-rate-limit` is installed on `@workspace/api-server`. General API: 200 req/15 min. Write endpoints (`/api/credentials`, `/api/verify`): 30 req/5 min. Configured in `app.ts`.

**CORS** — Replaced wildcard `Access-Control-Allow-Origin: *` with a pattern-based allowlist (`*.replit.dev`, `*.repl.co`, localhost). In `app.ts`.

**Body size limit** — `express.json({ limit: "50kb" })`. The global error handler must check `err.status` and `err.type === 'entity.too.large'` to return a 413 (not 500).

**Double-revoke guard** — `POST /api/credentials/:id/revoke` returns 409 if credential is already revoked. In `credentials.ts`.

**Dep overrides** — `pnpm.overrides` in root `package.json` pins `brace-expansion >= 5.0.8` and `js-yaml >= 4.3.0` to fix transitive HIGH vulns (DoS). After the fix, dep audit shows 0 critical/high.

**Remaining (acceptable for hackathon):**
- Two esbuild vulns (moderate + low): dev-server-only, not production risk.
- No auth on any endpoint — any caller can issue or revoke. `SESSION_SECRET` env var exists but no session middleware is wired up.
- `window.ethereum` typed as `any` in frontend wallet code.

**How to apply:** Whenever adding a new POST route, import `sanitizeObject` and `formatZodError` from `../lib/sanitize` and apply them to parsed body data before DB writes.
