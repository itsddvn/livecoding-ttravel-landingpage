# PRD — Ttravel Landing Page

**Version:** 1.0.0
**Date:** 2026-05-24
**Status:** Final
**Source:** Extracted from codebase at 2026-05-24 (git commits since 2026-05-22)
**Owner:** Ttravel project team

---

## 1. Overview

### 1.1 Purpose
Ttravel is a bilingual (Vietnamese/English) single-page landing website for a travel agency that consults on Asia tours for families, couples and company outbound groups. The site presents tour offerings, pricing references, case studies, a consultation process overview and a lead-generation form that composes a message and opens Facebook Messenger or Zalo chat.

### 1.2 Scope (in)
- Static SPA served via Vite build + Nginx Docker container
- Vietnamese as default language with English toggle
- Tour catalog organized by region (Southeast Asia, Northeast Asia, China/HK/Taiwan)
- Lead capture form with field validation and chat redirect
- Meta Pixel tracking integration
- Mobile-responsive layout with fixed bottom CTA on small screens
- Cloudflare Tunnel deployment at `ttravel.cppsw.com`

### 1.3 Scope (out)
- No backend API or database — all data is static in the codebase
- No user authentication or multi-user system
- No payment processing on the website
- No CMS or admin panel — content edits require code changes
- No server-side rendering or SSR
- No analytics dashboard (Meta Pixel only for ad tracking)

### 1.4 Glossary
| Term | Definition |
|------|------------|
| Ttravel | Travel agency brand name (pronounced "T-travel") |
| Outbound | Company-sponsored group travel for team building or incentives |
| Consultation | 1:1 personalized tour planning via chat (Facebook/Zalo) |
| Reference price | Indicative price per guest for budget framing, not a binding quote |
| Lead form | On-page form that composes a chat message and opens Messenger/Zalo |

## 2. Personas

| Persona | Role | Goals | Pain Points |
|---------|------|-------|-------------|
| Family traveler | Individual planning a family trip | Easy tour options, clear pricing, visa guidance | Overwhelmed by DIY planning, unsure about documents |
| Company decision-maker | HR or manager planning outbound | Structured itinerary, clear line items for approval, group coordination | Need internal approval workflow, budget justification |
| Ttravel consultant | Agency staff receiving inquiries | Complete lead information, clear travel goals | Incomplete inquiries waste back-and-forth time |

## 3. Baseline

The codebase is a React 19 + Vite 7 + TypeScript SPA with Tailwind CSS 3 styling. All content (tours, FAQs, process steps, case studies) is stored as static TypeScript objects in `src/content/landing.ts`. The i18n system uses a simple context provider with Vietnamese/English translation maps. The site deploys as a Docker container running Nginx, exposed behind Cloudflare Tunnel.

Key files:
- `src/content/landing.ts` — all content data
- `src/i18n/translations.ts` — UI string translations
- `src/lib/lead.ts` — lead form logic and chat URL building
- `src/lib/tracking.ts` — Meta Pixel integration
- `src/components/sections/` — section components (Hero, TourTabs, etc.)

## 4. Features

### F1. Landing Page Presentation
**Goal:** Present Ttravel brand, services and tour offerings on a single scrollable page.
**Why:** Primary marketing channel — builds trust and drives inquiries.
**Requirements summary:**
- Hero section with brand tagline, stats and hero image
- Two consultation paths (family vs business) with distinct copy
- Tabbed tour catalog (3 regions, 8 tours total) with images, durations, prices, highlights
- Value proposition grid (4 items)
- Case study cards (2 samples, placeholder noted)
- 5-step consultation process visualization
- FAQ accordion (7 questions)
- Footer with contact links and legal disclaimer
**Acceptance bar:** Page renders without JS errors, all sections visible, responsive on mobile/tablet/desktop.

### F2. Bilingual i18n (Vietnamese/English)
**Goal:** Toggle all visible page copy between Vietnamese and English.
**Why:** Serve both domestic Vietnamese users and international/English-speaking clients.
**Requirements summary:**
- Vietnamese is default language
- Language toggle in header updates all text, navigation labels, form labels, tour names
- `document.documentElement.lang` updates on toggle
**Acceptance bar:** Every user-visible string changes language; no hardcoded Vietnamese strings in components.

### F3. Lead Generation Form
**Goal:** Capture traveler intent and redirect to Facebook/Zalo chat with composed message.
**Why:** Primary conversion mechanism — no backend means chat-based consultation.
**Requirements summary:**
- 7 fields: full name, phone, destination (select), guests (number), travel time, group type (radio), channel (radio)
- Client-side validation with Vietnamese/English error messages
- On submit: compose localized message, open chat URL, show fallback textarea
- Track `LeadFormSubmit` Meta Pixel event
**Acceptance bar:** Form validates required fields, rejects invalid phone/guests, opens chat URL, generates correct bilingual message.

### F4. Meta Pixel Tracking
**Goal:** Track user interactions for ad campaign measurement.
**Why:** Enable ad spend optimization and conversion tracking.
**Requirements summary:**
- Initialize Meta Pixel from `VITE_META_PIXEL_ID` env var
- Track events: `ClickHeroQuote`, `ClickHeroFacebook`, `ClickCallHeader`, `ClickTourQuote`, `ClickQuoteFacebook`, `ClickQuoteZalo`, `LeadFormSubmit`
- Dev mode logs events to console instead of sending
**Acceptance bar:** Pixel ID loaded from env, events fire on interaction, no errors when ID is empty.

### F5. Mobile Experience
**Goal:** Optimized mobile browsing with persistent call-to-action.
**Why:** Majority of traffic from mobile devices, especially via social media links.
**Requirements summary:**
- Fixed bottom bar with quote CTA on mobile
- Collapsible hamburger menu
- No horizontal scroll or overlapping elements
- Touch-friendly tap targets (min 44px)
**Acceptance bar:** Mobile viewport renders cleanly, CTA visible at all times, menu opens/closes.

### F6. Docker Deployment
**Goal:** Single-command Docker deployment with Nginx serving static build.
**Why:** Consistent, reproducible deployment across local and production.
**Requirements summary:**
- Multi-stage Dockerfile (node:22 build → nginx:1.27 runtime)
- Nginx with security headers and SPA fallback
- docker-compose.yml maps port 22:80
- Cloudflare Tunnel routes `ttravel.cppsw.com`
**Acceptance bar:** `docker compose up --build` serves site at localhost:22, all assets cached correctly.

## 5. Solution Context

### 5.1 Key Entities (high level)
| Entity | Description |
|--------|-------------|
| Tour | A packaged tour with category, title, duration, price, image, highlights |
| TourCategory | Regional grouping (Southeast Asia, Northeast Asia, China/HK/Taiwan) |
| AudiencePath | Consultation path for a user segment (family or business) |
| ValueProposition | Why-choose-Ttravel selling point with icon and description |
| CaseStudy | Sample outbound program with title, result, placeholder note |
| ProcessStep | Consultation workflow step with number, icon, title, description |
| FaqItem | Question/answer pair for common concerns |
| LeadFormData | Form submission with name, phone, destination, guests, travel time, group type, channel |

### 5.2 UI Pages (high level)
Single page with anchor-based sections:
| Section ID | Purpose |
|------------|---------|
| `#paths` | Two consultation paths (family vs business) |
| `#tours` | Tabbed tour catalog by region |
| `#why` | Why choose Ttravel value propositions |
| `#cases` | Case study cards |
| `#faq` | FAQ accordion |
| `#quote` | Lead generation form |

## 6. Non-Functional Requirements (summary)
- Page loads within 3 seconds on 3G connection (first contentful paint)
- No horizontal scroll on any viewport width >= 320px
- All interactive elements have visible focus states
- `prefers-reduced-motion` respected
- No external scripts loaded at page render (blocking)
- All images use `loading="lazy"` except hero (uses `fetchPriority="high"`)

## 7. Milestones (high level)

| ID | Name | Duration | Exit Gate |
|----|------|----------|-----------|
| M0 | Initial landing page build | 1 week | `npm run build` passes, Docker serves site |
| M1 | Bilingual i18n complete | 1 week | All strings localized, language toggle works |
| M2 | Lead form + chat integration | 1 week | Form validates, composes message, opens chat |
| M3 | Meta Pixel + deployment | 1 week | Pixel fires, Cloudflare Tunnel routes |
| M4 | Content review + launch readiness | 1 week | Launch checklist passes, placeholder assets noted |

Detail in `ROADMAP.md`.

## 8. Risks

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Placeholder images used in ad campaigns | High | Brand trust, ad performance | Replace with real assets before major ad spend |
| Cloudflare Tunnel port conflict (port 22) | Medium | Service unavailable | Check SSH conflict, use alternate port if needed |
| No legal/travel license info on site | High | Compliance risk | Add before launch per launch-checklist.md |
| No backend for lead storage | N/A | Leads lost if chat doesn't open | Form shows fallback textarea with full message |
| Unsplash images may not reflect actual tours | Medium | Misleading expectations | Replace with real tour photography |

## 9. Doc Set

Project archetype: **Web App (UI-only, no backend/API/DB)**

| # | Document | Status | Reason |
|---|----------|--------|--------|
| 1 | PRD | Included | MANDATORY |
| 2 | TECHSTACK | Included | MANDATORY |
| 3 | ARCHITECTURE | Included | MANDATORY |
| 4 | BUSINESS_RULES | Skipped | No policy/compliance constraints beyond launch checklist |
| 5 | SRS | Included | MANDATORY |
| 6 | USECASES | Skipped | Simple single-page flow — UserFlows suffice |
| 7 | USERFLOWS | Included | End-to-end user journeys needed for marketing flows |
| 8 | SITEMAP | Included | UI surface documentation for single-page nav |
| 9 | DESIGN | Included | Visual design system with brand tokens |
| 10 | DATABASE | Skipped | No database — static SPA |
| 11 | API_REFERENCE | Skipped | No API endpoints |
| 12 | TESTCASES | Included | MANDATORY |
| 13 | ROADMAP | Included | MANDATORY |
| 14 | EXTERNAL_DOCS | Included | External services (Meta Pixel, Cloudflare, Unsplash, fonts) |

## 10. Open Questions

1. Should the lead form be enhanced with server-side submission (e.g. webhook, email API) to ensure leads are captured even if chat popup is blocked? *Suggested: Add webhook fallback in M4+.*
2. Should real tour photography and case study data be collected before the next marketing push? *Suggested: Yes, placeholder note already present in code.*
3. Should Google Analytics or other analytics be added alongside Meta Pixel? *Suggested: Evaluate after initial ad campaign results.*

## 11. Resolved Decisions

| # | Question | Decision | Date | Rationale |
|---|----------|----------|------|-----------|
| 1 | Single-page or multi-page? | Single page with anchor navigation | 2026-05-22 | Landing page purpose, simpler deployment |
| 2 | Backend for lead storage? | No backend — chat-based consultation | 2026-05-22 | Keep deployment simple, direct consultant contact |
| 3 | Which languages? | Vietnamese default + English toggle | 2026-05-22 | Primary market is Vietnamese; English for international clients |
| 4 | Which social channels? | Facebook Messenger + Zalo | 2026-05-22 | Most popular in Vietnam market |

## Change Log

| Version | Date | Author | Change |
|---------|------|--------|--------|
| 1.0.0 | 2026-05-24 | itsddvn | Initial extraction from codebase |
