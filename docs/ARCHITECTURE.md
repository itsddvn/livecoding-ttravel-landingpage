# ARCHITECTURE — Ttravel Landing Page

**Version:** 1.0.0
**Date:** 2026-05-24
**Status:** Final
**Source:** PRD v1.0, TECHSTACK v1.0
**Owner:** itsddvn

---

## 1. Purpose

How the Ttravel landing page is decomposed into components, how they communicate, where they run, and which significant decisions shaped the design. Behavior requirements live in SRS — this doc covers structure and rationale.

## 2. Conventions

- Components: `C-{NN}`. One component = one cohesive module with a stable interface.
- Decisions: `AD-{NN}` (ADR-lite). Status ∈ {`Proposed`, `Accepted`, `Superseded`, `Inferred`}.
- `Inferred` = decision extracted from existing code without original author input.

## 3. Context (C4 L1)

```mermaid
flowchart LR
    visitor([Visitor])
    cf[Cloudflare Tunnel]
    spa[Ttravel SPA]
    fb[(Facebook/Meta)]
    zalo[(Zalo)]
    unsplash[(Unsplash Images)]
    fonts[(Google Fonts)]
    visitor --> cf
    cf --> spa
    spa --> fb
    spa --> zalo
    spa -. loads .-> unsplash
    spa -. loads .-> fonts
```

External systems:
- **Cloudflare Tunnel** — HTTPS termination, hostname routing (`ttravel.cppsw.com` → `localhost:22`).
- **Facebook/Meta Pixel** — Chat redirect (Messenger) and event tracking via fbq SDK.
- **Zalo** — Chat redirect via `zalo.me` short links.
- **Unsplash** — Hero and tour images loaded from CDN.
- **Google Fonts** — Caveat + Quicksand font families loaded at page render.

## 4. Containers (C4 L2)

```mermaid
flowchart LR
    nginx[Nginx C-05\nport 80]
    build[Node Build C-04\nnpm run build]
    spa[React SPA C-01\nbrowser]
    i18n[i18n C-02\nin-process]
    lead[Lead C-03\nin-process]
    build -- static files --> nginx
    nginx -- serves --> spa
    spa -- uses --> i18n
    spa -- uses --> lead
```

Process boundaries:
- **Build stage** (C-04): Node.js process runs `tsc -b && vite build` → outputs `dist/`.
- **Runtime** (C-05): Nginx serves static `dist/` files on port 80.
- **Browser** (C-01–C-03): React SPA executes in visitor's browser — all logic client-side.

## 5. Components

### `C-01` Landing Page (SPA)

**Responsibility:** Single-page React application rendering all landing page sections.
**Type:** UI app (browser)
**Owned data:** None (stateless, all data from static TS objects).
**Exposed interface:** Anchor-based navigation (`#paths`, `#tours`, `#why`, `#cases`, `#faq`, `#quote`).
**Consumes:** C-02 (i18n), C-03 (lead), C-05 (static asset serving), external font/image CDNs.
**Tech:** `TS-FW-02`, `TS-RT-03`, `TS-LANG-01`
**Source dir:** `src/app/`, `src/components/`, `src/main.tsx`
**Process boundary:** Browser JavaScript execution.
**Scaling:** N/A (client-side).
**Failure mode:** If JS fails to load, only raw HTML shell renders (no content).
**Related FRs:** `FR-UI-001`, `FR-UI-002`, `FR-I18N-001`

### `C-02` i18n (Internationalization)

**Responsibility:** Language context provider, translation lookup, language toggle state management.
**Type:** Library (in-process module)
**Owned data:** Translation maps (`src/i18n/translations.ts`), content localization (`src/content/landing.ts`).
**Exposed interface:** `I18nProvider`, `useI18n()` hook, `localize()` function.
**Consumes:** React Context API.
**Tech:** `TS-FW-02` (React hooks)
**Source dir:** `src/i18n/`
**Process boundary:** In-process with C-01.
**Scaling:** N/A.
**Failure mode:** If language context missing, components throw `Error("useI18n must be used within I18nProvider")`.
**Related FRs:** `FR-I18N-001`, `FR-I18N-002`

### `C-03` Lead Generation

**Responsibility:** Form state management, validation, message composition, chat URL building, Meta Pixel event tracking.
**Type:** Library (in-process module)
**Owned data:** None (no persistence — state lives in component memory only).
**Exposed interface:** `getPublicConfig()`, `buildLeadMessage()`, `buildChatUrl()`, `openChatWithLead()`, `initMetaPixel()`, `trackEvent()`.
**Consumes:** Browser `window.open()`, `console` (dev mode), Meta Pixel SDK.
**Tech:** `TS-LANG-01`, `TS-OBS-07`
**Source dir:** `src/lib/lead.ts`, `src/lib/tracking.ts`, `src/components/sections/QuoteFormSection.tsx`
**Process boundary:** In-process with C-01.
**Scaling:** N/A.
**Failure mode:** If popup blocked, fallback textarea displays composed message for manual copy.
**Related FRs:** `FR-LEAD-001`, `FR-LEAD-002`, `FR-TRACK-001`

### `C-04` Build Pipeline

**Responsibility:** TypeScript compilation and Vite bundling for production output.
**Type:** Build tool
**Owned data:** `dist/` directory output.
**Exposed interface:** `npm run build` command.
**Consumes:** `TS-LANG-01` (tsc), `TS-RT-03` (vite), `TS-BUILD-09` (eslint).
**Tech:** `TS-LANG-01`, `TS-RT-03`, `TS-BUILD-09`
**Source dir:** Project root (`vite.config.ts`, `tsconfig*.json`, `package.json`)
**Process boundary:** Build-time only (Docker build stage).
**Scaling:** N/A.
**Failure mode:** Build fails fast on type errors; no broken output produced.
**Related FRs:** `FR-BUILD-001`

### `C-05` Nginx Static Server

**Responsibility:** Serve compiled static assets with caching headers, security headers, and SPA fallback routing.
**Type:** Web server
**Owned data:** None (read-only serving of `dist/`).
**Exposed interface:** HTTP on port 80.
**Consumes:** Compiled assets from C-04 build stage.
**Tech:** `TS-INFRA-05`
**Source dir:** `nginx.conf`, `Dockerfile` (runtime stage)
**Process boundary:** Docker container process.
**Scaling:** Stateless — multiple replicas behind load balancer if needed.
**Failure mode:** If Nginx crashes, container restarts (`restart: unless-stopped`).
**Related FRs:** `FR-DEPLOY-001`, `FR-SEC-001`

## 6. Data Flow

### 6.1 Page Load

```mermaid
sequenceDiagram
    actor Visitor
    participant Nginx as Nginx (C-05)
    participant SPA as React SPA (C-01)
    participant i18n as i18n (C-02)
    participant Fonts as Google Fonts
    participant Images as Unsplash CDN
    Visitor->>Nginx: GET /
    Nginx-->>Visitor: index.html + JS/CSS bundles
    Visitor->>Fonts: Load Caveat + Quicksand
    Fonts-->>Visitor: Font files
    Visitor->>SPA: Execute React app
    SPA->>i18n: Initialize with vi default
    SPA->>Images: Lazy load tour/hero images
    Images-->>Visitor: Images
```

### 6.2 Lead Submission

```mermaid
sequenceDiagram
    actor Visitor
    participant Form as QuoteFormSection (C-03)
    participant Lead as Lead Module (C-03)
    participant Pixel as Meta Pixel (TS-OBS-07)
    participant Chat as Facebook/Zalo
    Visitor->>Form: Fill form + Submit
    Form->>Form: Validate fields
    Form->>Lead: buildLeadMessage(data, lang)
    Form->>Pixel: trackEvent("LeadFormSubmit")
    Form->>Chat: window.open(chatUrl)
    Chat-->>Visitor: Opens Messenger/Zalo with pre-filled message
    Form-->>Visitor: Show fallback textarea
```

## 7. Deployment Topology

### 7.1 Environment matrix

| Environment | Host model | Components | Network binds |
|-------------|-----------|-----------|---------------|
| local/dev | docker-compose | C-04 + C-05 | `127.0.0.1:22` |
| prod | Cloudflare Tunnel + docker-compose | C-01 + C-05 | `ttravel.cppsw.com` → `localhost:22` |

### 7.2 Network

- **Public ingress:** Cloudflare Tunnel terminates TLS, routes to `http://localhost:22`.
- **Internal:** Docker network (single container).
- **Outbound egress:** Images from Unsplash CDN, fonts from Google Fonts, chat to Facebook/Zalo, tracking to Meta.

### 7.3 Process layout

```mermaid
flowchart TB
    subgraph Host["Docker Host (Mac/Linux)"]
        cf[Cloudflare Tunnel daemon]
        subgraph Docker["docker-compose"]
            nginx[C-05 Nginx :80 → :22]
        end
    end
    cf --> nginx
    nginx -- serves static --> dist[dist/ from C-04 build]
```

## 8. Integration Points

| External | Direction | Protocol | Auth | Rate limit | Failure handling |
|----------|-----------|----------|------|-----------|------------------|
| Facebook Messenger | outbound | HTTPS (window.open) | None (user-authenticated) | N/A | Popup blocked → fallback textarea |
| Zalo | outbound | HTTPS (window.open) | None (user-authenticated) | N/A | Popup blocked → fallback textarea |
| Meta Pixel | outbound | HTTPS (fbq SDK) | Pixel ID | Meta-imposed | Dev mode stubs in place |
| Unsplash CDN | outbound | HTTPS | None | CDN-imposed | Image fails to load → alt text shown |
| Google Fonts | outbound | HTTPS | None | CDN-imposed | Font fails → system font fallback |

## 9. Cross-Cutting Concerns

| Concern | Approach | Component owners |
|---------|----------|------------------|
| i18n | React Context + static translation maps | C-02 |
| Accessibility | aria-labels, focus rings, reduced-motion, semantic HTML | C-01, C-02 |
| Security headers | Nginx `add_header` directives (X-Frame-Options, etc.) | C-05 |
| Config | Vite `import.meta.env` for `VITE_*` vars | C-03 |
| Performance | Code splitting by Vite, lazy image loading, font preconnect | C-01, C-04 |

## 10. Architectural Decisions (ADR-lite)

### `AD-01` Static SPA over SSR

**Status:** Accepted
**Date:** 2026-05-22
**Context:** Landing page with static content, no per-user personalization or API integration at render time.
**Decision:** Build as client-rendered SPA with Vite, serve as static files via Nginx.
**Consequences:**
- Positive: Minimal infrastructure, fast build, simple deployment, no server-side dependencies
- Negative: SEO depends on meta tags only (no server-rendered content), initial JS bundle must download before content
- Neutral: Content updates require code deployment
**Alternatives considered:**
- Next.js SSR — rejected because no dynamic data or routing complexity
- SvelteKit SSG — rejected due to team React familiarity
**Related TS:** `TS-RT-03`, `TS-INFRA-05`
**Related components:** `C-01`, `C-04`, `C-05`

### `AD-02` No Backend for Lead Storage

**Status:** Accepted
**Date:** 2026-05-22
**Context:** Need to capture leads without running a server, database, or email service.
**Decision:** Compose lead data into a formatted message, open Facebook/Zalo chat URL with pre-filled text.
**Consequences:**
- Positive: Zero server infrastructure for lead capture, direct consultant contact, instant feedback
- Negative: Leads lost if popup blocked or user closes browser before sending; no analytics on lead volume
- Neutral: Relies on user having Facebook/Zalo accounts
**Alternatives considered:**
- Webhook + database — rejected for complexity at this stage
- Email form (mailto:) — rejected for unreliable client support
**Related TS:** `TS-LANG-01`, `TS-CDN-08`
**Related components:** `C-03`
**Source (brownfield only):** Inferred from `src/lib/lead.ts` implementation

### `AD-03` Content Embedded in Codebase

**Status:** Accepted
**Date:** 2026-05-22
**Context:** Landing page content (tours, FAQs, case studies) changes infrequently.
**Decision:** Store all content as static TypeScript objects in `src/content/landing.ts`.
**Consequences:**
- Positive: No CMS dependency, type-safe content, simple deployment pipeline
- Negative: Content changes require developer deployment, no content editor UI
**Alternatives considered:**
- Headless CMS — rejected for operational cost vs. benefit at this scale
**Related components:** `C-01`, `C-02`

### `AD-04` Tailwind CSS for Styling

**Status:** Accepted
**Date:** 2026-05-22
**Context:** Need a styling approach that supports rapid iteration and consistent design tokens.
**Decision:** Use Tailwind CSS 3 with custom brand color tokens via CSS custom properties.
**Consequences:**
- Positive: Utility-first enables fast styling, small production CSS bundle, design token system
- Negative: Class names in JSX can be verbose
**Alternatives considered:**
- CSS-in-JS (styled-components) — rejected for bundle size and runtime cost
- Plain CSS modules — rejected for slower iteration speed
**Related TS:** `TS-FW-02`
**Related components:** `C-01`

### `AD-05` Cloudflare Tunnel for HTTPS

**Status:** Accepted
**Date:** 2026-05-22
**Context:** Need HTTPS without managing certificates or opening firewall ports on the host machine.
**Decision:** Use Cloudflare Tunnel to route `ttravel.cppsw.com` to local Nginx on port 22.
**Consequences:**
- Positive: No cert management, no firewall changes, built-in DDoS protection
- Negative: Dependency on Cloudflare availability
**Alternatives considered:**
- Let's Encrypt + direct exposure — rejected for operational overhead
**Related TS:** `TS-CDN-08`, `TS-INFRA-05`
**Related components:** `C-05`

## 11. Risks & Trade-offs

| Risk | Impact | Mitigation | Tracked in |
|------|--------|-----------|-----------|
| Single container = SPOF | Service down if host crashes | Cloudflare Tunnel health checks, container auto-restart | PRD §8 |
| No lead analytics | Can't measure conversion funnel | Meta Pixel events track some interactions | PRD §8 |
| Content changes require deploy | Slow marketing iteration | Content is in single file for easy editing | AD-03 |

---

## Traceability

### Components → SRS

| Component | FRs implemented |
|-----------|----------------|
| `C-01` | `FR-UI-001`, `FR-UI-002`, `FR-NAV-001` |
| `C-02` | `FR-I18N-001`, `FR-I18N-002` |
| `C-03` | `FR-LEAD-001`, `FR-LEAD-002`, `FR-TRACK-001` |
| `C-04` | `FR-BUILD-001` |
| `C-05` | `FR-DEPLOY-001`, `FR-SEC-001` |

### Components → TECHSTACK

| Component | TS IDs consumed |
|-----------|----------------|
| `C-01` | `TS-FW-02`, `TS-RT-03`, `TS-LANG-01` |
| `C-02` | `TS-FW-02`, `TS-LANG-01` |
| `C-03` | `TS-LANG-01`, `TS-OBS-07` |
| `C-04` | `TS-LANG-01`, `TS-RT-03`, `TS-BUILD-09`, `TS-TEST-10` |
| `C-05` | `TS-INFRA-05` |

### ADRs → Components

| AD | Affects |
|----|---------|
| `AD-01` | `C-01`, `C-04`, `C-05` |
| `AD-02` | `C-03` |
| `AD-03` | `C-01`, `C-02` |
| `AD-04` | `C-01` |
| `AD-05` | `C-05` |

## Change Log

| Version | Date | Author | Change |
|---------|------|--------|--------|
| 1.0.0 | 2026-05-24 | itsddvn | Initial extraction from codebase |
