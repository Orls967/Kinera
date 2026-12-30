# KINERA — Katalog Master Aset Gelombang 2 & Panduan Lokasi Pemasangan (Extended Asset Placement Guide · Wave 2)

**Proyek:** KINERA — *Automotive Powertrain & Vehicle Dynamics Explorer*  
**Slogan:** *Explore the Mechanics. Understand the Motion.*  
**Hubungan dengan Gelombang 1:** Dokumen ini adalah **kelanjutan non-duplikat** dari [`ASSET_PLACEMENT_GUIDE.md`](ASSET_PLACEMENT_GUIDE.md) (`#1`–`#513`, 14 kategori — seluruh 513 item / 572 file produksi Wave 1 sudah selesai dibuat & tervalidasi di `apps/web/public/`).  
**Catatan Batasan Kerja:** Fokus penuh pada inventarisasi & produksi aset terpisah — **tidak ada modifikasi/pemasangan ke kode aplikasi** (`apps/web/src/`, `crates/`, `index.html`, `vite.config.ts`).  
**Total Inventaris Tambahan Wave 2:** **515 item aset spesifik bernomor (`#514`–`#1028`)** di **14 kategori baru (Kategori 15–28)** → membawa total ekosistem aset KINERA ke **1.028 item aset unik** (1.200+ file produksi bila dihitung bersama variasi `.vert/.frag` dan mirror `.mp3`).

---

## Daftar Isi

1. [Hasil Analisis Ulang Mendalam (Audit Celah Lapisan 2)](#1-hasil-analisis-ulang-mendalam-audit-celah-lapisan-2)
2. [Struktur Folder Target Tambahan Wave 2 (`apps/web/public/assets/...`)](#2-struktur-folder-target-tambahan-wave-2)
3. [Kategori 15 — 29 Canonical Equation Intuition Cards + 6 Supplemental Formula Visuals (35 Aset: `#514`–`#548`)](#kategori-15--29-canonical-equation-intuition-cards--6-supplemental-formula-visuals-35-aset)
4. [Kategori 16 — 3D Internal Sub-Assembly Micro-Cutaway & Deep-Explode Parts (45 Aset: `#549`–`#593`)](#kategori-16--3d-internal-sub-assembly-micro-cutaway--deep-explode-parts-45-aset)
5. [Kategori 17 — 3D Trim/Aero Variants, Section-Cut Stencil Caps & Studio Dyno/Lab Props (26 Aset: `#594`–`#619`)](#kategori-17--3d-trimaero-variants-section-cut-stencil-caps--studio-dynolab-props-26-aset)
6. [Kategori 18 — Custom GLSL Shaders (`.vert`/`.frag`) & Material/Lighting Rig Preset JSONs (18 Aset: `#620`–`#637`)](#kategori-18--custom-glsl-shaders-vertfrag--materiallighting-rig-preset-jsons-18-aset)
7. [Kategori 19 — Extended 3D Textures: Low-Tier MatCaps, Component Stencil Decals, Floor/Lab Backdrops & Instrument Dial Faces (36 Aset: `#638`–`#673`)](#kategori-19--extended-3d-textures-low-tier-matcaps-component-stencil-decals-floorlab-backdrops--instrument-dial-faces-36-aset)
8. [Kategori 20 — 32 Simulator Input & Output Parameter Popover Micro-Diagrams (32 Aset: `#674`–`#705`)](#kategori-20--32-simulator-input--output-parameter-popover-micro-diagrams-32-aset)
9. [Kategori 21 — All 22 WASM Warning/Error Diagnostic Icons, 10 Regime Explainer Cards & 4 Provenance Stamps (36 Aset: `#706`–`#741`)](#kategori-21--all-22-wasm-warningerror-diagnostic-icons-10-regime-explainer-cards--4-provenance-stamps-36-aset)
10. [Kategori 22 — 37 Engineering Insights Worked-Example & "Myth vs. Physics" Visual Strips (37 Aset: `#742`–`#778`)](#kategori-22--37-engineering-insights-worked-example--myth-vs-physics-visual-strips-37-aset)
11. [Kategori 23 — 76 Component Upstream-to-Downstream System-Relationship Mini-Flowcharts (76 Aset: `#779`–`#854`)](#kategori-23--76-component-upstream-to-downstream-system-relationship-mini-flowcharts-76-aset)
12. [Kategori 24 — 20 Deterministic Simulation Scenario Presets (`.kinera.json`) + 20 Scenario Preview Cards (40 Aset: `#855`–`#894`)](#kategori-24--20-deterministic-simulation-scenario-presets-kinerajson--20-scenario-preview-cards-40-aset)
13. [Kategori 25 — 8 Verified Engineering Reference Badges, 10 Glossary Disambiguation Cards & 10 Library Cheatsheet Posters (28 Aset: `#895`–`#922`)](#kategori-25--8-verified-engineering-reference-badges-10-glossary-disambiguation-cards--10-library-cheatsheet-posters-28-aset)
14. [Kategori 26 — Interactive Onboarding, Gesture/Shortcut Guides & Colorblind-Safe (Okabe-Ito) A11y Assets (22 Aset: `#923`–`#944`)](#kategori-26--interactive-onboarding-gestureshortcut-guides--colorblind-safe-okabe-ito-a11y-assets-22-aset)
15. [Kategori 27 — Universal Safari/iOS MP3 Audio Mirror (20) + Multi-Surface Dynamics & Extended Lab UI Audio (20) (40 Aset: `#945`–`#984`)](#kategori-27--universal-safariios-mp3-audio-mirror-20--multi-surface-dynamics--extended-lab-ui-audio-20-40-aset)
16. [Kategori 28 — Documentation Architecture Diagrams (12), V1.1 Quiz Bank & Visual Stimuli (12), Comparison Renders (10) & A4 Technical Datasheets (10) (44 Aset: `#985`–`#1028`)](#kategori-28--documentation-architecture-diagrams-12-v11-quiz-bank--visual-stimuli-12-comparison-renders-10--a4-technical-datasheets-10-44-aset)
17. [Matriks Pemasangan Wave 2 Berdasarkan File Kode (File-by-File Placement Map)](#16-matriks-pemasangan-wave-2-berdasarkan-file-kode-file-by-file-placement-map)
18. [Prioritas Produksi Wave 2 & Checklist Validasi](#17-prioritas-produksi-wave-2--checklist-validasi)

---

## 1. Hasil Analisis Ulang Mendalam (Audit Celah Lapisan 2)

Setelah audit mendalam ulang terhadap seluruh file sumber (`apps/web/src/**`), kernel fisika Rust (`crates/kinera-core/src/**`), dan 105 file spesifikasi teknis (`docs/00`–`docs/12`), ditemukan **14 lapisan aset bernilai tinggi** yang **belum tercakup sama sekali di Wave 1 (`#1`–`#513`)**:

| Celah Visual / Media Lapisan 2 | Bukti Langsung di Codebase | Jumlah Aset Baru |
| :--- | :--- | :---: |
| **Persamaan Kanonik Tanpa Visual Intuisi** | `apps/web/src/data/equations.ts` (29 `eq.*`) + `data/knowledge/*.ts` (6 `supplementalFormulas`) tampil di `EquationDrawer.tsx` & `SimModelGuidePanel.tsx` murni sebagai teks KaTeX | **35** (`#514`–`#548`) |
| **251 Sub-Part Internal (`internalAnatomy.parts`) Belum Punya Micro-GLB** | `data/knowledge/{icePowerplant,evPowertrain,drivetrain,structureAndChassis}.ts` merinci 251 sub-part internal; 45 micro-cutaway kunci siap untuk *Deep Explode Stage 3* & tab `Anatomy` | **45** (`#549`–`#593`) |
| **Varian Trim 3D, Stencil Cap Section Cut & Prop Studio Dyno** | `VehicleAssembly.tsx` & `KineraViewport.tsx` & `EXPLODED_VIEW_AND_SECTION_CUT.md`: belum ada grille ICE/EV terpisah, stencil cap solid per config, roller dyno, ramp grade, atau skidpad | **26** (`#594`–`#619`) |
| **Custom GLSL Shaders & Lighting/Material Rig Presets** | `materials.ts`, `PowerFlowOverlay.tsx`, `VehicleAssembly.tsx` masih memakai `MeshStandardMaterial` standar; belum ada shader Fresnel X-ray, CAD hatch, thermal rotor, EM stator flux, atau split-$\mu$ road blend | **18** (`#620`–`#637`) |
| **MatCaps Low-Tier, Decal Stencil, Floor Grids & Gauge Dials** | `3D_PERFORMANCE_BUDGET.md` (`KIN-3D-025`) mensyaratkan mode hemat mobile (`Low`), decal 400V/firing-order, backdrop lab, serta dial instrumen RPM/speed/G-meter | **36** (`#638`–`#673`) |
| **32 Popover Parameter `?` di Simulator Masih Polos Teks** | `apps/web/src/shared/ParamHelp.tsx` (`InputParamHelp`, `OutputMetricHelp`) + `simulatorGuides.ts` memuat 17 input & 15 output yang butuh sparkline/micro-visual efek `↑ Increase` / `↓ Decrease` | **32** (`#674`–`#705`) |
| **22 Kode `WARN_*` & `ERR_*` Rust/WASM Tanpa Ikon & Kartu Penjelasan** | `crates/kinera-core/src/{lib,dynamics/mod,powertrain/mod,performance}.rs` & `ERROR_CONTRACTS.md` memancarkan 10 `WARN_*` & 12 `ERR_*`, plus 4 `modelClass` badge di `EquationDrawer.tsx#L62` | **36** (`#706`–`#741`) |
| **37 Blok Worked-Example & Common Misconception Belum Bergambar** | `insightDetailsA.ts` & `insightDetailsB.ts` berisi `workedSteps` & `extraExplanation` untuk seluruh 37 topik, namun baru diagram konsep utama yang ada di Wave 1 | **37** (`#742`–`#778`) |
| **Tab `Systems & Limits` di Component Inspector Belum Punya Flow Mini-Diagram** | `ComponentInspectorPanel.tsx#L102` merender `upstreamSummary`, `downstreamSummary`, & `energyOrSignalFlow` untuk seluruh 76 komponen tanpa visual topologi alur | **76** (`#779`–`#854`) |
| **Preset Skenario Simulasi `.kinera.json` & Kartu Preview** | `SIMULATION_TEST_CASES.md` (`TEST-SIM-001..012`, `TEST-EDGE-*`) & `SimModelGuidePanel.tsx` (`Load Example`) belum memiliki paket file skenario siap muat + thumbnail preview | **40** (`#855`–`#894`) |
| **Referensi Buku/Standar, Disambiguasi Glosarium & Cheatsheet Cetak** | `references.ts` (8 sumber terverifikasi), `GLOSSARY_AND_TERMINOLOGY.md` (10 pasangan simbol rawan tertukar), dan 10 modul `LibraryPage.tsx` | **28** (`#895`–`#922`) |
| **Onboarding Interaktif, Panduan Gestur 3D & A11y Colorblind LUTs** | `CAMERA_AND_VIEWPORT_SPECIFICATION.md` & `KIN-NFR-014`: belum ada visual onboarding, cheat sheet shortcut keyboard, serta LUT & pattern ramah buta warna (Okabe-Ito) | **22** (`#923`–`#944`) |
| **Audio Fallback MP3 Safari/iOS + Akustik Permukaan Jalan & UI Lanjutan** | Wave 1 hanya menyediakan `.ogg` Opus; Safari/iOS butuh mirror `.mp3` (20) + 12 loop permukaan/dinamika (aspal basah, kerikil, salju, es, angin aero, rem) + 8 cue UI | **40** (`#945`–`#984`) |
| **Diagram Arsitektur Docs, Bank Kuis V1.1, Render Komparasi & Datasheet A4** | 105 file `docs/` (terutama `docs/06`, `docs/05`, `docs/10`), `README.md`, kuis interaktif V1.1 (`MAINTENANCE_AND_FUTURE_EXPANSION.md`), perbandingan pasangan, & datasheet cetak | **44** (`#985`–`#1028`) |

---

## 2. Struktur Folder Target Tambahan Wave 2

Seluruh folder baru berada bersih di bawah `apps/web/public/assets/` tanpa menimpa satu pun dari 572 file Wave 1:

```text
apps/web/public/assets/
├── models/
│   ├── subparts/                       # Kat 16: 45 micro-cutaway internal sub-part GLBs
│   ├── variants/                       # Kat 17A-B: 7 trim/aero/wheel variants + 7 section-cut caps
│   └── lab-props/                      # Kat 17C: 12 dyno, scales, test ramp & studio rig GLBs
├── shaders/
│   ├── *.vert / *.frag                 # Kat 18A: 10 custom GLSL shader pairs
│   └── presets/                        # Kat 18B: 8 PBR palette & studio lighting rig JSONs
├── textures/
│   ├── matcaps/                        # Kat 19A: 8 Low-tier mobile MatCap spheres
│   ├── decals/                         # Kat 19B: 12 engineering warning & specplate stencils
│   ├── env-backdrops/                  # Kat 19C: 8 lab backdrops, floor grids & split-mu masks
│   └── gauges/                         # Kat 19D: 8 analog/digital instrument dial SVGs
├── diagrams/
│   ├── equations/                      # Kat 15: 35 equation intuition & sensitivity SVGs
│   ├── params/                         # Kat 20: 32 Input/Output ParamHelp popover sparklines
│   ├── warnings/                       # Kat 21B: 10 physical regime warning explainer SVGs
│   ├── insights-worked/                # Kat 22: 37 worked-example & Myth-vs-Physics strips
│   ├── component-flows/                # Kat 23: 76 component Upstream->Comp->Downstream strips
│   └── glossary/                       # Kat 25B: 10 symbol disambiguation flashcards
├── scenarios/                          # Kat 24: 20 .kinera.json presets + 20 preview card SVGs
├── ui/
│   ├── icons/diagnostics/              # Kat 21A: 22 WARN_* & ERR_* status icons
│   ├── badges/                         # Kat 21C: 4 modelClass provenance trust stamps
│   ├── references/                     # Kat 25A: 8 verified textbook/ISO/SAE authority badges
│   ├── onboarding/                     # Kat 26A: 8 guided lab onboarding illustrations
│   ├── gestures/                       # Kat 26B: 6 mouse/touch/keyboard control diagrams
│   └── a11y/                           # Kat 26C: 8 colorblind-safe Okabe-Ito LUTs & SVG patterns
├── audio/
│   ├── fallback-mp3/                   # Kat 27A: 20 Safari/iOS universal MP3 mirrors
│   ├── dynamics/                       # Kat 27B: 12 road surface, wind, brake & suspension clips
│   └── ui-ext/                         # Kat 27C: 8 extended lab UI & accessibility audio cues
├── docs/architecture/                  # Kat 28A: 12 system, WASM, RK4, CI/CD & QA arch SVGs
├── education/quizzes/                  # Kat 28B: 4 V1.1 quiz JSON banks + 8 visual stimuli SVGs
└── marketing/
    ├── cheatsheets/                    # Kat 25C: 10 Technical Library print-ready cheatsheets
    ├── comparisons/                    # Kat 28C: 10 side-by-side 1920x1080 comparison WebPs
    └── spec-sheets/                    # Kat 28C: 10 printable A4/A3 technical datasheets
```

---

## Kategori 15 — 29 Canonical Equation Intuition Cards + 6 Supplemental Formula Visuals (35 Aset)

**Format:** Vector SVG (`360×150 px`, dark CAD `#0B0E13`, kurva sensitivitas atau geometri variabel dengan unit SI).  
**Lokasi Pemasangan:** Kartu setiap persamaan pada `apps/web/src/shared/EquationDrawer.tsx#L51-L86`, blok formula pada `SimModelGuidePanel.tsx#L120-L132`, serta tab `Physics` pada `ComponentInspectorPanel.tsx#L101`.

### 15A. 10 Powertrain Canonical Equations (`public/assets/diagrams/equations/...`)

| # | Nama File Target | Canonical Equation ID (`equations.ts`) | Visual Intuisi & Kurva Sensitivitas |
| :-: | :--- | :--- | :--- |
| 514 | `eq-pwt-01-angular-velocity.svg` | `eq.powertrain.angular-velocity` | Lingkaran sudut $2\pi$ rad vs RPM + tabel cepat `1000 RPM = 104.72 rad/s` |
| 515 | `eq-pwt-02-mechanical-power.svg` | `eq.powertrain.mechanical-power` | Kontur hiperbola iso-daya $P = T \cdot \omega$ (50 / 100 / 150 kW) pada bidang $(T, \omega)$ |
| 516 | `eq-pwt-03-ice-displacement.svg` | `eq.powertrain.ice-displacement` | Volume silinder tersapu $B=86\text{ mm}, S=86\text{ mm} \times 4 = 1.998\text{ L}$ (square vs oversquare) |
| 517 | `eq-pwt-04-ice-torque-output.svg` | `eq.powertrain.ice-torque-output` | Keluarga kurva $T_{\text{eng}}(\text{RPM})$ pada $u_{\text{th}} = 100\%, 50\%, 0\%$ (`-T_fric` engine braking) |
| 518 | `eq-pwt-05-gearbox-torque.svg` | `eq.powertrain.gearbox-torque` | Pasangan roda gigi input/output menunjukkan multiplikasi $G$ & rugi gesek $(1-\eta)$ |
| 519 | `eq-pwt-06-wheel-rpm.svg` | `eq.powertrain.wheel-rpm` | Diagram tangga pembagian RPM dari poros mesin $\div |G| \div F$ ke hub roda |
| 520 | `eq-pwt-07-tractive-force.svg` | `eq.powertrain.tractive-force` | Roda lengan tuas $r_{\text{eff}}$ mengonversi $T_{\text{wheel}}$ menjadi dorongan $F_{\text{tractive}}$ di aspal |
| 521 | `eq-pwt-08-open-diff.svg` | `eq.powertrain.open-diff` | Batang torsi simetris memotong kedua roda ke $T_{\min}$ saat sebelah di atas es |
| 522 | `eq-pwt-09-lsd-diff.svg` | `eq.powertrain.lsd-diff` | Grafik bias torsi $T_{\text{high}} \le 2.5\,T_{\text{low}} + 40\text{ N}\cdot\text{m}$ vs open diff |
| 523 | `eq-pwt-10-locked-diff.svg` | `eq.powertrain.locked-diff` | Poros terkunci $\omega_L = \omega_R$ dengan pembagian torsi asimetris sesuai grip tiap ban |

### 15B. 4 EV Canonical Equations (`public/assets/diagrams/equations/...`)

| # | Nama File Target | Canonical Equation ID (`equations.ts`) | Visual Intuisi & Kurva Sensitivitas |
| :-: | :--- | :--- | :--- |
| 524 | `eq-ev-01-motor-envelope.svg` | `eq.ev.motor-envelope` | Kurva plafon torsi datar $T_{\text{peak}}$ + lutut $\omega_{\text{base}}$ + hiperbola $P_{\text{peak}}/|\omega|$ |
| 525 | `eq-ev-02-electrical-power.svg` | `eq.ev.electrical-power` | Rangkaian Thevenin $V_{\text{oc}} - I R_{\text{int}}$ + kurva penurunan $V_{\text{term}}(I)$ & rugi $I^2 R$ |
| 526 | `eq-ev-03-motor-efficiency.svg` | `eq.ev.motor-efficiency` | Peta mini efisiensi $P_{\text{mech}}/P_{\text{elec,ac}}$ rentang `78%–96%` (zona sweet spot tengah) |
| 527 | `eq-ev-04-energy-consumption.svg` | `eq.ev.energy-consumption` | Bar SOC `100% -> 2% cutoff` dengan panah discharge vs regen & rugi panas internal |

### 15C. 15 Vehicle Dynamics Canonical Equations (`public/assets/diagrams/equations/...`)

| # | Nama File Target | Canonical Equation ID (`equations.ts`) | Visual Intuisi & Kurva Sensitivitas |
| :-: | :--- | :--- | :--- |
| 528 | `eq-dyn-01-longitudinal-net-force.svg` | `eq.dynamics.longitudinal-net-force` | Diagram keseimbangan vektor 1D: $+F_{\text{tractive}}$ melawan $-F_{\text{drag}}, -F_{\text{roll}}, -F_{\text{grade}}$ |
| 529 | `eq-dyn-02-longitudinal-accel.svg` | `eq.dynamics.longitudinal-accel` | Kurva hiperbola $a_x = F_{\text{net}}/m$ (dampak pengurangan massa 1880 → 1380 kg) |
| 530 | `eq-dyn-03-aero-drag.svg` | `eq.dynamics.aero-drag` | Parabola kuadratik $F_{\text{drag}} \propto v_x^2$ (perbandingan $C_d = 0.25$ EV vs $0.36$ 4WD) |
| 531 | `eq-dyn-04-rolling-resistance.svg` | `eq.dynamics.rolling-resistance` | Profil geser tapak ban histeresis + fungsi $\operatorname{sgn}(v_x) C_{rr}mg\cos\theta$ |
| 532 | `eq-dyn-05-grade-resistance.svg` | `eq.dynamics.grade-resistance` | Segitiga dekomposisi gravitasi $mg\sin\theta$ & $mg\cos\theta$ pada bidang miring $\theta$ |
| 533 | `eq-dyn-06-bicycle-lateral.svg` | `eq.dynamics.bicycle-lateral` | Skema percepatan sentripetal $v_x r + \dot{v}_y$ vs jumlah gaya lateral $F_{yf} + F_{yr}$ |
| 534 | `eq-dyn-07-bicycle-yaw.svg` | `eq.dynamics.bicycle-yaw` | Lengan momen yaw $a \cdot F_{yf}$ melawan $b \cdot F_{yr}$ terhadap inersia $I_z$ |
| 535 | `eq-dyn-08-tire-linear-lateral.svg` | `eq.dynamics.tire-linear-lateral` | Garis linear kemiringan $C_\alpha$ dengan garis batas validitas $|\alpha| \le 6^\circ$ |
| 536 | `eq-dyn-09-understeer-gradient.svg` | `eq.dynamics.understeer-gradient` | Neraca posisi CG ($a, b$) & kekakuan $C_{\alpha f}, C_{\alpha r}$ menentukan $K_{us} \gtrless 0$ |
| 537 | `eq-dyn-10-braking-force.svg` | `eq.dynamics.braking-force` | Hubungan linear $F_{\text{brake}} = m|a|$ dibatasi garis atap grip $\mu F_z$ |
| 538 | `eq-dyn-11-stopping-distance.svg` | `eq.dynamics.stopping-distance` | Kurva kuadratik $d = v_0^2/(2|a|)$ pada aspal kering vs basah vs es |
| 539 | `eq-dyn-12-weight-transfer-long.svg` | `eq.dynamics.weight-transfer-longitudinal` | Transfer beban $\Delta F_z = m a_x h / L$ (perbandingan $h=0.48\text{ m}$ EV vs $0.65\text{ m}$ SUV) |
| 540 | `eq-dyn-13-weight-transfer-lat.svg` | `eq.dynamics.weight-transfer-lateral` | Profil depan kendaraan miring $\Delta F_z = m a_y h / t$ + rasio stabilitas $\text{SSF} = t/(2h)$ |
| 541 | `eq-dyn-14-friction-limit.svg` | `eq.dynamics.friction-limit` | Garis batas linear Amontons-Coulomb $F_{\max} = \mu F_z$ untuk 5 kemiringan $\mu$ |
| 542 | `eq-dyn-15-friction-circle.svg` | `eq.dynamics.friction-circle` | Lingkaran satuan $(F_x/\mu F_z)^2 + (F_y/\mu F_z)^2 \le 1$ dengan proyeksi vektor komposit |

### 15D. 6 Supplemental Component Knowledge Formulas (`public/assets/diagrams/equations/...`)

| # | Nama File Target | Sumber di `data/knowledge/*.ts` | Visual Intuisi Formula |
| :-: | :--- | :--- | :--- |
| 543 | `eq-supp-01-otto-efficiency.svg` | `icePowerplant.ts#L109` (`ice.engine.cylinder-head`) | Kurva $\eta_{\text{Otto}} = 1 - r_c^{1-\gamma}$ untuk $r_c = 8\text{–}14$ & titik `10.5:1` + batas knock |
| 544 | `eq-supp-02-helical-spring.svg` | `structureAndChassis.ts#L293` (`vehicle.suspension.coil-spring`) | Grafik gaya pegas Hooke $F_s = k_s \Delta x_s$ + area energi potensial $\frac{1}{2}k\Delta x^2$ |
| 545 | `eq-supp-03-viscous-damper.svg` | `structureAndChassis.ts#L345` (`vehicle.suspension.damper`) | Kurva gaya peredam $F_d = c \dot{x}_s$ asimetris compression vs rebound |
| 546 | `eq-supp-04-steering-ratio.svg` | `structureAndChassis.ts#L469` (`vehicle.steering.column-wheel`) | Rasio putar kemudi $\delta = \delta_{\text{sw}} / G_{\text{steer}}$ (`15:1`, $360^\circ \to 24^\circ$ roda) |
| 547 | `eq-supp-05-pascal-hydraulics.svg` | `structureAndChassis.ts#L593` (`vehicle.braking.master-cylinder`) | Amplifikasi hidrolik Pascal $F_{\text{clamp}} = F_{\text{push}}(A_{\text{cal}}/A_{\text{mc}})$ |
| 548 | `eq-supp-06-disc-brake-torque.svg` | `structureAndChassis.ts#L755` (`vehicle.braking.disc-rotor`) | Torsi pengereman cakram $T_{\text{brake}} = 2 \mu_{\text{pad}} F_{\text{clamp}} r_m$ (2 sisi pad × jari-jari efektif $r_m$) |

---

## Kategori 16 — 3D Internal Sub-Assembly Micro-Cutaway & Deep-Explode Parts (45 Aset)

**Status Saat Ini:** `apps/web/src/data/knowledge/*.ts` mendeskripsikan **251 sub-part internal** (`internalAnatomy.parts`), sedangkan Wave 1 baru membuat 1 `.glb` per komponen kanonik. 45 model `.glb` micro-detail (`500–2.500` tris per part, skala SI) ini ditujukan untuk **Deep Explode Stage 3**, **Close-Up Inspection Modal**, dan **Tab `Anatomy` di `ComponentInspectorPanel.tsx`**.

**Folder Target:** `public/assets/models/subparts/...`

### 16A. 12 ICE Internal Sub-Parts (`subpart-ice-*.glb`)

| # | Nama File Target | Induk Komponen Kanonik | Detail Geometri 3D Micro-Cutaway |
| :-: | :--- | :--- | :--- |
| 549 | `subpart-ice-piston-ring-set.glb` | `ice.engine.piston` | 3 cincin terpisah: top compression ring, 2nd scraper ring, 3-piece oil control ring dengan celah end-gap |
| 550 | `subpart-ice-wrist-pin-circlips.glb` | `ice.engine.piston` | Pin gudgeon baja berongga + 2 circlip pengunci |
| 551 | `subpart-ice-conrod-bearing-shells.glb` | `ice.engine.connecting-rod` | Pair half-shell journal bearings dengan alur oli & locating tang |
| 552 | `subpart-ice-poppet-valve-spring.glb` | `ice.engine.valvetrain` | Katup poppet + per koil heliks + retainer + valve stem seal |
| 553 | `subpart-ice-cam-lobe-follower.glb` | `ice.engine.valvetrain` | Profil cam egg-lobe + bucket tappet / roller finger follower |
| 554 | `subpart-ice-spark-plug-cutaway.glb` | `ice.engine.cylinder-head` | Insulator keramik berusuk, elektroda tengah, ground strap, & drat |
| 555 | `subpart-ice-timing-chain-tensioner.glb` | `ice.engine.valvetrain` | Sprocket 2:1 cam/crank, panduan rantai melengkung, & hydraulic tensioner |
| 556 | `subpart-ice-throttle-butterfly.glb` | `ice.intake.manifold` | Pelat kupu-kupu kuningan berporos + motor aktuator ETC |
| 557 | `subpart-ice-fuel-injector-solenoid.glb` | `ice.fuel.delivery-system` | Injektor port solenoid cutaway + nozel multi-lubang + O-ring |
| 558 | `subpart-ice-catalytic-monolith.glb` | `ice.exhaust.manifold-system` | Substrat sarang lebah keramik (*honeycomb monolith*) terpotong 90° |
| 559 | `subpart-ice-wax-thermostat.glb` | `ice.cooling.radiator-loop` | Katup thermostat elemen lilin + pegas bypass |
| 560 | `subpart-ice-gerotor-oil-pump.glb` | `ice.lubrication.oil-circuit` | Rotor gerotor dalam/luar eksentrik untuk animasi pompa oli |

### 16B. 10 EV Internal Sub-Parts (`subpart-ev-*.glb`)

| # | Nama File Target | Induk Komponen Kanonik | Detail Geometri 3D Micro-Cutaway |
| :-: | :--- | :--- | :--- |
| 561 | `subpart-ev-prismatic-cell-stack.glb` | `ev.battery.cell-module` | Sel prismatik terpotong menampilkan tumpukan foil anoda/katoda/separator |
| 562 | `subpart-ev-pyro-fuse-disconnect.glb` | `ev.hv.pdu-cabling` | Pyro-switch pemutus darurat HV + busbar tembaga berlapis timah |
| 563 | `subpart-ev-hv-contactor-relay.glb` | `ev.hv.pdu-cabling` | Kontaktor keramik kedap gas dengan kontak bergerak + kumparan solenoid |
| 564 | `subpart-ev-dc-link-capacitor.glb` | `ev.inverter.front` | Bank kapasitor film DC-Link kotak kompak dengan busbar laminasi |
| 565 | `subpart-ev-sic-mosfet-module.glb` | `ev.inverter.rear` | Modul daya half-bridge SiC/IGBT + substrat keramik + baseplate pin-fin |
| 566 | `subpart-ev-hairpin-stator-segment.glb` | `ev.motor.pmsm` | Segmen 60° stator berbelitan batang tembaga *hairpin* + slot liner |
| 567 | `subpart-ev-ipm-v-magnet-rotor.glb` | `ev.motor.pmsm` | Laminasi rotor magnet permanen V-shape (kutub N merah / S biru) |
| 568 | `subpart-ev-squirrel-cage-bars.glb` | `ev.motor.induction` | Kerangka batang aluminium/tembaga rotor ACIM & end-rings miring (*skewed*) |
| 569 | `subpart-ev-motor-resolver-sensor.glb` | `ev.motor.front` | Sensor posisi sudut rotor *variable-reluctance resolver* |
| 570 | `subpart-ev-battery-cold-plate.glb` | `ev.thermal.battery-motor-loop` | Pelat pendingin saluran serpentin mikro aluminium brazed |

### 16C. 12 Drivetrain Internal Sub-Parts (`subpart-dt-*.glb`)

| # | Nama File Target | Induk Komponen Kanonik | Detail Geometri 3D Micro-Cutaway |
| :-: | :--- | :--- | :--- |
| 571 | `subpart-dt-synchromesh-hub-ring.glb` | `ice.transmission.manual.gear-set` | Cincin blocker kuningan bergigi kerucut + hub & sliding sleeve |
| 572 | `subpart-dt-shift-fork-rail.glb` | `ice.transmission.manual.gear-set` | Garpu pemindah gigi + detent ball & selector rail |
| 573 | `subpart-dt-clutch-diaphragm-spring.glb` | `ice.clutch.disc-pressure-plate` | Pegas diafragma jari-jari kerucut + release bearing |
| 574 | `subpart-dt-clutch-torsion-damper.glb` | `ice.clutch.disc-pressure-plate` | Pegas peredam torsi melingkar pada hub kampas kopling |
| 575 | `subpart-dt-torque-converter-stator.glb` | `ice.transmission.automatic-conceptual` | Roda sudu impeller, stator 1-arah, dan turbin terpisah |
| 576 | `subpart-dt-planetary-gear-carrier.glb` | `drivetrain.4wd.transfer-case` | Sun gear + 3 planet gears + carrier + ring gear `2.48:1` |
| 577 | `subpart-dt-hyvo-transfer-chain.glb` | `drivetrain.4wd.transfer-case` | Rantai penggerak senyap *Hy-Vo inverted-tooth* + 2 sprocket |
| 578 | `subpart-dt-bevel-spider-cross.glb` | `drivetrain.rwd.rear-differential` | Cross-pin + 2 spider bevel gears + 2 axle side gears |
| 579 | `subpart-dt-lsd-clutch-pack.glb` | `drivetrain.rwd.rear-differential` | Tumpukan piringan friksi & baja bergantian LSD + Belleville spring |
| 580 | `subpart-dt-locker-dog-collar.glb` | `drivetrain.4wd.rear-differential` | Cincin *dog-clutch* pengunci kaku mekanis 100% |
| 581 | `subpart-dt-rzeppa-ball-cage.glb` | `drivetrain.common.cv-joint` | Inner race beralur, sangkar (*cage*), dan 6 bola baja presisi |
| 582 | `subpart-dt-ujoint-needle-cross.glb` | `drivetrain.common.universal-joint` | Cross trunnion + 4 mangkuk bantalan jarum (*needle cups*) |

### 16D. 11 Chassis, Suspension, Steering, Braking & Wheel Sub-Parts (`subpart-ch-*.glb`)

| # | Nama File Target | Induk Komponen Kanonik | Detail Geometri 3D Micro-Cutaway |
| :-: | :--- | :--- | :--- |
| 583 | `subpart-ch-ball-joint-cutaway.glb` | `vehicle.suspension.front-control-arm` | Ball stud baja + mangkuk polimer + boot debu |
| 584 | `subpart-ch-hydro-bushing.glb` | `vehicle.structure.front-subframe` | Bushing karet-logam berisi ruang fluida peredam NVH |
| 585 | `subpart-ch-damper-shim-piston.glb` | `vehicle.suspension.damper` | Piston monotube berlubang + tumpukan shim katup + floating piston gas |
| 586 | `subpart-ch-eps-rack-pinion-mesh.glb` | `vehicle.steering.rack-pinion` | Pinion heliks bertaut dengan batang gigi linear + sensor torsi EPS |
| 587 | `subpart-ch-master-tandem-pistons.glb` | `vehicle.braking.master-cylinder` | Piston primer & sekunder + pegas pengembali + seal cup karet |
| 588 | `subpart-ch-abs-solenoid-valve.glb` | `vehicle.braking.abs-modulator` | Kumparan solenoid inlet/outlet + bola cek hidrolik |
| 589 | `subpart-ch-caliper-piston-seal.glb` | `vehicle.braking.caliper` | Piston kaliper fenolik/baja + square-cut rollback seal + dust boot |
| 590 | `subpart-ch-brake-rotor-vane-slice.glb` | `vehicle.braking.disc-rotor` | Potongan sektor 45° rotor menampilkan sirip ventilasi lengkung internal |
| 591 | `subpart-ch-double-row-hub-bearing.glb` | `vehicle.wheel.hub-bearing` | Bantalan bola 2-baris sudut + cincin magnetik sensor ABS |
| 592 | `subpart-ch-tire-carcass-slice.glb` | `vehicle.wheel.tire` | Potongan melintang ban radial: bead wire, ply, 2 steel belts, tread block |
| 593 | `subpart-ch-lug-nut-stud-set.glb` | `vehicle.wheel.rim` | 5× baut hub & mur kerucut duduk pada PCD flensa roda |

---

## Kategori 17 — 3D Trim/Aero Variants, Section-Cut Stencil Caps & Studio Dyno/Lab Props (26 Aset)

**Lokasi Pemasangan:** `VehicleAssembly.tsx` (varian grille ICE/EV, velg, section-cut caps) dan `KineraViewport.tsx` (lingkungan laboratorium 3D, dyno, ramp grade, skidpad).

### 17A. 7 Exterior Trim, Aero & Wheel Variants (`public/assets/models/variants/...`)

| # | Nama File Target | Format & Budget | Deskripsi & Penggunaan Saat Pemasangan |
| :-: | :--- | :---: | :--- |
| 594 | `variant-fascia-ice-open-grille.glb` | `.glb` (~2.5k tris) | Grille sarang lebah terbuka + saluran udara radiator depan untuk `ICE-FWD/RWD/AWD` |
| 595 | `variant-fascia-ev-closed-aero.glb` | `.glb` (~1.8k tris) | Panel fascia tertutup aerodinamis + aksen LED cyan tipis untuk `EV-FWD/RWD/DUAL-AWD` |
| 596 | `variant-underbody-ev-flat-aero.glb` | `.glb` (~1.5k tris) | Penutup lantai rata diffuser belakang EV ($C_d = 0.25$) |
| 597 | `variant-4wd-roof-rack-snorkel.glb` | `.glb` (~3.2k tris) | Paket aksesori off-road: roof rack tubular, tow hooks, & intake snorkel untuk `ICE-4WD` |
| 598 | `variant-rim-sport-10spoke.glb` | `.glb` (~3.5k tris) | Pelek 10-spoke gaya sport ringan alternatif (`EV-DUAL-AWD` / `ICE-RWD`) |
| 599 | `variant-rim-offroad-beadlock.glb` | `.glb` (~3.8k tris) | Pelek off-road 17" dengan cincin baut beadlock untuk `ICE-4WD` (`r_eff = 0.365 m`) |
| 600 | `variant-rotor-slotted-drilled.glb` | `.glb` (~2.2k tris) | Cakram rem performa berlubang & beralur (*cross-drilled & slotted*) |

### 17B. 7 Pre-Baked Section-Cut Solid Stencil Cap Shells (`public/assets/models/variants/...`)

| # | Nama File Target | Config Target | Fungsi Teknis (`EXPLODED_VIEW_AND_SECTION_CUT.md#L31`) |
| :-: | :--- | :---: | :--- |
| 601 | `section-cap-ice-fwd.glb` | `ICE-FWD` | Penutup penampang potong solid bebas Z-fighting + UV hatch 45° untuk potongan X/Y/Z |
| 602 | `section-cap-ice-rwd.glb` | `ICE-RWD` | Sama seperti atas untuk arsitektur longitudinal RWD |
| 603 | `section-cap-ice-awd.glb` | `ICE-AWD` | Sama seperti atas termasuk penampang center differential |
| 604 | `section-cap-ice-4wd.glb` | `ICE-4WD` | Sama seperti atas untuk ladder frame + SUV utility shell |
| 605 | `section-cap-ev-fwd.glb` | `EV-FWD` | Sama seperti atas menampilkan penampang tray baterai + front e-axle |
| 606 | `section-cap-ev-rwd.glb` | `EV-RWD` | Sama seperti atas menampilkan penampang tray baterai + rear e-axle |
| 607 | `section-cap-ev-dual-awd.glb` | `EV-DUAL-AWD` | Sama seperti atas menampilkan baterai 77.4 kWh + dual e-axles |

### 17C. 12 Studio Dyno, Calibration & Physics Test Environment Props (`public/assets/models/lab-props/...`)

| # | Nama File Target | Mode / Halaman Penggunaan | Deskripsi Prop 3D Laboratorium |
| :-: | :--- | :--- | :--- |
| 608 | `prop-dyno-4wd-rollers.glb` | `PowertrainSimTab` / `PowertrainJourneyPage` | 4 set twin knurled steel chassis-dynamometer rollers tertanam di lantai |
| 609 | `prop-overhead-softbox-rig.glb` | `KineraViewport.tsx` (Studio Tier High) | Rangka gantry lampu studio LED softbox persegi panjang di atas kendaraan |
| 610 | `prop-laser-alignment-pillars.glb` | `VehicleAnatomyPage.tsx` | 4 tiang sensor kalibrasi laser toe/camber di sudut bay laboratorium |
| 611 | `prop-corner-weight-scales.glb` | `DynamicsSimTab` (`braking`/`weight-transfer`) | 4 pelat timbangan beban vertikal (*corner scales*) di bawah keempat ban |
| 612 | `prop-ev-dc-fast-charger-prop.glb` | `OverviewPage` / `PowertrainJourneyPage` (EV) | Pilar DC Fast Charger 400 V + kabel CCS di samping stage EV |
| 613 | `prop-split-mu-road-pad.glb` | `PowertrainSimTab` (Split-$\mu$) | Pelat lantai 2 lajur kiri (es biru reflektif) & kanan (aspal kering gelap) |
| 614 | `prop-grade-test-ramp-15pct.glb` | `DynamicsSimTab` (`longitudinal` grade $\theta$) | Bidang tanjakan modular dengan sudut miring dinamis + skala kemiringan |
| 615 | `prop-skidpad-circle-pad.glb` | `DynamicsSimTab` (`lateral`) | Pelat arena skidpad bundar bergaris radius 30 m & penanda lintasan |
| 616 | `prop-aero-wind-smoke-rake.glb` | `DynamicsSimTab` (`longitudinal` aero) | Tiang nozel vertikal penghasil garis asap aerodinamika di depan bumper |
| 617 | `prop-wheel-chocks-safety.glb` | `KineraViewport.tsx` | Sepasang ganjal roda teknik kuning-hitam & pembatas bay lantai |
| 618 | `prop-si-metric-scale-bar.glb` | `VehicleAnatomyPage.tsx` | Batang penggaris referensi fisik `1.00 m` (dengan tick tiap `10 cm`) di sisi sasis |
| 619 | `prop-acoustic-mic-array.glb` | Mode Audio / NVH Lab | Stand mikrofon akustik lab mengarah ke engine bay / e-axle |

---

## Kategori 18 — Custom GLSL Shaders (`.vert`/`.frag`) & Material/Lighting Rig Preset JSONs (18 Aset)

**Status Saat Ini:** Seluruh scene 3D masih mengandalkan material bawaan Three.js. Menyediakan file shader GLSL siap-impor (`?raw`) dan preset konfigurasi JSON mempermudah integrasi efek visual tingkat lanjut di `VehicleAssembly.tsx`, `PowerFlowOverlay.tsx`, `KineraViewport.tsx`, dan `materials.ts`.

### 18A. 10 Custom GLSL Shader Pairs (`public/assets/shaders/...`, masing-masing `.vert` + `.frag`)

| # | Nama Paket Shader Target | Lokasi Pemasangan | Efek Visual GPU |
| :-: | :--- | :--- | :--- |
| 620 | `shader-xray-fresnel-shell.{vert,frag}` | `VehicleAssembly.tsx` (`BodyShellGroup`) | Siluet bodi kaca Fresnel (tepi menyala `#00E5FF`, tengah transparan jernih saat reveal) |
| 621 | `shader-section-cut-hatch.{vert,frag}` | `VehicleAssembly.tsx` (Section Cut) | Clipping plane + arsir CAD 45° procedural + garis tepi potong bercahaya cyan |
| 622 | `shader-powerflow-energy-tube.{vert,frag}` | `PowerFlowOverlay.tsx` | Aliran pulsa chevron animasi UV-scroll berbasis kecepatan poros & intensitas torsi |
| 623 | `shader-brake-rotor-thermal.{vert,frag}` | `VehicleAssembly.tsx` (`disc-rotor`) | Pijar termal radial hitam→amber→merah terang sesuai energi pengereman |
| 624 | `shader-combustion-chamber-flame.{vert,frag}` | `Inline4CutawayEngine` | Perubahan warna gas 4-langkah (biru intake → tekan → kilat oranye power → merah exhaust) |
| 625 | `shader-em-stator-flux.{vert,frag}` | `ev.motor.*` & `cutaway-ev-pmsm-motor.glb` | Gelombang medan magnet 3-fasa berputar sinkron dengan kecepatan rotor $\omega$ |
| 626 | `shader-friction-circle-ring.{vert,frag}` | `overlay-friction-circle-ground-ring.glb` | Cincin GPU di tanah mengisi busur & berubah warna cyan→amber→merah sesuai `Util_i` |
| 627 | `shader-road-surface-blend.{vert,frag}` | `KineraViewport.tsx` (Stage floor) | Transisi mulus permukaan jalan kiri/kanan ($\mu_L$ vs $\mu_R$) + efek kilap basah/es |
| 628 | `shader-blueprint-wireframe-grid.{vert,frag}` | `KineraViewport.tsx` (Fallback / CAD mode) | Anti-aliased screen-space derivative (`fwidth`) grid metrik tak terbatas tanpa moiré |
| 629 | `shader-component-highlight-rim.{vert,frag}` | `apps/web/src/scene3d/materials.ts` | Rim-glow berdenyut halus (Cyan Selected / Blue Upstream / Amber Downstream) |

### 18B. 8 Material Palette & Studio Lighting Rig JSON Presets (`public/assets/shaders/presets/...`)

| # | Nama File Target | Digunakan Di Mana Saat Pemasangan | Isi Konfigurasi Preset JSON |
| :-: | :--- | :--- | :--- |
| 630 | `material-palette-studio-dark.json` | `VehicleAssembly.tsx` & `materials.ts` | Preset PBR default Dark Automotive Lab (`#0E1116` canvas, metalness/roughness terkalibrasi) |
| 631 | `material-palette-xray-blueprint.json` | `VehicleAnatomyPage.tsx` (Blueprint mode) | Mode X-ray kawat biru teknis (`#0B192C` + garis `#00E5FF`) untuk analisis struktur |
| 632 | `material-palette-thermal-audit.json` | `DynamicsSimTab` / `PowertrainSimTab` | Mode warna termal/beban (menyorot komponen panas & bermuatan torsi tinggi) |
| 633 | `material-palette-high-contrast-a11y.json` | `AppShell.tsx` (High-contrast A11y toggle) | Palet kontras tinggi ramah disabilitas visual (`WCAG AAA`) untuk 3D viewport |
| 634 | `lighting-rig-engineering-lab.json` | `KineraViewport.tsx` | Posisi/intensitas Key, Fill, Rim light & exposure HDRI untuk tampilan standar |
| 635 | `lighting-rig-cutaway-macro.json` | `VehicleAnatomyPage.tsx` (Isolation / Cutaway) | Pencahayaan kontras tinggi untuk memperjelas bevel gigi & ruang bakar internal |
| 636 | `lighting-rig-underbody-pit.json` | `CameraRig.tsx` (`underbody-drivetrain`) | Uplight tambahan dari bawah lantai saat preset kamera kolong aktif |
| 637 | `lighting-rig-export-turntable.json` | `OverviewPage.tsx` (`360° Turntable`) | Pencahayaan lembut simetris bebas bayangan keras untuk presentasi 360° |

---

## Kategori 19 — Extended 3D Textures: Low-Tier MatCaps, Component Stencil Decals, Floor/Lab Backdrops & Instrument Dial Faces (36 Aset)

### 19A. 8 Mobile / Battery-Saver MatCap Studio Spheres (`public/assets/textures/matcaps/...`, `512×512` WebP)

*Dipasang di `VehicleAssembly.tsx` ketika tier kualitas `low` (`KIN-3D-025`) aktif agar logam & kaca tetap tampak berdimensi dengan 0 lampu real-time dan 0 HDRI lookup.*

| # | Nama File Target | Material Target |
| :-: | :--- | :--- |
| 638 | `matcap-machined-aluminum.webp` | Blok mesin, silinder head, rumah transmisi, pelek |
| 639 | `matcap-cast-iron.webp` | Rumah diferensial, hub roda, bracket sasis |
| 640 | `matcap-copper-winding.webp` | Kumparan stator motor listrik EV |
| 641 | `matcap-anodized-red.webp` | Kaliper rem & aksen performa/peringatan |
| 642 | `matcap-cyan-xray-glass.webp` | Cangkang bodi transparan & kaca kabin |
| 643 | `matcap-carbon-rubber.webp` | Ban, boot CV joint, mount elastomer |
| 644 | `matcap-amber-gear.webp` | Roda gigi transmisi & jalur torsi aktif ICE |
| 645 | `matcap-blueprint-clay.webp` | Mode inspeksi clay/CAD monokrom netral |

### 19B. 12 Engineering Component Decals & Technical Stencil Maps (`public/assets/textures/decals/...`, `512×512` PNG Alpha)

*Dipasang sebagai `<Decal>` atau texture overlay pada mesh komponen di `VehicleAssembly.tsx` & `KineraViewport.tsx`.*

| # | Nama File Target | Komponen Target | Isi Grafis Stencil |
| :-: | :--- | :--- | :--- |
| 646 | `decal-hv-400v-warning.png` | `ev.battery.pack`, `ev.hv.pdu-cabling` | Segitiga peringatan petir `DANGER · 400V DC HIGH VOLTAGE` |
| 647 | `decal-firing-order-1342.png` | `ice.engine.cylinder-head` | Stencil tutup cam `2.0L DOHC 16V · FIRING 1-3-4-2` |
| 648 | `decal-kinera-cam-cover-badge.png` | `ice.engine.assembly`, `ev.motor.*` | Emblem teknik aluminium sikat `KINERA LAB · SI SPEC` |
| 649 | `decal-tire-235-45-r18-stencil.png` | `vehicle.wheel.tire` (Passenger) | Stencil melingkar sidewall `KINERA LAB · 235/45 R18 · r_eff 0.315m` |
| 650 | `decal-tire-265-70-r17-4wd.png` | `vehicle.wheel.tire` (`ICE-4WD`) | Stencil melingkar sidewall `ALL-TERRAIN · 265/70 R17 · r_eff 0.365m` |
| 651 | `decal-transfer-case-2h4h4l.png` | `drivetrain.4wd.transfer-case` | Pelat pola perpindahan `2H · 4H · N · 4L (2.48:1)` |
| 652 | `decal-brake-caliper-kinera-lab.png` | `vehicle.braking.caliper` | Tulisan horizontal tipis `KINERA 4-PISTON` |
| 653 | `decal-iso8855-floor-compass.png` | `KineraViewport.tsx` lantai | Kompas lantai 3D `+X FWD / +Y LEFT / +r CCW (ISO 8855)` |
| 654 | `decal-cg-target-crosshair.png` | `gizmo-cg-marker.glb` | Target hitam-putih/amber klasik crash-test & pusat massa CG |
| 655 | `decal-battery-64kwh-specplate.png` | `ev.battery.enclosure` (`EV-FWD/RWD`) | Pelat spesifikasi `64.0 kWh · 230.4 MJ · 400V DC · 0.065 Ω` |
| 656 | `decal-battery-77kwh-specplate.png` | `ev.battery.enclosure` (`EV-DUAL-AWD`) | Pelat spesifikasi `77.4 kWh · 278.64 MJ · 400V DC · 0.055 Ω` |
| 657 | `decal-chassis-vin-specplate.png` | `vehicle.structure.unibody` / `ladder-frame` | Pelat sasis `KINERA V1 CANONICAL PLATFORM · STRICT SI` |

### 19C. 8 Studio Backdrops, Floor Grids & Split-μ Masks (`public/assets/textures/env-backdrops/...`)

| # | Nama File Target | Format & Resolusi | Lokasi Pemasangan |
| :-: | :--- | :---: | :--- |
| 658 | `backdrop-lab-radial-vignette.webp` | WebP, `1920×1080` | Latar kanvas `KineraViewport.tsx` (gradien radial gelap laboratorium) |
| 659 | `backdrop-blueprint-orthographic.webp` | WebP, `1920×1080` | Latar mode cetak biru ortografis untuk `top-plan` & `side-profile` |
| 660 | `floor-metric-grid-1m-10cm.png` | PNG alpha, `1024×1024` tile | Grid lantai metrik berulang (garis tebal 1.0 m, halus 0.1 m) |
| 661 | `floor-dyno-safety-stripes.png` | PNG alpha, `1024×256` tile | Garis batas keselamatan bay dynamometer (amber gelap + slate) |
| 662 | `floor-skidpad-concentric-rings.png` | PNG alpha, `2048×2048` | Penanda lingkaran radius skidpad untuk `DynamicsSimTab` (`lateral`) |
| 663 | `floor-split-mu-divider-mask.png` | PNG grayscale, `512×512` | Mask transisi tengah sumbu $Y=0$ untuk shader split-$\mu$ kiri/kanan |
| 664 | `reflection-softbox-strip-alpha.png` | PNG alpha, `512×128` | Tekstur refleksi softbox lembut untuk overhead rig |
| 665 | `lens-vignette-lab-subtle.png` | PNG alpha, `1024×1024` | Overlay vignette tipis tepi viewport 3D agar fokus ke kendaraan |

### 19D. 8 Analog/Digital Instrument Dial & Gauge Faces (`public/assets/textures/gauges/...`, `512×512` SVG)

*Dipasang sebagai komponen telemetri HUD di `PowertrainJourneyPage.tsx`, `PowertrainSimTab.tsx`, dan `DynamicsSimTab.tsx`.*

| # | Nama File Target | Instrumen Telemetri |
| :-: | :--- | :--- |
| 666 | `gauge-ice-tachometer-0-7000rpm.svg` | Takometer ICE `0–7.000 RPM` dengan zona puncak torsi (`4.400`), daya (`6.400`), & redline (`6.800`) |
| 667 | `gauge-ev-tachometer-0-14krpm.svg` | Takometer EV `0–14.000 RPM` menandai zona torsi konstan (`0–4.620`) vs *field weakening* |
| 668 | `gauge-speedometer-0-240kmh.svg` | Speedometer presisi dual-scale `km/h` luar & `m/s` (SI) dalam |
| 669 | `gauge-power-regen-kw-arc.svg` | Busur daya dua arah EV: zona hijau Regen (`-120..0 kW`) & zona cyan Drive (`0..+260 kW`) |
| 670 | `gauge-battery-soc-400v-bar.svg` | Indikator SOC vertikal/busur dengan zona bahaya cutoff `≤ 2%` & regen taper `> 95%` |
| 671 | `gauge-g-force-friction-meter.svg` | Dial G-meter 2-sumbu $(a_x, a_y)$ dalam satuan `g` (`0.4g` batas linear, `1.0g` batas grip) |
| 672 | `gauge-steering-wheel-angle-dial.svg` | Indikator sudut kemudi $\delta$ (`-30°..+30°`) + rasio roda kemudi `15:1` |
| 673 | `gauge-brake-bias-balance-bar.svg` | Indikator distribusi rem depan/belakang (`45/55` hingga `85/15`, default `70/30`) |

---

## Kategori 20 — 32 Simulator Input & Output Parameter Popover Micro-Diagrams (32 Aset)

**Status Saat Ini:** `apps/web/src/shared/ParamHelp.tsx` (`InputParamHelp` & `OutputMetricHelp`) + `apps/web/src/data/simulatorGuides.ts` menampilkan penjelasan panjang teks murni saat tombol `?` diklik. Menyisipkan **micro-diagram SVG (`260×96 px`)** di atas teks popover langsung memperlihatkan kurva efek naik/turun tiap parameter.

**Folder Target:** `public/assets/diagrams/params/...`

### 20A. 17 Simulator Input Parameter Micro-Diagrams (`param-in-*.svg`)

| # | Nama File Target | Guide Input ID (`simulatorGuides.ts`) | Visual Efek `↑ Increase` vs `↓ Decrease` |
| :-: | :--- | :--- | :--- |
| 674 | `param-in-rpm.svg` | `rpm` (`powertrain`) | Kurva $\omega$ & titik operasi bergeser sepanjang kurva torsi/daya |
| 675 | `param-in-throttle.svg` | `throttle` (`powertrain`) | Interpolasi $u_{\text{th}} \in [0, 1]$ dari `-T_fric` hingga `T_WOT` |
| 676 | `param-in-gear.svg` | `gear` (`powertrain`) | Tangga rasio gigi `1..6` (`3.62 -> 0.69`), `N=0`, `R=-3.45` |
| 677 | `param-in-soc.svg` | `soc` (`powertrain`) | Grafik $V_{\text{oc}}(\text{SOC})$ + zona cutoff `≤2%` & taper `>95%` |
| 678 | `param-in-diff-mode.svg` | `diff_mode` (`powertrain`) | Perbandingan cepat bar torsi kiri/kanan: Open vs LSD vs Locked |
| 679 | `param-in-split-mu.svg` | `split_mu` (`powertrain`) | Dua ban berdampingan di atas permukaan $\mu_L$ (es) vs $\mu_R$ (aspal) |
| 680 | `param-in-eff-override.svg` | `eff_override` (`powertrain`) | Aliran panah menyempit dari $P_{\text{in}}$ ke $P_{\text{out}} = \eta P_{\text{in}}$ |
| 681 | `param-in-mass.svg` | `mass` (`dynamics-longitudinal`) | Dampak massa $m$ terhadap percepatan $1/m$ & gaya tanjakan |
| 682 | `param-in-v0.svg` | `v0` (`dynamics-longitudinal`) | Titik awal $v_0$ pada kurva drag kuadratik $v^2$ |
| 683 | `param-in-grade.svg` | `grade` (`dynamics-longitudinal`) | Profil turunan (`-15%`), datar (`0%`), dan tanjakan (`+15%`) |
| 684 | `param-in-cd.svg` | `cd` (`dynamics-longitudinal`) | Siluet aliran udara streamlined (`0.25`) vs boxy SUV (`0.36`) |
| 685 | `param-in-steer.svg` | `steer` (`dynamics-lateral`) | Roda depan berbelok sudut $\delta$ menghasilkan vektor lateral $F_{yf}$ |
| 686 | `param-in-cg-front.svg` | `cg_front` (`dynamics-lateral`) | Geser titik CG maju ($K_{us}>0$ stabil) vs mundur ($K_{us}<0$ oversteer) |
| 687 | `param-in-brake-demand.svg` | `brake_demand` (`dynamics-braking`) | Skala gaya rem $u_{\text{brake}}$ menuju garis ambang kunci $\mu F_z$ |
| 688 | `param-in-brake-bias.svg` | `brake_bias` (`dynamics-braking`) | Pembagian batang tekanan depan $\beta_f$ vs belakang $1-\beta_f$ |
| 689 | `param-in-abs-toggle.svg` | `abs_toggle` (`dynamics-braking`) | Bar perbandingan grip `0.95μ` (ABS ON) vs `0.80μ` (Locked OFF) |
| 690 | `param-in-matched-baseline.svg` | `matched_baseline` (`comparison`) | Ikon kunci menyamakan $m, C_d, \mu, r_{\text{eff}}$ vs spesifikasi native |

### 20B. 15 Simulator Output Metric Micro-Diagrams (`param-out-*.svg`)

| # | Nama File Target | Guide Output ID (`simulatorGuides.ts`) | Visual Interpretasi Metrik |
| :-: | :--- | :--- | :--- |
| 691 | `param-out-omega.svg` | `omega` | Busur putar `rad/s` sebagai kunci perhitungan SI $P = T \cdot \omega$ |
| 692 | `param-out-pm-torque.svg` | `pm_torque` | Grafik torsi positif (propulsi) vs negatif (engine braking / regen) |
| 693 | `param-out-shaft-power.svg` | `shaft_power` | Area hasil kali $T \times \omega$ dalam `W / kW` |
| 694 | `param-out-tractive-force.svg` | `tractive_force` | Jumlah vektor dorong 4 contact patch $\sum F_{\text{trac},i}$ |
| 695 | `param-out-stage-losses.svg` | `stage_losses` | Aliran disipasi panas per tahap transmisi/diferensial/inverter |
| 696 | `param-out-overall-eff.svg` | `overall_eff` | Skala perbandingan $\eta_{\text{total}}$: ICE-AWD ~85% → ICE-FWD ~92% → EV ~90% |
| 697 | `param-out-final-speed.svg` | `final_speed` | Kurva $v_x(t)$ menuju asimtot kesetimbangan road-load |
| 698 | `param-out-peak-accel.svg` | `peak_accel` | Puncak $a_x$ saat launch dibatasi grip ban atau daya |
| 699 | `param-out-kus.svg` | `kus` | Skala spektrum handling: Oversteer (`<0`) · Neutral (`0`) · Understeer (`>0`) |
| 700 | `param-out-yaw-rate.svg` | `yaw_rate` | Kurva respons transien *step-steer* $r(t)$ menetap di $r_{ss}$ |
| 701 | `param-out-slip-angles.svg` | `slip_angles` | Perbandingan $|\alpha_f|$ vs $|\alpha_r|$ dan garis merah batas linear `6°` |
| 702 | `param-out-stopping-dist.svg` | `stopping_dist` | Area di bawah kurva $v_x(t)$ hingga $v=0$ (= jarak berhenti $d$) |
| 703 | `param-out-wheel-loads.svg` | `wheel_loads` | 4 batang $F_{z,\text{FL..RR}}$ konservasi total $\sum F_z = mg\cos\theta$ |
| 704 | `param-out-util.svg` | `util` | Mini friction circle: Cyan `<85%`, Amber `85–99%`, Red `100%` |
| 705 | `param-out-perf-energy.svg` | `zero_to_100` / `cruise_wh_km` / `power_to_weight` | Kartu ringkas `0–100 km/h`, `Wh/km` (EV vs ICE), & rasio `W/kg` |

---

## Kategori 21 — All 22 WASM Warning/Error Diagnostic Icons, 10 Regime Explainer Cards & 4 Provenance Stamps (36 Aset)

**Lokasi Pemasangan:** Banner peringatan/error di `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, `VehicleAnatomyPage.tsx`, `KineraViewport.tsx`, serta badge `modelClass` pada `EquationDrawer.tsx#L62`.

### 21A. 22 Compact Diagnostic Status Icons (`public/assets/ui/icons/diagnostics/...`, `24×24` SVG)

| # | Nama File Target | Kode Resmi (`ERROR_CONTRACTS.md` & `crates/kinera-core`) | Kategori |
| :-: | :--- | :--- | :---: |
| 706 | `ico-warn-linear-bicycle.svg` | `WARN_LINEAR_BICYCLE_EXCEEDED` | Warning (Amber) |
| 707 | `ico-warn-critical-speed.svg` | `WARN_CRITICAL_SPEED_APPROACHED` | Warning (Red-Amber) |
| 708 | `ico-warn-traction-saturated.svg` | `WARN_TRACTION_SATURATED` | Warning (Red) |
| 709 | `ico-warn-4wd-windup.svg` | `WARN_4WD_WINDUP_RISK` | Warning (Amber) |
| 710 | `ico-warn-battery-depleted.svg` | `WARN_BATTERY_DEPLETED` | Warning (Red) |
| 711 | `ico-warn-wheel-lift.svg` | `WARN_WHEEL_LIFT` | Warning (Red) |
| 712 | `ico-warn-wheel-lock-front.svg` | `WARN_WHEEL_LOCK_FRONT` | Warning (Amber) |
| 713 | `ico-warn-wheel-lock-rear.svg` | `WARN_WHEEL_LOCK_REAR` | Warning (Red) |
| 714 | `ico-warn-rpm-clamped.svg` | `WARN_RPM_CLAMPED` | Warning (Amber) |
| 715 | `ico-warn-perf-timeout.svg` | `WARN_PERF_TIMEOUT` | Warning (Amber) |
| 716 | `ico-err-invalid-gear.svg` | `ERR_SIM_INVALID_GEAR` | Error (Red) |
| 717 | `ico-err-invalid-ratio.svg` | `ERR_SIM_INVALID_RATIO` | Error (Red) |
| 718 | `ico-err-invalid-efficiency.svg` | `ERR_SIM_INVALID_EFFICIENCY` | Error (Red) |
| 719 | `ico-err-invalid-voltage.svg` | `ERR_SIM_INVALID_VOLTAGE` | Error (Red) |
| 720 | `ico-err-invalid-mass.svg` | `ERR_SIM_INVALID_MASS` | Error (Red) |
| 721 | `ico-err-invalid-steering.svg` | `ERR_SIM_INVALID_STEERING` | Error (Red) |
| 722 | `ico-err-invalid-timestep.svg` | `ERR_SIM_INVALID_TIMESTEP` | Error (Red) |
| 723 | `ico-err-invalid-environment.svg` | `ERR_SIM_INVALID_ENVIRONMENT` | Error (Red) |
| 724 | `ico-err-topo-disconnected.svg` | `ERR_TOPO_DISCONNECTED_PATH` | Error (Red) |
| 725 | `ico-err-topo-unsupported.svg` | `ERR_TOPO_UNSUPPORTED_CONFIG` | Error (Red) |
| 726 | `ico-err-schema-mismatch.svg` | `ERR_SCHEMA_VERSION_MISMATCH` | Error (Red) |
| 727 | `ico-err-asset-glb-failed.svg` | `ERR_ASSET_GLB_LOAD_FAILED` | Error (Red) |

### 21B. 10 Physical Warning Regime Visual Explainer Cards (`public/assets/diagrams/warnings/...`, `360×140` SVG)

| # | Nama File Target | Kode Peringatan | Ilustrasi Fisika di Dalam Tooltip/Modal Peringatan |
| :-: | :--- | :--- | :--- |
| 728 | `warn-card-linear-bicycle.svg` | `WARN_LINEAR_BICYCLE_EXCEEDED` | Kurva ban linear menyimpang dari kurva nyata di atas $|\alpha| > 6^\circ$ / $0.4g$ |
| 729 | `warn-card-critical-speed.svg` | `WARN_CRITICAL_SPEED_APPROACHED` | Asimtot $r/\delta \to \infty$ saat kendaraan oversteer ($K_{us}<0$) mendekati $v_{\text{crit}}$ |
| 730 | `warn-card-traction-saturated.svg` | `WARN_TRACTION_SATURATED` | Vektor $(F_x, F_y)$ menembus batas lingkaran $\mu F_z$ dan di-clamp ke pinggir |
| 731 | `warn-card-4wd-windup.svg` | `WARN_4WD_WINDUP_RISK` | Lintasan roda depan (radius lebih besar) vs belakang terikat kaku di aspal kering |
| 732 | `warn-card-battery-depleted.svg` | `WARN_BATTERY_DEPLETED` | Bar SOC menyentuh ambang batas proteksi `2%` sehingga BMS memutus arus ke `0 W` |
| 733 | `warn-card-wheel-lift.svg` | `WARN_WHEEL_LIFT` | Profil kendaraan saat $a_y$ ekstrem mengangkat ban dalam ($F_{z,\text{inner}} \to 0$) |
| 734 | `warn-card-wheel-lock-front.svg` | `WARN_WHEEL_LOCK_FRONT` | Ban depan terkunci lurus (kehilangan kemampuan kemudi meski stabil searah) |
| 735 | `warn-card-wheel-lock-rear.svg` | `WARN_WHEEL_LOCK_REAR` | Ban belakang terkunci lebih dulu memicu momen puntir *spin-out* tidak stabil |
| 736 | `warn-card-rpm-clamped.svg` | `WARN_RPM_CLAMPED` | Dinding pemutusan bahan bakar ICE `6.800 RPM` / plafon rotor EV `14.000 RPM` |
| 737 | `warn-card-perf-timeout.svg` | `WARN_PERF_TIMEOUT` | Kurva kecepatan datar sebelum mencapai target `100 km/h` (grade terlalu curam / grip terlalu licin) |

### 21C. 4 Equation `modelClass` & Provenance Trust Stamps (`public/assets/ui/badges/...`, `180×44` SVG)

| # | Nama File Target | `modelClass` (`equations.ts`) | Lokasi Pemasangan |
| :-: | :--- | :---: | :--- |
| 738 | `badge-exact-identity.svg` | `exact_identity` | `EquationDrawer.tsx#L62` (Emerald — identitas fisika eksak) |
| 739 | `badge-idealized-model.svg` | `idealized_model` | `EquationDrawer.tsx#L62` (Cyan — model ideal tervalidasi) |
| 740 | `badge-empirical-map.svg` | `empirical_map` | `EquationDrawer.tsx#L62` (Blue — kurva kalibrasi empiris) |
| 741 | `badge-educational-approx.svg` | `educational_approximation` | `EquationDrawer.tsx#L62` & `ComparisonSimTab.tsx` (Amber — aproksimasi edukatif V1) |

---

## Kategori 22 — 37 Engineering Insights Worked-Example & "Myth vs. Physics" Visual Strips (37 Aset)

**Format:** Vector SVG (`640×180 px`, split-panel kiri "Worked Calculation / Physics Proof" & kanan "Misconception Check / Takeaway").  
**Lokasi Pemasangan:** Blok `Worked Example` & `Key Nuance` pada `apps/web/src/features/insights/InsightsPage.tsx` (memvisualisasikan `workedSteps` & `extraExplanation` di `insightDetailsA.ts` & `insightDetailsB.ts`).  
**Folder Target:** `public/assets/diagrams/insights-worked/...`

| # | Nama File Target | Canonical Insight ID | Fokus Strip Visual (Worked Example / Myth vs. Physics) |
| :-: | :--- | :--- | :--- |
| 742 | `ins-work-01-torque-rotational.svg` | `insight.powertrain.torque-rotational-motion` | Kalkulasi `3000 RPM -> 314.16 rad/s` + Myth: torsi tinggi ≠ akselerasi tanpa rasio & RPM |
| 743 | `ins-work-02-mechanical-power.svg` | `insight.powertrain.mechanical-power` | `205 N·m @ 4400 -> 94.5 kW` vs `118 kW @ 6400` (kenapa shift di puncak daya) |
| 744 | `ins-work-03-engine-displacement.svg` | `insight.powertrain.engine-displacement` | `86×86 mm × 4 = 1998 cc` + mean piston speed `19.49 m/s @ 6800 RPM` |
| 745 | `ins-work-04-compression-ratio.svg` | `insight.powertrain.compression-ratio` | `r_c=10.5 -> η_Otto=56.1% -> nyata ~34%` vs batas ketukan bensin (knock) |
| 746 | `ins-work-05-four-stroke-cycle.svg` | `insight.powertrain.four-stroke-cycle` | Rasio kecepatan `N_cam = 0.5 × N_crank` (`4000 -> 2000 RPM`) + overlap 180° |
| 747 | `ins-work-06-torque-power-curves.svg` | `insight.powertrain.torque-power-curves` | Perbandingan `u_th=100%` (+205 N·m) vs `u_th=0%` (-28 N·m engine braking) |
| 748 | `ins-work-07-gear-ratios.svg` | `insight.powertrain.gear-ratios` | Multiplikasi Gear 1 (`3.62 × 3.94 = 14.26:1`) vs Gear 6 Overdrive (`0.69 × 3.94 = 2.72:1`) |
| 749 | `ins-work-08-manual-transmission.svg` | `insight.powertrain.manual-transmission` | Alur daya Neutral (`0 N·m`), Gear 4 direct (`1:1`), & Reverse idler pembalik arah |
| 750 | `ins-work-09-differential-operation.svg` | `insight.powertrain.differential-operation` | Bukti numerik split-$\mu$: Open `600 N·m` vs LSD `1100 N·m` vs Locked `1200 N·m` |
| 751 | `ins-work-10-drivetrain-efficiency.svg` | `insight.powertrain.drivetrain-efficiency` | Kalkulasi single-pass: FWD `91.7%` vs RWD `88.5%` vs AWD `84.9%` pada 100 kW |
| 752 | `ins-work-11-arch-fwd.svg` | `insight.architecture.fwd` | Statis 60/40 berubah turun saat akselerasi keras ($-\Delta F_z$) mengurangi grip depan |
| 753 | `ins-work-12-arch-rwd.svg` | `insight.architecture.rwd` | Launch $+\Delta F_z$ menambah beban ban belakang + bebas torque-steer di kemudi |
| 754 | `ins-work-13-arch-awd.svg` | `insight.architecture.awd` | Salju $\mu=0.30$: 4 ban × grip kecil melampaui 2WD meski massa +140 kg |
| 755 | `ins-work-14-arch-4wd.svg` | `insight.architecture.4wd` | Perhitungan rasio crawler 4L `3.62 × 2.48 × 4.10 = 36.81:1` vs bahaya wind-up aspal |
| 756 | `ins-work-15-arch-transaxle.svg` | `insight.architecture.transaxle` | Mengapa 1 pasang helical sejajar lebih efisien dari 90° hypoid + 2 U-joint |
| 757 | `ins-work-16-chassis-subframes.svg` | `insight.architecture.chassis-subframes` | Perbandingan kekakuan torsi & dampak $h_{\text{CG}}$ (`0.48 m` vs `0.65 m`) ke $\Delta F_z$ |
| 758 | `ins-work-17-suspension.svg` | `insight.architecture.suspension` | Pegas tanpa damper (osilasi tak berhenti) vs damped kritis + efek ARB |
| 759 | `ins-work-18-steering.svg` | `insight.architecture.steering` | Konversi `15:1`: putar setir $45^\circ \to 3^\circ$ ban + perbedaan sudut Ackermann dalam/luar |
| 760 | `ins-work-19-braking-arch.svg` | `insight.architecture.braking` | Kegagalan 1 sirkuit pada dual-diagonal tetap menyisakan 50% rem seimbang FL+RR |
| 761 | `ins-work-20-longitudinal.svg` | `insight.dynamics.longitudinal` | Neraca angka $F_{\text{net}} = 4200 - 450 - 150 - 0 = 3600\text{ N} \to a_x = 2.61\text{ m/s}^2$ |
| 762 | `ins-work-21-aero-drag.svg` | `insight.dynamics.aero-drag` | 2× kecepatan (`60 -> 120 km/h`) = **4× gaya drag** & **8× daya drag**! |
| 763 | `ins-work-22-rolling-grade.svg` | `insight.dynamics.rolling-resistance` | Tanjakan 15% ($mg\sin 8.53^\circ = 2180\text{ N}$) = **14× lebih besar** dari rolling resistance (`155 N`) |
| 764 | `ins-work-23-tire-friction.svg` | `insight.dynamics.tire-friction` | Perhitungan batas grip per roda: Dry `3170 N` vs Ice `528 N` (turun 83%!) |
| 765 | `ins-work-24-weight-transfer.svg` | `insight.dynamics.weight-transfer` | Pengereman `0.8g`: $\Delta F_z = 2210\text{ N}$ berpindah ke poros depan (~76% beban di depan) |
| 766 | `ins-work-25-lateral-bicycle.svg` | `insight.dynamics.lateral-bicycle` | Contoh hitungan $\alpha_f, \alpha_r$ pada $20\text{ m/s}, \delta=0.025\text{ rad}$ tetap di bawah batas $6^\circ$ |
| 767 | `ins-work-26-yaw-response.svg` | `insight.dynamics.yaw-response` | Settling time *step-steer* di $15\text{ m/s}$ (terredam cepat) vs $35\text{ m/s}$ (lebih lambat) |
| 768 | `ins-work-27-understeer-oversteer.svg` | `insight.dynamics.understeer-oversteer` | Geser CG mundur $a: 1.08 \to 1.65\text{ m}$ membalik $K_{us}$ dari `+0.002` ke `-0.003` |
| 769 | `ins-work-28-braking-dynamics.svg` | `insight.dynamics.braking` | `50 km/h -> 11.4 m` vs `100 km/h -> 45.7 m` (4× jarak!) + ABS `0.95μ` vs lock `0.80μ` |
| 770 | `ins-work-29-combined-tire-forces.svg` | `insight.dynamics.combined-tire-forces` | Pythagoras grip: memakai `80%` akselerasi hanya menyisakan $\sqrt{1-0.8^2} = 60\%$ belok |
| 771 | `ins-work-30-ev-battery-arch.svg` | `insight.ev.battery-architecture` | Hitungan voltage sag pada `150 kW`: $I=410\text{ A} \to \Delta V = 26.6\text{ V}$ + panas $10.9\text{ kW}$ |
| 772 | `ins-work-31-ev-bms.svg` | `insight.ev.bms` | Mengapa baterai `99% SOC` tak bisa regen penuh (kurva taper melindungi overvoltage sel) |
| 773 | `ins-work-32-ev-inverter.svg` | `insight.ev.inverter` | Kalkulasi rugi inverter `96%`: input DC `156.25 kW -> AC 150 kW` (`6.25 kW` ke cold plate) |
| 774 | `ins-work-33-ev-pmsm.svg` | `insight.ev.pmsm` | Hitungan titik lutut $\omega_{\text{base}} = 150000 / 310 = 483.87\text{ rad/s} = 4621\text{ RPM}$ |
| 775 | `ins-work-34-ev-induction-motor.svg` | `insight.ev.induction-motor` | Strategi dual-motor tol: matikan motor induksi depan (`0 W` spin loss) & jelajah pakai PMSM |
| 776 | `ins-work-35-ev-reduction-gearbox.svg` | `insight.ev.reduction-gearbox` | `14000 RPM / 8.65 = 1618 RPM roda -> 192 km/h` tanpa perlu ganti gigi |
| 777 | `ins-work-36-ev-regen-braking.svg` | `insight.ev.regenerative-braking` | Energi kinetik `1680 kg` dari `100->0 km/h` (`648 kJ`) → ~70% kembali ke baterai via regen |
| 778 | `ins-work-37-ev-energy-efficiency.svg` | `insight.ev.energy-efficiency` | Perbandingan energi jelajah: EV `~165 Wh/km` vs ICE setara termal `~540 Wh/km` (3.2× efisien) |

---

## Kategori 23 — 76 Component Upstream-to-Downstream System-Relationship Mini-Flowcharts (76 Aset)

**Format:** Vector SVG (`320×100 px`, skema node kiri-ke-kanan `Upstream -> [Active Component] -> Downstream` + tag jenis energi/sinyal).  
**Lokasi Pemasangan:** Tab **`Systems & Limits`** pada `apps/web/src/features/anatomy/ComponentInspectorPanel.tsx#L102,L330-L370`, memvisualisasikan langsung `systemRelationships` dari keempat file `apps/web/src/data/knowledge/*.ts`.  
**Folder Target:** `public/assets/diagrams/component-flows/...`

| # | Nama File Target | Canonical Component ID | Rantai Kausal di Diagram |
| :-: | :--- | :--- | :--- |
| 779 | `flow-comp-structure-unibody.svg` | `vehicle.structure.unibody` | `Subframes + Suspension` → **Unibody** → `Cabin & Body Shell` |
| 780 | `flow-comp-structure-ladder-frame.svg` | `vehicle.structure.ladder-frame` | `Suspension + Powertrain` → **Ladder Frame** → `4WD Body Mounts` |
| 781 | `flow-comp-structure-front-subframe.svg` | `vehicle.structure.front-subframe` | `Front Arms + Rack + Mounts` → **Front Subframe** → `Unibody/Frame` |
| 782 | `flow-comp-structure-rear-subframe.svg` | `vehicle.structure.rear-subframe` | `Rear Arms + Diff/E-Axle` → **Rear Subframe** → `Unibody/Frame` |
| 783 | `flow-comp-structure-powertrain-mounts.svg` | `vehicle.structure.powertrain-mounts` | `Engine / E-Axle Torque` → **Elastomeric Mounts** → `Subframe NVH Isolation` |
| 784 | `flow-comp-ice-engine-assembly.svg` | `ice.engine.assembly` | `Air + Fuel` → **2.0L I4 Engine** → `Flywheel + Heat (Rad/Exh)` |
| 785 | `flow-comp-ice-engine-block.svg` | `ice.engine.block` | `Head + Pistons + Oil/Coolant` → **Block** → `Mounts & Bellhousing` |
| 786 | `flow-comp-ice-engine-cylinder-head.svg` | `ice.engine.cylinder-head` | `Intake + Fuel + Valvetrain` → **DOHC Head** → `Combustion -> Exhaust` |
| 787 | `flow-comp-ice-engine-piston.svg` | `ice.engine.piston` | `Gas Pressure P(θ)` → **Piston** → `Wrist Pin -> Conrod` |
| 788 | `flow-comp-ice-engine-connecting-rod.svg` | `ice.engine.connecting-rod` | `Linear Piston Force` → **Conrod** → `Crankpin Tangential Torque` |
| 789 | `flow-comp-ice-engine-crankshaft.svg` | `ice.engine.crankshaft` | `4× Conrod Thrusts` → **Crankshaft** → `Flywheel + Cam Drive (2:1)` |
| 790 | `flow-comp-ice-engine-valvetrain.svg` | `ice.engine.valvetrain` | `Crankshaft Timing (0.5×)` → **DOHC Valvetrain** → `16 Valves Gas Exchange` |
| 791 | `flow-comp-ice-intake-manifold.svg` | `ice.intake.manifold` | `Ambient Air + u_th` → **Intake Plenum** → `4× Cylinder Head Ports` |
| 792 | `flow-comp-ice-fuel-delivery-system.svg` | `ice.fuel.delivery-system` | `Tank + Fuel Pump` → **Rail & Injectors** → `14.7:1 Charge to Head` |
| 793 | `flow-comp-ice-exhaust-manifold.svg` | `ice.exhaust.manifold-system` | `Cylinder Head Exhaust` → **4-1 Header + Cat** → `Muffler -> Atmosphere` |
| 794 | `flow-comp-ice-cooling-radiator.svg` | `ice.cooling.radiator-loop` | `Block/Head Heat` → **Pump + Crossflow Core** → `Ambient Airflow` |
| 795 | `flow-comp-ice-lubrication-oil.svg` | `ice.lubrication.oil-circuit` | `Wet Sump Oil` → **Pump & Filter** → `Crank/Cam Hydrodynamic Film` |
| 796 | `flow-comp-ev-battery-pack.svg` | `ev.battery.pack` | `Cells + BMS + Thermal` ⇄ **400V Battery Pack** ⇄ `HV PDU Bus` |
| 797 | `flow-comp-ev-battery-enclosure.svg` | `ev.battery.enclosure` | `Cell Modules + Cold Plate` → **Structural Tray** → `Unibody Floor Stiffness` |
| 798 | `flow-comp-ev-battery-cell-module.svg` | `ev.battery.cell-module` | `Li-Ion Electrochemistry` ⇄ **Prismatic Modules** ⇄ `Pack Busbars` |
| 799 | `flow-comp-ev-bms-controller.svg` | `ev.bms.controller` | `Cell V/I/T Sensors` → **BMS ECU** → `PDU Relays & Inverter Power Cap` |
| 800 | `flow-comp-ev-hv-pdu-cabling.svg` | `ev.hv.pdu-cabling` | `Battery Pack + BMS` ⇄ **400V PDU & Orange Loom** ⇄ `Front/Rear Inverters` |
| 801 | `flow-comp-ev-thermal-loop.svg` | `ev.thermal.battery-motor-loop` | `Battery + Inverter + Stator` → **Glycol Loop & Chiller** → `Heat Rejection` |
| 802 | `flow-comp-ev-inverter-front.svg` | `ev.inverter.front` | `400V DC Bus + Torque Cmd` ⇄ **Front SiC Inverter** ⇄ `3-Phase AC Front Motor` |
| 803 | `flow-comp-ev-inverter-rear.svg` | `ev.inverter.rear` | `400V DC Bus + Torque Cmd` ⇄ **Rear SiC Inverter** ⇄ `3-Phase AC Rear Motor` |
| 804 | `flow-comp-ev-motor-front.svg` | `ev.motor.front` | `3-Phase AC Front` ⇄ **Front PMSM (110/150 kW)** ⇄ `Front Reducer` |
| 805 | `flow-comp-ev-motor-rear.svg` | `ev.motor.rear` | `3-Phase AC Rear` ⇄ **Rear PMSM (150 kW)** ⇄ `Rear Reducer` |
| 806 | `flow-comp-ev-motor-pmsm.svg` | `ev.motor.pmsm` | `Stator Rotating Flux` ⇄ **Permanent Magnet Rotor** ⇄ `Sync Torque / Back-EMF` |
| 807 | `flow-comp-ev-motor-induction.svg` | `ev.motor.induction` | `Stator AC + Slip s` ⇄ **Squirrel-Cage Rotor** ⇄ `Zero-Drag Freewheel` |
| 808 | `flow-comp-ice-clutch-flywheel.svg` | `ice.clutch.flywheel` | `Crankshaft Pulses` → **Flywheel Inertia** → `Clutch Friction Face` |
| 809 | `flow-comp-ice-clutch-disc.svg` | `ice.clutch.disc-pressure-plate` | `Flywheel + Pedal Clamp` → **Clutch Disc** → `Gearbox Input Shaft` |
| 810 | `flow-comp-ice-manual-gearbox.svg` | `ice.transmission.manual.gear-set` | `Clutch Output` → **6MT Ratios (G_k)** → `Propshaft / Center Diff / T-Case` |
| 811 | `flow-comp-ice-transaxle.svg` | `ice.transmission.transaxle` | `Transverse Clutch` → **6MT + 3.94 Final** → `Front Differential` |
| 812 | `flow-comp-ice-automatic-conceptual.svg` | `ice.transmission.automatic-conceptual` | `Engine Flexplate` → **Torque Conv + Planetary** → `Output Propshaft` |
| 813 | `flow-comp-ev-reduction-front.svg` | `ev.transmission.reduction-gearbox-front` | `Front Motor Shaft` ⇄ **8.65:1 / 8.90:1 Helical** ⇄ `EV Front Diff` |
| 814 | `flow-comp-ev-reduction-rear.svg` | `ev.transmission.reduction-gearbox-rear` | `Rear Motor Shaft` ⇄ **8.65:1 Helical** ⇄ `EV Rear Diff` |
| 815 | `flow-comp-dt-universal-joint.svg` | `drivetrain.common.universal-joint` | `Gearbox / T-Case Yoke` → **Cardan U-Joint** → `Angled Propshaft` |
| 816 | `flow-comp-dt-driveshaft-main.svg` | `drivetrain.common.driveshaft-main` | `6MT Output U-Joint` → **Main Propshaft** → `Rear Hypoid Diff` |
| 817 | `flow-comp-dt-driveshaft-front.svg` | `drivetrain.common.driveshaft-front` | `Center Diff / T-Case` → **Front Propshaft** → `Front AWD/4WD Diff` |
| 818 | `flow-comp-dt-driveshaft-rear.svg` | `drivetrain.common.driveshaft-rear` | `Center Diff / T-Case` → **Rear Propshaft** → `Rear AWD/4WD Diff` |
| 819 | `flow-comp-dt-diff-fwd-front.svg` | `drivetrain.fwd.front-differential` | `Transaxle Ring Gear` → **FWD Front Diff** → `FL & FR Half-Shafts` |
| 820 | `flow-comp-dt-diff-rwd-rear.svg` | `drivetrain.rwd.rear-differential` | `Main Driveshaft` → **90° Hypoid Rear Diff** → `RL & RR Half-Shafts` |
| 821 | `flow-comp-dt-diff-awd-center.svg` | `drivetrain.awd.center-differential` | `6MT Output` → **Center Diff (50/50)** → `Front & Rear Propshafts` |
| 822 | `flow-comp-dt-diff-awd-front.svg` | `drivetrain.awd.front-differential` | `Front Propshaft` → **AWD Front Diff** → `FL & FR Axles` |
| 823 | `flow-comp-dt-diff-awd-rear.svg` | `drivetrain.awd.rear-differential` | `Rear Propshaft` → **AWD Rear Diff** → `RL & RR Axles` |
| 824 | `flow-comp-dt-transfer-case-4wd.svg` | `drivetrain.4wd.transfer-case` | `HD 6MT + 2H/4H/4L Cmd` → **Transfer Case** → `Rear + Selectable Front` |
| 825 | `flow-comp-dt-diff-4wd-front.svg` | `drivetrain.4wd.front-differential` | `Front Propshaft (4H/4L)` → **HD 4.10 Front Diff** → `FL & FR Axles` |
| 826 | `flow-comp-dt-diff-4wd-rear.svg` | `drivetrain.4wd.rear-differential` | `Rear Propshaft` → **HD 4.10 Rear Diff** → `RL & RR Axles` |
| 827 | `flow-comp-dt-diff-ev-front.svg` | `drivetrain.ev.front-differential` | `EV Front Reducer` ⇄ **Coaxial EV Front Diff** ⇄ `FL & FR Axles` |
| 828 | `flow-comp-dt-diff-ev-rear.svg` | `drivetrain.ev.rear-differential` | `EV Rear Reducer` ⇄ **Coaxial EV Rear Diff** ⇄ `RL & RR Axles` |
| 829 | `flow-comp-dt-cv-joint.svg` | `drivetrain.common.cv-joint` | `Half-Shaft Torque` ⇄ **Rzeppa CV (Steer+Bump)** ⇄ `Wheel Hub Constant ω` |
| 830 | `flow-comp-dt-axle-fl.svg` | `drivetrain.common.axle-shaft-front-left` | `Front Diff Left Side` ⇄ **FL Half-Shaft** ⇄ `FL Hub & Tire` |
| 831 | `flow-comp-dt-axle-fr.svg` | `drivetrain.common.axle-shaft-front-right` | `Front Diff Right Side` ⇄ **FR Half-Shaft** ⇄ `FR Hub & Tire` |
| 832 | `flow-comp-dt-axle-rl.svg` | `drivetrain.common.axle-shaft-rear-left` | `Rear Diff Left Side` ⇄ **RL Axle Shaft** ⇄ `RL Hub & Tire` |
| 833 | `flow-comp-dt-axle-rr.svg` | `drivetrain.common.axle-shaft-rear-right` | `Rear Diff Right Side` ⇄ **RR Axle Shaft** ⇄ `RR Hub & Tire` |
| 834 | `flow-comp-susp-front-arm.svg` | `vehicle.suspension.front-control-arm` | `Front Wheel Lateral/Long Loads` → **Lower A-Arm** → `Front Subframe` |
| 835 | `flow-comp-susp-rear-arm.svg` | `vehicle.suspension.rear-control-arm` | `Rear Wheel Camber/Toe Loads` → **Multi-Link Arm** → `Rear Subframe` |
| 836 | `flow-comp-susp-coil-spring.svg` | `vehicle.suspension.coil-spring` | `Vertical Road Bump` ⇄ **Coil Spring (F=kx)** ⇄ `Chassis Sprung Mass` |
| 837 | `flow-comp-susp-damper.svg` | `vehicle.suspension.damper` | `Suspension Velocity ẋ` → **Monotube Damper** → `Dissipated Heat` |
| 838 | `flow-comp-susp-anti-roll-bar.svg` | `vehicle.suspension.anti-roll-bar` | `L/R Height Diff (Roll)` → **Torsion ARB** → `Roll Resistance Moment` |
| 839 | `flow-comp-steer-column-wheel.svg` | `vehicle.steering.column-wheel` | `Driver Input δ_sw` → **Steering Column** → `Rack Pinion Shaft` |
| 840 | `flow-comp-steer-rack-pinion.svg` | `vehicle.steering.rack-pinion` | `Column Rotation + EPS` → **Rack & Pinion** → `L/R Tie Rods` |
| 841 | `flow-comp-steer-tie-rod.svg` | `vehicle.steering.tie-rod` | `Linear Rack Travel` → **Tie Rods** → `Steering Knuckles (δ)` |
| 842 | `flow-comp-brake-pedal-booster.svg` | `vehicle.braking.pedal-booster` | `Foot Force u_brake` → **4:1 Pedal & Booster** → `Master Pushrod` |
| 843 | `flow-comp-brake-master-cylinder.svg` | `vehicle.braking.master-cylinder` | `Booster Pushrod` → **Tandem Master Cyl** → `Dual Hydraulic Pressure` |
| 844 | `flow-comp-brake-abs-modulator.svg` | `vehicle.braking.abs-modulator` | `Master Pressure + Wheel Speed` → **ABS Modulator** → `4-Corner Lines` |
| 845 | `flow-comp-brake-hydraulic-lines.svg` | `vehicle.braking.hydraulic-lines` | `ABS Outlets` → **Dual-Diagonal Lines** → `4× Brake Calipers` |
| 846 | `flow-comp-brake-caliper.svg` | `vehicle.braking.caliper` | `Line Pressure P` → **4-Piston Caliper** → `Clamp Force F=P·A` |
| 847 | `flow-comp-brake-pads.svg` | `vehicle.braking.pads` | `Caliper Clamp Force` → **Friction Pads** → `Rotor Retarding Shear` |
| 848 | `flow-comp-brake-disc-rotor.svg` | `vehicle.braking.disc-rotor` | `Wheel Hub Kinetic Energy` → **Vented Rotor** → `Braking Torque + Heat` |
| 849 | `flow-comp-wheel-rim.svg` | `vehicle.wheel.rim` | `Hub Studs + Torque` ⇄ **Alloy Rim** ⇄ `Tire Beads` |
| 850 | `flow-comp-wheel-hub-bearing.svg` | `vehicle.wheel.hub-bearing` | `Axle Spline + Knuckle` ⇄ **Hub Bearing** ⇄ `Rim & Rotor Rotation` |
| 851 | `flow-comp-wheel-tire.svg` | `vehicle.wheel.tire` | `Rim Torque + Steer δ + F_z` ⇄ **Radial Tire (r_eff)** ⇄ `Contact Patch` |
| 852 | `flow-comp-wheel-contact-patch.svg` | `vehicle.wheel.contact-patch` | `Tire Tread + Road μ` ⇄ **Contact Patch** ⇄ `Chassis Fx, Fy, Fz` |
| 853 | `flow-comp-axle-front.svg` | `vehicle.axle.front` | `FL + FR Corners + Steer δ` ⇄ **Front Axle** ⇄ `Chassis Longitudinal/Yaw` |
| 854 | `flow-comp-axle-rear.svg` | `vehicle.axle.rear` | `RL + RR Corners + Drive` ⇄ **Rear Axle** ⇄ `Chassis Stability/Thrust` |

---

## Kategori 24 — 20 Deterministic Simulation Scenario Presets (`.kinera.json`) + 20 Scenario Preview Cards (40 Aset)

**Status Saat Ini:** `SimModelGuidePanel.tsx` menyediakan tombol `Load Example`, namun belum ada pustaka file skenario `.kinera.json` siap-impor maupun kartu preview visual untuk eksperimen laboratorium.  
**Lokasi Pemasangan:** Menu *Load Scenario Preset* di `SimulatorPage.tsx`, `SimModelGuidePanel.tsx`, serta regresi `SIMULATION_TEST_CASES.md`.  
**Folder Target:** `public/assets/scenarios/...` (20 JSON schema-compliant `simulation-input.schema.json` + 20 preview card SVG `320×140 px`).

| # (JSON) | # (Preview SVG) | File JSON Target & Preview SVG | Skenario Eksperimen / Benchmark (`SIMULATION_TEST_CASES.md` & `simulatorGuides.ts`) |
| :-: | :-: | :--- | :--- |
| 855 | 875 | `scen-01-ice-fwd-cruise.{kinera.json,svg}` | `TEST-SIM-001`: `ICE-FWD` Steady Cruise (`3000 RPM`, Gear 4, Dry Asphalt) |
| 856 | 876 | `scen-02-rwd-launch-transfer.{kinera.json,svg}` | `TEST-SIM-002`: `ICE-RWD` WOT Launch vs Forward/Rear Weight Transfer |
| 857 | 877 | `scen-03-split-mu-open-diff.{kinera.json,svg}` | `TEST-SIM-003A`: Split-$\mu$ (`0.15` Ice / `0.90` Dry) dengan **Open Differential** |
| 858 | 878 | `scen-04-split-mu-lsd-vs-lock.{kinera.json,svg}` | `TEST-SIM-003B`: Split-$\mu$ (`0.15` / `0.90`) dengan **LSD & Locked Diff** |
| 859 | 879 | `scen-05-4wd-crawler-4l.{kinera.json,svg}` | `TEST-SIM-004`: `ICE-4WD` Transfer Case `4L` (`2.48:1`) Steep Gravel Climb |
| 860 | 880 | `scen-06-4wd-dry-windup.{kinera.json,svg}` | Demo Peringatan `WARN_4WD_WINDUP_RISK` (`ICE-4WD` `4H` belok di aspal kering) |
| 861 | 881 | `scen-07-ev-pmsm-field-weaken.{kinera.json,svg}` | `TEST-SIM-005`: `EV-FWD` Sweep `0–14.000 RPM` melintasi $\omega_{\text{base}}$ |
| 862 | 882 | `scen-08-ev-dual-torque-split.{kinera.json,svg}` | `TEST-SIM-006`: `EV-DUAL-AWD` Software Split `35:65` vs `50:50` |
| 863 | 883 | `scen-09-ev-regen-braking.{kinera.json,svg}` | `TEST-SIM-007`: `EV-RWD` Regenerative Braking Recovery (`SOC 50%`) |
| 864 | 884 | `scen-10-ev-bms-low-soc-cut.{kinera.json,svg}` | `TEST-EDGE-009`: `EV-FWD` BMS Low-SOC Cutoff (`SOC = 2%`, `WARN_BATTERY_DEPLETED`) |
| 865 | 885 | `scen-11-longitudinal-15pct-grade.{kinera.json,svg}` | `simulatorGuides`: 15% Steep Uphill Grade Climb (`ICE-FWD` vs `ICE-4WD`) |
| 866 | 886 | `scen-12-longitudinal-top-speed.{kinera.json,svg}` | `TEST-SIM-008`: High-Speed Aero Drag Equilibrium Sweep ($v_x \to v_{\max}$) |
| 867 | 887 | `scen-13-lateral-understeer-cg.{kinera.json,svg}` | `TEST-SIM-009`: 2-DOF Steady-State Understeer ($a = 1.08\text{ m}, K_{us} > 0$) |
| 868 | 888 | `scen-14-lateral-oversteer-cg.{kinera.json,svg}` | `simulatorGuides`: CG Shift Rearward Oversteer ($a = 1.65\text{ m}, K_{us} < 0$) |
| 869 | 889 | `scen-15-lateral-linear-limit.{kinera.json,svg}` | Demo `WARN_LINEAR_BICYCLE_EXCEEDED` ($|\alpha| > 6^\circ, |a_y| > 0.4g$) |
| 870 | 890 | `scen-16-braking-wet-abs-on.{kinera.json,svg}` | `TEST-SIM-010`: Wet Asphalt (`0.55`) Emergency Stop `100->0 km/h` **ABS ON** |
| 871 | 891 | `scen-17-braking-wet-abs-off.{kinera.json,svg}` | Wet Asphalt (`0.55`) Emergency Stop **ABS OFF** (Rear Bias Lockup Warning) |
| 872 | 892 | `scen-18-traction-gravel-corner.{kinera.json,svg}` | `TEST-SIM-011`: Gravel (`0.45`) Corner-Exit Friction Circle Saturation (`FWD` vs `AWD`) |
| 873 | 893 | `scen-19-comp-7way-dry-matched.{kinera.json,svg}` | `TEST-SIM-012`: 7-Config Dry Asphalt **Matched Baseline Lock ON** |
| 874 | 894 | `scen-20-comp-7way-snow-native.{kinera.json,svg}` | `simulatorGuides`: 7-Config Snow (`0.30`) Launch **Native Packaging Specs** |

---

## Kategori 25 — 8 Verified Engineering Reference Badges, 10 Glossary Disambiguation Cards & 10 Library Cheatsheet Posters (28 Aset)

### 25A. 8 Verified Engineering Textbook & Standard Cover Badges (`public/assets/ui/references/...`, `120×150` SVG)

*Dipasang pada kartu sitasi di `EquationDrawer.tsx#L80-L84` dan seksi Referensi di `LibraryPage.tsx` (1-to-1 sesuai `apps/web/src/data/references.ts`).*

| # | Nama File Target | Reference ID (`references.ts`) | Sumber Terverifikasi |
| :-: | :--- | :--- | :--- |
| 895 | `ref-badge-gillespie-2021.svg` | `ref.book.gillespie-2021` | Gillespie — *Fundamentals of Vehicle Dynamics* (SAE, 2021) |
| 896 | `ref-badge-milliken-1995.svg` | `ref.book.milliken-1995` | Milliken & Milliken — *Race Car Vehicle Dynamics* (SAE, 1995) |
| 897 | `ref-badge-rajamani-2012.svg` | `ref.book.rajamani-2012` | Rajamani — *Vehicle Dynamics and Control* (Springer, 2012) |
| 898 | `ref-badge-wong-2022.svg` | `ref.book.wong-2022` | Wong — *Theory of Ground Vehicles* (Wiley, 2022) |
| 899 | `ref-badge-heywood-2018.svg` | `ref.book.heywood-2018` | Heywood — *Internal Combustion Engine Fundamentals* (McGraw-Hill, 2018) |
| 900 | `ref-badge-ehsani-2018.svg` | `ref.book.ehsani-2018` | Ehsani et al. — *Modern Electric, Hybrid & Fuel Cell Vehicles* (CRC, 2018) |
| 901 | `ref-badge-iso-8855.svg` | `ref.standard.iso-8855` | ISO 8855:2011 — *Vehicle Dynamics Vocabulary & Coordinate Systems* |
| 902 | `ref-badge-sae-j670.svg` | `ref.standard.sae-j670` | SAE J670_202206 — *Vehicle Dynamics Terminology* |

### 25B. 10 Symbol Disambiguation Visual Flashcards (`public/assets/diagrams/glossary/...`, `360×120` SVG)

*Memvisualisasikan seluruh 10 pasangan simbol rawan tertukar dari `docs/09-learning-and-content/GLOSSARY_AND_TERMINOLOGY.md` untuk modal Glosarium & `LibraryPage.tsx`.*

| # | Nama File Target | Pasangan Simbol yang Dibedakan |
| :-: | :--- | :--- |
| 903 | `gloss-01-a-vs-ax-ay.svg` | $a$ (jarak CG ke poros depan `[m]`) vs $a_x, a_y$ (percepatan `[m/s²]`) |
| 904 | `gloss-02-F-vs-forces.svg` | $F$ (rasio final drive `[-]`) vs $F_x, F_y, F_z, F_{\text{drag}}$ (vektor gaya `[N]`) |
| 905 | `gloss-03-G-vs-g.svg` | $G$ (rasio gigi transmisi `[-]`) vs $g$ (gravitasi $9.80665\text{ m/s}^2$) |
| 906 | `gloss-04-h-vs-dt.svg` | $h$ (tinggi CG di atas jalan `[m]`) vs $\Delta t$ (time-step RK4 `[s]`) |
| 907 | `gloss-05-L-wheelbase.svg` | $L = a + b$ (jarak sumbu roda / wheelbase) vs panjang bodi total |
| 908 | `gloss-06-t-track-vs-time.svg` | $t_{\text{track}}$ (lebar jejak roda `[m]`) vs $t$ (waktu simulasi `[s]`) |
| 909 | `gloss-07-alpha-slip-vs-accel.svg` | $\alpha_f, \alpha_r$ (sudut slip ban `[rad]`) vs $\dot{\omega}$ (percepatan sudut) |
| 910 | `gloss-08-beta-sideslip-vs-bias.svg` | $\beta \approx v_y/v_x$ (sideslip bodi `[rad]`) vs $\beta_b$ (fraksi bias rem depan) |
| 911 | `gloss-09-theta-rad-vs-grade.svg` | $\theta$ (sudut kemiringan `[rad]`) vs `grade%` ($100\tan\theta$) |
| 912 | `gloss-10-mu-split-vs-uniform.svg` | $\mu_i$ (friksi per roda split-$\mu$) vs $\mu$ (permukaan seragam) |

### 25C. 10 Technical Library Module Quick-Reference Cheatsheet Posters (`public/assets/marketing/cheatsheets/...`, `1200×1600` SVG print-ready)

*Lembar rangkuman 1 halaman yang dapat diunduh/dicetak mahasiswa per modul pada `LibraryPage.tsx`.*

| # | Nama File Target | Modul Technical Library (`library.ts`) |
| :-: | :--- | :--- |
| 913 | `cheatsheet-mod-01-fundamentals.svg` | Module 01: Automotive Engineering Fundamentals (ISO 8855, SI Units, Chassis) |
| 914 | `cheatsheet-mod-02-ice.svg` | Module 02: Internal Combustion Engines (2.0L I4, 4-Stroke, Otto, WOT Curve) |
| 915 | `cheatsheet-mod-03-transmission.svg` | Module 03: Transmission & Gear Systems (6MT, Transaxle, Single-Speed EV, 4L) |
| 916 | `cheatsheet-mod-04-drivetrain.svg` | Module 04: Drivetrain & Differentials (Open, LSD, Locked, Center Diff, CV/U-Joint) |
| 917 | `cheatsheet-mod-05-architecture.svg` | Module 05: Vehicle Architecture & Layout (Matriks 7 Konfigurasi & CG) |
| 918 | `cheatsheet-mod-06-ev-powertrain.svg` | Module 06: EV Powertrain (400V Skateboard Pack, Thevenin Sag, BMS, PDU) |
| 919 | `cheatsheet-mod-07-ev-motors.svg` | Module 07: Electric Motors & Power Electronics (SiC Inverter, PMSM vs ACIM) |
| 920 | `cheatsheet-mod-08-dynamics.svg` | Module 08: Vehicle Dynamics Fundamentals (Longitudinal RK4 & 2-DOF Bicycle) |
| 921 | `cheatsheet-mod-09-tire-traction.svg` | Module 09: Tire Mechanics & Traction (Friction Circle, Slip Angle, 5 Surfaces) |
| 922 | `cheatsheet-mod-10-braking.svg` | Module 10: Braking Systems & Stability (Pitch Transfer, Dual-Diagonal, ABS, Regen) |

---

## Kategori 26 — Interactive Onboarding, Gesture/Shortcut Guides & Colorblind-Safe (Okabe-Ito) A11y Assets (22 Aset)

### 26A. 8 Interactive Onboarding Step Illustrations (`public/assets/ui/onboarding/...`, `420×220` SVG)

*Dipasang pada modal *First-Run Guided Tour* / *Lab Quick-Start* di `AppShell.tsx` & `OverviewPage.tsx`.*

| # | Nama File Target | Langkah Tur Laboratorium |
| :-: | :--- | :--- |
| 923 | `onboard-01-welcome-lab.svg` | Pengenalan ruang kerja laboratorium KINERA & 6 modul navigasi utama |
| 924 | `onboard-02-switch-7-configs.svg` | Cara berpindah di antara 7 arsitektur ICE & EV dari header global |
| 925 | `onboard-03-camera-navigation.svg` | Kontrol kamera 3D (orbit, pan, zoom, 7 orthographic presets) |
| 926 | `onboard-04-explode-section-cut.svg` | Menggunakan Exploded View, X/Y/Z Section Cut, & Isolation (Solo/Ghost) |
| 927 | `onboard-05-raycast-inspector.svg` | Klik komponen 3D → jelajahi 4 tab Inspector (`Principle / Anatomy / Physics / Systems`) |
| 928 | `onboard-06-powertrain-journey.svg` | Menelusuri aliran energi langkah demi langkah + mode Regen EV |
| 929 | `onboard-07-simulator-rk4.svg` | Menjalankan simulasi WASM RK4, Friction Circle, & Matched Baseline Comparison |
| 930 | `onboard-08-offline-si-standards.svg` | Cara kerja Offline-First PWA, ketat SI, & tanda batas validitas V1 |

### 26B. 6 Mouse, Touch & Keyboard Gesture Diagrams (`public/assets/ui/gestures/...`)

*Dipasang di overlay tombol `? Controls` pada `KineraViewport.tsx` & `VehicleAnatomyPage.tsx`.*

| # | Nama File Target | Format & Ukuran | Deskripsi Visual |
| :-: | :--- | :---: | :--- |
| 931 | `gesture-orbit-drag.svg` | SVG (`180×120`) | Klik-kiri + seret untuk memutar orbit 360° |
| 932 | `gesture-pan-rightdrag.svg` | SVG (`180×120`) | Klik-kanan / Shift+seret untuk menggeser pan kamera |
| 933 | `gesture-zoom-scroll.svg` | SVG (`180×120`) | Roda gulir mouse untuk zoom presisi ke cutaway |
| 934 | `gesture-touch-pinch.svg` | SVG (`180×120`) | Cubit 2 jari untuk zoom pada layar sentuh mobile/tablet |
| 935 | `gesture-touch-twofinger-pan.svg` | SVG (`180×120`) | Geser 2 jari untuk pan kamera mobile/tablet |
| 936 | `gesture-keyboard-shortcuts-card.svg` | SVG (`640×320`) | Peta shortcut keyboard penuh (`1-7` preset kamera, `E` explode, `X/Y/Z` section, `R` reset, `Space` play/pause, `Esc` clear) |

### 26C. 8 Colorblind-Safe (Okabe-Ito) LUTs & Chart Pattern Swatches (`public/assets/ui/a11y/...`)

*Dipasang pada `EngineeringChart.tsx` dan `KineraViewport.tsx` untuk mendukung aksesibilitas `KIN-NFR-014` (deuteranopia, protanopia, tritanopia).*

| # | Nama File Target | Format & Ukuran | Peran Aksesibilitas |
| :-: | :--- | :---: | :--- |
| 937 | `lut-a11y-thermal-cividis.png` | 1D LUT PNG (`256×8`) | Alternatif ramah buta warna (Cividis) untuk `lut-thermal-braking.png` |
| 938 | `lut-a11y-friction-okabe.png` | 1D LUT PNG (`256×8`) | Skala utilisasi aman buta warna (Sky Blue `#56B4E9` → Orange `#E69F00` → Vermilion `#D55E00`) |
| 939 | `lut-a11y-torque-viridis.png` | 1D LUT PNG (`256×8`) | Alternatif Viridis perseptual seragam untuk `lut-torque-intensity.png` |
| 940 | `lut-a11y-efficiency-plasma.png` | 1D LUT PNG (`256×8`) | Alternatif perseptual kontras tinggi untuk kontur efisiensi EV |
| 941 | `pattern-a11y-hatch-diagonal.svg` | SVG tile (`32×32`) | Pola arsir diagonal untuk membedakan seri grafik tanpa bergantung warna |
| 942 | `pattern-a11y-dots-grid.svg` | SVG tile (`32×32`) | Pola titik untuk bar chart & comparison seri B |
| 943 | `pattern-a11y-crosshatch.svg` | SVG tile (`32×32`) | Pola silang untuk zona saturasi / peringatan grafik |
| 944 | `pattern-a11y-dash-legend.svg` | SVG (`320×80`) | Legenda gaya garis (solid, dash, dot, dash-dot) untuk 7 seri `ComparisonSimTab.tsx` |

---

## Kategori 27 — Universal Safari/iOS MP3 Audio Mirror (20) + Multi-Surface Dynamics & Extended Lab UI Audio (20) (40 Aset)

**Catatan UX:** Seluruh audio tetap **opsional & muted secara default** (`KIN-NFR-014`), dinormalisasi ke ~`-12 LUFS` / ceiling `-1.5 dBFS`.

### 27A. 20 Universal Fallback MP3 Files (`public/assets/audio/fallback-mp3/...`, 128 kbps MP3)

*Mirror 1-to-1 dari seluruh 20 klip `.ogg` Wave 1 (`#470`–`#489`) agar berjalan mulus di Safari macOS/iOS dan embedded WebView lama tanpa gagal decode Ogg Opus.*

| # | Nama File Target | Padanan Wave 1 (`.ogg`) |
| :-: | :--- | :--- |
| 945–955 | `powertrain/{ice-i4-idle-800rpm,ice-i4-cruise-2500rpm,ice-i4-torque-4400rpm,ice-i4-power-6400rpm,ice-i4-rev-limiter-6800rpm,ice-four-stroke-slowmo-tick,ev-pmsm-low-0-3000rpm,ev-pmsm-mid-3000-8000rpm,ev-pmsm-high-8000-14000rpm,ev-regen-decel-whine,ev-bms-contactor-engage}.mp3` | `#470`–`#480` (11 file powertrain MP3) |
| 956–964 | `ui/{mech-gear-shift-synchro,mech-4wd-transfer-engage,mech-abs-threshold-pulse,mech-tire-slip-warning-scrub,ui-component-select,ui-camera-preset-whoosh,ui-explode-servo-sweep,ui-section-cut-tick,ui-warning-validity-chime}.mp3` | `#481`–`#489` (9 file mechanical/UI MP3) |

### 27B. 12 Multi-Surface Tire, Aero Wind, Braking & Dynamics Audio Clips (`public/assets/audio/dynamics/...`, `.ogg` Opus)

*Dipasang di `DynamicsSimTab.tsx` dan `PowertrainSimTab.tsx` saat mode audio diaktifkan pengguna.*

| # | Nama File Target | Karakter Akustik Fisika |
| :-: | :--- | :--- |
| 965 | `road-roll-dry-asphalt.ogg` | Loop seamless gesekan halus ban di aspal kering (`μ = 0.90`) |
| 966 | `road-roll-wet-spray.ogg` | Loop seamless desir semprotan air aspal basah (`μ = 0.55`) |
| 967 | `road-roll-gravel-crunch.ogg` | Loop seamless derak halus kerikil lepas (`μ = 0.45`) |
| 968 | `road-roll-packed-snow.ogg` | Loop seamless derit lembut salju padat (`μ = 0.30`) |
| 969 | `road-roll-ice-glide.ogg` | Loop seamless geseran licin es frekuensi rendah (`μ = 0.15`) |
| 970 | `aero-wind-100kmh.ogg` | Loop aliran angin aerodinamika lembut pada kecepatan jelajah `100 km/h` |
| 971 | `aero-wind-180kmh.ogg` | Loop aliran angin aerodinamika lebih intens pada kecepatan tinggi `180 km/h` |
| 972 | `brake-pad-bite-dry.ogg` | Gesekan kampas cakram rem halus & teredam saat pedal rem ditekan |
| 973 | `brake-rotor-high-temp-hum.ogg` | Dengung termal lembut cakram rem di atas `450 °C` |
| 974 | `diff-4wd-windup-groan.ogg` | Isyarat akustik pendek ketegangan ban saat `WARN_4WD_WINDUP_RISK` |
| 975 | `suspension-bump-compression.ogg` | Redaman hidrolik lembut pegas/damper saat demo kompresi suspensi |
| 976 | `ev-dual-motor-torque-vector-hum.ogg` | Harmonik dual-stator halus saat distribusi torsi depan/belakang berubah |

### 27C. 8 Extended Lab UI & Accessibility Audio Cues (`public/assets/audio/ui-ext/...`, `.ogg` Opus)

| # | Nama File Target | Pemicu Interaksi UI |
| :-: | :--- | :--- |
| 977 | `ui-tab-switch-soft.ogg` | Perpindahan tab halaman / tab Inspector (`Principle / Anatomy / Physics / Systems`) |
| 978 | `ui-slider-detent-tick.ogg` | Detak halus saat slider menyentuh nilai preset (mis. `100%`, `0°`, `50/50`) |
| 979 | `ui-preset-load-chime.ogg` | Nada konfirmasi lembut saat klik `Load Example` / preset `.kinera.json` |
| 980 | `ui-export-complete-chime.ogg` | Nada konfirmasi selesai saat mengekspor laporan / grafik |
| 981 | `ui-isolate-focus-in.ogg` | Sapuan fokus masuk halus saat `Solo` / `Ghost` isolation aktif |
| 982 | `ui-isolate-focus-out.ogg` | Sapuan fokus keluar saat kembali ke tampilan rakitan penuh |
| 983 | `ui-error-validation-buzz.ogg` | Nada validasi halus non-intrusif saat muncul `ERR_SIM_*` |
| 984 | `ui-quiz-correct-chime.ogg` | Nada positif lembut untuk jawaban benar pada kuis V1.1 |

---

## Kategori 28 — Documentation Architecture Diagrams (12), V1.1 Quiz Bank & Visual Stimuli (12), Comparison Renders (10) & A4 Technical Datasheets (10) (44 Aset)

### 28A. 12 Software, Rust/WASM, Numerical & QA Architecture Diagrams (`public/assets/docs/architecture/...`, `1200×640` SVG)

*Mengganti diagram teks/ASCII pada `README.md` dan seluruh dokumen di `docs/05`, `docs/06`, `docs/07`, `docs/08`, `docs/10`, `docs/11`.*

| # | Nama File Target | Dokumen Target (`docs/...`) | Isi Diagram Arsitektur |
| :-: | :--- | :--- | :--- |
| 985 | `arch-system-overview.svg` | `docs/06-software-architecture/SYSTEM_ARCHITECTURE.md`, `README.md` | Arsitektur 4 lapis: React UI + R3F 3D + Web Worker + Rust/WASM Core + PWA Cache |
| 986 | `arch-rust-wasm-worker-pipeline.svg` | `RUST_WASM_ARCHITECTURE.md`, `WORKER_COMMUNICATION.md` | Siklus pesan `SimulationClient -> Web Worker -> kinera_wasm -> kinera-core` (non-blocking 60 fps) |
| 987 | `arch-offline-pwa-cache-topology.svg` | `OFFLINE_FIRST_ARCHITECTURE.md` | Strategi Workbox Precache (shell/WASM/fonts) + CacheFirst Runtime (GLB/HDR/Audio) |
| 988 | `arch-zustand-state-flow.svg` | `STATE_MANAGEMENT.md`, `DATA_FLOW.md` | Aliran state terpusat `useKineraStore` menyinkronkan 3D Viewport, Journey, & Simulator |
| 989 | `arch-3d-lod-draco-loading-pipeline.svg` | `3D_ASSET_SPECIFICATION.md`, `3D_PERFORMANCE_BUDGET.md` | Pipeline lazy-load `assets-manifest.json` → Draco decode → tier LOD `High/Med/Low` |
| 990 | `arch-rk4-solver-loop.svg` | `NUMERICAL_METHODS_AND_STABILITY.md` | Diagram 4 tahap $k_1, k_2, k_3, k_4$ (`dt=0.01s`) + zero-crossing clamp & konservasi $F_z$ |
| 991 | `arch-topology-graph-validation.svg` | `TOPOLOGY_VALIDATION_TESTS.md` | Graph reachability source→wheel & deteksi `ERR_TOPO_DISCONNECTED_PATH` |
| 992 | `arch-error-envelope-contract.svg` | `ERROR_CONTRACTS.md` | Struktur `ErrorEnvelope` (`ERR_*`) vs non-fatal `SimulationWarning` (`WARN_*`) |
| 993 | `arch-canonical-id-ontology.svg` | `CANONICAL_ID_REGISTRY.md`, `DATA_MODEL.md` | Taksonomi 135 Canonical ID (`vehicle.*`, `ice.*`, `ev.*`, `drivetrain.*`, `eq.*`, `anim.*`) |
| 994 | `arch-ci-cd-github-pages-pipeline.svg` | `BUILD_AND_RELEASE_PROCESS.md`, `DEPLOYMENT_ARCHITECTURE.md` | Pipeline GitHub Actions: `cargo test` → `wasm-pack` → `vitest` → `vite build` → Playwright E2E → Pages |
| 995 | `arch-security-csp-trust-boundary.svg` | `SECURITY_CONSIDERATIONS.md` | Trust boundary 100% client-side, zero-telemetry, CSP strict, validasi schema input |
| 996 | `arch-test-pyramid-l1-l5.svg` | `TEST_STRATEGY.md`, `ENGINEERING_VALIDATION_PLAN.md` | Piramida QA L1–L5: Rust Unit → 24 Math Benchmarks → 19 Edge Cases → Vitest UI → Playwright E2E |

### 28B. 12 Interactive Quiz Banks & Visual Stimulus Diagrams — V1.1 Ready (`public/assets/education/quizzes/...`)

*Sesuai `MAINTENANCE_AND_FUTURE_EXPANSION.md#L29` (*guided interactive quizzes inside Insights*) untuk `InsightsPage.tsx` V1.1.*

| # | Nama File Target | Format | Isi Konten Evaluasi |
| :-: | :--- | :---: | :--- |
| 997 | `quiz-powertrain.json` | JSON (10 soal) | Bank soal interaktif *Powertrain Fundamentals* + pembahasan & tautan `eq.*` |
| 998 | `quiz-architecture.json` | JSON (10 soal) | Bank soal interaktif *Vehicle Architecture* (FWD/RWD/AWD/4WD, CG, chassis) |
| 999 | `quiz-dynamics.json` | JSON (10 soal) | Bank soal interaktif *Vehicle Dynamics* (RK4, bicycle, weight transfer, friction circle) |
| 1000 | `quiz-ev.json` | JSON (10 soal) | Bank soal interaktif *EV Engineering* (400V sag, BMS, SiC inverter, PMSM vs ACIM, regen) |
| 1001 | `quiz-stim-01-split-mu-calc.svg` | SVG (`480×200`) | Stimulus visual soal hitungan torsi split-$\mu$ (Open vs LSD vs Locked) |
| 1002 | `quiz-stim-02-torque-power-cross.svg` | SVG (`480×200`) | Stimulus visual membaca titik puncak torsi vs puncak daya & titik shift |
| 1003 | `quiz-stim-03-cg-understeer-shift.svg` | SVG (`480×200`) | Stimulus visual memprediksi perubahan $K_{us}$ saat beban dipindah ke bagasi belakang |
| 1004 | `quiz-stim-04-friction-circle-budget.svg` | SVG (`480×200`) | Stimulus visual menghitung sisa grip akselerasi saat belok memakai 80% lingkaran |
| 1005 | `quiz-stim-05-braking-pitch-bias.svg` | SVG (`480×200`) | Stimulus visual memilih brake bias aman agar roda belakang tidak terkunci lebih dulu |
| 1006 | `quiz-stim-06-pmsm-base-speed.svg` | SVG (`480×200`) | Stimulus visual menentukan $\omega_{\text{base}}$ dan torsi pada 10.000 RPM *field weakening* |
| 1007 | `quiz-stim-07-battery-thevenin-sag.svg` | SVG (`480×200`) | Stimulus visual menghitung penurunan tegangan terminal $V_{\text{term}}$ pada beban puncak |
| 1008 | `quiz-stim-08-4wd-low-range-ratio.svg` | SVG (`480×200`) | Stimulus visual menghitung total rasio `4L` & mendiagnosis bahaya `4H` di aspal kering |

### 28C. 10 Side-by-Side Architecture Comparison Renders (`public/assets/marketing/comparisons/...`, `1920×1080` WebP) & 10 Printable A4/A3 Technical Datasheets (`public/assets/marketing/spec-sheets/...`, Vector SVG)

*Digunakan di `ComparisonSimTab.tsx` (header visual perbandingan), `README.md`, presentasi kelas, dan fitur cetak/unduh spesifikasi di `OverviewPage.tsx` & `LibraryPage.tsx`.*

| # | Nama File Target | Format & Resolusi | Subjek Perbandingan / Datasheet |
| :-: | :--- | :---: | :--- |
| 1009 | `cmp-ice-fwd-vs-rwd.webp` | WebP (`1920×1080`) | Perbandingan cutaway berdampingan `ICE-FWD` vs `ICE-RWD` (packaging vs balance) |
| 1010 | `cmp-ice-rwd-vs-awd.webp` | WebP (`1920×1080`) | Perbandingan `ICE-RWD` vs `ICE-AWD` (efisiensi 88.5% vs traksi 4-roda) |
| 1011 | `cmp-ice-awd-vs-4wd.webp` | WebP (`1920×1080`) | Perbandingan `ICE-AWD` Unibody Center Diff vs `ICE-4WD` Ladder Frame Transfer Case |
| 1012 | `cmp-ice-fwd-vs-ev-fwd.webp` | WebP (`1920×1080`) | Perbandingan `ICE-FWD` vs `EV-FWD` (2.0L 6MT vs 64 kWh 150 kW Single-Speed) |
| 1013 | `cmp-ice-rwd-vs-ev-rwd.webp` | WebP (`1920×1080`) | Perbandingan `ICE-RWD` vs `EV-RWD` (driveshaft tunnel vs flat floor rear e-axle) |
| 1014 | `cmp-ice-awd-vs-ev-dual-awd.webp` | WebP (`1920×1080`) | Perbandingan `ICE-AWD` mekanis vs `EV-DUAL-AWD` software torque-split |
| 1015 | `cmp-ev-fwd-vs-ev-rwd.webp` | WebP (`1920×1080`) | Perbandingan `EV-FWD` vs `EV-RWD` (launch weight transfer dengan torsi instan 310 N·m) |
| 1016 | `cmp-ev-rwd-vs-ev-dual-awd.webp` | WebP (`1920×1080`) | Perbandingan `EV-RWD` (64 kWh, 150 kW) vs `EV-DUAL-AWD` (77.4 kWh, 260 kW) |
| 1017 | `cmp-unibody-vs-ladder.webp` | WebP (`1920×1080`) | Perbandingan sasis Unibody Fastback (`h=0.48–0.54 m`) vs Ladder Frame SUV (`h=0.65 m`) |
| 1018 | `cmp-pmsm-vs-induction.webp` | WebP (`1920×1080`) | Perbandingan cutaway motor EV: V-Magnet PMSM vs Squirrel-Cage AC Induction |
| 1019 | `datasheet-ice-fwd.svg` | SVG A4 (`794×1123`) | Lembar spesifikasi teknis lengkap siap-cetak `ICE-FWD` |
| 1020 | `datasheet-ice-rwd.svg` | SVG A4 (`794×1123`) | Lembar spesifikasi teknis lengkap siap-cetak `ICE-RWD` |
| 1021 | `datasheet-ice-awd.svg` | SVG A4 (`794×1123`) | Lembar spesifikasi teknis lengkap siap-cetak `ICE-AWD` |
| 1022 | `datasheet-ice-4wd.svg` | SVG A4 (`794×1123`) | Lembar spesifikasi teknis lengkap siap-cetak `ICE-4WD` |
| 1023 | `datasheet-ev-fwd.svg` | SVG A4 (`794×1123`) | Lembar spesifikasi teknis lengkap siap-cetak `EV-FWD` |
| 1024 | `datasheet-ev-rwd.svg` | SVG A4 (`794×1123`) | Lembar spesifikasi teknis lengkap siap-cetak `EV-RWD` |
| 1025 | `datasheet-ev-dual-awd.svg` | SVG A4 (`794×1123`) | Lembar spesifikasi teknis lengkap siap-cetak `EV-DUAL-AWD` |
| 1026 | `datasheet-all-29-equations-a4.svg` | SVG A4 (`794×1123`) | Lembar rumus ringkas seluruh 29 persamaan kanonik `eq.*` + satuan SI |
| 1027 | `datasheet-iso8855-si-reference-a4.svg` | SVG A4 (`794×1123`) | Lembar referensi cepat sumbu ISO 8855, konversi unit, & 10 aturan disambiguasi simbol |
| 1028 | `datasheet-glossary-poster-a3.svg` | SVG A3 (`1123×1587`) | Poster glosarium otomotif lengkap (26 istilah inti `GLOSSARY.md`) siap cetak ruang lab |

---

## 16. Matriks Pemasangan Wave 2 Berdasarkan File Kode (File-by-File Placement Map)

| File Kode / Dokumen Target | Nomor Aset Wave 2 | Peran Aset Saat Pemasangan Nanti |
| :--- | :--- | :--- |
| `apps/web/src/shared/EquationDrawer.tsx` | `#514–#548`, `#738–#741`, `#895–#902` | Kartu intuisi visual 29 persamaan kanonik, 4 stamp `modelClass`, & 8 badge referensi buku/standar |
| `apps/web/src/shared/ParamHelp.tsx` | `#674–#705` | 32 micro-diagram sparkline efek naik/turun pada setiap tombol `?` input & output simulator |
| `apps/web/src/shared/EngineeringChart.tsx` | `#937–#944` | 4 LUT & 4 pola garis/arsir ramah buta warna (Okabe-Ito) untuk aksesibilitas grafik |
| `apps/web/src/features/anatomy/ComponentInspectorPanel.tsx` | `#543–#593`, `#779–#854` | 6 diagram rumus suplementer, 45 micro-cutaway sub-part untuk tab `Anatomy`, & 76 flow topologi untuk tab `Systems & Limits` |
| `apps/web/src/features/anatomy/VehicleAnatomyPage.tsx` | `#601–#607`, `#610`, `#618`, `#631`, `#635`, `#931–#936`, `#981–#982` | Section-cut solid caps, alat ukur lab 1.0 m, lighting preset cutaway, panduan gestur/shortcut, & audio fokus isolation |
| `apps/web/src/scene3d/VehicleAssembly.tsx` & `materials.ts` | `#549–#607`, `#620–#621`, `#623–#625`, `#629–#633`, `#638–#657` | 45 sub-part GLB, 7 trim/rim variants, 7 section-cut caps, custom GLSL shaders, 8 mobile MatCaps, & 12 engineering stencil decals |
| `apps/web/src/scene3d/PowerFlowOverlay.tsx` | `#622` | Custom GLSL shader tabung aliran energi berkecepatan dinamis |
| `apps/web/src/scene3d/KineraViewport.tsx` | `#608–#619`, `#626–#628`, `#634–#637`, `#658–#665`, `#727`, `#931–#936` | 12 prop studio dyno/ramp/skidpad, shader friction-circle/split-$\mu$/grid, lighting rigs, backdrops, & gestur overlay |
| `apps/web/src/features/journey/PowertrainJourneyPage.tsx` | `#608`, `#612`, `#666–#670`, `#945–#955`, `#976` | Prop dyno/EV charger, dial instrumen telemetri RPM/kW/SOC, mirror MP3 Safari/iOS, & hum dual-motor |
| `apps/web/src/features/simulator/SimulatorPage.tsx` & `SimModelGuidePanel.tsx` | `#514–#542`, `#855–#894`, `#979–#980` | 20 preset skenario `.kinera.json` + 20 preview card + visual formula + audio load/export |
| `apps/web/src/features/simulator/PowertrainSimTab.tsx` | `#613`, `#666–#670`, `#708–#710`, `#714`, `#716–#719`, `#730–#732`, `#736`, `#945–#964`, `#974`, `#978`, `#983` | Split-$\mu$ pad, dial takometer/SOC, ikon & kartu `WARN_*`/`ERR_*`, audio MP3 mirror & 4WD windup |
| `apps/web/src/features/simulator/DynamicsSimTab.tsx` | `#611`, `#614–#616`, `#671–#673`, `#706–#715`, `#728–#737`, `#965–#975` | Corner scales, grade ramp, skidpad, G-meter/steer/brake dials, 10 warning cards, & 12 akustik permukaan jalan/rem/aero |
| `apps/web/src/features/simulator/ComparisonSimTab.tsx` | `#741`, `#873–#874`, `#893–#894`, `#944`, `#1009–#1018` | Provenance stamp, skenario 7-way, legenda pattern A11y, & 10 render perbandingan berdampingan |
| `apps/web/src/features/insights/InsightsPage.tsx` | `#742–#778`, `#984`, `#997–#1008` | 37 strip visual Worked Example / Myth vs. Physics + paket bank soal kuis V1.1 (4 JSON + 8 stimulus SVG) |
| `apps/web/src/features/library/LibraryPage.tsx` | `#895–#922`, `#1019–#1028` | 8 badge referensi terverifikasi, 10 flashcard disambiguasi simbol, 10 cheatsheet cetak modul, & 10 datasheet A4/A3 |
| `apps/web/src/app/AppShell.tsx` & `OverviewPage.tsx` | `#633`, `#923–#930`, `#977`, `#1019–#1025` | Toggle A11y high-contrast, 8 ilustrasi onboarding interaktif, audio tab switch, & unduh datasheet per konfigurasi |
| `README.md` & `docs/05..11/*.md` | `#985–#996`, `#1009–#1018` | 12 diagram arsitektur software/WASM/RK4/QA/CI-CD + 10 visual perbandingan arsitektur |

---

## 17. Prioritas Produksi Wave 2 & Checklist Validasi

### 17.1 Gelombang Prioritas Eksekusi Wave 2

| Prioritas | Kelompok Kategori | Jumlah Aset | Dampak Utama |
| :---: | :--- | :---: | :--- |
| **W2-P0 (UX & Edukasi Inti)** | Kat 15 (35 Equation Cards), Kat 20 (32 ParamHelp Micro-Diagrams), Kat 21 (36 Diagnostic Icons/Cards/Stamps), Kat 24 (40 `.kinera.json` Scenarios + Previews), Kat 27A (20 Safari/iOS MP3 Mirrors) | **163 aset** | Menutup 100% celah teks polos pada EquationDrawer, tombol `?` simulator, peringatan `WARN_*`/`ERR_*`, skenario sekali klik, & kompatibilitas audio iOS/Safari |
| **W2-P1 (Kedalaman Konten & A11y)** | Kat 22 (37 Insights Worked Strips), Kat 23 (76 Component System-Flow Strips), Kat 25 (28 Ref Badges, Glossary Cards & Cheatsheets), Kat 26 (22 Onboarding, Gestures & Okabe-Ito A11y) | **163 aset** | Melengkapi seluruh tab `Systems & Limits` (76 part), seluruh blok Worked Example (37 topik), onboarding interaktif, dan kepatuhan aksesibilitas warna |
| **W2-P2 (Realisme 3D, Shaders & Lab Props)** | Kat 16 (45 Micro-Subpart GLBs), Kat 17 (26 Variants, Section Caps & Lab Props GLBs), Kat 18 (18 GLSL Shaders & Presets), Kat 19 (36 MatCaps, Decals, Backdrops & Dial Faces) | **125 aset** | Mengangkat scene 3D ke level CAD/OEM dengan shader GLSL Fresnel/thermal/EM-flux, sub-part explode dalam, MatCap mobile hemat daya, dan prop lab dyno |
| **W2-P3 (Akustik Lanjutan, Docs & Ekspansi)** | Kat 27B–C (20 Dynamics & Extended UI Audio), Kat 28 (44 Architecture SVGs, V1.1 Quiz Bank, Comparison Renders & A4/A3 Datasheets) | **64 aset** | Menambah audio permukaan jalan & aero, memvisualisasikan seluruh dokumentasi teknis, dan menyiapkan penuh fitur kuis & lembar kerja V1.1 |

### 17.2 Checklist Validasi Produksi Wave 2 (Bila Diproduksi)

1. **Non-Duplikasi & Batasan Kode:** Seluruh 515 aset Wave 2 ditulis eksklusif ke subfolder baru di `apps/web/public/assets/` tanpa mengubah 572 file Wave 1 maupun satu pun file kode di `apps/web/src/`, `crates/`, `index.html`, atau `vite.config.ts`.
2. **Validasi 3D GLB (`71` file baru: 45 subparts + 26 variants/caps/props):** Lulus glTF 2.0 binary header + Three.js `GLTFLoader` (0 `NaN/Inf`, skala SI `1 unit = 1 m`, `userData.canonicalId` & `parentCanonicalId` konsisten).
3. **Validasi GLSL (`20` file `.vert/.frag`) & JSON (`32` file: 8 presets + 20 `.kinera.json` + 4 quizzes):** Sintaks GLSL ES 3.00 / WebGL2 bersih (`uniform`, `varying/in/out`, `gl_Position`, `gl_FragColor`) dan JSON valid terhadap schema terkait.
4. **Validasi SVG & Raster:** 100% valid XML (`ET.fromstring`), 0 `<script>` / event handler (CSP compliant), resolusi raster tepat (termasuk 10 comparison WebP `1920×1080` & 8 MatCaps `512×512`).
5. **Validasi Audio (`20` MP3 + `20` OGG baru):** Seluruh 40 file lulus `ffprobe` (`mp3` / `opus`, durasi > 0.03 s, ternormalisasi bersih).
