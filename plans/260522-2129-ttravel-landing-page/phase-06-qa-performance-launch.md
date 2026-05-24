# Phase 06 - QA, Performance & Launch Checklist

## Context Links

- [Plan](./plan.md)
- [Brainstorm Report](../reports/260522-2125-ttravel-landing-page-brainstorm.md)

## Overview

Priority: P1  
Status: Completed  
Estimate: 2h

Verify the landing page is visually correct, mobile-safe, fast enough for ads, and deployable through Docker/Cloudflare.

## Requirements

- Run build and lint.
- Run Docker container on local host port `22`.
- Verify mobile and desktop layouts.
- Check no text overlap.
- Check CTA links.
- Check form validation and click-to-chat fallback.
- Check basic SEO/social metadata.
- Check image sizes and alt text.
- Check full Vietnamese and English language flows.
- Check Vietnamese copy uses full diacritics in UI, metadata, form validation, chat templates, and image alt text.
- Check Cloudflare Tunnel route.

## Architecture

Validation layers:

```text
Code checks -> build -> Docker smoke test -> browser visual QA -> lead flow QA -> deployment QA
```

## Related Code Files

- Modify `/Users/itsddvn/projects/live/nguyenthanhtung-tour/index.html` for metadata.
- Modify deployment docs if test findings require.
- Add optional `/Users/itsddvn/projects/live/nguyenthanhtung-tour/docs/launch-checklist.md`.

## Implementation Steps

1. Run package build.
2. Run Docker build.
3. Start app on port `22`.
4. Open desktop viewport and inspect:
   - First screen.
   - Tour tabs.
   - Case studies.
   - FAQ.
   - Final form.
5. Open mobile viewport and inspect:
   - Header.
   - Sticky CTA if present.
   - Tour tabs/card overflow.
   - Form usability.
6. Test CTA links:
   - Facebook.
   - Zalo.
   - Phone if present.
7. Test form:
   - Empty submit validation.
   - Valid submit.
   - Click-to-chat fallback.
8. Check production metadata:
   - Title.
   - Description.
   - Open Graph image.
   - Canonical URL if known.
9. Check i18n:
   - Vietnamese default.
   - English switch works.
   - No mixed-language UI except brand terms.
   - No accidental unaccented Vietnamese in public-facing copy.
   - Long English text does not overflow.
10. Verify tunnel:
   - `https://ttravel.cppsw.com` loads.
   - HTTPS valid.
   - No mixed content.

## Todo List

- [ ] Build check.
- [ ] Docker smoke test.
- [ ] Desktop visual QA.
- [ ] Mobile visual QA.
- [ ] CTA/form QA.
- [ ] Metadata QA.
- [ ] Vietnamese/English i18n QA.
- [ ] Vietnamese diacritics QA.
- [ ] Cloudflare Tunnel QA.
- [ ] Launch checklist.

## Success Criteria

- Build succeeds.
- Docker serves on `localhost:22`.
- Public domain loads through Cloudflare Tunnel.
- Vietnamese and English versions are complete.
- Vietnamese copy is fully accented across public-facing surfaces.
- Mobile layout is polished.
- CTA and form flows work.
- No obvious placeholder trust claims remain before launch.

## Risks

- Incomplete real assets may weaken trust. Mitigation: replace with final photos before paid traffic.
- Facebook/Zalo prefilled message behavior may vary by device. Mitigation: test mobile and desktop, show generated message fallback.
- Ads tracking may be missing. Mitigation: Meta Pixel env can be added without code changes if planned correctly.

## Security Considerations

- Do not log personal lead data in production console.
- Do not store lead data locally in browser.
- Include privacy note near form.
- Confirm no personal lead data is persisted by frontend.

## Next Steps

- After QA passes, mark plan completed or create follow-up optimization plan after ad data.
