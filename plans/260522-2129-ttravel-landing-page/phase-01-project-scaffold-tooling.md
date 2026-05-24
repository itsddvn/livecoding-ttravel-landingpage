# Phase 01 - Project Scaffold & Tooling

## Context Links

- [Plan](./plan.md)
- [Brainstorm Report](../reports/260522-2125-ttravel-landing-page-brainstorm.md)

## Overview

Priority: P1  
Status: Completed  
Estimate: 3h

Create the frontend project foundation with Vite, React, TypeScript, Tailwind, lint/build scripts, and a clean directory structure.

## Requirements

- Initialize app in current project root unless existing files appear before implementation.
- Use TypeScript.
- Use Tailwind CSS and local CSS variables for brand tokens.
- Include lucide-react for UI icons.
- Add scripts for dev, build, preview, lint.
- Avoid unused starter content.

## Architecture

Suggested structure:

```text
src/
  app/
    App.tsx
  components/
    layout/
    sections/
    ui/
  content/
    landing.ts
  i18n/
    index.ts
    translations.ts
  lib/
    lead.ts
    tracking.ts
  styles/
    globals.css
public/
  images/
```

## Related Code Files

- Create `/Users/itsddvn/projects/live/nguyenthanhtung-tour/package.json`
- Create `/Users/itsddvn/projects/live/nguyenthanhtung-tour/index.html`
- Create `/Users/itsddvn/projects/live/nguyenthanhtung-tour/vite.config.ts`
- Create `/Users/itsddvn/projects/live/nguyenthanhtung-tour/tsconfig.json`
- Create `/Users/itsddvn/projects/live/nguyenthanhtung-tour/tailwind.config.ts`
- Create `/Users/itsddvn/projects/live/nguyenthanhtung-tour/src/`
- Create `/Users/itsddvn/projects/live/nguyenthanhtung-tour/src/i18n/`

## Implementation Steps

1. Scaffold Vite React TypeScript app.
2. Install Tailwind, PostCSS/autoprefixer if needed, lucide-react.
3. Define base CSS reset and brand variables:
   - Sunny yellow.
   - Earth brown.
   - Warm white.
   - Charcoal text.
   - Light sand background.
4. Create placeholder app shell with header and empty section slots.
5. Add simple i18n provider/hook for `vi` and `en`.
6. Verify `npm run build` works before adding complex UI.

## Todo List

- [ ] Create package and config files.
- [ ] Create source directory structure.
- [ ] Add styling foundation.
- [ ] Add i18n foundation.
- [ ] Add app shell.
- [ ] Verify local build.

## Success Criteria

- App starts locally.
- Build succeeds.
- No default Vite demo remains.
- CSS variables and Tailwind classes usable.

## Risks

- Overbuilding framework setup. Mitigation: keep static Vite app.
- Color palette becoming one-note. Mitigation: include warm neutral and charcoal contrast.

## Security Considerations

- No secrets in client source.
- Environment variables for public URLs must use `VITE_` prefix only for non-secret values.

## Next Steps

- Phase 02 defines content model and placeholder data.
