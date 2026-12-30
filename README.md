# KINERA — Automotive Powertrain & Vehicle Dynamics Explorer

**Explore the Mechanics. Understand the Motion.**

![KINERA](apps/web/public/assets/marketing/github-social-preview.png)

![LIBRARY: 10 Technical Modules](apps/web/public/assets/marketing/badges/badge-10-library-modules.svg) ![EQUATIONS: 29 Verified Formulas](apps/web/public/assets/marketing/badges/badge-29-canonical-eq.svg) ![CURRICULUM: 37 Physics Insights](apps/web/public/assets/marketing/badges/badge-37-insights.svg) ![CONFIGS: 7 ICE & EV Topologies](apps/web/public/assets/marketing/badges/badge-7-vehicle-configs.svg) ![3D ANATOMY: 76 Canonical Parts](apps/web/public/assets/marketing/badges/badge-76-cutaway-parts.svg) ![3D FORMAT: glTF 2.0 · SI Meters](apps/web/public/assets/marketing/badges/badge-gltf-draco-20.svg) ![AXES: ISO 8855 (+X/+Y/+Z)](apps/web/public/assets/marketing/badges/badge-iso-8855-coord.svg) ![PWA: 100% Offline-First](apps/web/public/assets/marketing/badges/badge-offline-first-pwa.svg) ![PHYSICS: Rust/WASM RK4 0.01s](apps/web/public/assets/marketing/badges/badge-rust-wasm-rk4.svg) ![UNITS: Strict SI (m·kg·s·N·W)](apps/web/public/assets/marketing/badges/badge-strict-si-units.svg) ![A11Y: WCAG 2.1 AA · Okabe](apps/web/public/assets/marketing/badges/badge-wcag-21-aa.svg) ![PRIVACY: Zero Telemetry · Local](apps/web/public/assets/marketing/badges/badge-zero-telemetry.svg)

**Live Application (GitHub Pages):** https://orls967.github.io/Kinera/

KINERA is an interactive automotive engineering platform for exploring multi-configuration vehicle architectures, inspecting 3D mechanical and electrical assemblies, tracing powertrain energy flow, and simulating longitudinal, lateral, braking, traction, and weight-transfer vehicle dynamics across both Internal Combustion Engine (ICE) and Electric Vehicle (EV) platforms.

## Current Project Phase

**V1 Implementation Complete — Deployed & Verified on GitHub Pages**

All Phase 0 product definitions, vehicle architectures, engineering mathematical models, software specifications, JSON schemas, QA plans, and governance artifacts live under [`docs/`](docs/README.md). Implementation status and verification reports live under [`docs/implementation/`](docs/implementation/IMPLEMENTATION_STATUS.md).

## Screens

| Vehicle Anatomy | Powertrain Journey |
| :--- | :--- |
| ![Vehicle Anatomy](apps/web/public/og/pwa-screenshot-desktop-anatomy.png) | ![Powertrain Journey](apps/web/public/og/pwa-screenshot-desktop-journey.png) |

| Overview | Engineering Simulator |
| :--- | :--- |
| ![Overview](apps/web/public/og/pwa-screenshot-desktop-overview.png) | ![Engineering Simulator](apps/web/public/og/pwa-screenshot-desktop-simulator.png) |

## Implemented Capabilities

- **Six Application Sections:** Overview, Vehicle Anatomy (interactive 3D WebGL cutaway), Powertrain Journey (Propulsion & EV Regen), Engineering Simulator (Powertrain, Vehicle Dynamics, Configuration Comparison), Engineering Insights (37 curriculum topics), and Technical Library (10 nine-part modules).
- **Resources page:** Slides, posters, 12 lab sheets, flashcards and data sheets to print or download, a media kit, technical drawings, and models planned for later versions. Planned models are labeled and are not part of the simulator.
- **English and Indonesian interface**, optional sound (off by default), keyboard shortcuts and charts that stay readable with color blindness.
- **Seven Canonical Vehicle Configurations:** `ICE-FWD`, `ICE-RWD`, `ICE-AWD`, `ICE-4WD` (`2H`/`4H`/`4L`), `EV-FWD`, `EV-RWD`, and `EV-DUAL-AWD` driven through one shared topology-based architecture.
- **Rust/WASM Simulation Engine (`crates/kinera-core`, `crates/kinera-wasm`):** Strict SI internal physics running inside a dedicated Web Worker (`sim.worker.ts`) with classical RK4 integration, 19+ edge-case guards, and Draft 2020-12 JSON Schema validation.
- **Offline-First Static PWA:** Workbox Service Worker precaching app shell, `.wasm`, `.js`, and KaTeX fonts for offline execution on GitHub Pages.

## Local Development & Verification

```bash
# Build Rust -> WebAssembly package
npm run build:wasm

# Run Rust unit, topology, equation benchmark & edge-case tests
npm run test:rust

# Run frontend TypeScript, ESLint, and Vitest schema/unit suites
npm run typecheck && npm run lint && npm run test:web

# Build production PWA bundle (GitHub Pages subpath) and run Playwright E2E
npm run build && npm run test:e2e
```

## Assets

Everything under `apps/web/public` is listed in `src/assets/inventory.json`. A test fails when a file there is not used by the app. Run these from `apps/web`:

```bash
# After adding, changing or removing a file in public/
npm run assets:inventory

# List files that nothing uses
node scripts/asset-usage.mjs --list

# Redraw technical drawings, engine check cards and lab sheets
npm run assets:docs
```

## Quick Navigation

- [Documentation Overview](docs/README.md)
- [Documentation Index](docs/DOCUMENTATION_INDEX.md)
- [Implementation Status](docs/implementation/IMPLEMENTATION_STATUS.md)
- [Implementation Test Report](docs/implementation/IMPLEMENTATION_TEST_REPORT.md)
- [Implementation Deployment Report](docs/implementation/IMPLEMENTATION_DEPLOYMENT_REPORT.md)
- [Vehicle Configuration Specification (7 Canonical Layouts)](docs/02-vehicle-architecture/VEHICLE_CONFIGURATION_SPECIFICATION.md)
