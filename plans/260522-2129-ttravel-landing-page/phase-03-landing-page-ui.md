# Phase 03 - Landing Page UI

## Context Links

- [Plan](./plan.md)
- [Brainstorm Report](../reports/260522-2125-ttravel-landing-page-brainstorm.md)

## Overview

Priority: P1  
Status: Completed  
Estimate: 7h

Build the complete responsive landing page using approved Direction B: outbound + family hybrid, with social-ad conversion rhythm.

## Requirements

- First viewport must clearly show Ttravel, core offer, CTA, and strong outbound visual.
- Mobile-first interactions must be smooth.
- Page sections:
  1. Header.
  2. Hero.
  3. Two consultation paths.
  4. Featured Asia tours with tabs.
  5. Why choose Ttravel.
  6. Company outbound case studies.
  7. Process.
  8. FAQ.
  9. Final CTA + form.
  10. Footer.
- Full language switch must update all visible page copy between Vietnamese and English.
- Vietnamese UI copy must render with correct diacritics everywhere; no unaccented Vietnamese placeholders in public UI.
- No card-inside-card layout.
- Use icons where useful.
- Keep cards radius 8px or less.
- Avoid oversized marketing hero that hides next section on common screens.

## Architecture

Components:

```text
src/components/sections/Header.tsx
src/components/sections/Hero.tsx
src/components/sections/AudiencePaths.tsx
src/components/sections/TourTabs.tsx
src/components/sections/WhyTtravel.tsx
src/components/sections/CaseStudies.tsx
src/components/sections/Process.tsx
src/components/sections/Faq.tsx
src/components/sections/QuoteFormSection.tsx
src/components/sections/Footer.tsx
src/components/ui/Button.tsx
src/components/ui/Tabs.tsx
src/components/ui/Accordion.tsx
src/i18n/index.ts
```

## Related Code Files

- Create section components under `/Users/itsddvn/projects/live/nguyenthanhtung-tour/src/components/sections/`
- Create UI primitives under `/Users/itsddvn/projects/live/nguyenthanhtung-tour/src/components/ui/`
- Modify `/Users/itsddvn/projects/live/nguyenthanhtung-tour/src/app/App.tsx`
- Modify `/Users/itsddvn/projects/live/nguyenthanhtung-tour/src/styles/globals.css`

## Implementation Steps

1. Build header with Ttravel wordmark and nav anchors.
2. Add language switch in header: `VI` / `EN`.
3. Build hero:
   - Headline: "Ttravel thiết kế hành trình Châu Á cho gia đình và doanh nghiệp".
   - CTA: "Nhận báo giá tour riêng".
   - Secondary CTA: "Nhắn Facebook".
   - Hero image area using actual image or high-quality placeholder.
4. Build audience paths with two clear panels:
   - Family/couple.
   - Business outbound.
5. Build tour tabs with stable mobile layout and no layout shift.
6. Build why-choose section using compact icon/value blocks.
7. Build case studies as repeated cards with real-photo slots.
8. Build process as responsive steps.
9. Build FAQ accordion.
10. Build final CTA/form section.
11. Add sticky mobile CTA if it does not cover content.
12. Verify text wrapping on mobile in both languages.

## Todo List

- [ ] Header and hero.
- [ ] Language switch.
- [ ] Audience path section.
- [ ] Tour tabs.
- [ ] Value props.
- [ ] Case studies.
- [ ] Process.
- [ ] FAQ.
- [ ] Final CTA/form.
- [ ] Responsive polish.

## Success Criteria

- Page looks complete on desktop and mobile.
- Language switch changes all visible strings.
- All Vietnamese visible strings use correct diacritics.
- CTA appears above fold and near final section.
- Family and business audiences both understand where to go.
- Tour tabs are usable on narrow screens.
- No overlapping text or unstable layout.
- English strings do not overflow buttons/cards.

## Risks

- Yellow/brown theme can feel dated. Mitigation: use warm neutrals, strong photos, restrained brown.
- B2B hero can alienate families. Mitigation: hero copy and second section immediately clarify both paths.
- Too many cards can feel noisy. Mitigation: tabs and compact visual hierarchy.

## Security Considerations

- External image sources should be avoided for production if possible; host optimized local assets.
- Add `rel="noopener noreferrer"` for external links.

## Next Steps

- Phase 04 wires form behavior and tracking.
