# Insurance Claims — Advanced TypeScript Migration Lab

A **half-migrated** Express API for insurance **policyholders, policies, claims, documents, and payouts**. Dummy data intentionally mixes `null`, `undefined`, and **discriminated unions** so migration is harder than [fintech-migration-lab](../fintech-migration-lab/README.md).

Focus: **null safety**, **narrowing**, **branded IDs**, and **utility types** (`Extract`, `Exclude`, `NonNullable`, `Required`, etc.).

## Quick start

```bash
cd claims-null-safety-lab
npm install
npm run dev
```

Server: `http://localhost:4200`

## APIs (5 resources)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/policyholders` | List policyholders |
| `GET` | `/api/policyholders/:id` | By id (`PH001`) |
| `GET` | `/api/policyholders/:id/summary` | Policies + open claims (null-safe aggregation) |
| `GET` | `/api/policies` | List; optional `?policyholderId=PH001` |
| `GET` | `/api/policies/:id` | Policy (discriminated by `product`) |
| `GET` | `/api/claims` | List; optional `?policyId=POL001&status=submitted` |
| `GET` | `/api/claims/:id` | Claim by id |
| `GET` | `/api/claims/:id/settlement` | **Only** `approved` claims — narrowing exercise |
| `GET` | `/api/documents` | List; optional `?claimId=CLM001` |
| `GET` | `/api/payouts` | List; optional `?claimId=CLM004` (approved only in data) |

Also: `GET /health`

## Why this lab is harder

| Challenge | Where it shows up |
|-----------|-------------------|
| `null` vs `undefined` | Policyholder `email`, `deceasedAt`; legacy `importedAt` |
| Discriminated unions | `Policy` (`term` \| `health` \| `motor`), `Claim` (lifecycle status) |
| Nullable nested objects | `address: Address \| null` |
| Type narrowing | `claimService.getSettlementDetails`, settlement route |
| Branded IDs | `PolicyholderId`, `ClaimId` — avoid string mix-ups |
| Unsafe legacy JS | `claimController.js` uses `!` and loose checks — **remove** under strict mode |

## Migration map

| Area | Status |
|------|--------|
| `types/index.ts` | Partial — `Policyholder`, `Address` done; **Policy, Claim, Document, Payout** TODO |
| `models/policyholderModel.ts` | Migrated (reference) |
| `models/policyModel.js` | **Migrate** — union per `product` |
| `models/claimModel.js` | **Migrate** — status discriminant |
| `models/documentModel.js` | **Migrate** |
| `models/payoutModel.js` | **Migrate** |
| `services/claimService.js` | **Migrate** — narrowing + null guards |
| `utility/nullGuards.js` | **Migrate** → typed **type guards** |
| `controllers/policyholderController.ts` | Migrated |
| `controllers/payoutController.ts` | Partial — settlement typing TODO |
| `controllers/*.js` (3 files) | **Migrate** |
| `routes/policyholderRoutes.ts`, `payoutRoutes.ts` | Partial / migrated |
| `routes/*.js` (3 files) | **Migrate** |
| `middleware/logger.ts` | Migrated |
| `middleware/errorHandler.js` | **Migrate** |
| `utility/responseHelper.js` | **Migrate** — `ApiResponse<T>` |
| `server.js` | **Migrate** → `server.ts` (last) |

## Assignment tasks

1. **Discriminated unions** — Model `Policy` and `Claim` so `switch (x.status)` / `switch (x.product)` narrows correctly.
2. **Null-safe models** — Return types use `T \| undefined` for lookups; never assume `email` or `nominee` exist without checks.
3. **Branded types** — Use `PolicyholderId`, `PolicyId`, `ClaimId` (see starter); cast only at API boundaries with validation.
4. **Type guards** — Implement `isApprovedClaim`, `isTermPolicy` in `nullGuards.ts`; use in `claimService` and controllers.
5. **Utility types** (required in **at least 5** places):
   - `Extract` / `Exclude` — e.g. `ClaimStatus`, open vs terminal claims
   - `NonNullable` — document after verification
   - `Required<Pick<...>>` — PATCH stub for policyholder contact
   - `Omit` / `Pick` — public policyholder view (no `nationalId`)
   - `Readonly` — frozen payout record
6. **Strict + null checks** — In `tsconfig.json` set `"strict": true` and `"strictNullChecks": true`; fix **all** errors (including removing non-null assertions `!` in `claimController.js`).
7. **Query params** — Type `req.query` (`policyId`, `status`) as `string \| undefined`; validate before use.
8. **Deliverable** — `npm run build` with zero errors; short note listing migrated files and where you used narrowing vs utility types.

## Sample requests

```bash
curl http://localhost:4200/api/policyholders
curl http://localhost:4200/api/policyholders/PH001/summary
curl "http://localhost:4200/api/policies?policyholderId=PH001"
curl http://localhost:4200/api/policies/POL002
curl "http://localhost:4200/api/claims?policyId=POL001&status=submitted"
curl http://localhost:4200/api/claims/CLM004
curl http://localhost:4200/api/claims/CLM004/settlement
curl "http://localhost:4200/api/documents?claimId=CLM001"
curl "http://localhost:4200/api/payouts?claimId=CLM004"
```

## Suggested order

1. `types/index.ts` → `nullGuards.ts` → models → `claimService.ts` → controllers → routes → `server.ts`.

Reference: `policyholderModel.ts`, `logger.ts`, and migrated `policyholderController.ts`.
