---
title: 抽奖工具
description: "社团活动抽奖平台：定时开奖、现场签字抽奖、邮箱即抽、金山表单 Webhook 导入、审计日志与后台管理。"
---

CPU 活动抽奖背后的平台。组织者可以定时创建活动，通过金山表单（KDocs）Webhook 导入名单或让参与者以邮箱作为抽奖凭证，并在舞台上配合签字板现场开奖；每一次开奖都写入审计日志，并可在一个后台管理台中统一管理。它取代了当年为一个活动连夜赶制的第一代后端。

### 如何开始

- 部署方式见[仓库](https://github.com/CompPsyUnion/lottery-tool)——pnpm workspace 加 PostgreSQL 数据库，以 Docker 镜像发布在 GHCR。
