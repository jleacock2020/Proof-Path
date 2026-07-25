# ProofPath

Blockchain credential verification platform on Monad. Organizations issue tamper-resistant training and educational certificates on-chain; employers verify them instantly — no more fragmented, manual credential checks.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/proofpath run dev` — run the frontend (port assigned by workflow)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, Tailwind CSS, Framer Motion, TanStack Query, Wouter
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec in `lib/api-spec/openapi.yaml`)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — single source of truth for all API contracts
- `lib/db/src/schema/` — Drizzle table definitions (organizations, recipients, credentials, verifications)
- `artifacts/api-server/src/routes/` — Express route handlers
- `artifacts/proofpath/src/` — React frontend

## Architecture decisions

- Blockchain tx hashes are simulated (random hex) on credential issuance — swap with real Monad tx submission when ready
- Credential status: `active` | `revoked` | `expired` (expired check is runtime via `expiresAt`)
- All credential responses are enriched with `organizationName`, `recipientName`, `recipientWallet` for direct use in UI
- Verification endpoint logs every check to the `verifications` table for audit trail

## Product

- **Organizations** register with a Monad wallet address and issue credentials
- **Credentials** are issued on-chain with a Monad tx hash and optional expiry
- **Employers** verify credentials instantly using the credential ID or tx hash
- **Dashboard** shows platform-wide stats and activity feed

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- The `/credentials/recent` route must be registered before `/credentials/:id` in Express to avoid matching "recent" as an ID
- Run `pnpm --filter @workspace/api-spec run codegen` after every OpenAPI spec change before touching any frontend or route code

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
