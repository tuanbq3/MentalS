# CLAUDE.md — Mental Health Support Platform for Schools

## 1. Stack & Repo Layout
- **Monorepo:** `apps/web` (Next.js 15, TypeScript, TailwindCSS, Shadcn/UI, Zustand, React Hook Form, Zod) + `apps/api` (NestJS, TypeScript, Prisma, REST, `class-validator`).
- **Database:** PostgreSQL (source of truth). MinIO & Qdrant added in Sprint 2+.
- **AI:** Gemini 2.5 Flash (backend-only, env key, Sprint 2+).
- **Commands:**
  - `npm.cmd run dev:api` / `npm.cmd run dev:web`
  - `npm.cmd run test:api` / `npm.cmd run test:web`
  - `npm.cmd run typecheck` / `npm.cmd run lint`

## 2. Safety & Security Invariants (Non-Negotiable)
- **No diagnosis/treatment:** AI never diagnoses, treats, or replaces counselors.
- **No raw chat persistence:** Do not store chat messages or log chat/assessment answers/PII.
- **Tenant isolation:** Every business record has `schoolId`; scope all queries by `schoolId` from JWT/session, never trust `schoolId` from request body.
- **Backend RBAC:** Enforce permissions on every resource in NestJS guards/services; return `404` for out-of-scope resources.
- **No secrets in client/logs:** Never expose API keys or secrets to browser or logs.
- **Fake/mock data only:** Never use real student data in dev/test/fixtures.

## 3. Plan Reference
See [MentalS.md](file:///d:/Workspace/MentalS/MentalS.md) for full architecture, data model, API contracts, and sprint acceptance criteria:
- Section 3: RBAC & data boundaries
- Section 4: Source structure
- Section 5: Data model
- Section 6: API & business flows
- Section 8: Sprint plans & acceptance criteria

## 4. Coding Rules
- Work in vertical slices: schema → API → UI → tests.
- Keep changes minimal; do not scaffold unused modules ahead of time.
- No `any`; validate all DTOs; write unit/integration tests with mock/fake fixtures.
- Report: files changed, behavior, actual test commands & results, unresolved issues.
