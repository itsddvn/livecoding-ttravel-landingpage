# TECHSTACK — Ttravel Landing Page

**Version:** 1.0.0
**Date:** 2026-05-24
**Status:** Final
**Source:** PRD v1.0, package-lock.json, Dockerfile
**Owner:** itsddvn

---

## 1. Purpose

Single source of truth for every technology choice on this project. Pinned versions, rationale, alternatives considered. Lock files (`package-lock.json`) are the authoritative install state.

## 2. Conventions

- IDs: `TS-{CAT}-{NN}` where CAT ∈ {`LANG`, `FW`, `RT`, `INFRA`, `OBS`, `SEC`, `BUILD`, `TEST`, `DATA`, `MSG`, `CACHE`, `CDN`}.
- Versions: pinned (no caret/tilde ranges in this doc).
- Lifecycle: `Adopted` (in use), `Trial` (limited use, evaluating), `Hold` (do not adopt), `Deprecated` (planned removal).

## 3. Stack at a Glance

| ID | Layer | Choice | Version | Lifecycle | Source |
|----|-------|--------|---------|-----------|--------|
| `TS-LANG-01` | Language | TypeScript | 5.7.x | Adopted | PRD §5, package-lock.json |
| `TS-FW-02` | UI framework | React | 19.0.x | Adopted | PRD §4, package-lock.json |
| `TS-RT-03` | Runtime/Bundler | Vite | 7.0.x | Adopted | PRD §4, package-lock.json |
| `TS-INFRA-04` | Container | Docker Compose | n/a | Adopted | PRD §4, docker-compose.yml |
| `TS-INFRA-05` | Web server | Nginx | 1.27-alpine | Adopted | PRD §4, Dockerfile |
| `TS-INFRA-06` | Node base image | Node.js | 22-alpine | Adopted | Dockerfile |
| `TS-OBS-07` | Ad tracking | Meta Pixel | SDK v2.0 (fbq) | Adopted | PRD §4, src/lib/tracking.ts |
| `TS-CDN-08` | CDN/Tunnel | Cloudflare Tunnel | n/a | Adopted | PRD §4, docs/deployment.md |
| `TS-BUILD-09` | Linter | ESLint | 9.x | Adopted | package-lock.json |
| `TS-TEST-10` | Type check | TypeScript compiler | 5.7.x | Adopted | tsconfig.json |

## 4. Detail by Choice

### TS-LANG-01 TypeScript

**Layer:** Language
**Version (pinned):** 5.7.x
**Lifecycle:** Adopted
**License:** Apache-2.0
**Lock file ref:** `package-lock.json` — `"typescript": "^5.7.0"`
**Rationale:** Type safety for React components and content data. Strict mode catches translation key mismatches and prop-type errors at build time.
**Alternatives considered:**

| Option | Version | Why rejected |
|--------|---------|-------------|
| JavaScript (no types) | — | Higher bug risk for i18n key references |

**Upgrade policy:** minor monthly review.

### TS-FW-02 React

**Layer:** UI framework
**Version (pinned):** 19.0.x
**Lifecycle:** Adopted
**License:** MIT
**Lock file ref:** `package-lock.json` — `"react": "^19.0.0"`
**Rationale:** Component model fits section-based landing page. Hooks handle i18n context, form state, and mobile menu toggle cleanly.
**Alternatives considered:**

| Option | Version | Why rejected |
|--------|---------|-------------|
| Vue | 3.x | Team familiarity with React |
| Svelte | 4.x | Smaller ecosystem for this use case |

**Upgrade policy:** patch auto, minor reviewed.

### TS-RT-03 Vite

**Layer:** Runtime/Bundler
**Version (pinned):** 7.0.x
**Lifecycle:** Adopted
**License:** MIT
**Lock file ref:** `package-lock.json` — `"vite": "^7.0.0"`
**Rationale:** Fast HMR for development, optimized static build for production. `@vitejs/plugin-react` handles JSX/TSX transformation.
**Alternatives considered:**

| Option | Version | Why rejected |
|--------|---------|-------------|
| Webpack | 5.x | Slower dev server, more config |
| Next.js | 14.x | SSR not needed, adds complexity |

**Upgrade policy:** minor monthly review.

### TS-INFRA-04 Docker Compose

**Layer:** Container orchestration
**Version (pinned):** 2.29+ (installed on host)
**Lifecycle:** Adopted
**License:** Apache-2.0
**Lock file ref:** `docker-compose.yml` — single service definition
**Rationale:** Single-command local deployment, consistent with production container image.
**Upgrade policy:** adopt host-managed updates.

### TS-INFRA-05 Nginx

**Layer:** Web server
**Version (pinned):** 1.27-alpine
**Lifecycle:** Adopted
**License:** BSD-2-Clause
**Lock file ref:** `Dockerfile` line 8 — `FROM nginx:1.27-alpine`
**Rationale:** Minimal static file server with built-in gzip, caching headers and SPA fallback routing. Alpine image keeps container small.
**Alternatives considered:**

| Option | Version | Why rejected |
|--------|---------|-------------|
| Caddy | 2.x | Auto-HTTPS not needed (Cloudflare handles TLS) |

**Upgrade policy:** minor security-reviewed updates.

### TS-INFRA-06 Node.js

**Layer:** Build runtime
**Version (pinned):** 22-alpine
**Lifecycle:** Adopted
**License:** MIT
**Lock file ref:** `Dockerfile` line 1 — `FROM node:22-alpine`
**Rationale:** Current LTS. Alpine image for smaller build stage footprint.
**Upgrade policy:** upgrade to next LTS when 22 reaches EOL.

### TS-OBS-07 Meta Pixel

**Layer:** Ad tracking
**Version (pinned):** fbq SDK v2.0 (client-side snippet)
**Lifecycle:** Adopted
**License:** Proprietary (Meta)
**Lock file ref:** Not in lock file — loaded via Meta Pixel JS SDK at runtime
**Source:** `src/lib/tracking.ts`
**Rationale:** Primary ad measurement tool for Facebook/Instagram campaigns. Dev mode stubs prevent noise during development.
**Alternatives considered:**

| Option | Version | Why rejected |
|--------|---------|-------------|
| Google Analytics 4 | — | Not needed for landing page attribution |

**Upgrade policy:** follow Meta SDK updates.

### TS-CDN-08 Cloudflare Tunnel

**Layer:** CDN/Ingress
**Version (pinned):** Cloudflare-managed
**Lifecycle:** Adopted
**License:** N/A (SaaS)
**Source:** `docs/deployment.md`
**Rationale:** Zero-config HTTPS termination, no exposed server ports, hostname routing to local service.
**Upgrade policy:** Cloudflare-managed.

### TS-BUILD-09 ESLint

**Layer:** Linter
**Version (pinned):** 9.x
**Lifecycle:** Adopted
**License:** MIT
**Lock file ref:** `package-lock.json` — `"eslint": "^9.0.0"`
**Rationale:** Catches syntax errors and React anti-patterns. `typescript-eslint` integration for TS files.
**Upgrade policy:** minor monthly review.

### TS-TEST-10 TypeScript Compiler

**Layer:** Type checker
**Version (pinned):** 5.7.x
**Lifecycle:** Adopted
**License:** Apache-2.0
**Lock file ref:** `package-lock.json` — `"typescript": "^5.7.0"`
**Rationale:** `tsc -b` in build command provides type validation before production build.
**Upgrade policy:** aligned with TS-LANG-01.

## 5. Version Pin Strategy

| Category | Pin Style | Reason |
|----------|-----------|--------|
| Node runtime | Exact major (`22`) | LTS lifecycle guarantee |
| Nginx | Exact minor (`1.27`) | Security-reviewed base image |
| Frameworks, bundlers | Caret range in package.json, lock file pinned | Patch fixes auto, minor reviewed |
| Dev tools | Compatible (`^9.0.0`) | Low blast radius |

## 6. Lock File Inventory

| File | Path | Tool | Last regen |
|------|------|------|-----------|
| package-lock.json | ./ | npm 10.x | 2026-05-22 |

Lock files MUST be committed. CI MUST fail on lock-file drift.

## 7. License Inventory

| License | Count | Notes |
|---------|------:|-------|
| MIT | ~40 | OK for distribution (React, Vite, Lucide, ESLint, etc.) |
| Apache-2.0 | 2 | OK; preserve NOTICE (TypeScript) |
| ISC | ~10 | OK for distribution |
| BSD-2-Clause | 1 | OK (Nginx) |
| Proprietary | 1 | Meta Pixel SDK |

No GPL or copyleft licenses in dependencies.

---

## Traceability

### TS → PRD §5.2 stack table

| TS ID | PRD §4 feature |
|-------|----------------|
| `TS-LANG-01` | F1–F6 (all features) |
| `TS-FW-02` | F1–F5 (frontend features) |
| `TS-RT-03` | F1–F5 (build and dev) |
| `TS-INFRA-04` | F6 (Docker deployment) |
| `TS-INFRA-05` | F6 (Nginx serving) |
| `TS-INFRA-06` | F6 (build stage) |
| `TS-OBS-07` | F4 (Meta Pixel tracking) |
| `TS-CDN-08` | F6 (Cloudflare Tunnel) |
| `TS-BUILD-09` | Code quality (all) |
| `TS-TEST-10` | Build validation (all) |

### TS → EXTERNAL_DOCS

| TS ID | EXT ID |
|-------|--------|
| `TS-OBS-07` | `EXT-API-001` (Meta Pixel) |
| `TS-CDN-08` | `EXT-SVC-002` (Cloudflare Tunnel) |
| `TS-INFRA-05` | `EXT-REF-004` (Nginx docs) |

## Change Log

| Version | Date | Author | Change |
|---------|------|--------|--------|
| 1.0.0 | 2026-05-24 | itsddvn | Initial extraction from codebase |
