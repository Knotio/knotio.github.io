---
layout: default
title: Knotio
lang: zh
---

[English](en/) · 简体中文

# Knotio

Knotio 是一个统一 AI 网关（AI Gateway），核心是「**桥（Bridge）**」与「**自适应算法（Adaptive Algorithm）**」。

## 核心能力

1. **四协议桥接**：OpenAI Chat Completions、OpenAI Responses、Anthropic Messages、Gemini generateContent。
2. **自适应路由**：priority / weighted / round-robin / quota-weighted 四策略调度，结合健康度与配额反馈。
3. **WASM 插件**：Extism 宿主，单插件可注册多个上游提供商，承载协议适配、登录、数据转换。
4. **零拷贝序列化**：跨边界数据与 WEB UI 帧统一 rkyv。
5. **全平台托盘**：ldtray 运行时加载，无 GUI 环境降级 headless。

## 相关链接

- 项目仓库：[Knotio/knotio](https://github.com/Knotio/knotio)