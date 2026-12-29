---
title: Decrypting
description: "代码猜古诗文——每道题是一段由古诗文'编译'而来的代码，参赛者把它'反编译'回原句；规则写在 config.yaml 里。"
---

"Decompile the Poem"（代码猜古诗文）是 CPU 在 Hello Festival 2026 的三个摊位游戏之一：每道题都是一段由一句古诗文"编译"而来的代码，玩家读懂它、把它"反编译"回来，再从四个选项中选出原句。一轮的规则——默认抽 5 题、答对 3 题过关——写在 `config.yaml` 里，题库在 `questions.json` 里，整站都是静态文件，没有任何服务端代码。

### 如何开始

- 浏览[源码](https://github.com/CompPsyUnion/Decrypting)；README 说明了配置方式、题库管理与测试。
