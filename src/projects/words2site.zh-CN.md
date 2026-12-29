---
title: Words2Site
description: "线下活动系统：说一段话，AI 生成并发布网页，配独立域名、邮件凭证与大屏墙；工作人员扫码核验集章凭证。"
---

CPU 在 Hello Festival 2026 的三个摊位之一：参与者说一段话，AI 把它变成一个网页并以独立域名发布，凭证页同时就是参与者收集的印章。工作人员扫描凭证上的二维码核验集章，大屏墙滚动展示活动期间生成的所有网页。前端为 Vue，后端为 Node.js——语音转写用 Whisper，网页生成用 Codex CLI——以 Docker 镜像交付。

### 如何开始

- 本地 mock 模式、部署栈（pm2 + Caddy）与 Docker 镜像见[仓库](https://github.com/CompPsyUnion/Words2Site)。
