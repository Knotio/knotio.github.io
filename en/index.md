---
title: Home
order: 1
permalink: /en/
show_title: false
lang: en
---

<div class="hero">
  <h1 class="hero-title">Knotio</h1>
  <p class="hero-tagline">Unified AI Gateway</p>
  <p class="hero-desc">
    Knotio is a unified AI Gateway built around a <strong>Bridge</strong> and an
    <strong>Adaptive Algorithm</strong>, bridging multi-protocol entry points to multiple upstream LLM providers.
  </p>
  <div class="hero-actions">
    <a class="btn btn-primary" href="https://github.com/Knotio/knotio" target="_blank" rel="noopener">GitHub</a>
    <a class="btn" href="/en/about/">About</a>
    <a class="btn" href="/">简体中文</a>
  </div>
</div>

## Core capabilities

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

## Links

- Repository: [Knotio/knotio](https://github.com/Knotio/knotio)
- About: [About](/en/about/)