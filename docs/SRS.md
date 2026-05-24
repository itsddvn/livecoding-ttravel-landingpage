# SRS — Ttravel Landing Page

**Version:** 1.0.0
**Date:** 2026-05-24
**Status:** Final
**Source:** PRD v1.0, ARCHITECTURE v1.0
**Owner:** itsddvn

---

## 1. Introduction

### 1.1 Purpose
This SRS defines testable requirements for the Ttravel landing page single-page application. Every requirement is independently testable. IDs are stable and referenced by downstream TESTCASES and USERFLOWS docs.

### 1.2 Scope
Mirrors PRD §1.2 — features F1 through F6.

### 1.3 Definitions
See PRD §1.4 Glossary.

### 1.4 References
- PRD v1.0
- ARCHITECTURE v1.0

## 2. Overall Description

### 2.1 Product Perspective
Single-page React application served as static assets via Nginx in a Docker container. All data is embedded in the build — no external API calls at runtime except font loading and image CDN.

### 2.2 User Classes
- **Visitor** — anonymous user browsing the landing page (covers both family and business personas).
- **Consultant** — Ttravel staff receiving inquiries via Facebook/Zalo chat (not a website user, but a downstream actor).

### 2.3 Operating Environment
- Browser: Modern evergreen browsers (Chrome, Safari, Firefox, Edge) latest 2 versions.
- Mobile: iOS Safari 15+, Android Chrome 110+.
- Network: 3G minimum (page must load on slow connections).

### 2.4 Constraints
- Single-user, no authentication.
- No server-side code or database.
- TypeScript strict mode must compile without errors.

### 2.5 Assumptions
- Cloudflare Tunnel is running and correctly configured.
- Visitor has JavaScript enabled in browser.
- Visitor has Facebook or Zalo account to use chat channels.

## 3. Functional Requirements

### 3.1 UI Presentation

#### FR-UI-001 Render Landing Page Sections
**Statement:** System SHALL render all landing page sections in the following order: Header, Hero, AudiencePaths, TourTabs, WhyTtravel, CaseStudies, Process, Faq, QuoteFormSection, Footer.
**Input:** None (all data embedded in build).
**Output:** Complete single-page layout with all sections visible on scroll.
**Acceptance:** Page loads without JS console errors. All 10 sections are present in DOM. Sections appear in specified order.

#### FR-UI-002 Render Tour Cards with Tab Filtering
**Statement:** System SHALL display tour cards filtered by the active region tab (Southeast Asia, Northeast Asia, China/HK/Taiwan).
**Input:** User clicks a region tab.
**Output:** Only tours matching the selected category are displayed.
**Acceptance:** Clicking each tab shows exactly the tours for that category (3 SE, 2 NE, 3 China). Transition is immediate (no loading state needed).

#### FR-NAV-001 Anchor Navigation
**Statement:** System SHALL scroll to the correct section when a nav link or anchor href is clicked.
**Input:** User clicks nav item with `#section-id`.
**Output:** Viewport scrolls to the target section.
**Acceptance:** Each nav link (`#paths`, `#tours`, `#why`, `#cases`, `#faq`, `#quote`) scrolls to the corresponding section with smooth scroll behavior.

#### FR-NAV-002 Mobile Navigation Menu
**Statement:** System SHALL display a hamburger menu button on mobile viewports that toggles a dropdown navigation panel.
**Input:** User taps hamburger button.
**Output:** Mobile nav panel opens/closes. Tapping a nav link closes the panel.
**Acceptance:** Menu toggles on tap. Panel is visible only when open. `aria-expanded` attribute reflects state.

### 3.2 Internationalization

#### FR-I18N-001 Language Toggle
**Statement:** System SHALL toggle all user-visible text between Vietnamese (default) and English when the language toggle is clicked.
**Input:** User clicks VI or EN button in header.
**Output:** All text updates to the selected language.
**Acceptance:** Every localized string changes. `document.documentElement.lang` updates to `"vi"` or `"en"`. No hardcoded Vietnamese strings remain in components.

#### FR-I18N-002 Default Language
**Statement:** System SHALL default to Vietnamese on first page load.
**Input:** Initial page load.
**Output:** All text rendered in Vietnamese.
**Acceptance:** On fresh load, `language` state is `"vi"`. All strings show Vietnamese text.

### 3.3 Lead Generation

#### FR-LEAD-001 Form Validation
**Statement:** System SHALL validate all required fields on form submit and display localized error messages for invalid fields.
**Input:** User clicks submit with incomplete or invalid data.
**Output:** Error messages displayed below invalid fields. Form does not submit.
**Acceptance:**
- Empty fullName: shows required error
- Empty/invalid phone (must match `[+\d\s().-]{8,}`): shows required or phone format error
- No destination selected: shows required error
- Empty or <= 0 guests: shows required or guests error
- Empty travel time: shows required error
- No group type selected: shows required error

#### FR-LEAD-002 Compose and Send Lead Message
**Statement:** System SHALL compose a bilingual (Vietnamese/English) lead message from form data and open the selected chat channel (Facebook/Zalo) in a new tab with the message pre-filled.
**Input:** User submits validated form with channel selected.
**Output:** New browser tab opens to Facebook Messenger or Zalo with pre-filled message.
**Acceptance:** Message contains all 7 form fields in correct format. Chat URL uses correct platform (`facebookUrl` for Facebook, `zaloUrl` for Zalo) with appropriate query parameter (`message` for Facebook, `text` for Zalo).

#### FR-LEAD-003 Fallback Message Display
**Statement:** System SHALL display a read-only textarea containing the composed message when chat popup may be blocked.
**Input:** Form submitted successfully.
**Output:** Textarea with full message displayed below form.
**Acceptance:** Textarea is read-only, contains the complete message, displayed within 200ms of submit.

### 3.4 Tracking

#### FR-TRACK-001 Meta Pixel Event Tracking
**Statement:** System SHALL fire Meta Pixel events on user interactions including CTA clicks and form submission.
**Input:** User clicks tracked element.
**Output:** `fbq("trackCustom", eventName, params)` called.
**Acceptance:** Events fire on: `ClickHeroQuote`, `ClickHeroFacebook`, `ClickCallHeader`, `ClickTourQuote`, `ClickQuoteFacebook`, `ClickQuoteZalo`, `LeadFormSubmit`. In dev mode, events logged to console instead.

#### FR-TRACK-002 Meta Pixel Initialization
**Statement:** System SHALL initialize Meta Pixel on page load using the `VITE_META_PIXEL_ID` environment variable.
**Input:** Page load.
**Output:** `window.fbq` function defined.
**Acceptance:** If `VITE_META_PIXEL_ID` is set, `window.fbq` is stubbed (dev) or ready (prod). If empty, no init occurs. Pixel not initialized twice on re-render.

### 3.5 Build & Deployment

#### FR-BUILD-001 Production Build
**Statement:** System SHALL compile TypeScript and bundle assets via Vite when `npm run build` is executed.
**Input:** `npm run build` command.
**Output:** Compiled assets in `dist/` directory.
**Acceptance:** Build exits with code 0. `dist/` contains `index.html`, JS bundles, CSS. No TypeScript errors.

#### FR-DEPLOY-001 Docker Deployment
**Statement:** System SHALL serve the compiled build via Nginx in a Docker container accessible on port 22.
**Input:** `docker compose up --build`.
**Output:** Site served at `http://localhost:22`.
**Acceptance:** HTTP request to localhost:22 returns the landing page HTML. All assets (JS, CSS, images) load correctly.

### 3.6 Security

#### FR-SEC-001 Security Headers
**Statement:** System SHALL serve the following HTTP response headers on all responses: `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`.
**Input:** Any HTTP request.
**Output:** Response includes all four headers.
**Acceptance:** `curl -I http://localhost:22` shows all four headers.

## 4. Non-Functional Requirements

### 4.1 Performance (NFR-PERF-*)

#### NFR-PERF-001 First Contentful Paint
**Statement:** The page SHALL achieve first contentful paint within 3 seconds on a simulated 3G connection.
**Acceptance:** Lighthouse report on throttled 3G shows FCP < 3000ms.

#### NFR-PERF-002 Image Loading
**Statement:** Non-critical images SHALL use `loading="lazy"`. The hero image SHALL use `fetchPriority="high"`.
**Acceptance:** All tour/case study images have `loading="lazy"`. Hero image has `fetchPriority="high"`.

### 4.2 Usability (NFR-USE-*)

#### NFR-USE-001 Mobile Responsiveness
**Statement:** The page SHALL not have horizontal scroll or overlapping elements on any viewport width >= 320px.
**Acceptance:** Tested at 320px, 375px, 768px, 1024px, 1440px widths — no horizontal scroll, no overlap.

#### NFR-USE-002 Reduced Motion
**Statement:** The page SHALL respect `prefers-reduced-motion: reduce` media query by disabling scroll animations and reducing transition durations.
**Acceptance:** With `prefers-reduced-motion: reduce` enabled in browser dev tools, all transitions are near-instant.

### 4.3 Accessibility (NFR-A11Y-*)

#### NFR-A11Y-001 Focus States
**Statement:** All interactive elements (buttons, links, inputs) SHALL have visible focus states.
**Acceptance:** Tab navigation shows `focus-visible:ring` on all interactive elements. No element has `outline: none` without replacement.

#### NFR-A11Y-002 Semantic HTML
**Statement:** The page SHALL use semantic HTML elements (`<header>`, `<main>`, `<nav>`, `<section>`, `<footer>`, `<article>`) with appropriate `aria-*` attributes.
**Acceptance:** HTML structure uses correct semantic elements. Accordion has `aria-expanded`. Tabs have `role="tab"` and `aria-selected`.

### 4.4 Maintainability (NFR-MAINT-*)

#### NFR-MAINT-001 TypeScript Strict Mode
**Statement:** The project SHALL compile without errors under TypeScript strict mode.
**Acceptance:** `npm run build` (which runs `tsc -b`) exits with code 0 and no type errors.

#### NFR-MAINT-002 ESLint Pass
**Statement:** The project SHALL pass ESLint with zero errors.
**Acceptance:** `npm run lint` exits with code 0.

## 5. Out of Scope

- No user registration, login or authentication.
- No payment processing or checkout.
- No backend API or database.
- No content management system (CMS).
- No server-side rendering (SSR).
- No analytics dashboard (Meta Pixel events only).
- No email sending from the website.
- No multi-language beyond Vietnamese and English.

## 6. Acceptance Bars

| Bar | Target | Source |
|-----|--------|--------|
| Build passes | `npm run build` exits 0 | FR-BUILD-001 |
| Docker serves site | localhost:22 returns landing page | FR-DEPLOY-001 |
| All strings localized | VI and EN toggle works for every visible text | FR-I18N-001 |
| Form validates + sends | All required fields validated, chat opens | FR-LEAD-001, FR-LEAD-002 |
| Mobile responsive | No horizontal scroll at any width >= 320px | NFR-USE-001 |
| No security headers missing | All 4 headers present in response | FR-SEC-001 |

---

## Traceability

| FR/NFR | Upstream PRD Feature | Related Component |
|--------|---------------------|-------------------|
| `FR-UI-001` | F1 | `C-01` |
| `FR-UI-002` | F1 | `C-01` |
| `FR-NAV-001` | F1 | `C-01` |
| `FR-NAV-002` | F5 | `C-01` |
| `FR-I18N-001` | F2 | `C-02` |
| `FR-I18N-002` | F2 | `C-02` |
| `FR-LEAD-001` | F3 | `C-03` |
| `FR-LEAD-002` | F3 | `C-03` |
| `FR-LEAD-003` | F3 | `C-03` |
| `FR-TRACK-001` | F4 | `C-03` |
| `FR-TRACK-002` | F4 | `C-03` |
| `FR-BUILD-001` | F6 | `C-04` |
| `FR-DEPLOY-001` | F6 | `C-05` |
| `FR-SEC-001` | F6 | `C-05` |
| `NFR-PERF-001` | F1, F5 | `C-01`, `C-04` |
| `NFR-PERF-002` | F1 | `C-01` |
| `NFR-USE-001` | F5 | `C-01` |
| `NFR-USE-002` | F1 | `C-01` |
| `NFR-A11Y-001` | F1, F5 | `C-01` |
| `NFR-A11Y-002` | F1, F5 | `C-01` |
| `NFR-MAINT-001` | F6 | `C-04` |
| `NFR-MAINT-002` | F6 | `C-04` |

## Change Log

| Version | Date | Author | Change |
|---------|------|--------|--------|
| 1.0.0 | 2026-05-24 | itsddvn | Initial extraction from codebase |
