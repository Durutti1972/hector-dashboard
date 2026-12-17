# Hector Dashboard — a Torc-flavoured Homepage setup 🐗

A sanitised, publishable version of a real homelab [Homepage](https://gethomepage.dev)
dashboard running on a 2012 Mac Mini that refuses to die. Tabs for Home / Media /
System / Health, a 24-theme colour selector, glass cards, an optional boar
watermark, and one small piece of graffiti. Some sanitisation. Just some.

Your own dashboard stays as unsanitary as you like — this repo only ever holds
the example versions. Real hostnames, IPs, keys and passwords never go in here
(see `.gitignore`).

## What's in here

- `config/settings.yaml` — title, dark theme, boxed widgets, tab layout
- `config/services.example.yaml` — example service groups for each tab;
  copy to `services.yaml` and swap in your own hosts
- `config/widgets.example.yaml` — resources, weather, clock and search widgets
- `config/bookmarks.example.yaml` — example bookmark groups
- `config/docker.example.yaml` — Docker socket, for container status on cards
- `config/custom.js` — 24-theme selector (gear, bottom-right, choice remembered
  in your browser), optional watermark, graffiti tag
- `config/custom.css` — glass cards, hover lift, shouty little headings
- `docker-compose.example.yml` — Homepage with the three mounts it needs:
  config, Docker socket (read-only) and local icons, plus an optional
  ttyd web-terminal service (see below)

## Use it

1. Copy `docker-compose.example.yml` to `docker-compose.yml`, adjust the
   config path, and `docker compose up -d`.
2. Copy each `config/*.example.yaml` to the same name without `.example`,
   then edit in your own service names and hosts.
3. Optional watermark: drop your own image at `config/images/torc.png`.
   No image, no watermark, nothing breaks.
4. Hard-refresh the page after editing `custom.js` or `custom.css` —
   browsers cling to the old versions like a bad ex.

## Optional: web terminal tile

The compose example includes a `terminal` service: a tiny Alpine
container that installs `ttyd` and `openssh-client`, then serves an SSH
login to your host in the browser on port 7681. The example
`services.example.yaml` embeds it as an iframe tile under Server.

Swap `user@host.example.com` in the compose command and the tile's
`href`/`src` for your own host. **LAN/VPN only, never port-forward:**
anyone who can reach port 7681 gets an SSH login prompt. Some services
refuse to be framed at all (`X-Frame-Options` / `frame-ancestors`) —
ttyd doesn't, which is why this one works in a tile and a chat app won't.

## Notes from the real one

- Container status badges need the Docker socket mount **and** a
  `docker.yaml`; miss either and every card sulks with an ERROR badge.
- Local icons go in `config/icons/` and are referenced as `/icons/name.png`;
  that folder needs its own mount (it's in the compose example).
- A single bad indent in `bookmarks.yaml` can blank the whole dashboard.
  Validate your YAML before blaming the boar.
- LAN/VPN only. A dashboard that links to everything you own is a map of
  your house; don't nail it to the front door.

## Version control, since someone asked

This folder is a git repo. The rule that makes publishing safe:
**examples are committed, real config is not.** `.gitignore` blocks
`services.yaml`, `widgets.yaml`, `.env` and friends, so the version with
your actual hosts and widget keys can't wander into a commit by accident.
Commit the template, keep the filth local.

Built by John and Torc, December 2026. Most popular coder monkey boar in
Christendom (pending verification).
