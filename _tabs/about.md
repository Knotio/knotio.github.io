---
title: 关于 / About
icon: fas fa-info-circle
order: 1
---

## 简体中文

Knotio 是一个统一 AI 网关（AI Gateway），核心是「桥（Bridge）」与「自适应算法（Adaptive Algorithm）」。

- **四协议桥接**：OpenAI Chat Completions、OpenAI Responses、Anthropic Messages、Gemini generateContent。
- **自适应路由**：priority / weighted / round-robin / quota-weighted 四策略调度，结合健康度与配额反馈。
- **WASM 插件**：Extism 宿主，单插件可注册多个上游提供商。
- **零拷贝序列化**：跨边界数据与 WEB UI 帧统一 rkyv。
- **全平台托盘**：ldtray 运行时加载，无 GUI 环境降级 headless。

## English

Knotio is a unified AI Gateway built around a Bridge and an Adaptive Algorithm.

- **Four-protocol bridge**: OpenAI Chat Completions, OpenAI Responses, Anthropic Messages, and Gemini generateContent.
- **Adaptive routing**: priority / weighted / round-robin / quota-weighted scheduling with health and quota feedback.
- **WASM plugins**: Extism host; a single plugin can register multiple upstream providers.
- **Zero-copy serialization**: rkyv across boundaries and WEB UI frames.
- **Cross-platform tray**: ldtray runtime with headless fallback.