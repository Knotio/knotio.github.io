---
title: 首页 / Home
order: 1
permalink: /
---

# Knotio

[English](/en/) · 简体中文

Knotio 是一个统一 AI 网关（AI Gateway），核心是「**桥（Bridge）**」与「**自适应算法（Adaptive Algorithm）**」：桥接多协议入口与多上游 LLM 提供商，并按策略自适应调度。

## 核心能力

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

## 相关链接

- 项目仓库：[Knotio/knotio](https://github.com/Knotio/knotio)
- 关于本项目：[关于 / About](/about/)