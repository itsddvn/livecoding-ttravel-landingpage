---
title: "Ttravel Landing Page Implementation Plan"
description: "Build and deploy a Dockerized Ttravel outbound Asia landing page on local host port 22 with Cloudflare Tunnel domain ttravel.cppsw.com."
status: completed
priority: P1
effort: 22h
branch: unknown
tags: [feature, frontend, infra, deployment]
blockedBy: []
blocks: []
created: 2026-05-22
---

# Ttravel Landing Page Implementation Plan

## Overview

Implement Ttravel landing page from approved brainstorm report. Page targets families/couples and company outbound clients, prioritizes Facebook Ads lead generation, shows 6-8 Asia tours with reference pricing, and runs in Docker on local host port `22`. Public domain: `ttravel.cppsw.com` via Cloudflare Tunnel.

## Source Context

- Brainstorm report: [Ttravel Landing Page Brainstorm](../reports/260522-2125-ttravel-landing-page-brainstorm.md)
- Project current state: no existing app files detected. Treat as greenfield build inside current project.

## Cross-Plan Dependencies

| Relationship | Plan | Status |
|---|---|---|
| None | - | - |

## Recommended Stack

- Frontend: Vite + React + TypeScript.
- Styling: Tailwind CSS with local design tokens.
- Icons: lucide-react.
- Runtime: static build served by Nginx container.
- Lead submit: click-to-chat first. Quote form formats visitor details and sends them into Facebook/Zalo chat; no webhook/backend required for version 1.
- Deployment: Docker Compose app service bound to host port `22`; Cloudflare Tunnel routes `https://ttravel.cppsw.com` to `http://localhost:22`.

Rationale:
- Landing page does not need Next.js/server rendering yet.
- Static build is simpler, faster, cheaper, and safer for Docker hosting.
- Click-to-chat lead capture avoids backend/database work before business process is known.

## Phases

| Phase | Name | Status |
|---|---|---|
| 1 | [Project Scaffold & Tooling](./phase-01-project-scaffold-tooling.md) | Completed |
| 2 | [Content Model & Assets](./phase-02-content-model-assets.md) | Completed |
| 3 | [Landing Page UI](./phase-03-landing-page-ui.md) | Completed |
| 4 | [Lead Capture & Tracking](./phase-04-lead-capture-tracking.md) | Completed |
| 5 | [Docker & Cloudflare Tunnel](./phase-05-docker-cloudflare-tunnel.md) | Completed |
| 6 | [QA, Performance & Launch Checklist](./phase-06-qa-performance-launch.md) | Completed |

## Implementation Principles

- Build the actual landing page as first screen, not a marketing placeholder.
- Mobile must be excellent because traffic comes from Facebook Ads.
- Keep design energetic and image-rich, but avoid cheap-tour look.
- Show reference prices without making price the only value.
- All Vietnamese public content must use correct Vietnamese diacritics. Do not ship unaccented Vietnamese copy except brand names, URLs, codes, or intentional technical identifiers.
- Use real photos/case studies when available; placeholders must be obvious and easy to replace.
- No booking/payment in version 1.
- Keep all contact URLs and phone/Zalo/Facebook values environment-configurable.

## Key Deliverables

- Responsive Vietnamese/English landing page with real i18n language switch.
- Vietnamese copy with full diacritics across headings, CTAs, forms, FAQs, metadata, chat templates, and image alt text.
- Section structure: hero, two consultation paths, tour tabs, why Ttravel, case studies, process, FAQ, final lead form.
- Quote form with validation.
- Facebook/Zalo CTA links.
- Dockerfile and docker-compose.yml exposing local host port `22`.
- Cloudflare Tunnel route update docs/snippet for existing local tunnel: `ttravel.cppsw.com` -> `http://localhost:22`.
- Launch checklist and QA notes.

## Dependencies

- Node.js and package manager available for local development.
- Docker and Docker Compose available on deployment host.
- Cloudflare account controls `cppsw.com`.
- Existing Cloudflare Tunnel running on this machine; implementation only adjusts route/config.
- Final business inputs before launch:
  - Facebook page URL.
  - Zalo link/phone.
  - Legal/company info.
  - Tour prices.
  - Real photos and case study data.

## Resolved Decisions

- Lead capture mode: resolved. Version 1 uses click-to-chat only; no webhook provider.
- Language mode: resolved. Version 1 includes full Vietnamese/English i18n.
- Cloudflare Tunnel mode: resolved. Tunnel already runs on this machine; do not add cloudflared service by default, only configure route to `localhost:22`.

## Handoff Command

Use this after approving the plan:

```bash
$dex:cook /Users/itsddvn/projects/live/nguyenthanhtung-tour/plans/260522-2129-ttravel-landing-page/plan.md
```
