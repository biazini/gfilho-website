# Product

## Platform

web

## Users

- **Recruiters and hiring managers in Portugal** deciding in a minute or two whether Guilherme fits a platform, infrastructure or automation role. They scan, open one case study at most, and need a way to reach him.
- **Engineers and peers** who arrive from a LinkedIn article or a GitHub repository and want the technical depth: how a lab was built, what was measured, what broke.
- **Potential clients** looking for someone to automate, harden or run hybrid infrastructure, who need to trust the person before they write.

Access is currently limited to visitors in Portugal (Cloudflare WAF) plus verified bots. Opening it to recruiters abroad was explicitly not chosen as an audience for now.

## Product Purpose

The personal site of Guilherme Filho, platform and infrastructure engineer at Inetum in Coimbra. It introduces who he is, shows real work (case studies, articles, the homelab), and makes it easy to get in touch. Success: a visitor leaves knowing what he does, believing it because they saw evidence, and with one obvious way to contact him.

## Positioning

He does not only describe infrastructure, he runs it: the site itself is served from his own homelab (Proxmox host in Coimbra, published through a Cloudflare Tunnel, observed by a self-hosted Prometheus/Loki/Grafana stack). Case studies report measured lab results, with the method and the limits stated.

## Operating Context

- Visitors come mostly from LinkedIn posts, GitHub and direct links shared during hiring processes.
- The owner reads it on a 32" 4K monitor at 100% (3840 CSS px wide), a Full HD laptop and an iPhone 15 Pro.
- English is the site language.

## Capabilities and Constraints

- Static HTML, CSS and two small vanilla JS files; no framework, no build step, no analytics, no third-party requests at runtime; strict same-origin CSP; self-hosted fonts.
- Pages: home (single page with sections), case studies under `/cases/<slug>/`, 404.
- Light and dark themes, following the OS with a manual override that is applied before first paint.
- Served by nginx in LXC 107; published with `deploy/deploy.sh staging|production`.
- No work-history timeline (decided 2026-11-30: LinkedIn covers it).
- Homelab content must stay high level: no internal IPs, hostnames, container IDs or software versions that would help an attacker.

## Brand Commitments

- Name: Guilherme Filho. Tagline used so far: "Automation · Infrastructure".
- Logo: three stacked isometric layers in blues on a navy rounded square (`site/favicon.svg`).
- Photo: the existing avatar (`site/assets/img/avatar-256.jpg`, `avatar-384.jpg`) stays.
- Voice: first person, plain, specific, modest; numbers only when measured, always with their context.

## Evidence on Hand

- Case studies: `/cases/self-healing/` (Event-Driven Ansible + Ascender lab, 8/8 crashes healed, 31–39 s outage, measured 20 Oct 2026) and `/cases/ascender-k3s/` (Ascender 25.6.2 on k3s install guide: 9 phases, 6 pitfalls, 2 resilience tests).
- Articles: two LinkedIn pieces (19 and 20 Oct 2026) and one on laredoute.io (16 Sep 2024).
- Public repos: biazini/ansible-playbooks, biazini/ascender-k3s-installation, biazini/gfilho-website.
- Homelab facts: one Proxmox VE host (24 threads, 64 GB RAM, NVMe storage), about ten LXC containers and VMs, a three-node kubeadm Kubernetes cluster, self-hosted observability (Prometheus, Loki, Grafana, Alertmanager with email alerts), reverse proxy, WireGuard remote access, wired uplink with Wi-Fi failover, power metered at the wall. The related repositories are private.
- Career facts on the site: 6+ years; Microsoft Azure, Google Cloud, on-prem VMware; Inetum (current), La Redoute (article). Do not invent employers, dates, clients, testimonials or certifications.

## Product Principles

1. Show, then tell: every claim is one click from its evidence.
2. A person, not a dashboard: numbers sit inside sentences that explain them.
3. One way to reach him, clearly offered, not repeated everywhere.
4. Honest limits: lab results say they are lab results.
5. Fast, private and accessible by construction, because that is part of the craft being shown.

## Accessibility & Inclusion

WCAG 2.2 AA in both themes, visible focus, skip link, tap targets of at least 24 px, reduced-motion respected. Lighthouse 100 for accessibility, best practices and SEO is the current bar and must not regress.
