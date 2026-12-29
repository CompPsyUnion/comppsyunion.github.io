---
title: Decrypting
description: "'Decompile the Poem' — a Hello Festival booth quiz where each puzzle is a piece of code compiled from a classical Chinese poem; configure the round in `config.yaml`."
status: completed
year: 2026
tags:
  - JavaScript
  - YAML
  - Python tooling
  - static
repo: Decrypting
---

"Decompile the Poem" (代码猜古诗文) is one of CPU's three Hello Festival 2026 booth games: every puzzle is a piece of code "compiled" from a line of classical Chinese poetry, and the player reads it, decompiles it and picks the original line from four choices. The shape of a round — by default five questions, three correct to pass — lives in `config.yaml`, the question library in `questions.json`, and the whole thing is static files with no server-side code.

### Get started

- Browse the [source](https://github.com/CompPsyUnion/Decrypting); the README explains the configuration, the question library and the tests.
