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

1. **Four-protocol bridging**: OpenAI Chat Completions, OpenAI Responses, Anthropic Messages, and Gemini `generateContent`, all normalized into a `CanonicalRequest`.
2. **Adaptive routing**: `priority / weighted / round-robin / quota-weighted` scheduling with health/quota feedback, cooldown degradation, and model prefix rewriting.
3. **WASM plugins**: auto-scan/hot-registration, multi-upstream providers, macro-generated schema, unified storage/network/IO, Extism host.
4. **Zero-copy serialization**: rkyv for cross-boundary data and WEB UI frames, with an explicitly defined WS frame protocol.
5. **Self-update and plugin update**: ed25519 signature verification for the main binary; SHA256 integrity check for plugins (third-party plugins are unsigned).
6. **Cross-platform tray**: `ldtray` loads the platform library at runtime and degrades to headless without a GUI environment.
7. **Single app + WEB config**: release embeds static files; dev/debug reads from disk with hot reload.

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