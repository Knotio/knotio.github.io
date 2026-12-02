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

<style>
.capability-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1rem;
  margin: 1.25rem 0;
}
.capability-card {
  background: rgba(128, 128, 128, 0.08);
  border: 1px solid rgba(128, 128, 128, 0.22);
  border-left: 3px solid #58a6ff;
  border-radius: 0.75rem;
  padding: 1rem 1.1rem;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}
.capability-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.14);
}
.capability-card h3 {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0 0 0.5rem;
  font-size: 1.05rem;
  line-height: 1.4;
}
.capability-card p {
  margin: 0;
  font-size: 0.9rem;
}
.cap-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 0.4rem;
  background: #58a6ff;
  color: #fff;
  font-size: 0.85rem;
  font-weight: 600;
}
</style>

<div class="capability-grid">
  <div class="capability-card">
    <h3><span class="cap-num">1</span>四协议桥接</h3>
    <p>OpenAI Chat Completions、OpenAI Responses、Anthropic Messages、Gemini <code>generateContent</code> 统一归一化为 <code>CanonicalRequest</code>。</p>
  </div>
  <div class="capability-card">
    <h3><span class="cap-num">2</span>自适应路由</h3>
    <p><code>priority / weighted / round-robin / quota-weighted</code> 四策略调度，结合健康度/配额反馈、冷却降级与模型前缀改写。</p>
  </div>
  <div class="capability-card">
    <h3><span class="cap-num">3</span>WASM 插件</h3>
    <p>Extism 宿主，自动扫描/热注册，单插件可注册多个上游 Provider，宏生成 schema，统一存储/网络/IO。</p>
  </div>
  <div class="capability-card">
    <h3><span class="cap-num">4</span>零拷贝序列化</h3>
    <p>跨边界数据与 WEB UI 帧统一 rkyv，WS 帧协议显式定义。</p>
  </div>
  <div class="capability-card">
    <h3><span class="cap-num">5</span>自更新与插件更新</h3>
    <p>主程序 ed25519 签名校验；插件 SHA256 完整性校验（第三方免签名）。</p>
  </div>
  <div class="capability-card">
    <h3><span class="cap-num">6</span>全平台托盘</h3>
    <p><code>ldtray</code> 运行时加载平台库，无 GUI 环境降级 headless。</p>
  </div>
  <div class="capability-card">
    <h3><span class="cap-num">7</span>单应用 + WEB 配置</h3>
    <p>release 内嵌静态文件，dev/debug 读盘热更新。</p>
  </div>
</div>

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