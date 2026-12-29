---
title: Lottery Tool
description: "The association's event lottery platform: scheduled activities, on-site draw with signature pad, e-mail-as-ticket draws, KDocs webhook entry, audit log and an admin console."
status: ongoing
tags:
  - Vue 3
  - Vite
  - Express
  - TypeORM
  - PostgreSQL
  - Docker
repo: lottery-tool
---

The platform behind CPU's event lotteries. Organisers schedule an activity, import entries through a KDocs webhook or let people enter with their e-mail as a ticket, and run the draw on stage with a signature pad; every draw is written to an audit log and managed from an admin console. It replaced the first-generation backend that had been built overnight for a single event.

### Get started

- See the [repository](https://github.com/CompPsyUnion/lottery-tool) for the deployment setup — a pnpm workspace with a PostgreSQL database, shipped as a Docker image on GHCR.
