# Phase 05 - Docker & Cloudflare Tunnel

## Context Links

- [Plan](./plan.md)
- [Brainstorm Report](../reports/260522-2125-ttravel-landing-page-brainstorm.md)

## Overview

Priority: P1  
Status: Completed  
Estimate: 4h

Containerize the landing page and route `ttravel.cppsw.com` through Cloudflare Tunnel to the app running on local host port `22`.

## Requirements

- Docker build must produce production static assets.
- Container should serve assets with Nginx.
- Host port must be `22`.
- Domain target: `https://ttravel.cppsw.com`.
- Existing Cloudflare Tunnel is already running on this machine; document/update route only.
- Do not include cloudflared service in default compose file.
- App should support SPA fallback if needed.

## Architecture

Recommended compose layout:

```yaml
services:
  ttravel-web:
    build: .
    ports:
      - "22:80"
    restart: unless-stopped
```

Tunnel routing:

- Existing local Cloudflare Tunnel should route hostname `ttravel.cppsw.com` to `http://localhost:22`.
- Implementation should inspect current tunnel config/location before editing.
- If tunnel is token-managed with no local config file, update public hostname in Cloudflare Zero Trust dashboard and document the required value.

## Related Code Files

- Create `/Users/itsddvn/projects/live/nguyenthanhtung-tour/Dockerfile`
- Create `/Users/itsddvn/projects/live/nguyenthanhtung-tour/docker-compose.yml`
- Create `/Users/itsddvn/projects/live/nguyenthanhtung-tour/nginx.conf`
- Create `/Users/itsddvn/projects/live/nguyenthanhtung-tour/.dockerignore`
- Create `/Users/itsddvn/projects/live/nguyenthanhtung-tour/docs/deployment.md`

## Implementation Steps

1. Add multi-stage Dockerfile:
   - Node build stage.
   - Nginx runtime stage.
2. Add `nginx.conf`:
   - Serve `/usr/share/nginx/html`.
   - Cache immutable assets.
   - Fallback to `index.html`.
3. Add compose service binding host port `22`.
4. Do not add `cloudflared` to default compose because tunnel already runs on machine.
5. Add deployment doc:
   - Build.
   - Run.
   - Verify local `http://localhost:22`.
   - Configure existing Cloudflare Tunnel route: `ttravel.cppsw.com` -> `http://localhost:22`.
   - Verify `https://ttravel.cppsw.com`.
6. Document how to find/update current tunnel config without committing credentials.

## Todo List

- [ ] Add Dockerfile.
- [ ] Add Nginx config.
- [ ] Add docker-compose.yml with port 22.
- [ ] Document/update existing Cloudflare Tunnel route.
- [ ] Add deployment docs.
- [ ] Verify container locally.

## Success Criteria

- `docker compose up --build` serves site at `http://localhost:22`.
- Existing Cloudflare Tunnel routes `ttravel.cppsw.com` to `http://localhost:22`.
- App survives restart.
- No Cloudflare credentials committed.

## Risks

- Cloudflare domain route requires account/DNS access. Mitigation: document exact steps and env requirement.
- Existing service may already use port 22. Mitigation: implementation must check before starting.
- Editing the wrong tunnel config can break other domains. Mitigation: inspect current tunnel config and change only the `ttravel.cppsw.com` route.

## Security Considerations

- Do not store tunnel token in git.
- Nginx should not expose hidden files.
- Use HTTPS through Cloudflare.
- Add security headers if they do not break assets.

## Next Steps

- Phase 06 validates UI, performance, Docker, and tunnel.
