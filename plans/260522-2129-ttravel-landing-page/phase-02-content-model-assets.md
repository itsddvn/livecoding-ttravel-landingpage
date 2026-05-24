# Phase 02 - Content Model & Assets

## Context Links

- [Plan](./plan.md)
- [Brainstorm Report](../reports/260522-2125-ttravel-landing-page-brainstorm.md)

## Overview

Priority: P1  
Status: Completed  
Estimate: 3h

Translate the brainstorm into structured content objects so UI sections stay simple and future updates are easy.

## Requirements

- Define typed content for all landing sections.
- Prepare 6-8 tour items across destination tabs.
- Include case study placeholders clearly marked for replacement.
- Include FAQ entries covering price, itinerary, deposit, cancellation, visa, passport, insurance, tour leader.
- Provide complete Vietnamese and English copy for all public UI content.
- Keep Vietnamese as default language.
- Vietnamese copy must be fully accented for all public-facing content, including headings, buttons, form labels, validation messages, FAQ, SEO/social metadata, chat message templates, and image alt text.
- Add language toggle for `VI` and `EN`.

## Architecture

Use `src/content/landing.ts` plus `src/i18n/translations.ts` as source for:

- Brand metadata.
- CTA labels.
- Nav labels.
- Hero content.
- Audience paths.
- Tour categories and cards.
- Value props.
- Case studies.
- Process steps.
- FAQ.
- Form options.
- Vietnamese and English labels/copy for all sections.

## Related Code Files

- Create `/Users/itsddvn/projects/live/nguyenthanhtung-tour/src/content/landing.ts`
- Create `/Users/itsddvn/projects/live/nguyenthanhtung-tour/src/i18n/translations.ts`
- Create `/Users/itsddvn/projects/live/nguyenthanhtung-tour/src/i18n/index.ts`
- Add images under `/Users/itsddvn/projects/live/nguyenthanhtung-tour/public/images/`
- Optionally create `/Users/itsddvn/projects/live/nguyenthanhtung-tour/src/types/content.ts`

## Implementation Steps

1. Create typed content objects with `vi` and `en` text.
   - Reject unaccented Vietnamese in `vi` copy unless it is a brand name, URL, code, slug, or intentional technical identifier.
2. Use placeholder URLs or local placeholder images only when real assets missing.
3. Set destination tabs:
   - Southeast Asia.
   - Northeast Asia.
   - China/Hong Kong/Taiwan.
4. Add suggested tours:
   - Thailand.
   - Singapore - Malaysia.
   - China.
   - Taiwan.
   - Hong Kong.
   - Korea.
   - Japan.
   - Bali or Malaysia.
5. Add form group type options:
   - Family/couple.
   - Business outbound.
6. Add public config placeholders:
   - Facebook URL.
   - Zalo URL.
   - Phone.
   - Pre-filled chat message template.
7. Add full English translations for:
   - Hero.
   - Navigation.
   - Audience paths.
   - Tour categories/cards.
   - Value props.
   - Case studies.
   - Process.
   - FAQ.
   - Quote form labels/errors.
   - Footer.

## Todo List

- [ ] Create content model.
- [ ] Add full Vietnamese copy with correct diacritics.
- [ ] Add full English copy.
- [ ] Add i18n language toggle data.
- [ ] Add tour data.
- [ ] Add FAQ data.
- [ ] Add process data.
- [ ] Add case study placeholders.
- [ ] Add image placeholder strategy.

## Success Criteria

- UI can render from content file without hard-coded copy scattered across components.
- Every public string has Vietnamese and English version.
- Vietnamese is default, English is available through switch.
- Vietnamese strings are fully accented and do not contain accidental unaccented words.
- Placeholder content is launch-safe only if clearly generic; real business claims must be marked.
- Copy follows approved tone: professional, clear, trustworthy, energetic.

## Risks

- Fake trust metrics can create credibility risk. Mitigation: use neutral placeholders until real data provided.
- Translation quality can feel generic. Mitigation: write English as natural travel/business copy, not literal word-for-word translation.

## Security Considerations

- Do not include private customer details in case studies without permission.
- Avoid exposing internal supplier prices or private contracts.

## Next Steps

- Phase 03 builds UI sections from structured content.
