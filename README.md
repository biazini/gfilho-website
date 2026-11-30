<p align="center"><img src="site/favicon.svg" alt="" width="72" height="72"></p>

<h1 align="center">guilhermefilho.com</h1>

<p align="center">Source of <a href="https://guilhermefilho.com/">guilhermefilho.com</a>, the personal site of Guilherme Filho:<br>platform and infrastructure engineer working on hybrid cloud and automation.</p>

A static, single-page site: plain HTML, CSS and two small JavaScript files. No framework, no build step, no analytics, no cookies set by the site and no third-party requests at runtime. It is served by nginx in an LXC container (CT 107) on a Proxmox VE host and published through a Cloudflare Tunnel, so the origin is never exposed to the internet. Only visitors in Portugal (and verified search and link-preview bots) are let through.

| | |
|---|---|
| **Live site** | <https://guilhermefilho.com/> |
| **Stack** | HTML5, CSS, vanilla JavaScript · nginx 1.26 (Debian 13 LXC on Proxmox VE) · Cloudflare Tunnel |
| **Security** | Strict same-origin CSP, security headers on every response, loopback-only origin, HTTPS-only canonical host, Portugal-only access at the edge, [security.txt](https://guilhermefilho.com/.well-known/security.txt) |
| **Quality** | W3C-valid HTML and CSS · WCAG 2.2 AA · Lighthouse 100 for accessibility, best practices and SEO |

<p align="center"><img src="site/og-image.png" alt="guilhermefilho.com social preview" width="420"></p>

## Contents

1. [Features](#1-features)
2. [Architecture](#2-architecture)
3. [Request handling](#3-request-handling)
4. [Repository layout](#4-repository-layout)
5. [Working on the site](#5-working-on-the-site)
6. [Design notes](#6-design-notes)
7. [Images and diagrams](#7-images-and-diagrams)
8. [Checking a release](#8-checking-a-release)
9. [Monitoring](#9-monitoring)
10. [Security](#10-security)
11. [Licenses](#11-licenses)

---

## 1. Features

- **One page, two columns:** on wide screens a fixed identity column (photo, name, role, section index, email and links) sits beside a reading column with About (including the toolbox), Work, Homelab, Articles and Contact; the index marks the section being read. Below 1024 px it becomes one column and the section titles stick while scrolling.
- **Case studies:** each project links to a dedicated page under `/cases/` written in the STAR format (Situation, Task, Action, Result), with the measured results first. Every page has its own URL, so it can be shared directly.
- **Light and dark themes:** the page follows the operating system; the header button overrides it and remembers the choice. The theme is applied before the first paint, so there is no flash.
- **Accessible:** semantic landmarks, a skip link, visible focus, tap targets of at least 24 px and colour contrast that meets WCAG 2.2 AA in both themes.
- **Fast:** self-hosted, subset fonts; no render-blocking third-party code; long cache lifetimes for files whose names never change.
- **Search and sharing:** Open Graph and Twitter card metadata, JSON-LD `Person` data, `sitemap.xml`, `robots.txt` and a web app manifest.
- **Private by design:** nothing is loaded from other domains, and nothing is stored about visitors (the only `localStorage` entry is the visitor's own theme choice).

## 2. Architecture

![guilhermefilho.com hosting architecture](docs/architecture/gfilho-hosting-architecture.png)

*Figure 1. Hosting architecture (source: [`gfilho-hosting-architecture.drawio`](docs/architecture/gfilho-hosting-architecture.drawio))*

Visitors reach Cloudflare over HTTPS. Cloudflare terminates TLS and forwards the request through a named tunnel to `cloudflared`, which runs as a systemd service inside CT 107 and keeps an **outbound-only** connection to Cloudflare. `cloudflared` passes the request to nginx on `localhost:8088`. nginx listens on loopback only, so the origin cannot be reached from the network, even from the local LAN.

| Component | Where | Responsibility |
|---|---|---|
| Cloudflare edge | Cloudflare | DNS (proxied records), edge certificate, TLS 1.2+, HSTS (6 months, no subdomains, no preload), Always Use HTTPS, static asset cache, email obfuscation, and a custom WAF rule that blocks requests from outside Portugal unless Cloudflare verified the client as a known bot: `(ip.src.country ne "PT" and not cf.client.bot)`. |
| Tunnel ingress | CT 107, `/etc/cloudflared/config.yml` | Locally managed tunnel `gfilho-web`; routes `guilhermefilho.com` and `www.guilhermefilho.com` to `http://localhost:8088`; every other host name gets a 404. |
| `cloudflared` | CT 107, systemd | Holds the tunnel open. No inbound port is needed on the host or the router. |
| nginx, production | `127.0.0.1:8088` | Serves `/var/www/html`, the live site. |
| nginx, staging | `127.0.0.1:8089` | Serves `/var/www/gfilho-staging` for local previews; never published. |
| nginx, status | `127.0.0.1:8090` | `stub_status` counters for the monitoring stack; loopback only. |
| `deploy/deploy.sh` | CT 107 | Publishes `site/` to staging or production, with a backup and a smoke test. |
| Backups | `/var/backups/gfilho` | One snapshot of the target per deploy (and of the nginx configuration per install), readable by root only. |
| Monitoring | CT 107, Docker, loopback ports | Prometheus, Loki, Alloy, exporters and Grafana; Grafana is published on the home network only, as `https://grafana.lab.guilhermefilho.com` through the Nginx Proxy Manager ([9. Monitoring](#9-monitoring)). |
| Source repository | GitHub | `main` is protected by a ruleset (no deletion, no force push); secret scanning, push protection and private vulnerability reporting are on. |

## 3. Request handling

![How nginx answers a request](docs/architecture/gfilho-request-handling.png)

*Figure 2. Request handling in nginx (source: [`gfilho-request-handling.drawio`](docs/architecture/gfilho-request-handling.drawio))*

Both server blocks include the same snippet, [`deploy/nginx/gfilho-common.conf`](deploy/nginx/gfilho-common.conf), so staging behaves exactly like production:

1. **Canonical host.** Requests for `www.guilhermefilho.com`, or requests that reached Cloudflare over plain HTTP (the `CF-Visitor` header carries `"scheme":"http"`), get a `301` to `https://guilhermefilho.com` with the same path.
2. **Hidden files.** Dotfiles (except `/.well-known/`), editor leftovers and backup files (`.bak`, `.old`, `.orig`, `.swp`, `~` and similar) always return `404`, even if one ends up in the web root by mistake.
3. **Directories.** A directory without the trailing slash (`/cases/self-healing`) gets a **relative** `301` to `/cases/self-healing/` (`absolute_redirect off`, so nginx never sends its internal `:8088` port). `/cases/` itself redirects to `/#work`, and any other directory without an `index.html` (`/assets/`, `/.well-known/`) gets the 404 page instead of nginx's default 403.
4. **Static files.** Anything else is served from the web root with `try_files`; a missing file gets the custom `/404.html` page with a real `404` status. Missing files are not written to `error.log` (`log_not_found off`): bots probing for WordPress or `.env` files would bury real errors. They stay in the access log and on the dashboard's Top 404s.

Security headers are set at server level with `always`, so they are sent on every response, including redirects and errors:

| Header | Value | Purpose |
|---|---|---|
| `Content-Security-Policy` | `default-src 'none'`; scripts, styles, images, fonts, manifest and connections from `'self'` only; `base-uri 'none'`; `form-action 'none'`; `frame-ancestors 'none'` | Only the site's own files can load or run; no inline code. |
| `X-Content-Type-Options` | `nosniff` | Browsers trust the declared content type. |
| `X-Frame-Options` | `DENY` | The page cannot be framed (with `frame-ancestors` for modern browsers). |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Other sites see only the origin, never the full URL. |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=(), usb=()` | Powerful browser features are switched off. |
| `Cross-Origin-Opener-Policy` | `same-origin` | Isolates the page from windows opened by other sites. |

HSTS is set by Cloudflare at the edge, and `server_tokens off` hides the nginx version.

Cache lifetimes depend on the path:

| Path | Lifetime | Why |
|---|---|---|
| HTML (`/`, `/404.html`) | revalidated on every visit (ETag) | Content changes show up immediately. |
| `/assets/fonts/` | 1 year | Font files are never changed in place. |
| `/assets/img/` | 30 days | Photos and app icons rarely change. |
| `/assets/css/`, `/assets/js/` | 1 hour | Bump `?v=` on the page when they change (see [conventions](#55-conventions)). |
| Icons, manifest, `.xml`, `.txt` | 1 day | Favicons, `sitemap.xml`, `robots.txt`, `security.txt`. |

## 4. Repository layout

```text
.
├── site/                        What gets published (the web root)
│   ├── index.html               The page
│   ├── 404.html                 Not-found page
│   ├── cases/<slug>/index.html  Project case studies (STAR), linked from the Work section
│   ├── assets/css/main.css      All styles (design tokens for both themes at the top)
│   ├── assets/js/theme.js       Applies the saved light/dark choice before the first paint
│   ├── assets/js/main.js        Theme switch, footer year, section index highlight
│   ├── assets/fonts/            Hanken Grotesk (latin subset) and its licence
│   ├── assets/img/              Profile photo and app icons
│   ├── .well-known/security.txt Security contact (RFC 9116)
│   └── favicon.svg / .ico, apple-touch-icon.png, og-image.png,
│       site.webmanifest, robots.txt, sitemap.xml
├── deploy/
│   ├── deploy.sh                Publish site/ to staging or production (backup, sync, smoke test)
│   ├── install-nginx.sh         Install the nginx configuration (rolls back if `nginx -t` fails)
│   ├── nginx/                   Server blocks, security headers, cache rules, redirects, stub_status
│   └── systemd/                 nginx drop-in: restart automatically if it dies
├── monitoring/                  Exporters and Alloy for the gfhomelab observability stack (Docker Compose)
│   ├── install-monitoring.sh    Install or update the stack and reload what changed (run as root in CT 107)
│   ├── grafana/build-dashboard.mjs  Source of the dashboard; writes grafana/dashboards/gfilho.json
│   ├── prometheus/rules.test.yml    promtool unit tests for the alert rules and dashboard expressions
│   └── tests/                   check-queries.py, check-values.py, query-timings.py: validate the dashboard
├── docs/architecture/           Diagrams: draw.io sources and PNG exports
├── tools/
│   ├── build-images.ps1         Regenerate og-image.png, the icons and favicon.ico with headless Chrome
│   └── og-image.html, icon.html, logo-full-bleed.svg
├── .github/                     Security policy, contributing notes, code of conduct, templates
└── LICENSE                      MIT License (code and configuration)
```

## 5. Working on the site

### 5.1 Prerequisites

| Requirement | Used for |
|---|---|
| LXC 107 (`gfilho-web`, 10.10.10.26) on Proxmox VE: Debian 13, unprivileged, `nesting=1,keyctl=1`, with nginx, `rsync`, `curl`, `git` and `nftables`. The repository is a host folder (`/srv/gfilho-website`) mounted at `/opt/gfilho-website`, pushed with the write deploy key `gfilho-ct107-write` | Serving and deploying the site (run the scripts as root inside the CT: `pct enter 107`). |
| Docker Engine with the Compose plugin (inside CT 107) | The monitoring stack ([9. Monitoring](#9-monitoring)) and the throwaway containers that regenerate images. Not needed to serve the site. |
| `cloudflared` with the locally managed tunnel `gfilho-web` (`/etc/cloudflared/config.yml`: ingress for `guilhermefilho.com` and `www` to `http://localhost:8088`, metrics on `127.0.0.1:20241`; credentials in `/etc/cloudflared/<tunnel-id>.json`, root only) | Publishing production. Not needed to work on staging. |
| Docker (in CT 107), or Google Chrome on Windows | Regenerating images (see [7](#7-images-and-diagrams)). |
| A code editor; optionally VS Code with the Draw.io Integration extension (`hediet.vscode-drawio`) | Editing the page and the diagrams. |

### 5.2 Release workflow

![Release workflow and deploy pipeline](docs/architecture/gfilho-deploy-pipeline.png)

*Figure 3. Release workflow and deploy pipeline (source: [`gfilho-deploy-pipeline.drawio`](docs/architecture/gfilho-deploy-pipeline.drawio))*

Edit the files under `site/`, preview them on staging, then publish. Inside CT 107 (`pct enter 107`), as root, in `/opt/gfilho-website`:

```bash
# one-time, and again after changing deploy/nginx/*
bash deploy/install-nginx.sh

# preview at http://localhost:8089/
bash deploy/deploy.sh staging

# publish to https://guilhermefilho.com/
bash deploy/deploy.sh production
```

`install-nginx.sh` backs up the current nginx configuration first and restores it automatically if `nginx -t` fails. It also installs a systemd drop-in (`deploy/systemd/nginx-restart.conf`) so that nginx restarts by itself if it ever dies; the stock Ubuntu unit has no restart policy. If the listen addresses changed, it restarts nginx instead of reloading it, because a reload cannot move an existing socket from `0.0.0.0` to loopback.

### 5.3 What `deploy.sh` does

1. Checks that it runs as root and that `site/index.html` exists.
2. For every page listed in `site/sitemap.xml` whose HTML differs from the deployed copy, sets that page’s `<lastmod>` to today. Commit the file together with the page.
3. Reads `Expires:` in `site/.well-known/security.txt` and prints a warning, with a renewal date one year ahead, from 30 days before it expires. The deploy carries on either way.
4. Copies the current target to `/var/backups/gfilho/<timestamp>-<target>/`.
5. Makes the target an exact copy of `site/` with `rsync --delete --delete-excluded`. Dotfiles and backup files are never published, except `/.well-known/`.
6. Checks that `/` returns `200` and `/no-such-page` returns `404`. If not, it exits with an error and prints the command that restores the backup.

### 5.4 Rolling back

Every deploy leaves a snapshot. To put one back:

```bash
ls /var/backups/gfilho/
rsync -a --delete /var/backups/gfilho/<snapshot>/ /var/www/html/
```

Snapshots ending in `-nginx` hold the nginx configuration (`sites-available`, `sites-enabled`, `snippets` and the systemd drop-in) from before an `install-nginx.sh` run.

### 5.5 Conventions

- **Work and Articles:** the newest goes first. Each entry is an `<li class="row">` whose title link covers the whole row; a secondary link inside the row needs `class="sub-link"` so it stays clickable above it.
- **Case studies:** copy an existing `site/cases/<slug>/index.html`, keep the four STAR sections and the results strip, and use only measured, published numbers (say where they were measured). Add a row to the Work section, a `<url>` to `sitemap.xml`, and point the "Next case study" links of the other pages at it. The page includes only the icons it uses in its own sprite.
- **Cache busting:** CSS and JS are cached for an hour. After changing them, bump `?v=` in the `<link>` and `<script>` tags of `index.html`, `404.html` and every page under `site/cases/`.
- **Sitemap:** `deploy.sh` keeps `<lastmod>` up to date (see [5.3](#53-what-deploysh-does)); commit the updated `sitemap.xml` together with the page.
- **security.txt:** `site/.well-known/security.txt` ([RFC 9116](https://www.rfc-editor.org/rfc/rfc9116)) expires on 2027-10-18. Update the `Expires:` line by hand when `deploy.sh` warns, and deploy again.
- **CSP:** the policy only allows same-origin resources. Inline `<script>` blocks and `style=""` attributes are blocked, so keep styles in `main.css` and code in `main.js`. `theme.js` is the one script loaded before the stylesheet; the JSON-LD block is data, not script, and is not affected.
- **Footer year:** set by `main.js` from the visitor's clock; the year written in the HTML is only a fallback for clients without JavaScript.

## 6. Design notes

- **Themes:** the dark and light colour tokens live at the top of `main.css`, and both blocks must stay in sync. Without a saved choice the page follows the OS (`prefers-color-scheme`); the header button saves the visitor's choice in `localStorage`, and `theme.js` applies it before the stylesheet loads. The two `theme-color` meta tags (`#0B111C` dark, `#F3F5F8` light) are updated by `main.js` when the theme changes.
- **Typography:** Hanken Grotesk only, self-hosted as a latin-subset variable WOFF2 file. All sizes are in `rem`, and the root size grows on very wide screens (112.5% from 1800 px, 125% from 2400 px, 137.5% from 3200 px), so the page keeps its proportions on a 4K monitor at 100% scaling.
- **Voice:** first person and plain. Numbers appear inside the sentence that explains them, with a link to where they were measured; there is no stand-alone stat strip.
- **Hover:** a Work or Articles row lifts to `--surface` on hover and the other rows dim to 55%, only on devices that can hover.
- **Logo:** three isometric slabs on a midnight-blue tile (see [7. Images and diagrams](#7-images-and-diagrams)); it is the favicon and app icon, while the pages use the profile photo as their mark.

## 7. Images and diagrams

**Logo.** The source is `site/favicon.svg`. The same artwork is inlined as the `#logo` symbol at the top of `index.html` (used in the header and footer), so keep the two in sync. `tools/logo-full-bleed.svg` is the edge-to-edge variant used for `apple-touch-icon.png`, because iOS rounds the corners itself.

**Generated images.** `og-image.png` (the 1200×630 social preview), the PNG icons and `favicon.ico` are generated from `tools/*.html` with headless Chrome. In CT 107, the social preview is rendered in a throwaway container:

```bash
docker run --rm -v /opt/gfilho-website:/w debian:trixie bash -c 'apt-get update -qq && apt-get install -y -qq chromium >/dev/null && \
  chromium --headless=new --no-sandbox --disable-gpu --hide-scrollbars --allow-file-access-from-files --default-background-color=00000000 \
  --force-device-scale-factor=1 --window-size=1200,630 --screenshot=/w/site/og-image.png --virtual-time-budget=3000 file:///w/tools/og-image.html'
```

The full set (icons and `favicon.ico` too) is still built on Windows with Google Chrome installed:

```powershell
powershell -ExecutionPolicy Bypass -File tools\build-images.ps1
```

After regenerating, bump `?v=` on the icon, manifest and `og:image` URLs in `index.html` and `404.html` (and on the icons in `site.webmanifest`), so browsers and link previews fetch the new files.

**Diagrams.** The figures in this README are drawn in [draw.io](https://www.drawio.com/). The `.drawio` files in `docs/architecture/` are the sources; open them in draw.io or in VS Code with the Draw.io Integration extension. After editing, export a PNG next to the source with the same name (*File › Export as › PNG*, zoom 200 %, border 16, white background) and commit both. Without draw.io desktop, export in CT 107 with the `rlespinasse/drawio-desktop-headless` image (`-x -f png -s 2 -b 16`) from a temporary copy in which `fontFamily=Segoe UI` is replaced by `fontFamily=Noto Sans`: Segoe UI does not exist on Linux, and Chromium falls back to a serif font instead. When the nginx configuration or `deploy.sh` changes, update the matching diagram in the same commit.

## 8. Checking a release

Quick checks after a production deploy, from any machine:

```bash
# canonical host and redirects: expect 200, then 301 to https://guilhermefilho.com/ twice
curl -sI https://guilhermefilho.com/ | head -n 1
curl -sI http://guilhermefilho.com/ | grep -iE '^(HTTP|location)'
curl -sI https://www.guilhermefilho.com/ | grep -iE '^(HTTP|location)'

# security headers
curl -sI https://guilhermefilho.com/ | grep -iE 'content-security-policy|x-content-type|x-frame|referrer-policy|permissions-policy|cross-origin-opener|strict-transport'

# directory without the trailing slash: expect a relative Location, /cases/self-healing/
curl -sI https://guilhermefilho.com/cases/self-healing | grep -i '^location'

# custom 404 and blocked files: expect 404 for both
curl -s -o /dev/null -w '%{http_code}\n' https://guilhermefilho.com/no-such-page
curl -s -o /dev/null -w '%{http_code}\n' https://guilhermefilho.com/.git/config
```

For a full audit, run [Lighthouse](https://developer.chrome.com/docs/lighthouse) (Chrome DevTools › Lighthouse, or `npx lighthouse https://guilhermefilho.com/`), and validate the page with the [W3C HTML](https://validator.w3.org/nu/?doc=https%3A%2F%2Fguilhermefilho.com%2F) and [CSS](https://jigsaw.w3.org/css-validator/validator?uri=https%3A%2F%2Fguilhermefilho.com%2F) validators.

## 9. Monitoring

Since 2026-11-18 the monitoring of the site lives in the gfhomelab observability stack, in its own container
(CT 108, repository [biazini/gfhomelab-observability](https://github.com/biazini/gfhomelab-observability)): Prometheus,
Loki, Alertmanager (email alerts) and Grafana at **<https://grafana.lab.guilhermefilho.com>** (home network, read-only,
no login; the site has its own view, `guilhermefilho.com`). CT 107 only runs what has to sit next to the site:

| Component | Port (10.10.10.26, CT 108 only) | What it gives |
|---|---|---|
| node-exporter | 9100 | CPU, memory, disk and network of CT 107, systemd units, and the custom `gfilho_*` metrics |
| `gfilho-metrics.timer` | — | Every 2 min: security.txt expiry, last deploy, backups, CT 107 offline time, pending updates, component versions |
| nginx-prometheus-exporter | 9113 | Connections and requests from nginx `stub_status` (`127.0.0.1:8090`) |
| blackbox-exporter | 9115 | Probes of the origin (`127.0.0.1:8088`) and staging (`:8089`), asked for by CT 108 |
| `cloudflared` | 20241 | Tunnel connections, requests, errors and QUIC latency |
| Alloy | 12345 | Ships the nginx logs and the journal of nginx, cloudflared and logrotate to Loki in CT 108; classifies every request as `human`, `bot` or `self` and counts them (`loki_process_custom_site_requests_total`) |

nginx logs the visitor's real IP (from `CF-Connecting-IP`, the tunnel connects from loopback) and country
(`ip_country=`, from `CF-IPCountry`); logs are kept 14 days in Loki.

```bash
# install or update the exporters, the firewall (only CT 108 may connect) and the metrics timer
bash monitoring/install-monitoring.sh
```

The Prometheus, Loki and Grafana volumes of the old local stack (`gfilho-monitoring_prometheus`, `_loki`, `_grafana`)
were kept, unused; `docker volume rm` them when they are no longer wanted.

## 10. Security

Report security problems privately, as described in the [security policy](.github/SECURITY.md) (the contact details are also in [`/.well-known/security.txt`](https://guilhermefilho.com/.well-known/security.txt)). Please do not open public issues for them.

## 11. Licenses

| Content | License |
|---|---|
| Code and configuration: HTML structure, CSS, JavaScript, everything under `deploy/`, `monitoring/` and `tools/`, and the diagrams under `docs/` | [MIT License](LICENSE) |
| Personal content: text, profile photo, logo and `og-image.png` | © Guilherme Filho, all rights reserved |
| Font: [Hanken Grotesk](https://github.com/marcologous/hanken-grotesk) | SIL Open Font License 1.1 (`site/assets/fonts/OFL-*.txt`) |
| Icons: based on [Lucide](https://lucide.dev/) | ISC License (`site/assets/LICENSE-lucide.txt`) |
