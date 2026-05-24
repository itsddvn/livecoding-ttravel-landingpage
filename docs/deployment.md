# Ttravel Deployment

## Local Docker

Build and run the landing page locally:

```bash
docker compose up --build -d
```

The container serves Nginx on port `80` and maps it to local host port `22`:

```text
http://localhost:22
```

Port `22` is often used by SSH. If Docker cannot bind the port, stop or move the conflicting service before starting this compose stack.

## Environment

Create `.env` from `.env.example` and set public contact values:

```bash
cp .env.example .env
```

Only `VITE_` public values belong in this file. Do not put Cloudflare tunnel tokens or other secrets in the repository.

## Cloudflare Tunnel

The existing Cloudflare Tunnel should route:

```text
hostname: ttravel.cppsw.com
service:  http://localhost:22
```

If your tunnel uses a local `config.yml`, add only this hostname rule above the catch-all rule:

```yaml
ingress:
  - hostname: ttravel.cppsw.com
    service: http://localhost:22
  - service: http_status:404
```

If the tunnel is token-managed, update the public hostname in Cloudflare Zero Trust:

```text
Public Hostname: ttravel.cppsw.com
Service Type: HTTP
URL: localhost:22
```

Then verify:

```bash
curl -I http://localhost:22
curl -I https://ttravel.cppsw.com
```

If this Mac still resolves `ttravel.cppsw.com` to an older host such as `vn01-dev.cppsw.com`, flush the macOS DNS cache and test again:

```bash
sudo dscacheutil -flushcache
sudo killall -HUP mDNSResponder
```
