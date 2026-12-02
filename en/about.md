---
layout: page
title: About
lang: en
permalink: /en/about/
mermaid: true
---

[简体中文](/about/) · English

## Positioning

Knotio is a unified AI Gateway whose core is the "**Bridge**" and the "**Adaptive Algorithm**":

- **Bridge**: a unified bridging layer between multi-protocol entry points (OpenAI Chat Completions / Responses / Anthropic Messages / Gemini) and multiple upstream LLM providers.
- **Adaptive Algorithm**: the `auto` model is scheduled by the `priority / weighted / round-robin / quota-weighted` strategies, dynamically selecting the best upstream using health and quota feedback.
- **WASM Plugins**: the way the bridge is extended. One plugin can register multiple upstream providers and handle login, protocol parsing and data transformation.
- **Delivery**: a single application; release embeds the WEB UI, and all configuration is done through the WEB interface. Target platforms: Windows / Linux / macOS.

## Core capabilities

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
    <h3><span class="cap-num">1</span>Four-protocol bridging</h3>
    <p>OpenAI Chat Completions, OpenAI Responses, Anthropic Messages, and Gemini <code>generateContent</code>, all normalized into a <code>CanonicalRequest</code>.</p>
  </div>
  <div class="capability-card">
    <h3><span class="cap-num">2</span>Adaptive routing</h3>
    <p><code>priority / weighted / round-robin / quota-weighted</code> scheduling with health/quota feedback, cooldown degradation, and model prefix rewriting.</p>
  </div>
  <div class="capability-card">
    <h3><span class="cap-num">3</span>WASM plugins</h3>
    <p>Extism host with auto-scan/hot-registration; one plugin can register multiple upstream providers, with macro-generated schema and unified storage/network/IO.</p>
  </div>
  <div class="capability-card">
    <h3><span class="cap-num">4</span>Zero-copy serialization</h3>
    <p>rkyv for cross-boundary data and WEB UI frames, with an explicitly defined WS frame protocol.</p>
  </div>
  <div class="capability-card">
    <h3><span class="cap-num">5</span>Self-update &amp; plugin update</h3>
    <p>ed25519 signature verification for the main binary; SHA256 integrity check for plugins (third-party plugins are unsigned).</p>
  </div>
  <div class="capability-card">
    <h3><span class="cap-num">6</span>Cross-platform tray</h3>
    <p><code>ldtray</code> loads the platform library at runtime and degrades to headless without a GUI environment.</p>
  </div>
  <div class="capability-card">
    <h3><span class="cap-num">7</span>Single app + WEB config</h3>
    <p>release embeds static files; dev/debug reads from disk with hot reload.</p>
  </div>
</div>

## Architecture

```mermaid
flowchart TB
    subgraph ingress["Ingress protocol entry layer (no framework coupling)"]
        I1[chat_completions]
        I2[responses]
        I3[anthropic]
        I4[gemini]
    end
    subgraph service["Service core layer (abstracted capabilities)"]
        S1[RoutingDecisionEngine]
        S2[Scorer]
        S3[QualityTracker / RoutingEvent]
        S4[Session affinity + conversation cache]
        S5[catalog / bootstrap / chat]
    end
    subgraph runtime["Runtime"]
        P1[Plugin Host Extism]
        P2[Upstream Proxy reqwest+rustls]
        P3[WASM plugin guest]
    end
    subgraph infra["Infrastructure (three business stores + vault)"]
        D1[(SQLite fact source)]
        D2[(SurrealKV hot cache)]
        D3[(LanceDB vector memory)]
        D4[(Vault AES-GCM)]
    end

    ingress -->|Canonical model| service
    service --> P1
    service --> P2
    P1 <-->|rkyv boundary| P3
    service --> D1
    service --> D2
    service -.async write.-> D3
    service --> D4
```

**Core invariant**: every protocol entry point normalizes the request into a `CanonicalRequest`; scheduling and execution happen on the Canonical abstraction, then map back into the corresponding protocol event. **Adding a protocol or scheduling strategy never touches the core pipeline.**