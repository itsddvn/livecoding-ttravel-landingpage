---
type: journal
created: 2026-05-22 21:50
status: completed
topic: ttravel landing page implementation
---

# Ttravel Landing Page Implementation

Implemented the planned Ttravel landing page as a Vite + React + TypeScript app with Tailwind, lucide-react icons, bilingual Vietnamese/English content, destination tabs, audience paths, case study placeholders, FAQ, and a quote form that generates a Facebook/Zalo consultation message.

Deployment now runs through Docker with Nginx mapped as `22:80`. The local app responds at `http://localhost:22`. Cloudflare Tunnel `local-dev` was updated with ingress `ttravel.cppsw.com -> http://localhost:22`, and the DNS hostname route was attached to tunnel `23356989-3b9a-4888-b994-9504b43f8c71`.

Verification completed:

- `npm run lint`
- `npm run build`
- `docker compose up --build -d`
- `curl -I http://localhost:22`
- Cloudflare edge check with explicit edge resolution returned `HTTP/2 200` and the Ttravel HTML.

Residual note: macOS local resolver still cached `ttravel.cppsw.com` as an alias to `vn01-dev.cppsw.com` at `160.187.146.45`; flushing DNS cache requires sudo. Cloudflare edge resolution verifies the new tunnel route.
