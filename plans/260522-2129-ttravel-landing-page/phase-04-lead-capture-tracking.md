# Phase 04 - Lead Capture & Tracking

## Context Links

- [Plan](./plan.md)
- [Brainstorm Report](../reports/260522-2125-ttravel-landing-page-brainstorm.md)

## Overview

Priority: P1  
Status: Completed  
Estimate: 3h

Implement quote form validation, click-to-chat handoff, and basic analytics hooks for Facebook Ads measurement.

## Requirements

- Quote form fields:
  - Full name.
  - Phone/Zalo.
  - Destination of interest.
  - Guest count.
  - Expected travel time.
  - Group type: family/couple or business.
- Validate required fields on client.
- On valid submit, format the submitted fields into a chat message.
- Send the visitor to Facebook Messenger or Zalo; no webhook/backend in version 1.
- Track CTA clicks and form submissions in a safe wrapper.
- Prepare Meta Pixel integration through env-configurable pixel ID.
- Form labels, validation messages, generated chat message, and fallback copy must support Vietnamese and English.

## Architecture

Lead flow:

```text
Visitor -> QuoteForm -> validate -> build chat message
  -> open configured Facebook/Zalo chat URL
  -> show fallback copy if browser blocks popup/navigation
```

Tracking flow:

```text
CTA click -> tracking helper -> window.fbq if available -> console/dev noop fallback
```

## Related Code Files

- Create `/Users/itsddvn/projects/live/nguyenthanhtung-tour/src/lib/lead.ts`
- Create `/Users/itsddvn/projects/live/nguyenthanhtung-tour/src/lib/tracking.ts`
- Create or modify `/Users/itsddvn/projects/live/nguyenthanhtung-tour/src/components/sections/QuoteFormSection.tsx`
- Create `/Users/itsddvn/projects/live/nguyenthanhtung-tour/.env.example`

## Implementation Steps

1. Add `.env.example` with:
   - `VITE_FACEBOOK_URL`
   - `VITE_ZALO_URL`
   - `VITE_PHONE`
   - `VITE_META_PIXEL_ID`
2. Build form state and validation.
3. Implement submit handler:
   - Disable button during submit.
   - Build a concise consultation message from form values.
   - Open the selected/default chat channel.
   - Show fallback copy and chat buttons if navigation fails.
4. Implement `buildLeadMessage()` and `openChatWithLead()` helpers.
5. Implement `trackEvent()` helper.
6. Add CTA tracking:
   - Hero primary CTA.
   - Facebook CTA.
   - Zalo CTA.
   - Tour card CTA.
   - Form submit.
7. Add privacy note near form if collecting personal data.
8. Verify chat message content follows current selected language.

## Todo List

- [ ] Add env example.
- [ ] Add lead adapter.
- [ ] Add tracking adapter.
- [ ] Wire form validation.
- [ ] Add bilingual validation/chat message copy.
- [ ] Wire CTA links.
- [ ] Add privacy note.

## Success Criteria

- Form works without backend/webhook.
- Valid form submit opens Facebook/Zalo chat with lead context where the platform supports prefilled message or query text.
- Generated lead message respects selected language.
- CTA links use env values.
- No secret values are committed.
- Tracking fails gracefully if pixel not configured.

## Risks

- Facebook/Zalo may not support full prefilled messages in every browser/app path. Mitigation: show generated message text after submit so visitor can copy if needed.
- Poor lead quality if form too short. Mitigation: keep selected "vua du" field set from brainstorm.

## Security Considerations

- Never embed private tokens in frontend.
- No personal data stored by the site in version 1.
- Avoid collecting sensitive passport/visa details in this first form.

## Next Steps

- Phase 05 containerizes and exposes app.
