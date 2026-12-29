---
title: Words2Site
description: "Campus-event pipeline: speak a sentence, AI generates and deploys a web page with its own domain, an e-mail receipt and a rolling big-screen wall; staff verify stamps by scanning a receipt code."
status: ongoing
year: 2026
tags:
  - Vue
  - Node.js 22
  - Codex CLI
  - Whisper
  - pm2
  - Caddy
  - Docker
repo: Words2Site
---

One of CPU's three Hello Festival 2026 booths: a visitor speaks a sentence, AI turns it into a web page and publishes it under its own domain, and a receipt page doubles as the stamp the visitor collects. Staff verify stamps by scanning the receipt code, and a big-screen wall rolls through everything generated during the event. It is a Vue front end with a Node.js backend — speech-to-text via Whisper, page generation via Codex CLI — shipped as a Docker image.

### Get started

- See the [repository](https://github.com/CompPsyUnion/Words2Site) for the local mock mode, the deployment stack (pm2 + Caddy) and the Docker image.
