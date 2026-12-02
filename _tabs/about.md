---
title: 关于 / About
icon: fas fa-info-circle
order: 1
mermaid: true
---

[English](/en/about/) · 简体中文

## 项目定位

Knotio 是一个统一 AI 网关（AI Gateway），核心是「**桥（Bridge）**」与「**自适应算法（Adaptive Algorithm）**」：

- **桥**：多协议入口（OpenAI Chat Completions / Responses / Anthropic Messages / Gemini）↔ 多上游 LLM 提供商的统一桥接层。
- **自适应算法**：`auto` 模型按 `priority / weighted / round-robin / quota-weighted` 策略自动调度，结合健康度与配额反馈动态选择最优上游。
- **WASM 插件**：桥的接入手段。一个插件可注册多个上游提供商，承载登录、协议解析、数据转换。
- **交付形态**：单应用，release 内嵌 WEB UI，配置完全基于 WEB 界面。目标平台 Windows / Linux / macOS。

## 核心能力

1. **四协议桥接**：OpenAI Chat Completions、OpenAI Responses、Anthropic Messages、Gemini `generateContent` 统一归一化为 `CanonicalRequest`。
2. **自适应路由**：`priority / weighted / round-robin / quota-weighted` 四策略调度，结合健康度/配额反馈、冷却降级与模型前缀改写。
3. **WASM 插件**：自动扫描/热注册、多上游 Provider、宏生成 schema、统一存储/网络/IO、Extism 宿主。
4. **零拷贝序列化**：跨边界数据与 WEB UI 帧统一 rkyv，WS 帧协议显式定义。
5. **自更新与插件更新**：主程序 ed25519 签名校验；插件 SHA256 完整性校验（第三方免签名）。
6. **全平台托盘**：`ldtray` 运行时加载平台库，无 GUI 环境降级 headless。
7. **单应用 + WEB 配置**：release 内嵌静态文件，dev/debug 读盘热更新。

## 架构

```mermaid
flowchart TB
    subgraph ingress["Ingress 协议入口层（无框架耦合）"]
        I1[chat_completions]
        I2[responses]
        I3[anthropic]
        I4[gemini]
    end
    subgraph service["Service 核心服务层（抽象公共能力）"]
        S1[RoutingDecisionEngine 路由决策器]
        S2[多因子评分 Scorer]
        S3[QualityTracker / RoutingEvent]
        S4[会话亲和 + 对话缓存]
        S5[catalog / bootstrap / chat]
    end
    subgraph runtime["运行时"]
        P1[Plugin Host Extism]
        P2[Upstream Proxy reqwest+rustls]
        P3[WASM 插件 guest]
    end
    subgraph infra["基础设施（三类业务存储 + 密钥库，职责不重叠）"]
        D1[(SQLite 结构化事实源)]
        D2[(SurrealKV 热态缓存)]
        D3[(LanceDB 向量记忆)]
        D4[(Vault AES-GCM · 密钥库)]
    end

    ingress -->|Canonical 模型| service
    service --> P1
    service --> P2
    P1 <-->|rkyv 跨边界| P3
    service --> D1
    service --> D2
    service -.异步写入.-> D3
    service --> D4
```

**核心不变式**：所有协议入口先把请求归一化为 `CanonicalRequest`，调度与执行都在 Canonical 抽象上完成，再回映射为对应协议事件。**新增协议或调度策略不触碰核心流水线。**