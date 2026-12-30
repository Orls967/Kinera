# KINERA — Katalog Master Aset Gelombang 3 & Panduan Lokasi Pemasangan (Deep Layer-3 Asset Placement Guide · Wave 3)

**Proyek:** KINERA — *Automotive Powertrain & Vehicle Dynamics Explorer*  
**Slogan:** *Explore the Mechanics. Understand the Motion.*  
**Hubungan dengan Gelombang 1 & 2:** Dokumen ini adalah **kelanjutan non-duplikat lapisan ke-3** dari:
- [`ASSET_PLACEMENT_GUIDE.md`](ASSET_PLACEMENT_GUIDE.md) — **Wave 1** (`#1`–`#513`, Kategori 1–14, 572 file produksi selesai & tervalidasi di `apps/web/public/`)
- [`ASSET_PLACEMENT_GUIDE_WAVE2.md`](ASSET_PLACEMENT_GUIDE_WAVE2.md) — **Wave 2** (`#514`–`#1028`, Kategori 15–28, 525 file produksi selesai & tervalidasi di `apps/web/public/`)

**Catatan Batasan Kerja:** Fokus penuh pada analisis, pemetaan, dan inventarisasi aset tambahan — **tidak ada modifikasi atau pemasangan ke kode aplikasi** (`apps/web/src/`, `crates/`, `index.html`, `vite.config.ts`) dan **tidak ada file Wave 1/Wave 2 yang ditimpa**.  
**Total Inventaris Tambahan Wave 3:** **569 item aset spesifik bernomor (`#1029`–`#1597`)** di **14 kategori baru (Kategori 29–42)** → membawa total ekosistem katalog aset KINERA menjadi **1.597 item aset unik** (dengan 0 duplikat & 0 tabrakan nama file).

---

## Daftar Isi

1. [1. Hasil Analisis Ulang Mendalam (Audit Celah Lapisan 3)](#1-hasil-analisis-ulang-mendalam-audit-celah-lapisan-3)
2. [2. Struktur Folder Target Tambahan Wave 3 (`apps/web/public/assets/...`)](#2-struktur-folder-target-tambahan-wave-3)
3. [Kategori 29 — Sisa 104 Sub-Part 3D Micro-Cutaway (`internalAnatomy.parts` Lengkap 138/138) (104 Aset: `#1029`–`#1132`)](#kategori-29--sisa-104-sub-part-3d-micro-cutaway-internalanatomyparts-lengkap-138138-104-aset)
4. [Kategori 30 — Pre-Rendered 6-Preset Camera Fallback Stills (42) & 3-State Reveal/Exploded Showcase Stills (21) (63 Aset: `#1133`–`#1195`)](#kategori-30--pre-rendered-6-preset-camera-fallback-stills-42--3-state-revealexploded-showcase-stills-21-63-aset)
5. [Kategori 31 — 37 Kartu Visual Glosarium Teknik (`library.ts`) & 10 Diagram Alur Prinsip Operasi Modul (47 Aset: `#1196`–`#1242`)](#kategori-31--37-kartu-visual-glosarium-teknik-libraryts--10-diagram-alur-prinsip-operasi-modul-47-aset)
6. [Kategori 32 — Paket Visual Modul Library 9-Bagian (30) & 6 Panduan Skenario Simulator (`simulatorGuides.ts`) (36 Aset: `#1243`–`#1278`)](#kategori-32--paket-visual-modul-library-9-bagian-30--6-panduan-skenario-simulator-simulatorguidests-36-aset)
7. [Kategori 33 — 76 Kartu Referensi Spesifikasi Teknik Komponen (*Engineering Spec Flashcards*) (76 Aset: `#1279`–`#1354`)](#kategori-33--76-kartu-referensi-spesifikasi-teknik-komponen-engineering-spec-flashcards-76-aset)
8. [Kategori 34 — 12 Gizmo Telemetri Dinamika 3D Lanjutan & 14 Micro-Widget HUD Telemetri 2D (26 Aset: `#1355`–`#1380`)](#kategori-34--12-gizmo-telemetri-dinamika-3d-lanjutan--14-micro-widget-hud-telemetri-2d-26-aset)
9. [Kategori 35 — 20 Diagram Mekanika & Fisika Vektor Beranimasi Pure-CSS (CSP-Safe, Zero-JS SVGs) (20 Aset: `#1381`–`#1400`)](#kategori-35--20-diagram-mekanika--fisika-vektor-beranimasi-pure-css-csp-safe-zero-js-svgs-20-aset)
10. [Kategori 36 — User Personas, End-to-End Learning Journeys & Slide Kuliah Proyektor Offline (15 Aset: `#1401`–`#1415`)](#kategori-36--user-personas-end-to-end-learning-journeys--slide-kuliah-proyektor-offline-15-aset)
11. [Kategori 37 — 28 Dataset Referensi SI, Tabel Lookup Fisika & Golden Validation Benchmarks (`.csv` / `.json`) (28 Aset: `#1416`–`#1443`)](#kategori-37--28-dataset-referensi-si-tabel-lookup-fisika--golden-validation-benchmarks-csv--json-28-aset)
12. [Kategori 38 — UI Micro-Interactions: Skeleton Loaders (6), CAD Cursors (8), Control Micro-Icons (12), Toast Badges (4) & Device Mockups (6) (36 Aset: `#1444`–`#1479`)](#kategori-38--ui-micro-interactions-skeleton-loaders-6-cad-cursors-8-control-micro-icons-12-toast-badges-4--device-mockups-6-36-aset)
13. [Kategori 39 — Extended 3D Lighting HDRIs (4), PBR Material Packs (8), 3D LUT `.cube` (6) & Procedural Mask Maps (6) (24 Aset: `#1480`–`#1503`)](#kategori-39--extended-3d-lighting-hdris-4-pbr-material-packs-8-3d-lut-cube-6--procedural-mask-maps-6-24-aset)
14. [Kategori 40 — Extended Acoustics: Component Foley Loops (8), Spatial Impulse Responses (6) & Universal MP3 Mirrors Wave 2 (20) (34 Aset: `#1504`–`#1537`)](#kategori-40--extended-acoustics-component-foley-loops-8-spatial-impulse-responses-6--universal-mp3-mirrors-wave-2-20-34-aset)
15. [Kategori 41 — V1.2–V2.0 Deep Expansion Pack: 12 Next-Gen 3D GLBs, 12 Non-Linear V2.0 Diagrams & 12 University Lab Sheets (36 Aset: `#1538`–`#1573`)](#kategori-41--v12v20-deep-expansion-pack-12-next-gen-3d-glbs-12-non-linear-v20-diagrams--12-university-lab-sheets-36-aset)
16. [Kategori 42 — Open-Source Publishing: 12 README Shield Badges, 6 Release Hero Banners & 6 Print Manual Covers (24 Aset: `#1574`–`#1597`)](#kategori-42--open-source-publishing-12-readme-shield-badges-6-release-hero-banners--6-print-manual-covers-24-aset)
17. [16. Matriks Pemasangan Wave 3 Berdasarkan File Kode (File-by-File Placement Map)](#16-matriks-pemasangan-wave-3-berdasarkan-file-kode-file-by-file-placement-map)
18. [17. Prioritas Produksi Wave 3 & Checklist Validasi](#17-prioritas-produksi-wave-3--checklist-validasi)

---

## 1. Hasil Analisis Ulang Mendalam (Audit Celah Lapisan 3)

Setelah audit forensik lapisan ke-3 terhadap seluruh basis pengetahuan komponen (`apps/web/src/data/knowledge/*.ts`), 10 modul pustaka teknik (`apps/web/src/data/library.ts`), panduan simulator (`apps/web/src/data/simulatorGuides.ts`), kernel fisika Rust (`crates/kinera-core/src/**`), persona pengguna (`docs/01-product-specification/USER_PERSONAS_AND_JOURNEYS.md`), dan spesifikasi viewport/kamera (`docs/08-3d-and-visualization/CAMERA_AND_VIEWPORT_SPECIFICATION.md`), ditemukan **14 celah aset konkret bernilai tinggi** yang **belum tercakup di Wave 1 (`#1`–`#513`) maupun Wave 2 (`#514`–`#1028`)**:

| Celah Visual / Media / Data Lapisan 3 | Bukti Langsung di Codebase & Docs | Jumlah Aset Baru |
| :--- | :--- | :---: |
| **Sisa 104 `internalAnatomy.parts` Belum Memiliki Micro-GLB** | `data/knowledge/*.ts` mendefinisikan **138** sub-bagian internal spesifik (`ComponentInspectorPanel.tsx#L182`); Wave 2 baru menutup 34 konsep kunci (45 GLB), menyisakan **104** sub-part nyata | **104** (`#1029`–`#1132`) |
| **6 Preset Kamera Non-Isometrik & 3 Reveal State Belum Punya Fallback Render** | `CAMERA_AND_VIEWPORT_SPECIFICATION.md` & `VehicleAnatomyPage.tsx#L31` memiliki 7 preset kamera × 7 config (49 sudut) + 3 state *Reveal/Exploded*; Wave 1 baru merender 7 isometrik | **63** (`#1133`–`#1195`) |
| **37 Istilah Glosarium Modul (`library.ts`) & 10 Alur Prinsip Operasi Polos Teks** | `LibraryPage.tsx#L389` menampilkan 37 `glossaryTerms` (berbeda dari 10 kartu disambiguasi simbol Wave 2) dan 10 urutan `operatingPrinciples` tanpa visual | **47** (`#1196`–`#1242`) |
| **Blok Worked Examples, Lab Experiments, Trade-Offs & 6 Simulator Guide Scenarios Polos** | `LibraryPage.tsx#L259,L320` (10 `workedExamples`, 10 `relatedSimulations`, 10 trade-off) & `SimModelGuidePanel.tsx#L101` (6 `exampleScenario`) belum punya kartu diagram visual | **36** (`#1243`–`#1278`) |
| **76 Komponen Belum Punya Kartu Spesifikasi Cetak/Flashcard Terpadu** | `ComponentInspectorPanel.tsx#L220` (`parameters`) & `components.ts` (76 komponen) butuh kartu ringkasan parameter SI + rumus utama + matriks 7-config siap belajar/cetak | **76** (`#1279`–`#1354`) |
| **Gizmo Fisika 3D Khusus (Ackermann, Slip Wedge, 4WD Wind-Up) & Micro-HUD 2D** | `PowerFlowOverlay.tsx#L6,L9,L150`, `DynamicsSimTab.tsx#L14,L218,L248`, `PowertrainJourneyPage.tsx#L73` membutuhkan gizmo spesifik & 14 micro-widget telemetri inline | **26** (`#1355`–`#1380`) |
| **Diagram Edukasi Masih Statis — Belum Ada Diagram Vektor Beranimasi Pure-CSS** | `LibraryDiagrams.tsx#L19`, `PowertrainJourneyPage.tsx`, `InsightsPage.tsx` dapat menampilkan animasi 4-stroke, PMSM flux, split-μ, weight transfer, & ABS 100% CSP-safe (zero JS) | **20** (`#1381`–`#1400`) |
| **4 User Personas, 3 Learning Journeys & Slide Proyektor Ruang Kuliah Dosen** | `USER_PERSONAS_AND_JOURNEYS.md` mendefinisikan Alya, Rafi, Dr. Hendra (proyektor kampus offline `1920×1080`), & Dito + 3 jalur belajar J1–J3 tanpa aset visual | **15** (`#1401`–`#1415`) |
| **Dataset Referensi SI, Tabel Lookup & Golden Benchmarks Belum Tersedia Offline** | `crates/kinera-core/src/{powertrain/mod,dynamics/mod,topology,performance}.rs` & `validation_suite.rs` punya kurva WOT, efisiensi motor, OCV baterai, & 24 benchmark numerik untuk unduhan CSV/JSON | **28** (`#1416`–`#1443`) |
| **UI Micro-Interactions: Skeleton Loaders, Kursor CAD 3D, Ikon Header & Device Mockups** | `AppShell.tsx#L32-L33` (`SI Strict`, `Online/Offline`, `SW Update`), `KineraViewport.tsx` (kursor orbit/pan/slice), & 6 halaman belum punya skeleton loader & mockup responsif | **36** (`#1444`–`#1479`) |
| **Extended HDRI Lab, 8 Material PBR Tambahan, 6 LUT `.cube` 3D & Mask Shader** | `KineraViewport.tsx` & `materials.ts` membutuhkan varian HDRI *windtunnel/night/blueprint*, material karbon/titanium/kuningan/kaca, 3D LUT `.cube`, dan mask noise | **24** (`#1480`–`#1503`) |
| **Foley Macro-Komponen, Spatial Room Impulse Responses & Paritas MP3 Audio Wave 2** | Wave 2 menambahkan 20 audio `.ogg` (`dynamics/` 12 + `ui-ext/` 8) tanpa mirror `.mp3` Safari/iOS; plus foley inspeksi makro komponen & 6 `.wav` `ConvolverNode` IR | **34** (`#1504`–`#1537`) |
| **Paket Ekspansi Mendalam V1.2–V2.0 & 12 Lembar Tugas Praktikum Universitas** | `MAINTENANCE_AND_FUTURE_EXPANSION.md`: 12 komponen 3D generasi baru (800V SiC, solid-state, hub motor, EMB, RWS, DCT, VGT), 12 diagram non-linear V2.0, & 12 lembar praktikum A4 | **36** (`#1538`–`#1573`) |
| **Paket Publikasi Open-Source, Release Hero Banners & Sampul Buku Manual Cetak** | `README.md`, `CHANGELOG`/rilis GitHub (`v1.0`–`v2.0`), & panduan cetak laboratorium membutuhkan 12 badge shield terpadu, 6 banner rilis, & 6 sampul manual teknis | **24** (`#1574`–`#1597`) |

---

## 2. Struktur Folder Target Tambahan Wave 3

Seluruh folder baru ditempatkan bersih di bawah `apps/web/public/assets/` tanpa menimpa satu pun dari **1.097 file** hasil Wave 1 & Wave 2:

```text
apps/web/public/assets/
├── models/
│   ├── subparts-ext/                   # Kat 29: 104 remaining internalAnatomy.parts micro-GLBs
│   └── gizmos/                         # Kat 34A: 12 advanced 3D physics telemetry gizmo GLBs
├── renders/
│   ├── camera-presets/                 # Kat 30A: 42 non-isometric camera fallback stills (WebP)
│   └── states/                         # Kat 30B: 21 chassis/powertrain/exploded state stills (WebP)
├── diagrams/
│   ├── glossary-terms/                 # Kat 31A: 37 engineering term visual cards (library.ts)
│   ├── operating-principles/           # Kat 31B: 10 module operating-principle flow strips
│   ├── library-worked/                 # Kat 32A: 10 library worked numerical example cards
│   ├── library-labs/                   # Kat 32B: 10 interactive lab experiment setup cards
│   ├── library-tradeoffs/              # Kat 32C: 10 engineering trade-off & limitation matrices
│   ├── sim-scenarios-guide/            # Kat 32D: 6 SimModelGuidePanel example walkthrough cards
│   ├── component-specs/                # Kat 33: 76 printable component engineering spec flashcards
│   └── animated/                       # Kat 35: 20 pure-CSS animated CSP-safe engineering SVGs
├── ui/
│   ├── hud-widgets/                    # Kat 34B: 14 compact 2D telemetry micro-widgets
│   ├── skeletons/                      # Kat 38A: 6 page loading skeleton SVGs
│   ├── cursors/                        # Kat 38B: 8 custom precision CAD 3D cursors
│   ├── icons/controls/                 # Kat 38C: 12 header, playback, & unit-mode micro-icons
│   ├── toasts/                         # Kat 38D: 4 status & SW update notification badges
│   └── mockups/                        # Kat 38E: 6 responsive device showcase mockups
├── education/
│   ├── personas/                       # Kat 36A: 4 user persona profile & workflow cards
│   ├── journeys/                       # Kat 36B: 3 end-to-end learning journey route maps
│   ├── slides/                         # Kat 36C: 8 offline classroom projector slides (1920x1080)
│   └── lab-sheets/                     # Kat 41C: 12 printable A4 university lab assignment sheets
├── datasets/                           # Kat 37: 28 SI reference CSV tables & golden JSON benchmarks
├── env/                                # Kat 39A: +4 additional studio HDRI lighting maps
├── textures/
│   ├── pbr/                            # Kat 39B: +8 new automotive PBR material texture packs
│   ├── luts/                           # Kat 39C: 6 standard 3D .cube color-grading LUTs
│   └── masks/                          # Kat 39D: 6 procedural noise & shader detail mask maps
├── audio/
│   ├── foley/                          # Kat 40A: 8 component macro-inspection acoustic loops (.ogg)
│   ├── impulse-responses/              # Kat 40B: 6 spatial WebAudio ConvolverNode IRs (.wav)
│   └── fallback-mp3/
│       ├── dynamics/                   # Kat 40C: 12 Safari/iOS MP3 mirrors for Wave 2 dynamics
│       └── ui-ext/                     # Kat 40C: 8 Safari/iOS MP3 mirrors for Wave 2 ui-ext
├── roadmap/
│   ├── v2-models/                      # Kat 41A: 12 next-gen V1.2-V2.0 3D cutaway GLBs
│   └── v2-diagrams/                    # Kat 41B: 12 non-linear V2.0 dynamics & thermal SVGs
└── marketing/
    ├── badges/                         # Kat 42A: 12 README engineering metric shield badges
    ├── releases/                       # Kat 42B: 6 version/audit release hero banners
    └── covers/                         # Kat 42C: 6 print technical manual & workbook covers
```

---

## Kategori 29 — Sisa 104 Sub-Part 3D Micro-Cutaway (`internalAnatomy.parts` Lengkap 138/138) (104 Aset)

**Status Saat Ini:** Empat berkas pengetahuan komponen (`apps/web/src/data/knowledge/{icePowerplant,evPowertrain,drivetrain,structureAndChassis}.ts`) mendefinisikan tepat **138 `internalAnatomy.parts`** yang dirender sebagai daftar teks pada `ComponentInspectorPanel.tsx#L182-L214`. Wave 2 Kategori 16 (`#549`–`#593`) telah membangun 45 micro-GLB (mencakup 34 sub-bagian inti plus 11 pengikat/sensor). Kategori 29 ini melengkapi **100% sisa 104 sub-bagian `internalAnatomy.parts`** tanpa satu pun tumpang tindih, siap dipakai saat pengguna mengklik masing-masing item di tab `Anatomy` atau memasuki *Deep Explode Stage 3*.

**Standar Produksi:** `.glb` glTF 2.0 + Draco, `1.2k–3.5k` triangles, origin terpusat pada poros lokal sub-komponen, unit meter SI, dipetakan ke `public/assets/models/subparts-ext/...`.

### 29A. 24 Sub-Part ICE Powerplant, Fuel, Intake, Exhaust, Cooling, Lubrication & Transmission (`public/assets/models/subparts-ext/...`)

| # | Nama File Target | Komponen Induk (`componentId`) | Nama Sub-Part (`internalAnatomy.parts`) | Detail Geometri 3D & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- | :--- |
| 1029 | `subpart2-ice-assembly-reciprocating-core.glb` | `ice.engine.assembly` | Reciprocating Core | Four 86 mm pistons, connecting rods, and counterweighted 43 mm throw crankshaft. (Forged steel crank/rods and aluminum pistons inside cast block.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1030 | `subpart2-ice-assembly-gas-exchange-top-end.glb` | `ice.engine.assembly` | Gas-Exchange Top End | Twin overhead camshafts, 16 poppet valves, intake plenum, and 4-into-1 exhaust header. (Cast aluminum DOHC cylinder head.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1031 | `subpart2-ice-block-cylinder-bores-4x-86-mm.glb` | `ice.engine.block` | Cylinder Bores (4x 86 mm) | Guide reciprocating pistons and seal combustion pressure via piston rings. (Cast aluminum block with cast-iron/plasma-coated cylinder liners.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1032 | `subpart2-ice-block-coolant-water-jackets.glb` | `ice.engine.block` | Coolant Water Jackets | Surround upper cylinder walls to absorb combustion heat without distorting bore roundness. (Open-deck or closed-deck cast cooling passages.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1033 | `subpart2-ice-block-main-bearing-webs-and-bulkheads.glb` | `ice.engine.block` | Main Bearing Webs & Bulkheads | React downward combustion thrust and crankshaft rotational loads. (Reinforced lower crankcase webs with bolted bearing caps.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1034 | `subpart2-ice-cylinder-head-pent-roof-combustion-chambers.glb` | `ice.engine.cylinder-head` | Pent-Roof Combustion Chambers | Define clearance volume V_c at TDC to achieve a 10.5:1 compression ratio and promote fast flame burn. (CNC-machined cast aluminum chambers.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1035 | `subpart2-ice-cylinder-head-intake-and-exhaust-ports.glb` | `ice.engine.cylinder-head` | Intake & Exhaust Ports | Direct fresh air-fuel charge in with tumble motion and route hot exhaust out with minimal flow loss. (High-tumble siamesed aluminum runners.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1036 | `subpart2-ice-connecting-rod-small-end-and-wrist-pin-bush.glb` | `ice.engine.connecting-rod` | Small End & Wrist Pin Bush | Oscillates back and forth around the piston wrist pin. (Bronze-lined eye.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1037 | `subpart2-ice-connecting-rod-i-beam-shank-and-split-big-end.glb` | `ice.engine.connecting-rod` | I-Beam Shank & Split Big End | Resists column buckling under combustion peak force and clamps onto the rotating crankpin oil film. (Forged micro-alloy steel with two high-tensile cap bolts.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1038 | `subpart2-ice-crankshaft-main-journals-and-crankpins.glb` | `ice.engine.crankshaft` | Main Journals & Crankpins | Spin inside hydrodynamic oil films in the block webs while receiving rod thrust. (Induction-hardened forged steel.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1039 | `subpart2-ice-crankshaft-counterweights.glb` | `ice.engine.crankshaft` | Counterweights | Balance rotating big-end mass to reduce main bearing loads and NVH. (Integral forged steel lobes opposite each crankpin.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1040 | `subpart2-ice-valvetrain-overhead-camshafts.glb` | `ice.engine.valvetrain` | Overhead Camshafts | Rotate at 0.5x crankshaft RPM with egg-shaped lobes lifting valves on schedule. (Chilled cast iron or hollow-tube assembled steel lobes.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1041 | `subpart2-ice-manifold-plenum-and-tuned-runners.glb` | `ice.intake.manifold` | Plenum & Tuned Runners | Equalize air distribution across cylinders 1–4 and boost mid-range volumetric efficiency. (Glass-filled nylon composite or cast aluminum.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1042 | `subpart2-ice-delivery-system-in-tank-electric-pump-and-pressure.glb` | `ice.fuel.delivery-system` | In-Tank Electric Pump & Pressure Regulator | Maintains constant fuel rail pressure differential above manifold pressure. (Submerged turbine pump inside baffled HDPE tank.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1043 | `subpart2-ice-manifold-system-4-into-1-exhaust-header.glb` | `ice.exhaust.manifold-system` | 4-into-1 Exhaust Header | Merges staggered cylinder exhaust pulses (1-3-4-2) to minimize backpressure interference. (Heat-resistant stainless steel primaries.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1044 | `subpart2-ice-radiator-loop-aluminum-crossflow-radiator.glb` | `ice.cooling.radiator-loop` | Aluminum Crossflow Radiator | Transfers heat from hot coolant tubes across louvered air fins into oncoming airflow. (Brazed aluminum tubes and folded cooling fins.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1045 | `subpart2-ice-oil-circuit-oil-sump-and-pickup-strainer.glb` | `ice.lubrication.oil-circuit` | Oil Sump & Pickup Strainer | Collects draining oil beneath the crankcase and provides thermal reservoir mass. (Stamped steel or finned cast aluminum pan.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1046 | `subpart2-ice-flywheel-inertia-mass-and-friction-surface.glb` | `ice.clutch.flywheel` | Inertia Mass & Friction Surface | Stores kinetic energy E = 0.5*J*omega^2 to stabilize idle and smooth torque pulses. (Cast nodular iron or machined billet steel.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1047 | `subpart2-ice-flywheel-starter-ring-gear.glb` | `ice.clutch.flywheel` | Starter Ring Gear | Engages starter pinion during engine cranking. (Shrink-fitted hardened steel gear ring.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1048 | `subpart2-ice-disc-pressure-plate-clutch-friction-disc.glb` | `ice.clutch.disc-pressure-plate` | Clutch Friction Disc | Splined onto the transmission input shaft; carries woven friction linings and torsional damper springs. (Steel hub with copper-reinforced organic friction facings.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1049 | `subpart2-ice-gear-set-input-layshaft-and-output-mainshaf.glb` | `ice.transmission.manual.gear-set` | Input, Layshaft & Output Mainshaft | Route torque through selected helical gear pairs (1st–3rd, 5th–6th) or direct-ish 4th. (Case-hardened alloy steel shafts on tapered roller bearings.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1050 | `subpart2-ice-transaxle-parallel-6-speed-gear-shafts.glb` | `ice.transmission.transaxle` | Parallel 6-Speed Gear Shafts | Provide the same [3.62 .. 0.69] ratios along compact transverse center distances. (Hardened helical steel gears in shared gear oil.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1051 | `subpart2-ice-transaxle-helical-final-drive-3-94-1.glb` | `ice.transmission.transaxle` | Helical Final Drive (3.94:1) | Reduces output pinion speed 3.94x into the differential carrier without 90° bevel sliding friction. (Precision-ground helical pinion and ring gear.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1052 | `subpart2-ice-automatic-conceptual-planetary-gearsets-and-wet-clutche.glb` | `ice.transmission.automatic-conceptual` | Planetary Gearsets & Wet Clutches | Engage different gear ratios seamlessly under load by holding or driving sun, carrier, or ring members. (Hardened planetary gears with hydraulically actuated friction clutch packs.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |

### 29B. 19 Sub-Part EV Battery Pack, Enclosure, BMS, Thermal, Inverter, Motor & Reduction Gearboxes (`public/assets/models/subparts-ext/...`)

| # | Nama File Target | Komponen Induk (`componentId`) | Nama Sub-Part (`internalAnatomy.parts`) | Detail Geometri 3D & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- | :--- |
| 1053 | `subpart2-ev-pack-lithium-ion-cell-modules.glb` | `ev.battery.pack` | Lithium-Ion Cell Modules | Store reversible electrochemical energy at ~3.6–4.2 V per cell, stacked to 400 V nominal. (NMC/LFP prismatic or pouch cells in compression frames.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1054 | `subpart2-ev-pack-integrated-cold-plate-and-hv-busba.glb` | `ev.battery.pack` | Integrated Cold Plate & HV Busbars | Conduct heat into glycol loop and carry up to ~600 A DC cleanly. (Brazed aluminum serpentine plate and copper/aluminum busbars.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1055 | `subpart2-ev-enclosure-extruded-side-impact-crush-rails.glb` | `ev.battery.enclosure` | Extruded Side Impact Crush Rails | Absorb lateral pole-impact energy before intrusion reaches cell modules. (Multi-chamber 6000-series aluminum extrusions.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1056 | `subpart2-ev-enclosure-bottom-skid-shield-and-crossbeams.glb` | `ev.battery.enclosure` | Bottom Skid Shield & Crossbeams | Deflect underbody road debris and stiffen floorpan torsion. (High-strength steel or multi-layer aluminum honeycomb.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1057 | `subpart2-ev-cell-module-series-parallel-weld-tabs.glb` | `ev.battery.cell-module` | Series-Parallel Weld Tabs | Sum individual ~3.7 V cells to 400 V nominal and share current evenly. (Ultrasonic/laser-welded copper and aluminum busbars.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1058 | `subpart2-ev-controller-cell-monitoring-ics-and-shunt-sens.glb` | `ev.bms.controller` | Cell Monitoring ICs & Shunt Sensor | Sample pack current, bus voltage, and cell temperatures every few milliseconds. (Automotive-grade isolated sense electronics.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1059 | `subpart2-ev-controller-contactor-and-isolation-logic.glb` | `ev.bms.controller` | Contactor & Isolation Logic | Opens main HV contactors safely during faults or park states. (High-voltage relay drivers and insulation monitor.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1060 | `subpart2-ev-pdu-cabling-shielded-orange-hv-bus-cables.glb` | `ev.hv.pdu-cabling` | Shielded Orange HV Bus Cables | Carry high DC current with braided EMI shielding and high-temperature silicone insulation. (Heavy-gauge stranded copper with orange safety jacket.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1061 | `subpart2-ev-battery-motor-loop-inverter-and-stator-water-jackets.glb` | `ev.thermal.battery-motor-loop` | Inverter & Stator Water Jackets | Remove switching losses (~4% of power) and stator copper/iron losses (~4–22%). (Cast aluminum cold plates and stator housing channels.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1062 | `subpart2-ev-front-3-phase-igbt-sic-bridge.glb` | `ev.inverter.front` | 3-Phase IGBT / SiC Bridge | Synthesizes PWM sinusoidal phase currents at 8–20 kHz switching frequency. (Six semiconductor switch modules bonded to ceramic DBC substrates.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1063 | `subpart2-ev-rear-phase-current-sensors.glb` | `ev.inverter.rear` | Phase Current Sensors | Feed real-time feedback for instantaneous torque control. (Hall-effect closed-loop current sensors.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1064 | `subpart2-ev-front-3-phase-copper-stator.glb` | `ev.motor.front` | 3-Phase Copper Stator | Generates a rotating magnetic field whose frequency tracks rotor speed synchronously. (Laminated electrical steel core with hairpin copper windings.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1065 | `subpart2-ev-front-high-speed-rotor-and-shaft.glb` | `ev.motor.front` | High-Speed Rotor & Shaft | Locks magnetically with stator flux to produce smooth electromagnetic torque up to 14,000 RPM. (Interior permanent-magnet rotor on high-speed ceramic/steel bearings.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1066 | `subpart2-ev-rear-stator-windings-and-cooling-jacket.glb` | `ev.motor.rear` | Stator Windings & Cooling Jacket | Produces rotating electromagnetic flux while shedding copper I^2*R and core eddy losses. (Laminated electrical steel + copper windings.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1067 | `subpart2-ev-rear-v-shaped-interior-magnet-rotor.glb` | `ev.motor.rear` | V-Shaped Interior Magnet Rotor | Combines permanent-magnet torque and magnetic reluctance torque for high efficiency. (NdFeB rare-earth magnets embedded inside silicon-steel laminations.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1068 | `subpart2-ev-reduction-gearbox-front-motor-pinion-and-intermediate-shaf.glb` | `ev.transmission.reduction-gearbox-front` | Motor Pinion & Intermediate Shaft | Performs first speed-reduction stage quietly at up to 14,000 RPM. (Precision-ground helical alloy steel gears.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1069 | `subpart2-ev-reduction-gearbox-front-output-bull-gear.glb` | `ev.transmission.reduction-gearbox-front` | Output Bull Gear | Completes total 8.65:1 / 8.90:1 reduction onto the front EV differential carrier. (Hardened helical ring gear.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1070 | `subpart2-ev-reduction-gearbox-rear-high-speed-input-pinion.glb` | `ev.transmission.reduction-gearbox-rear` | High-Speed Input Pinion | Engages rear motor splined rotor shaft up to 14,000 RPM. (Micro-finished helical steel pinion.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1071 | `subpart2-ev-reduction-gearbox-rear-secondary-countershaft-and-differe.glb` | `ev.transmission.reduction-gearbox-rear` | Secondary Countershaft & Differential Ring Gear | Completes 8.65:1 reduction around the coaxial rear differential. (Case-hardened helical gearset.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |

### 29C. 18 Sub-Part Driveshafts, Differentials, Transfer Case, Inboard CV & Axle Half-Shafts (`public/assets/models/subparts-ext/...`)

| # | Nama File Target | Komponen Induk (`componentId`) | Nama Sub-Part (`internalAnatomy.parts`) | Detail Geometri 3D & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- | :--- |
| 1072 | `subpart2-dt-driveshaft-main-hollow-propeller-tube.glb` | `drivetrain.common.driveshaft-main` | Hollow Propeller Tube | Carries gearbox output torque T_eng * G_k rearward without torsional wind-up. (Seam-welded steel or extruded aluminum tube with balance weights.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1073 | `subpart2-dt-driveshaft-main-splined-slip-yoke.glb` | `drivetrain.common.driveshaft-main` | Splined Slip Yoke | Slides axially inside the gearbox tailhousing as rear suspension moves. (Precision involute-splined steel sleeve.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1074 | `subpart2-dt-driveshaft-front-forward-propeller-tube.glb` | `drivetrain.common.driveshaft-front` | Forward Propeller Tube | Delivers front axle torque past the engine oil pan to the front differential pinion. (Balanced alloy steel shaft.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1075 | `subpart2-dt-driveshaft-rear-rear-propeller-tube-and-slip-yoke.glb` | `drivetrain.common.driveshaft-rear` | Rear Propeller Tube & Slip Yoke | Transmits continuous rear drive torque across rear suspension travel. (Balanced tubular steel.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1076 | `subpart2-dt-front-differential-carrier-and-spider-pinions.glb` | `drivetrain.fwd.front-differential` | Carrier & Spider Pinions | Equalizes torque reaction between left and right side gears while orbiting freely on speed differences. (Forged steel bevel gears inside ductile-iron carrier.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1077 | `subpart2-dt-rear-differential-hypoid-pinion-and-ring-gear-3-94-1.glb` | `drivetrain.rwd.rear-differential` | Hypoid Pinion & Ring Gear (3.94:1) | Turns longitudinal torque 90° and multiplies torque by 3.94x at ~95.5% efficiency. (Spiral hypoid-cut case-hardened steel.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1078 | `subpart2-dt-center-differential-inter-axle-differential-carrier.glb` | `drivetrain.awd.center-differential` | Inter-Axle Differential Carrier | Splits transmission output smoothly along front/rear torque allocation. (Planetary or bevel gearset inside cast housing.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1079 | `subpart2-dt-front-differential-matched-3-94-1-ring-and-pinion-spi.glb` | `drivetrain.awd.front-differential` | Matched 3.94:1 Ring & Pinion + Spider Gears | Converts front propshaft rotation to transverse front wheel drive. (Hardened alloy steel gears.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1080 | `subpart2-dt-rear-differential-hypoid-ring-and-pinion-3-94-1.glb` | `drivetrain.awd.rear-differential` | Hypoid Ring & Pinion (3.94:1) | Turns rear driveshaft torque 90° into rear axles. (Spiral hypoid hardened steel.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1081 | `subpart2-dt-front-differential-4-10-1-heavy-duty-ring-and-pinion.glb` | `drivetrain.4wd.front-differential` | 4.10:1 Heavy-Duty Ring & Pinion | Provides deep numerical axle gearing for larger 0.365 m 4WD tires. (Forged alloy hypoid gearset.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1082 | `subpart2-dt-rear-differential-4-10-1-hypoid-gearset-and-spool-lo.glb` | `drivetrain.4wd.rear-differential` | 4.10:1 Hypoid Gearset & Spool/Locker | Withstands 36.81:1 4L low-range torque multiplication. (Heavy-duty forged alloy steel.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1083 | `subpart2-dt-front-differential-coaxial-differential-carrier.glb` | `drivetrain.ev.front-differential` | Coaxial Differential Carrier | Splits e-axle torque smoothly between FL and FR wheels during turns. (Forged steel bevel carrier in shared e-axle oil bath.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1084 | `subpart2-dt-rear-differential-coaxial-spider-carrier.glb` | `drivetrain.ev.rear-differential` | Coaxial Spider Carrier | Permits rear wheel speed differentiation around corners under both acceleration and regen. (Hardened forged steel gears.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1085 | `subpart2-dt-cv-joint-plunging-tripod-inboard.glb` | `drivetrain.common.cv-joint` | Plunging Tripod (Inboard) | Allows axial telescoping as the suspension arm arcs up and down. (Three needle-roller trunnions inside a slotted tulip housing.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1086 | `subpart2-dt-axle-shaft-front-left-splined-alloy-steel-shaft.glb` | `drivetrain.common.axle-shaft-front-left` | Splined Alloy Steel Shaft | Transfers full front-left wheel torque across steering and jounce articulation. (Heat-treated 4140/4340 alloy steel.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1087 | `subpart2-dt-axle-shaft-front-right-alloy-steel-half-shaft.glb` | `drivetrain.common.axle-shaft-front-right` | Alloy Steel Half-Shaft | Carries FR wheel propulsion and front EV regeneration torque. (Induction-hardened alloy steel.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1088 | `subpart2-dt-axle-shaft-rear-left-rear-half-shaft-bar.glb` | `drivetrain.common.axle-shaft-rear-left` | Rear Half-Shaft Bar | Transfers launch and steady-state torque from rear differential to RL hub. (Forged alloy steel shaft.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1089 | `subpart2-dt-axle-shaft-rear-right-rear-half-shaft-bar.glb` | `drivetrain.common.axle-shaft-rear-right` | Rear Half-Shaft Bar | Carries RR wheel propulsion and rear EV regeneration torque. (Forged alloy steel shaft.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |

### 29D. 43 Sub-Part Unibody, Ladder Frame, Subframes, Mounts, Suspension, Steering, Braking & Wheels (`public/assets/models/subparts-ext/...`)

| # | Nama File Target | Komponen Induk (`componentId`) | Nama Sub-Part (`internalAnatomy.parts`) | Detail Geometri 3D & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- | :--- |
| 1090 | `subpart2-ch-unibody-front-and-rear-longitudinal-rails.glb` | `vehicle.structure.unibody` | Front & Rear Longitudinal Rails | Absorb axial crash energy via progressive buckling and support subframe mounts. (Tailor-welded high-strength steel (AHSS) or extruded aluminum box sections.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1091 | `subpart2-ch-unibody-rocker-sills-and-central-tunnel-fl.glb` | `vehicle.structure.unibody` | Rocker Sills & Central Tunnel / Floorpan | React global bending and torsional shear across the wheelbase. (Multi-chamber closed-section stamped steel; central tunnel omitted or flattened on dedicated EV skateboards.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1092 | `subpart2-ch-unibody-strut-shock-towers-and-bulkhead.glb` | `vehicle.structure.unibody` | Strut/Shock Towers & Bulkhead | Transfer vertical spring/damper loads and isolate engine-bay heat/noise from the cabin. (Cast aluminum or reinforced multi-layer stamped steel.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1093 | `subpart2-ch-ladder-frame-main-longitudinal-frame-rails.glb` | `vehicle.structure.ladder-frame` | Main Longitudinal Frame Rails | Carry primary bending, towing, and off-road impact loads front to rear. (Hydroformed or welded boxed high-strength steel channels.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1094 | `subpart2-ch-ladder-frame-tubular-and-stamped-crossmembers.glb` | `vehicle.structure.ladder-frame` | Tubular & Stamped Crossmembers | Resist lateral racking, mount the transmission/transfer case, and tie left/right rails together. (Closed-section steel crossbeams riveted or welded to the rails.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1095 | `subpart2-ch-ladder-frame-body-isolator-mounts.glb` | `vehicle.structure.ladder-frame` | Body Isolator Mounts | Decouple drivetrain and rough-terrain frame flex from the cabin body. (Elastomeric rubber/polyurethane isolator pucks.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1096 | `subpart2-ch-front-subframe-perimeter-cradle-box.glb` | `vehicle.structure.front-subframe` | Perimeter Cradle Box | Ties left and right lower control arm pivots rigidly together under cornering. (Hydroformed steel or hollow-cast aluminum alloy.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1097 | `subpart2-ch-front-subframe-steering-rack-and-powertrain-mount.glb` | `vehicle.structure.front-subframe` | Steering Rack & Powertrain Mount Bosses | Fix steering gear and lower engine/e-axle torque-roll mount locations. (Machined structural bosses.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1098 | `subpart2-ch-rear-subframe-crossmember-carrier-frame.glb` | `vehicle.structure.rear-subframe` | Crossmember Carrier Frame | Supports rear differential/e-axle housing and inner control arm pivots. (Cast aluminum or welded tubular steel.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1099 | `subpart2-ch-rear-subframe-differential-e-axle-bushings.glb` | `vehicle.structure.rear-subframe` | Differential / E-Axle Bushings | React pinion torque while damping driveline gear whine. (Voided elastomeric mounts.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1100 | `subpart2-ch-powertrain-mounts-elastomeric-hydraulic-core.glb` | `vehicle.structure.powertrain-mounts` | Elastomeric / Hydraulic Core | Provides frequency-dependent stiffness and damping. (Natural rubber compound with optional glycol damping chamber.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1101 | `subpart2-ch-powertrain-mounts-torque-strut-roll-restrictor.glb` | `vehicle.structure.powertrain-mounts` | Torque Strut / Roll Restrictor | Limits fore-aft powertrain rock during hard throttle or braking. (Forged aluminum link with dual rubber bushings.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1102 | `subpart2-ch-front-control-arm-forged-arm-body.glb` | `vehicle.suspension.front-control-arm` | Forged Arm Body | Resists lateral cornering compression/tension and longitudinal braking bending. (Forged aluminum or stamped high-strength steel.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1103 | `subpart2-ch-front-control-arm-inner-pivot-bushings.glb` | `vehicle.suspension.front-control-arm` | Inner Pivot Bushings | Permit smooth vertical rotation while providing controlled longitudinal impact compliance. (Rubber-steel cylindrical bushings.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1104 | `subpart2-ch-rear-control-arm-lower-lateral-and-toe-links.glb` | `vehicle.suspension.rear-control-arm` | Lower Lateral & Toe Links | Control rear wheel camber and toe angles throughout wheel travel. (Stamped steel or forged aluminum links with eccentric alignment bolts.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1105 | `subpart2-ch-rear-control-arm-trailing-link.glb` | `vehicle.suspension.rear-control-arm` | Trailing Link | Reacts longitudinal braking and RWD/AWD/EV-RWD launch thrust. (Boxed steel or aluminum arm.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1106 | `subpart2-ch-coil-spring-active-helical-coils.glb` | `vehicle.suspension.coil-spring` | Active Helical Coils | Store elastic strain energy primarily via torsional shear along the wire cross-section. (Shot-peened silicon-chromium spring steel wire.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1107 | `subpart2-ch-coil-spring-upper-and-lower-spring-seats.glb` | `vehicle.suspension.coil-spring` | Upper & Lower Spring Seats | Isolate spring ends against chassis strut mount and lower control arm. (Molded elastomer seats.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1108 | `subpart2-ch-damper-pressurized-gas-twin-tube-chamber.glb` | `vehicle.suspension.damper` | Pressurized Gas / Twin-Tube Chamber | Accommodates piston rod displaced volume and prevents oil cavitation. (Steel pressure tube with high-pressure nitrogen.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1109 | `subpart2-ch-anti-roll-bar-central-torsion-section.glb` | `vehicle.suspension.anti-roll-bar` | Central Torsion Section | Twists elastically whenever left and right wheel vertical positions differ. (Solid or tubular spring steel bar.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1110 | `subpart2-ch-anti-roll-bar-drop-links-and-subframe-bushings.glb` | `vehicle.suspension.anti-roll-bar` | Drop Links & Subframe Bushings | Transmit vertical shear from control arms into bar twist torque. (Ball-jointed links and polyurethane/rubber pivot bushings.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1111 | `subpart2-ch-column-wheel-steering-handwheel.glb` | `vehicle.steering.column-wheel` | Steering Handwheel | Ergonomic driver interface applying steering angle delta_sw. (Magnesium/aluminum armature with molded rim.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1112 | `subpart2-ch-column-wheel-collapsible-shaft-and-u-joints.glb` | `vehicle.steering.column-wheel` | Collapsible Shaft & U-Joints | Routes rotation past the firewall while telescoping safely in a crash. (Splined steel shaft with twin Cardan joints.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1113 | `subpart2-ch-tie-rod-inner-axial-ball-joint.glb` | `vehicle.steering.tie-rod` | Inner Axial Ball Joint | Follows vertical suspension jounce/rebound at the rack end. (Steel ball stud under rubber bellows boot.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1114 | `subpart2-ch-tie-rod-outer-tie-rod-end.glb` | `vehicle.steering.tie-rod` | Outer Tie-Rod End | Swivels the wheel knuckle steering arm around the kingpin axis. (Forged steel housing with tapered stud.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1115 | `subpart2-ch-pedal-booster-brake-pedal-lever.glb` | `vehicle.braking.pedal-booster` | Brake Pedal Lever | Provides ~4:1 mechanical leverage and houses the brake-light / demand sensor. (Stamped steel or forged aluminum lever arm.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1116 | `subpart2-ch-pedal-booster-brake-force-booster.glb` | `vehicle.braking.pedal-booster` | Brake Force Booster | Multiplies driver pushrod force by ~4.5x–6.0x using intake vacuum differential (ICE) or electric motor (EV). (Dual-diaphragm steel shell or brushless electro-hydraulic actuator.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1117 | `subpart2-ch-master-cylinder-compensating-ports-and-reservoir.glb` | `vehicle.braking.master-cylinder` | Compensating Ports & Reservoir | Allow fluid thermal expansion when pedal is released and replenish circuit volume. (Molded translucent polymer reservoir.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1118 | `subpart2-ch-abs-modulator-wheel-speed-sensors-and-ecu.glb` | `vehicle.braking.abs-modulator` | Wheel Speed Sensors & ECU | Compare individual wheel angular deceleration against vehicle reference speed. (Hall-effect tone rings and embedded microcontroller.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1119 | `subpart2-ch-hydraulic-lines-chassis-hardlines.glb` | `vehicle.braking.hydraulic-lines` | Chassis Hardlines | Carry pressure with negligible volumetric expansion along underbody rails. (Double-walled brazed steel tubing with flare fittings.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1120 | `subpart2-ch-hydraulic-lines-flexible-corner-hoses.glb` | `vehicle.braking.hydraulic-lines` | Flexible Corner Hoses | Accommodate steering lock and suspension stroke at each knuckle. (Multi-braid reinforced EPDM or PTFE braided stainless hose.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1121 | `subpart2-ch-caliper-caliper-bridge-carrier.glb` | `vehicle.braking.caliper` | Caliper Bridge / Carrier | Reacts equal and opposite clamping forces across inner and outer pads. (Cast ductile iron or monoblock aluminum alloy.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1122 | `subpart2-ch-pads-composite-friction-material.glb` | `vehicle.braking.pads` | Composite Friction Material | Maintains stable friction coefficient mu_pad across wide rotor temperatures. (Ceramic, non-asbestos organic (NAO), or semi-metallic resin composite.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1123 | `subpart2-ch-pads-steel-backing-plate-and-shim.glb` | `vehicle.braking.pads` | Steel Backing Plate & Shim | Distributes piston force evenly and damps high-frequency brake squeal. (Stamped steel plate with constrained-layer damping shim.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1124 | `subpart2-ch-disc-rotor-cast-iron-friction-faces.glb` | `vehicle.braking.disc-rotor` | Cast-Iron Friction Faces | Absorb high thermal flux without warping and sustain consistent pad friction. (High-carbon grey cast iron.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1125 | `subpart2-ch-rim-rim-barrel-and-bead-seats.glb` | `vehicle.wheel.rim` | Rim Barrel & Bead Seats | Maintain airtight tubeless seal against tire beads under lateral cornering load. (Flow-formed A356 aluminum alloy.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1126 | `subpart2-ch-rim-spoke-web-and-hub-flange.glb` | `vehicle.wheel.rim` | Spoke Web & Hub Flange | Transmit hub drive/brake torque and cornering bending moments while venting brake heat. (Cast/forged aluminum spokes.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1127 | `subpart2-ch-hub-bearing-splined-drive-flange.glb` | `vehicle.wheel.hub-bearing` | Splined Drive Flange | Accepts outer CV axle shaft splines on driven wheels and mounts the rotor and wheel studs. (Forged alloy steel.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1128 | `subpart2-ch-tire-tread-compound-and-grooves.glb` | `vehicle.wheel.tire` | Tread Compound & Grooves | Generates adhesive/hysteretic grip and evacuates water on wet roads. (Silica-reinforced vulcanized elastomer.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1129 | `subpart2-ch-contact-patch-adhesion-region.glb` | `vehicle.wheel.contact-patch` | Adhesion Region | Tread blocks deform elastically without sliding relative to pavement aggregate. (Conceptual tire-road boundary zone.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1130 | `subpart2-ch-contact-patch-slip-region.glb` | `vehicle.wheel.contact-patch` | Slip Region | Shear stress reaches mu * p(x,y) limit; full saturation leads to wheelspin or lockup. (Conceptual tire-road boundary zone.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1131 | `subpart2-ch-front-fl-and-fr-steered-wheel-corners.glb` | `vehicle.axle.front` | FL & FR Steered Wheel Corners | Develop combined front lateral cornering force F_yf = C_af * alpha_f. (Symmetric corner assemblies tied by front subframe and steering rack.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |
| 1132 | `subpart2-ch-rear-rl-and-rr-stabilizing-corners.glb` | `vehicle.axle.rear` | RL & RR Stabilizing Corners | Generate rear lateral restoring force F_yr = C_ar * alpha_r. (Independent multi-link (or 4WD utility rear) corner assemblies.) → `ComponentInspectorPanel.tsx#L182` & `VehicleAssembly.tsx` |

---

## Kategori 30 — Pre-Rendered 6-Preset Camera Fallback Stills (42) & 3-State Reveal/Exploded Showcase Stills (21) (63 Aset)

**Status Saat Ini:** `CAMERA_AND_VIEWPORT_SPECIFICATION.md` dan `VehicleAnatomyPage.tsx#L31` mendefinisikan **7 preset kamera** (`isometric-front`, `side-profile`, `top-plan`, `front-axle`, `rear-axle`, `underbody-drivetrain`, `powertrain-focus`) untuk **7 konfigurasi kendaraan** (49 sudut total). Wave 1 baru menyediakan 7 render hero isometrik (`#491`–`#497`). Ke-63 render WebP berikut memberi *instant zero-WebGL fallback* (`KineraViewport.tsx#L66`), thumbnail tombol kamera instan, serta pratinjau cepat pergantian mode *Chassis Reveal / Powertrain Reveal / Exploded* di `OverviewPage.tsx#L12` & `VehicleAnatomyPage.tsx#L55`.

### 30A. 42 Pre-Rendered Non-Isometric Camera Preset Fallback Stills (`public/assets/renders/camera-presets/...`, `1280×720` WebP)

| # | Nama File Target | Konfigurasi | Preset Kamera (`CameraRig.tsx`) | Deskripsi Sudut & Pemasangan |
| :-: | :--- | :---: | :--- | :--- |
| 1133 | `cam-ice-fwd-side-profile.webp` | `ICE-FWD` | `side-profile` (Side Profile Orthographic) | Tampak samping ortografik memperlihatkan wheelbase $L$, ground clearance, & posisi CG → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1134 | `cam-ice-fwd-top-plan.webp` | `ICE-FWD` | `top-plan` (Top Plan Cutaway) | Tampak atas ortografik menampakkan tata letak penuh powertrain, poros, & track width $t$ → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1135 | `cam-ice-fwd-front-axle.webp` | `ICE-FWD` | `front-axle` (Front Axle Focus) | Sudut close-up sumbu depan: suspensi, steering rack, half-shaft, & rem depan → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1136 | `cam-ice-fwd-rear-axle.webp` | `ICE-FWD` | `rear-axle` (Rear Axle Focus) | Sudut close-up sumbu belakang: diferensial/e-axle, multi-link/live axle, & rem belakang → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1137 | `cam-ice-fwd-underbody-drivetrain.webp` | `ICE-FWD` | `underbody-drivetrain` (Underbody Drivetrain Pit) | Sudut inspeksi kolong bawah: driveshaft, knalpot/baterai floorpack, & subframe → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1138 | `cam-ice-fwd-powertrain-focus.webp` | `ICE-FWD` | `powertrain-focus` (Powertrain Prime Mover Focus) | Sudut makro fokus prime mover (mesin I4/transmisi atau motor PMSM/inverter/baterai) → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1139 | `cam-ice-rwd-side-profile.webp` | `ICE-RWD` | `side-profile` (Side Profile Orthographic) | Tampak samping ortografik memperlihatkan wheelbase $L$, ground clearance, & posisi CG → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1140 | `cam-ice-rwd-top-plan.webp` | `ICE-RWD` | `top-plan` (Top Plan Cutaway) | Tampak atas ortografik menampakkan tata letak penuh powertrain, poros, & track width $t$ → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1141 | `cam-ice-rwd-front-axle.webp` | `ICE-RWD` | `front-axle` (Front Axle Focus) | Sudut close-up sumbu depan: suspensi, steering rack, half-shaft, & rem depan → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1142 | `cam-ice-rwd-rear-axle.webp` | `ICE-RWD` | `rear-axle` (Rear Axle Focus) | Sudut close-up sumbu belakang: diferensial/e-axle, multi-link/live axle, & rem belakang → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1143 | `cam-ice-rwd-underbody-drivetrain.webp` | `ICE-RWD` | `underbody-drivetrain` (Underbody Drivetrain Pit) | Sudut inspeksi kolong bawah: driveshaft, knalpot/baterai floorpack, & subframe → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1144 | `cam-ice-rwd-powertrain-focus.webp` | `ICE-RWD` | `powertrain-focus` (Powertrain Prime Mover Focus) | Sudut makro fokus prime mover (mesin I4/transmisi atau motor PMSM/inverter/baterai) → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1145 | `cam-ice-awd-side-profile.webp` | `ICE-AWD` | `side-profile` (Side Profile Orthographic) | Tampak samping ortografik memperlihatkan wheelbase $L$, ground clearance, & posisi CG → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1146 | `cam-ice-awd-top-plan.webp` | `ICE-AWD` | `top-plan` (Top Plan Cutaway) | Tampak atas ortografik menampakkan tata letak penuh powertrain, poros, & track width $t$ → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1147 | `cam-ice-awd-front-axle.webp` | `ICE-AWD` | `front-axle` (Front Axle Focus) | Sudut close-up sumbu depan: suspensi, steering rack, half-shaft, & rem depan → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1148 | `cam-ice-awd-rear-axle.webp` | `ICE-AWD` | `rear-axle` (Rear Axle Focus) | Sudut close-up sumbu belakang: diferensial/e-axle, multi-link/live axle, & rem belakang → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1149 | `cam-ice-awd-underbody-drivetrain.webp` | `ICE-AWD` | `underbody-drivetrain` (Underbody Drivetrain Pit) | Sudut inspeksi kolong bawah: driveshaft, knalpot/baterai floorpack, & subframe → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1150 | `cam-ice-awd-powertrain-focus.webp` | `ICE-AWD` | `powertrain-focus` (Powertrain Prime Mover Focus) | Sudut makro fokus prime mover (mesin I4/transmisi atau motor PMSM/inverter/baterai) → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1151 | `cam-ice-4wd-side-profile.webp` | `ICE-4WD` | `side-profile` (Side Profile Orthographic) | Tampak samping ortografik memperlihatkan wheelbase $L$, ground clearance, & posisi CG → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1152 | `cam-ice-4wd-top-plan.webp` | `ICE-4WD` | `top-plan` (Top Plan Cutaway) | Tampak atas ortografik menampakkan tata letak penuh powertrain, poros, & track width $t$ → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1153 | `cam-ice-4wd-front-axle.webp` | `ICE-4WD` | `front-axle` (Front Axle Focus) | Sudut close-up sumbu depan: suspensi, steering rack, half-shaft, & rem depan → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1154 | `cam-ice-4wd-rear-axle.webp` | `ICE-4WD` | `rear-axle` (Rear Axle Focus) | Sudut close-up sumbu belakang: diferensial/e-axle, multi-link/live axle, & rem belakang → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1155 | `cam-ice-4wd-underbody-drivetrain.webp` | `ICE-4WD` | `underbody-drivetrain` (Underbody Drivetrain Pit) | Sudut inspeksi kolong bawah: driveshaft, knalpot/baterai floorpack, & subframe → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1156 | `cam-ice-4wd-powertrain-focus.webp` | `ICE-4WD` | `powertrain-focus` (Powertrain Prime Mover Focus) | Sudut makro fokus prime mover (mesin I4/transmisi atau motor PMSM/inverter/baterai) → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1157 | `cam-ev-fwd-side-profile.webp` | `EV-FWD` | `side-profile` (Side Profile Orthographic) | Tampak samping ortografik memperlihatkan wheelbase $L$, ground clearance, & posisi CG → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1158 | `cam-ev-fwd-top-plan.webp` | `EV-FWD` | `top-plan` (Top Plan Cutaway) | Tampak atas ortografik menampakkan tata letak penuh powertrain, poros, & track width $t$ → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1159 | `cam-ev-fwd-front-axle.webp` | `EV-FWD` | `front-axle` (Front Axle Focus) | Sudut close-up sumbu depan: suspensi, steering rack, half-shaft, & rem depan → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1160 | `cam-ev-fwd-rear-axle.webp` | `EV-FWD` | `rear-axle` (Rear Axle Focus) | Sudut close-up sumbu belakang: diferensial/e-axle, multi-link/live axle, & rem belakang → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1161 | `cam-ev-fwd-underbody-drivetrain.webp` | `EV-FWD` | `underbody-drivetrain` (Underbody Drivetrain Pit) | Sudut inspeksi kolong bawah: driveshaft, knalpot/baterai floorpack, & subframe → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1162 | `cam-ev-fwd-powertrain-focus.webp` | `EV-FWD` | `powertrain-focus` (Powertrain Prime Mover Focus) | Sudut makro fokus prime mover (mesin I4/transmisi atau motor PMSM/inverter/baterai) → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1163 | `cam-ev-rwd-side-profile.webp` | `EV-RWD` | `side-profile` (Side Profile Orthographic) | Tampak samping ortografik memperlihatkan wheelbase $L$, ground clearance, & posisi CG → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1164 | `cam-ev-rwd-top-plan.webp` | `EV-RWD` | `top-plan` (Top Plan Cutaway) | Tampak atas ortografik menampakkan tata letak penuh powertrain, poros, & track width $t$ → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1165 | `cam-ev-rwd-front-axle.webp` | `EV-RWD` | `front-axle` (Front Axle Focus) | Sudut close-up sumbu depan: suspensi, steering rack, half-shaft, & rem depan → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1166 | `cam-ev-rwd-rear-axle.webp` | `EV-RWD` | `rear-axle` (Rear Axle Focus) | Sudut close-up sumbu belakang: diferensial/e-axle, multi-link/live axle, & rem belakang → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1167 | `cam-ev-rwd-underbody-drivetrain.webp` | `EV-RWD` | `underbody-drivetrain` (Underbody Drivetrain Pit) | Sudut inspeksi kolong bawah: driveshaft, knalpot/baterai floorpack, & subframe → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1168 | `cam-ev-rwd-powertrain-focus.webp` | `EV-RWD` | `powertrain-focus` (Powertrain Prime Mover Focus) | Sudut makro fokus prime mover (mesin I4/transmisi atau motor PMSM/inverter/baterai) → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1169 | `cam-ev-dual-awd-side-profile.webp` | `EV-DUAL-AWD` | `side-profile` (Side Profile Orthographic) | Tampak samping ortografik memperlihatkan wheelbase $L$, ground clearance, & posisi CG → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1170 | `cam-ev-dual-awd-top-plan.webp` | `EV-DUAL-AWD` | `top-plan` (Top Plan Cutaway) | Tampak atas ortografik menampakkan tata letak penuh powertrain, poros, & track width $t$ → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1171 | `cam-ev-dual-awd-front-axle.webp` | `EV-DUAL-AWD` | `front-axle` (Front Axle Focus) | Sudut close-up sumbu depan: suspensi, steering rack, half-shaft, & rem depan → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1172 | `cam-ev-dual-awd-rear-axle.webp` | `EV-DUAL-AWD` | `rear-axle` (Rear Axle Focus) | Sudut close-up sumbu belakang: diferensial/e-axle, multi-link/live axle, & rem belakang → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1173 | `cam-ev-dual-awd-underbody-drivetrain.webp` | `EV-DUAL-AWD` | `underbody-drivetrain` (Underbody Drivetrain Pit) | Sudut inspeksi kolong bawah: driveshaft, knalpot/baterai floorpack, & subframe → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |
| 1174 | `cam-ev-dual-awd-powertrain-focus.webp` | `EV-DUAL-AWD` | `powertrain-focus` (Powertrain Prime Mover Focus) | Sudut makro fokus prime mover (mesin I4/transmisi atau motor PMSM/inverter/baterai) → `KineraViewport.tsx#L66` & `VehicleAnatomyPage.tsx#L31` |

### 30B. 21 Three-State Reveal & Exploded Showcase Stills (`public/assets/renders/states/...`, `1280×720` WebP)

| # | Nama File Target | Konfigurasi | Mode Visual | Deskripsi & Lokasi Pemasangan |
| :-: | :--- | :---: | :--- | :--- |
| 1175 | `state-ice-fwd-chassis-reveal.webp` | `ICE-FWD` | Chassis Reveal (Ghost Shell) | Bodi eksterior semi-transparan 20% memperlihatkan struktur unibody/ladder, suspensi, & baterai/tangki → `OverviewPage.tsx#L12` & `VehicleAnatomyPage.tsx#L55` |
| 1176 | `state-ice-fwd-powertrain-reveal.webp` | `ICE-FWD` | Powertrain X-Ray Reveal | Sasis ghosted penuh menyorot rantai energi prime mover → transmisi → diferensial → roda → `OverviewPage.tsx#L12` & `VehicleAnatomyPage.tsx#L55` |
| 1177 | `state-ice-fwd-exploded-100.webp` | `ICE-FWD` | Exploded 100% Mechanical View | Tampilan ledakan aksial penuh memperlihatkan seluruh sub-rakitan terpisah bersih pada ruang lab → `OverviewPage.tsx#L12` & `VehicleAnatomyPage.tsx#L55` |
| 1178 | `state-ice-rwd-chassis-reveal.webp` | `ICE-RWD` | Chassis Reveal (Ghost Shell) | Bodi eksterior semi-transparan 20% memperlihatkan struktur unibody/ladder, suspensi, & baterai/tangki → `OverviewPage.tsx#L12` & `VehicleAnatomyPage.tsx#L55` |
| 1179 | `state-ice-rwd-powertrain-reveal.webp` | `ICE-RWD` | Powertrain X-Ray Reveal | Sasis ghosted penuh menyorot rantai energi prime mover → transmisi → diferensial → roda → `OverviewPage.tsx#L12` & `VehicleAnatomyPage.tsx#L55` |
| 1180 | `state-ice-rwd-exploded-100.webp` | `ICE-RWD` | Exploded 100% Mechanical View | Tampilan ledakan aksial penuh memperlihatkan seluruh sub-rakitan terpisah bersih pada ruang lab → `OverviewPage.tsx#L12` & `VehicleAnatomyPage.tsx#L55` |
| 1181 | `state-ice-awd-chassis-reveal.webp` | `ICE-AWD` | Chassis Reveal (Ghost Shell) | Bodi eksterior semi-transparan 20% memperlihatkan struktur unibody/ladder, suspensi, & baterai/tangki → `OverviewPage.tsx#L12` & `VehicleAnatomyPage.tsx#L55` |
| 1182 | `state-ice-awd-powertrain-reveal.webp` | `ICE-AWD` | Powertrain X-Ray Reveal | Sasis ghosted penuh menyorot rantai energi prime mover → transmisi → diferensial → roda → `OverviewPage.tsx#L12` & `VehicleAnatomyPage.tsx#L55` |
| 1183 | `state-ice-awd-exploded-100.webp` | `ICE-AWD` | Exploded 100% Mechanical View | Tampilan ledakan aksial penuh memperlihatkan seluruh sub-rakitan terpisah bersih pada ruang lab → `OverviewPage.tsx#L12` & `VehicleAnatomyPage.tsx#L55` |
| 1184 | `state-ice-4wd-chassis-reveal.webp` | `ICE-4WD` | Chassis Reveal (Ghost Shell) | Bodi eksterior semi-transparan 20% memperlihatkan struktur unibody/ladder, suspensi, & baterai/tangki → `OverviewPage.tsx#L12` & `VehicleAnatomyPage.tsx#L55` |
| 1185 | `state-ice-4wd-powertrain-reveal.webp` | `ICE-4WD` | Powertrain X-Ray Reveal | Sasis ghosted penuh menyorot rantai energi prime mover → transmisi → diferensial → roda → `OverviewPage.tsx#L12` & `VehicleAnatomyPage.tsx#L55` |
| 1186 | `state-ice-4wd-exploded-100.webp` | `ICE-4WD` | Exploded 100% Mechanical View | Tampilan ledakan aksial penuh memperlihatkan seluruh sub-rakitan terpisah bersih pada ruang lab → `OverviewPage.tsx#L12` & `VehicleAnatomyPage.tsx#L55` |
| 1187 | `state-ev-fwd-chassis-reveal.webp` | `EV-FWD` | Chassis Reveal (Ghost Shell) | Bodi eksterior semi-transparan 20% memperlihatkan struktur unibody/ladder, suspensi, & baterai/tangki → `OverviewPage.tsx#L12` & `VehicleAnatomyPage.tsx#L55` |
| 1188 | `state-ev-fwd-powertrain-reveal.webp` | `EV-FWD` | Powertrain X-Ray Reveal | Sasis ghosted penuh menyorot rantai energi prime mover → transmisi → diferensial → roda → `OverviewPage.tsx#L12` & `VehicleAnatomyPage.tsx#L55` |
| 1189 | `state-ev-fwd-exploded-100.webp` | `EV-FWD` | Exploded 100% Mechanical View | Tampilan ledakan aksial penuh memperlihatkan seluruh sub-rakitan terpisah bersih pada ruang lab → `OverviewPage.tsx#L12` & `VehicleAnatomyPage.tsx#L55` |
| 1190 | `state-ev-rwd-chassis-reveal.webp` | `EV-RWD` | Chassis Reveal (Ghost Shell) | Bodi eksterior semi-transparan 20% memperlihatkan struktur unibody/ladder, suspensi, & baterai/tangki → `OverviewPage.tsx#L12` & `VehicleAnatomyPage.tsx#L55` |
| 1191 | `state-ev-rwd-powertrain-reveal.webp` | `EV-RWD` | Powertrain X-Ray Reveal | Sasis ghosted penuh menyorot rantai energi prime mover → transmisi → diferensial → roda → `OverviewPage.tsx#L12` & `VehicleAnatomyPage.tsx#L55` |
| 1192 | `state-ev-rwd-exploded-100.webp` | `EV-RWD` | Exploded 100% Mechanical View | Tampilan ledakan aksial penuh memperlihatkan seluruh sub-rakitan terpisah bersih pada ruang lab → `OverviewPage.tsx#L12` & `VehicleAnatomyPage.tsx#L55` |
| 1193 | `state-ev-dual-awd-chassis-reveal.webp` | `EV-DUAL-AWD` | Chassis Reveal (Ghost Shell) | Bodi eksterior semi-transparan 20% memperlihatkan struktur unibody/ladder, suspensi, & baterai/tangki → `OverviewPage.tsx#L12` & `VehicleAnatomyPage.tsx#L55` |
| 1194 | `state-ev-dual-awd-powertrain-reveal.webp` | `EV-DUAL-AWD` | Powertrain X-Ray Reveal | Sasis ghosted penuh menyorot rantai energi prime mover → transmisi → diferensial → roda → `OverviewPage.tsx#L12` & `VehicleAnatomyPage.tsx#L55` |
| 1195 | `state-ev-dual-awd-exploded-100.webp` | `EV-DUAL-AWD` | Exploded 100% Mechanical View | Tampilan ledakan aksial penuh memperlihatkan seluruh sub-rakitan terpisah bersih pada ruang lab → `OverviewPage.tsx#L12` & `VehicleAnatomyPage.tsx#L55` |

---

## Kategori 31 — 37 Kartu Visual Glosarium Teknik (`library.ts`) & 10 Diagram Alur Prinsip Operasi Modul (47 Aset)

**Status Saat Ini:** Wave 2 Kategori 25B (`#903`–`#912`) hanya membuat 10 kartu disambiguasi simbol yang rawan tertukar (`a` vs `a_x`, `G` vs `g`). Sementara itu `apps/web/src/data/library.ts` memuat **37 istilah glosarium teknik** (`glossaryTerms` dirender di `LibraryPage.tsx#L389`) serta **10 rangkaian langkah prinsip kerja** (`operatingPrinciples`) yang hingga kini tampil sebagai teks polos.

### 31A. 37 Kartu Visual Glosarium Teknik (`public/assets/diagrams/glossary-terms/...`, `360×150` SVG)

| # | Nama File Target | Modul | Istilah (`glossaryTerms`) | Konsep Visual Kartu & Lokasi Pemasangan |
| :-: | :--- | :---: | :--- | :--- |
| 1196 | `term-01-angular-velocity.svg` | Mod 01 | **Angular Velocity** (`\omega` · `[rad/s]`) | Ilustrasi skematis: Rotational rate equal to 2*pi*RPM/60. → `LibraryPage.tsx#L389` |
| 1197 | `term-02-mechanical-power.svg` | Mod 01 | **Mechanical Power** (`P` · `[W]`) | Ilustrasi skematis: Rate of mechanical work equal to shaft torque T multiplied by angular velocity omega. → `LibraryPage.tsx#L389` |
| 1198 | `term-03-iso-8855.svg` | Mod 01 | **ISO 8855** | Ilustrasi skematis: International vehicle dynamics coordinate standard (+X forward, +Y left, +Z up). → `LibraryPage.tsx#L389` |
| 1199 | `term-04-unibody-monocoque.svg` | Mod 01 | **Unibody Monocoque** | Ilustrasi skematis: Integral stamped-metal body shell acting as both exterior cabin and primary load-bearing chassis. → `LibraryPage.tsx#L389` |
| 1200 | `term-05-swept-displacement.svg` | Mod 02 | **Swept Displacement** (`V_d` · `[m^3]`) | Ilustrasi skematis: Total volume displaced by all pistons moving from BDC to TDC. → `LibraryPage.tsx#L389` |
| 1201 | `term-06-compression-ratio.svg` | Mod 02 | **Compression Ratio** (`r_c` · `[-]`) | Ilustrasi skematis: Ratio of maximum cylinder volume at BDC to clearance volume at TDC (10.5:1 reference). → `LibraryPage.tsx#L389` |
| 1202 | `term-07-wot.svg` | Mod 02 | **WOT** | Ilustrasi skematis: Wide-Open Throttle (u_th = 1.0 full-load operating condition). → `LibraryPage.tsx#L389` |
| 1203 | `term-08-volumetric-efficiency.svg` | Mod 02 | **Volumetric Efficiency** (`\eta_v` · `[-]`) | Ilustrasi skematis: Ratio of actual trapped air mass per intake stroke to ideal swept-volume air mass. → `LibraryPage.tsx#L389` |
| 1204 | `term-09-overdrive.svg` | Mod 03 | **Overdrive** | Ilustrasi skematis: Gear ratio < 1.0 where transmission output shaft spins faster than input shaft. → `LibraryPage.tsx#L389` |
| 1205 | `term-10-transaxle.svg` | Mod 03 | **Transaxle** | Ilustrasi skematis: Combined transmission and differential housing used in transverse FWD layouts. → `LibraryPage.tsx#L389` |
| 1206 | `term-11-synchromesh.svg` | Mod 03 | **Synchromesh** | Ilustrasi skematis: Frictional cone ring matching shaft and gear speeds prior to dog-collar engagement. → `LibraryPage.tsx#L389` |
| 1207 | `term-12-torque-converter.svg` | Mod 03 | **Torque Converter** | Ilustrasi skematis: Hydrodynamic fluid coupling in automatic transmissions multiplying stall torque at launch. → `LibraryPage.tsx#L389` |
| 1208 | `term-13-torque-bias-ratio.svg` | Mod 04 | **Torque Bias Ratio** (`\mathrm{TBR}` · `[-]`) | Ilustrasi skematis: Maximum torque multiplier an LSD can sustain on the gripping wheel relative to the slipping wheel. → `LibraryPage.tsx#L389` |
| 1209 | `term-14-hypoid-gearset.svg` | Mod 04 | **Hypoid Gearset** | Ilustrasi skematis: 90-degree offset spiral bevel final-drive gearset used in longitudinal RWD/AWD/4WD axles. → `LibraryPage.tsx#L389` |
| 1210 | `term-15-driveline-wind-up.svg` | Mod 04 | **Driveline Wind-Up** | Ilustrasi skematis: Torsional stress built up when locked 4WD axles turn on high-friction pavement. → `LibraryPage.tsx#L389` |
| 1211 | `term-16-matched-baseline.svg` | Mod 05 | **Matched Baseline** | Ilustrasi skematis: Controlled comparison locking mass, tires, aero, and road mu across configurations. → `LibraryPage.tsx#L389` |
| 1212 | `term-17-drivetrain-topology.svg` | Mod 05 | **Drivetrain Topology** | Ilustrasi skematis: Directed power-flow graph from prime mover(s) to driven wheel hubs. → `LibraryPage.tsx#L389` |
| 1213 | `term-18-parameter-baseline-audit.svg` | Mod 05 | **Parameter Baseline Audit** | Ilustrasi skematis: Automated table flagging which vehicle specs are matched vs. natively different. → `LibraryPage.tsx#L389` |
| 1214 | `term-19-state-of-charge.svg` | Mod 06 | **State of Charge** (`\mathrm{SOC}` · `[[0, 1]]`) | Ilustrasi skematis: Fraction of remaining usable electrochemical battery energy. → `LibraryPage.tsx#L389` |
| 1215 | `term-20-bms.svg` | Mod 06 | **BMS** | Ilustrasi skematis: Battery Management System supervising voltage, current, SOC, thermal margins, and power caps. → `LibraryPage.tsx#L389` |
| 1216 | `term-21-open-circuit-voltage.svg` | Mod 06 | **Open-Circuit Voltage** (`V_{\mathrm{oc}}` · `[V]`) | Ilustrasi skematis: Equilibrium pack voltage at zero load current. → `LibraryPage.tsx#L389` |
| 1217 | `term-22-joule-heating.svg` | Mod 06 | **Joule Heating** (`I^2 R_{\mathrm{int}}` · `[W]`) | Ilustrasi skematis: Internal resistive thermal loss inside battery cells and busbars. → `LibraryPage.tsx#L389` |
| 1218 | `term-23-field-weakening.svg` | Mod 07 | **Field Weakening** | Ilustrasi skematis: Negative d-axis stator current reducing net air-gap flux to permit rotation above base speed. → `LibraryPage.tsx#L389` |
| 1219 | `term-24-base-speed.svg` | Mod 07 | **Base Speed** (`\omega_{\mathrm{base}}` · `[rad/s]`) | Ilustrasi skematis: Speed P_peak / T_peak where motor transitions from constant torque to constant power. → `LibraryPage.tsx#L389` |
| 1220 | `term-25-pmsm.svg` | Mod 07 | **PMSM** | Ilustrasi skematis: Permanent Magnet Synchronous Motor with embedded rotor magnets. → `LibraryPage.tsx#L389` |
| 1221 | `term-26-foc.svg` | Mod 07 | **FOC** | Ilustrasi skematis: Field-Oriented Control decoupling stator flux and torque current components. → `LibraryPage.tsx#L389` |
| 1222 | `term-27-understeer-gradient.svg` | Mod 08 | **Understeer Gradient** (`K_{\mathrm{us}}` · `[rad/(m/s^2)]`) | Ilustrasi skematis: Steady-state steering sensitivity classifying understeer (>0), neutral (=0), or oversteer (<0). → `LibraryPage.tsx#L389` |
| 1223 | `term-28-slip-angle.svg` | Mod 08 | **Slip Angle** (`\alpha` · `[rad]`) | Ilustrasi skematis: Angle between tire heading direction and wheel hub velocity vector. → `LibraryPage.tsx#L389` |
| 1224 | `term-29-cornering-stiffness.svg` | Mod 08 | **Cornering Stiffness** (`C_{\alpha}` · `[N/rad]`) | Ilustrasi skematis: Initial slope of tire lateral force F_y versus slip angle alpha. → `LibraryPage.tsx#L389` |
| 1225 | `term-30-yaw-rate.svg` | Mod 08 | **Yaw Rate** (`r` · `[rad/s]`) | Ilustrasi skematis: Vehicle angular rotation rate about the vertical ISO +Z axis. → `LibraryPage.tsx#L389` |
| 1226 | `term-31-friction-circle.svg` | Mod 09 | **Friction Circle** | Ilustrasi skematis: Simplified isotropic boundary (Fx / mu*Fz)^2 + (Fy / mu*Fz)^2 <= 1. → `LibraryPage.tsx#L389` |
| 1227 | `term-32-friction-utilization.svg` | Mod 09 | **Friction Utilization** (`\mathrm{Util}_i` · `[[0, 1]]`) | Ilustrasi skematis: Vector norm of Fx and Fy normalized by peak tire grip mu*Fz. → `LibraryPage.tsx#L389` |
| 1228 | `term-33-effective-rolling-radius.svg` | Mod 09 | **Effective Rolling Radius** (`r_{\mathrm{eff}}` · `[m]`) | Ilustrasi skematis: Lever arm converting wheel hub torque to road tractive force. → `LibraryPage.tsx#L389` |
| 1229 | `term-34-brake-bias.svg` | Mod 10 | **Brake Bias** (`\beta_f` · `[[0, 1]]`) | Ilustrasi skematis: Fraction of total hydraulic braking force allocated to the front axle (default 70%). → `LibraryPage.tsx#L389` |
| 1230 | `term-35-conceptual-abs.svg` | Mod 10 | **Conceptual ABS** | Ilustrasi skematis: Slip-limiting threshold holding saturated braking force near 0.95*mu*Fz instead of 0.80*mu locked sliding… → `LibraryPage.tsx#L389` |
| 1231 | `term-36-regenerative-blending.svg` | Mod 10 | **Regenerative Blending** | Ilustrasi skematis: Coordinating electric motor generator braking with hydraulic caliper friction. → `LibraryPage.tsx#L389` |
| 1232 | `term-37-stopping-distance.svg` | Mod 10 | **Stopping Distance** (`d` · `[m]`) | Ilustrasi skematis: Road distance traveled from brake initiation to standstill, scaling quadratically with v0^2. → `LibraryPage.tsx#L389` |

### 31B. 10 Diagram Alur Prinsip Operasi Modul (`public/assets/diagrams/operating-principles/...`, `760×180` SVG)

| # | Nama File Target | Modul Pustaka | Alur Langkah Visual & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 1233 | `op-01-si-kinematics-chain.svg` | Mod 01 — Automotive Fundamentals | Alur rantai satuan SI: Input (`RPM`, `N·m`) → Konversi $\omega = 2\pi\cdot\mathrm{RPM}/60$ → Daya $P = T\omega$ → Gaya $F = P/v$ → `LibraryPage.tsx` (seksi *Operating Principles*) |
| 1234 | `op-02-four-stroke-combustion-flow.svg` | Mod 02 — Internal Combustion Engine | Urutan 5 tahap operasi mesin I4: Intake 0–180° → Compression 180–360° → Ignition/Power 360–540° → Exhaust 540–720° → Flywheel smoothing → `LibraryPage.tsx` (seksi *Operating Principles*) |
| 1235 | `op-03-gear-multiplication-shift-flow.svg` | Mod 03 — Transmission & Gear Systems | Alur multiplikasi rasio: Crankshaft $T_{\text{eng}}$ → Clutch → Input/Layshaft $i_g$ → Final Drive $i_f$ → Wheel Torque $T_w = T_{\text{eng}} i_g i_f \eta$ → `LibraryPage.tsx` (seksi *Operating Principles*) |
| 1236 | `op-04-differential-torque-bias-flow.svg` | Mod 04 — Drivetrain & Differentials | Pohon keputusan pembagian torsi kiri/kanan: Ring Gear → Spider Carrier → Open (50/50 dibatasi sisi licin) vs LSD (TBR) vs Locker (100% rigid) → `LibraryPage.tsx` (seksi *Operating Principles*) |
| 1237 | `op-05-layout-load-distribution-flow.svg` | Mod 05 — Vehicle Architecture & Layout | Alur pengaruh tata letak massa: Posisi Mesin/Baterai → $(a, b, h)$ CG → Beban Statis $F_{z0}$ → Transfer Beban Dinamis $\Delta F_z$ → Traksi Efektif → `LibraryPage.tsx` (seksi *Operating Principles*) |
| 1238 | `op-06-ev-hv-energy-loop.svg` | Mod 06 — Electric Vehicle Powertrain | Siklus energi dua arah EV: Sel Li-Ion ($V_{\text{OC}} - I R_{\text{int}}$) ⇄ BMS/PDU ⇄ Inverter DC–3Φ ⇄ Motor Traksi ⇄ Roda (Propulsi vs Regen) → `LibraryPage.tsx` (seksi *Operating Principles*) |
| 1239 | `op-07-pmsm-foc-field-weakening-flow.svg` | Mod 07 — EV Motors & Power Electronics | Tahap kendali FOC motor PMSM: Perintah Torsi → Transformasi Park/Clarke ($I_d, I_q$) → PWM 3Φ → Zona Torsi Konstan → *Field Weakening* ($I_d < 0$) → `LibraryPage.tsx` (seksi *Operating Principles*) |
| 1240 | `op-08-bicycle-model-yaw-response.svg` | Mod 08 — Vehicle Dynamics Fundamentals | Alur sebab-akibat 2-DOF: Sudut Kemudi $\delta$ → Sudut Slip $(\alpha_f, \alpha_r)$ → Gaya Lateral $(F_{yf}, F_{yr})$ → Laju Yaw $r$ & Gradien $K_{us}$ → `LibraryPage.tsx` (seksi *Operating Principles*) |
| 1241 | `op-09-friction-circle-saturation-flow.svg` | Mod 09 — Tire Mechanics & Traction | Alur batas grip ban: Koefisien $\mu$ & Beban Normal $F_z$ → Kapasitas $\mu F_z$ → Vektor Gabungan $\sqrt{F_x^2+F_y^2}$ → Degradasi Saturasi → `LibraryPage.tsx` (seksi *Operating Principles*) |
| 1242 | `op-10-braking-bias-abs-regen-flow.svg` | Mod 10 — Braking Systems & Stability | Alur deselerasi: Pedal Rem → Proporsi Regen + Hidrolik → Distribusi Bias Depan/Belakang → *Pitch Transfer* $\Delta F_z$ → Modulasi Anti-Lock ABS → `LibraryPage.tsx` (seksi *Operating Principles*) |

---

## Kategori 32 — Paket Visual Modul Library 9-Bagian (30) & 6 Panduan Skenario Simulator (`simulatorGuides.ts`) (36 Aset)

**Status Saat Ini:** Setiap modul di `apps/web/src/data/library.ts` memuat 3 seksi terstruktur yang sangat kuat secara pedagogis namun 100% masih berbasis teks polos: `workedExamples` (`LibraryPage.tsx#L259`), `relatedSimulations` (`LibraryPage.tsx#L320`), dan `engineeringApplications` / `assumptionsAndLimitations`. Di samping itu, `apps/web/src/data/simulatorGuides.ts` memuat 6 `exampleScenario` (`SimModelGuidePanel.tsx#L101`) yang membutuhkan kartu briefing langkah eksperimen.

### 32A. 10 Kartu Langkah Worked Numerical Examples (`public/assets/diagrams/library-worked/...`, `640×240` SVG)

| # | Nama File Target | Modul | Judul Worked Example (`library.ts`) | Visualisasi Langkah Hitungan & Pemasangan |
| :-: | :--- | :---: | :--- | :--- |
| 1243 | `lib-worked-01-consistent-si-power-and-speed-co.svg` | Mod 01 | Consistent SI Power & Speed Conversion | Blok visual *Given (SI) → Substitusi Persamaan → Hasil Numerik & Interpretasi Fisik* → `LibraryPage.tsx#L259` |
| 1244 | `lib-worked-02-engine-swept-volume-and-part-thr.svg` | Mod 02 | Engine Swept Volume & Part-Throttle Power Calculation | Blok visual *Given (SI) → Substitusi Persamaan → Hasil Numerik & Interpretasi Fisik* → `LibraryPage.tsx#L259` |
| 1245 | `lib-worked-03-ice-1st-gear-vs-ev-single-speed.svg` | Mod 03 | ICE 1st-Gear vs. EV Single-Speed Axle Launch Torque | Blok visual *Given (SI) → Substitusi Persamaan → Hasil Numerik & Interpretasi Fisik* → `LibraryPage.tsx#L259` |
| 1246 | `lib-worked-04-split-mu-launch-open-vs-lsd-vs-l.svg` | Mod 04 | Split-μ Launch: Open vs. LSD vs. Locked Axle | Blok visual *Given (SI) → Substitusi Persamaan → Hasil Numerik & Interpretasi Fisik* → `LibraryPage.tsx#L259` |
| 1247 | `lib-worked-05-launch-normal-load-shift-ice-fwd.svg` | Mod 05 | Launch Normal Load Shift: ICE-FWD vs. ICE-RWD (Matched m = 1,400 kg) | Blok visual *Given (SI) → Substitusi Persamaan → Hasil Numerik & Interpretasi Fisik* → `LibraryPage.tsx#L259` |
| 1248 | `lib-worked-06-battery-terminal-voltage-sag-and.svg` | Mod 06 | Battery Terminal Voltage Sag & Current Calculation | Blok visual *Given (SI) → Substitusi Persamaan → Hasil Numerik & Interpretasi Fisik* → `LibraryPage.tsx#L259` |
| 1249 | `lib-worked-07-pmsm-base-speed-and-highway-fiel.svg` | Mod 07 | PMSM Base Speed & Highway Field-Weakening Torque | Blok visual *Given (SI) → Substitusi Persamaan → Hasil Numerik & Interpretasi Fisik* → `LibraryPage.tsx#L259` |
| 1250 | `lib-worked-08-understeer-gradient-and-steady-s.svg` | Mod 08 | Understeer Gradient & Steady-State Cornering Check | Blok visual *Given (SI) → Substitusi Persamaan → Hasil Numerik & Interpretasi Fisik* → `LibraryPage.tsx#L259` |
| 1251 | `lib-worked-09-remaining-cornering-grip-under-h.svg` | Mod 09 | Remaining Cornering Grip Under Hard Acceleration | Blok visual *Given (SI) → Substitusi Persamaan → Hasil Numerik & Interpretasi Fisik* → `LibraryPage.tsx#L259` |
| 1252 | `lib-worked-10-emergency-braking-distance-and-d.svg` | Mod 10 | Emergency Braking Distance & Dynamic Axle Load Split | Blok visual *Given (SI) → Substitusi Persamaan → Hasil Numerik & Interpretasi Fisik* → `LibraryPage.tsx#L259` |

### 32B. 10 Kartu Setup Eksperimen Lab Interaktif (`public/assets/diagrams/library-labs/...`, `520×200` SVG)

| # | Nama File Target | Modul | Eksperimen Simulator (`relatedSimulations`) | Visualisasi Setup & Target Observasi |
| :-: | :--- | :---: | :--- | :--- |
| 1253 | `lib-lab-01-powertrain-rpm-and-torque-sweep.svg` | Mod 01 | Powertrain RPM & Torque Sweep | Kartu panduan setting slider/config, grafik yang harus diamati, & tombol lompat ke Simulator → `LibraryPage.tsx#L320` |
| 1254 | `lib-lab-02-4-stroke-cutaway-and-ice-torque.svg` | Mod 02 | 4-Stroke Cutaway & ICE Torque Curve | Kartu panduan setting slider/config, grafik yang harus diamati, & tombol lompat ke Simulator → `LibraryPage.tsx#L320` |
| 1255 | `lib-lab-03-gear-by-gear-tractive-force-comp.svg` | Mod 03 | Gear-by-Gear Tractive Force Comparison | Kartu panduan setting slider/config, grafik yang harus diamati, & tombol lompat ke Simulator → `LibraryPage.tsx#L320` |
| 1256 | `lib-lab-04-split-mu-ice-asphalt-differentia.svg` | Mod 04 | Split-μ Ice/Asphalt Differential Lab | Kartu panduan setting slider/config, grafik yang harus diamati, & tombol lompat ke Simulator → `LibraryPage.tsx#L320` |
| 1257 | `lib-lab-05-7-configuration-controlled-compa.svg` | Mod 05 | 7-Configuration Controlled Comparison | Kartu panduan setting slider/config, grafik yang harus diamati, & tombol lompat ke Simulator → `LibraryPage.tsx#L320` |
| 1258 | `lib-lab-06-ev-single-vs-dual-motor-comparis.svg` | Mod 06 | EV Single vs. Dual-Motor Comparison | Kartu panduan setting slider/config, grafik yang harus diamati, & tombol lompat ke Simulator → `LibraryPage.tsx#L320` |
| 1259 | `lib-lab-07-ev-motor-envelope-and-efficiency.svg` | Mod 07 | EV Motor Envelope & Efficiency Explorer | Kartu panduan setting slider/config, grafik yang harus diamati, & tombol lompat ke Simulator → `LibraryPage.tsx#L320` |
| 1260 | `lib-lab-08-longitudinal-and-2-dof-bicycle-s.svg` | Mod 08 | Longitudinal & 2-DOF Bicycle Simulator | Kartu panduan setting slider/config, grafik yang harus diamati, & tombol lompat ke Simulator → `LibraryPage.tsx#L320` |
| 1261 | `lib-lab-09-4-wheel-friction-circle-lab.svg` | Mod 09 | 4-Wheel Friction Circle Lab | Kartu panduan setting slider/config, grafik yang harus diamati, & tombol lompat ke Simulator → `LibraryPage.tsx#L320` |
| 1262 | `lib-lab-10-braking-bias-weight-transfer-and.svg` | Mod 10 | Braking Bias, Weight Transfer & Conceptual ABS Lab | Kartu panduan setting slider/config, grafik yang harus diamati, & tombol lompat ke Simulator → `LibraryPage.tsx#L320` |

### 32C. 10 Matriks Trade-Off Rekayasa & Batas Asumsi Model (`public/assets/diagrams/library-tradeoffs/...`, `560×220` SVG)

| # | Nama File Target | Modul | Visualisasi Trade-Off & Batas Model (`assumptionsAndLimitations`) |
| :-: | :--- | :---: | :--- |
| 1263 | `lib-tradeoff-01-si-units-vs-modeling-fidelity.svg` | Mod 01 | Spektrum ketelitian model V1 (Lumped-Parameter SI) vs batas model 3D CFD/FEA & domain validitas → `LibraryPage.tsx` (seksi *Applications & Model Limitations*) |
| 1264 | `lib-tradeoff-02-ice-na-vs-boosted-thermal.svg` | Mod 02 | Matriks trade-off mesin 2.0L NA: respons linier, efisiensi termal 30–35%, vs batas *breathing* & tanpa knok CFD → `LibraryPage.tsx` (seksi *Applications & Model Limitations*) |
| 1265 | `lib-tradeoff-03-6mt-vs-ev-single-speed.svg` | Mod 03 | Radar trade-off transmisi 6MT (rentang rasio lebar, jeda shift) vs reduksi 1-speed EV (halus, efisiensi 94%) → `LibraryPage.tsx` (seksi *Applications & Model Limitations*) |
| 1266 | `lib-tradeoff-04-open-lsd-locked-matrix.svg` | Mod 04 | Matriks trade-off diferensial: Open (halus di belokan, gagal split-μ) vs LSD vs Locked 4WD (risiko *wind-up*) → `LibraryPage.tsx` (seksi *Applications & Model Limitations*) |
| 1267 | `lib-tradeoff-05-fwd-rwd-awd-4wd-packaging.svg` | Mod 05 | Matriks arsitektur 7 konfigurasi: packaging kabin, biaya massa, transfer beban akselerasi, & efisiensi jalan tol → `LibraryPage.tsx` (seksi *Applications & Model Limitations*) |
| 1268 | `lib-tradeoff-06-battery-energy-vs-mass-sag.svg` | Mod 06 | Trade-off paket baterai EV: kapasitas kWh & jangkauan vs massa tambahan, sag tegangan $I R_{\text{int}}$, & termal → `LibraryPage.tsx` (seksi *Applications & Model Limitations*) |
| 1269 | `lib-tradeoff-07-pmsm-vs-acim-magnet-cost.svg` | Mod 07 | Perbandingan teknik PMSM (densitas torsi tinggi, rare-earth) vs AC Induction (tanpa drag saat coasting, tanpa magnet) → `LibraryPage.tsx` (seksi *Applications & Model Limitations*) |
| 1270 | `lib-tradeoff-08-understeer-stability-vs-agility.svg` | Mod 08 | Trade-off dinamika lateral: Understeer aman ($K_{us} > 0$) vs Oversteer lincah ($K_{us} < 0$) & batas linearitas $\alpha < 6^\circ$ → `LibraryPage.tsx` (seksi *Applications & Model Limitations*) |
| 1271 | `lib-tradeoff-09-grip-vs-rolling-resistance.svg` | Mod 09 | Trade-off mekanika ban: kompon lunak grip tinggi ($\mu$) vs tahanan gelinding $C_{rr}$, keausan, & sensitivitas beban → `LibraryPage.tsx` (seksi *Applications & Model Limitations*) |
| 1272 | `lib-tradeoff-10-brake-bias-regen-stability.svg` | Mod 10 | Trade-off sistem rem: bias depan tinggi (stabil, jarak lebih panjang) vs bias optimal + bauran regeneratif EV → `LibraryPage.tsx` (seksi *Applications & Model Limitations*) |

### 32D. 6 Kartu Briefing Skenario Panduan Simulator (`public/assets/diagrams/sim-scenarios-guide/...`, `520×210` SVG)

| # | Nama File Target | Kunci `simulatorGuides.ts` | Judul Skenario (`exampleScenario`) | Isi Visual & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- | :--- |
| 1273 | `guide-scen-01-powertrain-split-mu.svg` | `powertrain` | Split-μ Ice/Asphalt Differential Comparison | Kartu panduan eksperimen 3-langkah: set Left $\mu=0.15$ / Right $\mu=0.90$, bandingkan gaya roda Open vs LSD vs Locked → `SimModelGuidePanel.tsx#L101` |
| 1274 | `guide-scen-02-dyn-long-15pct-grade.svg` | `dynamics-longitudinal` | 15% Steep Uphill Grade Climb | Kartu panduan tanjakan curam 15%: perbandingan gaya gravitasi $mg\sin\theta$, gigi 1 ICE vs EV, & kecepatan terminal → `SimModelGuidePanel.tsx#L101` |
| 1275 | `guide-scen-03-dyn-lat-cg-shift.svg` | `dynamics-lateral` | CG Shift Understeer-to-Oversteer Experiment | Kartu panduan geser posisi CG ($a/L$): mengamati perubahan tanda $K_{us}$ dari understeer stabil ke oversteer kritis → `SimModelGuidePanel.tsx#L101` |
| 1276 | `guide-scen-04-dyn-brake-wet-abs.svg` | `dynamics-braking` | Wet-Asphalt Emergency Stop (ABS On vs Off) | Kartu panduan pengereman darurat aspal basah ($\mu=0.55$): jarak berhenti, transfer beban pitch, & lock-up ABS → `SimModelGuidePanel.tsx#L101` |
| 1277 | `guide-scen-05-dyn-trac-corner-exit.svg` | `dynamics-traction` | Corner-Exit Friction Circle Saturation (FWD vs AWD) | Kartu panduan akselerasi keluar tikungan: membandingkan pemanfaatan lingkaran friksi ban depan FWD vs sebaran AWD → `SimModelGuidePanel.tsx#L101` |
| 1278 | `guide-scen-06-cmp-snow-matched-baseline.svg` | `comparison` | Snow Launch Comparison (Matched Baseline ON vs OFF) | Kartu panduan kontrol eksperimen ilmiah: dampak toggle *Matched Baseline* ($m = 1.400\text{ kg}$) saat start di salju ($\mu=0.30$) → `SimModelGuidePanel.tsx#L101` |

---

## Kategori 33 — 76 Kartu Referensi Spesifikasi Teknik Komponen (*Engineering Spec Flashcards*) (76 Aset)

**Status Saat Ini:** Wave 1 Kategori 11B (`#338`–`#413`) menyediakan thumbnail cutaway ortografik (`320×200`), dan Wave 2 Kategori 23 (`#779`–`#854`) menyediakan mini-flowchart aliran *upstream→downstream* (`320×100`). Kategori 33 ini melengkapi ekosistem 76 komponen kanonik dengan **76 Kartu Spesifikasi Teknik Terpadu (`400×240` SVG)** yang merangkum: Canonical ID, badge domain, rentang parameter SI kunci (`ComponentInspectorPanel.tsx#L220`), persamaan utama terkait, dan matriks kompatibilitas 7 konfigurasi (`ICE-FWD`..`EV-DUAL-AWD`) — siap dipakai untuk mode *Quick Hover Spec Card*, belajar mandiri (*flashcard deck*), dan ekspor kartu komponen.

| # | Nama File Target (`public/assets/diagrams/component-specs/...`) | Canonical ID (`components.ts`) | Nama Komponen | Domain & Pemasangan |
| :-: | :--- | :--- | :--- | :--- |
| 1279 | `spec-vehicle-structure-unibody.svg` | `vehicle.structure.unibody` | Unibody Monocoque Shell | `Chassis Structure` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1280 | `spec-vehicle-structure-ladder-frame.svg` | `vehicle.structure.ladder-frame` | Body-on-Frame Ladder Chassis | `Chassis Structure` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1281 | `spec-vehicle-structure-front-subframe.svg` | `vehicle.structure.front-subframe` | Front Subframe Cradle | `Chassis Structure` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1282 | `spec-vehicle-structure-rear-subframe.svg` | `vehicle.structure.rear-subframe` | Rear Subframe Cradle | `Chassis Structure` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1283 | `spec-vehicle-structure-powertrain-mounts.svg` | `vehicle.structure.powertrain-mounts` | Engine / E-Axle Elastic Mounts | `Chassis Structure` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1284 | `spec-ice-engine-assembly.svg` | `ice.engine.assembly` | 2.0L Inline-4 Gasoline Engine | `ICE Powerplant` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1285 | `spec-ice-engine-block.svg` | `ice.engine.block` | Engine Cylinder Block | `ICE Powerplant` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1286 | `spec-ice-engine-cylinder-head.svg` | `ice.engine.cylinder-head` | DOHC Cylinder Head | `ICE Powerplant` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1287 | `spec-ice-engine-piston.svg` | `ice.engine.piston` | Piston Assembly | `ICE Powerplant` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1288 | `spec-ice-engine-connecting-rod.svg` | `ice.engine.connecting-rod` | Connecting Rod | `ICE Powerplant` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1289 | `spec-ice-engine-crankshaft.svg` | `ice.engine.crankshaft` | Crankshaft | `ICE Powerplant` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1290 | `spec-ice-engine-valvetrain.svg` | `ice.engine.valvetrain` | Camshaft & Valvetrain | `ICE Powerplant` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1291 | `spec-ice-intake-manifold.svg` | `ice.intake.manifold` | Intake Manifold & Throttle Body | `ICE Fuel & Air` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1292 | `spec-ice-fuel-delivery-system.svg` | `ice.fuel.delivery-system` | Fuel Tank, Pump & Injectors | `ICE Fuel & Air` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1293 | `spec-ice-exhaust-manifold-system.svg` | `ice.exhaust.manifold-system` | Exhaust Manifold & Catalytic Pipe | `ICE Fuel & Air` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1294 | `spec-ice-cooling-radiator-loop.svg` | `ice.cooling.radiator-loop` | Liquid Cooling Radiator & Water Pump | `ICE Thermal` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1295 | `spec-ice-lubrication-oil-circuit.svg` | `ice.lubrication.oil-circuit` | Oil Sump, Pump & Galleries | `ICE Thermal` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1296 | `spec-ev-battery-pack.svg` | `ev.battery.pack` | High-Voltage Traction Battery Pack | `EV Energy Storage` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1297 | `spec-ev-battery-enclosure.svg` | `ev.battery.enclosure` | Structural Battery Tray & Shield | `EV Energy Storage` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1298 | `spec-ev-battery-cell-module.svg` | `ev.battery.cell-module` | Battery Cell Modules | `EV Energy Storage` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1299 | `spec-ev-bms-controller.svg` | `ev.bms.controller` | Battery Management System (BMS) | `EV Control` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1300 | `spec-ev-hv-pdu-cabling.svg` | `ev.hv.pdu-cabling` | HV Junction Box & Bus Cabling | `EV Power Electronics` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1301 | `spec-ev-thermal-battery-motor-loop.svg` | `ev.thermal.battery-motor-loop` | EV Liquid Thermal Loop | `EV Thermal` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1302 | `spec-ev-inverter-front.svg` | `ev.inverter.front` | Front Traction Inverter | `EV Power Electronics` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1303 | `spec-ev-inverter-rear.svg` | `ev.inverter.rear` | Rear Traction Inverter | `EV Power Electronics` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1304 | `spec-ev-motor-front.svg` | `ev.motor.front` | Front E-Axle Traction Motor | `EV Electric Drive` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1305 | `spec-ev-motor-rear.svg` | `ev.motor.rear` | Rear E-Axle Traction Motor | `EV Electric Drive` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1306 | `spec-ev-motor-pmsm.svg` | `ev.motor.pmsm` | PMSM Architecture Reference | `EV Electric Drive` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1307 | `spec-ev-motor-induction.svg` | `ev.motor.induction` | AC Induction Motor (Concept Variant) | `EV Electric Drive` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1308 | `spec-ice-clutch-flywheel.svg` | `ice.clutch.flywheel` | Engine Flywheel | `Transmission & Clutch` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1309 | `spec-ice-clutch-disc-pressure-plate.svg` | `ice.clutch.disc-pressure-plate` | Friction Clutch Disc & Pressure Plate | `Transmission & Clutch` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1310 | `spec-ice-transmission-manual-gear-set.svg` | `ice.transmission.manual.gear-set` | 6-Speed Manual Gearbox | `Transmission & Clutch` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1311 | `spec-ice-transmission-transaxle.svg` | `ice.transmission.transaxle` | Integrated Front Transaxle | `Transmission & Clutch` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1312 | `spec-ice-transmission-automatic-conceptual.svg` | `ice.transmission.automatic-conceptual` | Automatic Transmission (Conceptual) | `Transmission & Clutch` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1313 | `spec-ev-transmission-reduction-gearbox-front.svg` | `ev.transmission.reduction-gearbox-front` | Front Single-Speed Reduction Gearbox | `Transmission & Clutch` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1314 | `spec-ev-transmission-reduction-gearbox-rear.svg` | `ev.transmission.reduction-gearbox-rear` | Rear Single-Speed Reduction Gearbox | `Transmission & Clutch` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1315 | `spec-drivetrain-common-universal-joint.svg` | `drivetrain.common.universal-joint` | Universal Joint (U-Joint) | `Drivetrain Shafts` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1316 | `spec-drivetrain-common-driveshaft-main.svg` | `drivetrain.common.driveshaft-main` | Main Longitudinal Driveshaft | `Drivetrain Shafts` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1317 | `spec-drivetrain-common-driveshaft-front.svg` | `drivetrain.common.driveshaft-front` | Front Propeller Shaft | `Drivetrain Shafts` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1318 | `spec-drivetrain-common-driveshaft-rear.svg` | `drivetrain.common.driveshaft-rear` | Rear Propeller Shaft | `Drivetrain Shafts` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1319 | `spec-drivetrain-fwd-front-differential.svg` | `drivetrain.fwd.front-differential` | ICE FWD Front Differential | `Differentials` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1320 | `spec-drivetrain-rwd-rear-differential.svg` | `drivetrain.rwd.rear-differential` | ICE RWD Rear Differential | `Differentials` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1321 | `spec-drivetrain-awd-center-differential.svg` | `drivetrain.awd.center-differential` | AWD Center Differential | `Differentials` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1322 | `spec-drivetrain-awd-front-differential.svg` | `drivetrain.awd.front-differential` | AWD Front Differential | `Differentials` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1323 | `spec-drivetrain-awd-rear-differential.svg` | `drivetrain.awd.rear-differential` | AWD Rear Differential | `Differentials` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1324 | `spec-drivetrain-4wd-transfer-case.svg` | `drivetrain.4wd.transfer-case` | 4WD Transfer Case (2H / 4H / 4L) | `Differentials` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1325 | `spec-drivetrain-4wd-front-differential.svg` | `drivetrain.4wd.front-differential` | 4WD Front Differential | `Differentials` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1326 | `spec-drivetrain-4wd-rear-differential.svg` | `drivetrain.4wd.rear-differential` | 4WD Rear Differential | `Differentials` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1327 | `spec-drivetrain-ev-front-differential.svg` | `drivetrain.ev.front-differential` | EV Front Differential | `Differentials` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1328 | `spec-drivetrain-ev-rear-differential.svg` | `drivetrain.ev.rear-differential` | EV Rear Differential | `Differentials` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1329 | `spec-drivetrain-common-cv-joint.svg` | `drivetrain.common.cv-joint` | Constant-Velocity (CV) Joint | `Drivetrain Shafts` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1330 | `spec-drivetrain-common-axle-shaft-front-left.svg` | `drivetrain.common.axle-shaft-front-left` | Front-Left Half-Shaft | `Drivetrain Shafts` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1331 | `spec-drivetrain-common-axle-shaft-front-right.svg` | `drivetrain.common.axle-shaft-front-right` | Front-Right Half-Shaft | `Drivetrain Shafts` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1332 | `spec-drivetrain-common-axle-shaft-rear-left.svg` | `drivetrain.common.axle-shaft-rear-left` | Rear-Left Axle Shaft | `Drivetrain Shafts` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1333 | `spec-drivetrain-common-axle-shaft-rear-right.svg` | `drivetrain.common.axle-shaft-rear-right` | Rear-Right Axle Shaft | `Drivetrain Shafts` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1334 | `spec-vehicle-suspension-front-control-arm.svg` | `vehicle.suspension.front-control-arm` | Front Control Arms | `Suspension` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1335 | `spec-vehicle-suspension-rear-control-arm.svg` | `vehicle.suspension.rear-control-arm` | Rear Multi-Link Arms | `Suspension` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1336 | `spec-vehicle-suspension-coil-spring.svg` | `vehicle.suspension.coil-spring` | Helical Coil Springs | `Suspension` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1337 | `spec-vehicle-suspension-damper.svg` | `vehicle.suspension.damper` | Hydraulic Telescopic Dampers | `Suspension` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1338 | `spec-vehicle-suspension-anti-roll-bar.svg` | `vehicle.suspension.anti-roll-bar` | Anti-Roll Stabilizer Bar | `Suspension` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1339 | `spec-vehicle-steering-column-wheel.svg` | `vehicle.steering.column-wheel` | Steering Column & Wheel | `Steering` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1340 | `spec-vehicle-steering-rack-pinion.svg` | `vehicle.steering.rack-pinion` | Rack-and-Pinion Steering Gear | `Steering` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1341 | `spec-vehicle-steering-tie-rod.svg` | `vehicle.steering.tie-rod` | Steering Tie Rods | `Steering` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1342 | `spec-vehicle-braking-pedal-booster.svg` | `vehicle.braking.pedal-booster` | Brake Pedal & Booster | `Braking System` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1343 | `spec-vehicle-braking-master-cylinder.svg` | `vehicle.braking.master-cylinder` | Tandem Brake Master Cylinder | `Braking System` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1344 | `spec-vehicle-braking-abs-modulator.svg` | `vehicle.braking.abs-modulator` | ABS Hydraulic Modulator | `Braking System` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1345 | `spec-vehicle-braking-hydraulic-lines.svg` | `vehicle.braking.hydraulic-lines` | Brake Hydraulic Circuit & Lines | `Braking System` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1346 | `spec-vehicle-braking-caliper.svg` | `vehicle.braking.caliper` | Hydraulic Brake Caliper | `Braking System` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1347 | `spec-vehicle-braking-pads.svg` | `vehicle.braking.pads` | Friction Brake Pads | `Braking System` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1348 | `spec-vehicle-braking-disc-rotor.svg` | `vehicle.braking.disc-rotor` | Vented Cast-Iron Disc Rotors | `Braking System` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1349 | `spec-vehicle-wheel-rim.svg` | `vehicle.wheel.rim` | Alloy Wheel Rim | `Wheels & Tires` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1350 | `spec-vehicle-wheel-hub-bearing.svg` | `vehicle.wheel.hub-bearing` | Wheel Hub & Bearing Unit | `Wheels & Tires` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1351 | `spec-vehicle-wheel-tire.svg` | `vehicle.wheel.tire` | Pneumatic Radial Tire | `Wheels & Tires` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1352 | `spec-vehicle-wheel-contact-patch.svg` | `vehicle.wheel.contact-patch` | Tire-Road Contact Patch | `Wheels & Tires` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1353 | `spec-vehicle-axle-front.svg` | `vehicle.axle.front` | Front Axle Assembly | `Vehicle Axles` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |
| 1354 | `spec-vehicle-axle-rear.svg` | `vehicle.axle.rear` | Rear Axle Assembly | `Vehicle Axles` → `ComponentInspectorPanel.tsx#L220` & `VehicleAnatomyPage.tsx` (hover/export card) |

---

## Kategori 34 — 12 Gizmo Telemetri Dinamika 3D Lanjutan & 14 Micro-Widget HUD Telemetri 2D (26 Aset)

**Status Saat Ini:** Wave 1 Kategori 6 (`#166`–`#181`) mencakup meja putar, sumbu ISO 8855, CG sphere, dan lingkaran friksi dasar. Untuk visualisasi fenomena dinamika kendaraan tingkat lanjut pada `VehicleAssembly.tsx`, `PowerFlowOverlay.tsx`, `DynamicsSimTab.tsx`, dan `PowertrainJourneyPage.tsx`, diperlukan **12 gizmo fisika 3D khusus** serta **14 micro-widget HUD SVG** untuk pembacaan telemetri kompak di sudut viewport.

### 34A. 12 Gizmo Telemetri Dinamika 3D Lanjutan (`public/assets/models/gizmos/...`, `.glb` Draco)

| # | Nama File Target | Spesifikasi | Deskripsi Visual 3D | Lokasi Pemasangan |
| :-: | :--- | :---: | :--- | :--- |
| 1355 | `gizmo-ackermann-steer-arcs.glb` | `.glb` (~1.4k tris) | Busur radius putar *Ackermann* (sudut roda dalam $\delta_{\text{in}}$ vs luar $\delta_{\text{out}}$ & proyeksi pusat putar *ICR*) | `VehicleAssembly.tsx` & `DynamicsSimTab.tsx` (`lateral`) |
| 1356 | `gizmo-tire-slip-angle-wedge.glb` | `.glb` (~900 tris (instanced ×4)) | Baji segitiga sudut slip ban 3D ($\alpha_f, \alpha_r$) antara garis heading ban dan arah vektor kecepatan aktual | `VehicleAssembly.tsx` & `DynamicsSimTab.tsx#L218` |
| 1357 | `gizmo-yaw-rate-compass-arc.glb` | `.glb` (~1.1k tris) | Busur kompas yaw horizontal melayang di atas atap kendaraan menunjukkan arah $+r$ (CCW) vs $-r$ (CW) ISO 8855 | `VehicleAssembly.tsx` & `DynamicsSimTab.tsx` (`lateral`) |
| 1358 | `gizmo-suspension-travel-sleeve.glb` | `.glb` (~1.2k tris (instanced ×4)) | Selongsong skala milimeter (`±80 mm`) melingkari pegas/damper untuk membaca kompresi (*jounce*) & *rebound* 4 roda | `VehicleAssembly.tsx` (mode *Weight Transfer* & `DynamicsSimTab.tsx`) |
| 1359 | `gizmo-wheel-lift-clearance-beam.glb` | `.glb` (~700 tris (instanced ×4)) | Balok laser jarak kolong merah berdenyut saat beban normal ban jatuh mendekati nol (`WARN_WHEEL_LIFT`) | `VehicleAssembly.tsx` & `DynamicsSimTab.tsx` (warning visual) |
| 1360 | `gizmo-4wd-driveline-windup-helix.glb` | `.glb` (~1.6k tris) | Heliks puntir torsi berdenyut merah-oranye melilit poros propeler saat mode `4H/4L` terkunci di aspal kering (`WARN_4WD_WINDUP_RISK`) | `PowerFlowOverlay.tsx` & `PowertrainJourneyPage.tsx#L13` |
| 1361 | `gizmo-contact-patch-footprint-morph.glb` | `.glb` (~1.0k tris (instanced ×4)) | Pelat oval *contact patch* elastis dengan kontur tekanan yang membesar/mengecil sesuai $F_{z,i}$ real-time | `VehicleAssembly.tsx` (`vehicle.wheel.contact-patch`) & `DynamicsSimTab.tsx#L248` |
| 1362 | `gizmo-brake-heat-plume-ribbons.glb` | `.glb` (~1.3k tris (instanced ×4)) | Pita kontur konveksi panas oranye-merah melingkari cakram rem saat pengereman berenergi tinggi | `VehicleAssembly.tsx` (`vehicle.braking.disc-rotor`) & `DynamicsSimTab.tsx#L14` |
| 1363 | `gizmo-battery-soc-column-stack.glb` | `.glb` (~1.1k tris) | Kolom bar 3D transparan segmen 10% (SOC 0–100%) melayang di atas *floorpack* EV berubah emerald→amber→merah | `PowerFlowOverlay.tsx#L9` & `PowertrainJourneyPage.tsx#L73` |
| 1364 | `gizmo-split-mu-traction-divider.glb` | `.glb` (~800 tris) | Garis pembatas lantai 3D berpendar neon membelah jalur kiri licin (`μ=0.15 Ice`) vs kanan kering (`μ=0.90 Asphalt`) | `KineraViewport.tsx` & `PowertrainSimTab.tsx` (eksperimen split-μ) |
| 1365 | `gizmo-grade-slope-inclinometer.glb` | `.glb` (~1.2k tris) | Busur klinometer 3D sudut tanjakan $\theta$ (`°` & `% grade`) lengkap dengan panah uraian gaya $mg\sin\theta$ & $mg\cos\theta$ | `KineraViewport.tsx` & `DynamicsSimTab.tsx` (`longitudinal`) |
| 1366 | `gizmo-stopping-distance-markers.glb` | `.glb` (~1.5k tris) | Deretan patok jarak pengereman metrik 3D (`10m, 20m, 30m, 40m, 50m`) untuk perbandingan ABS On vs Off | `KineraViewport.tsx` & `DynamicsSimTab.tsx#L34` |

### 34B. 14 Micro-Widget HUD Telemetri 2D (`public/assets/ui/hud-widgets/...`, Vector SVG)

| # | Nama File Target | Resolusi | Fungsi Visual HUD | Lokasi Pemasangan |
| :-: | :--- | :---: | :--- | :--- |
| 1367 | `hud-four-corner-load-bar.svg` | `200×120` SVG | Mini-diagram mobil top-down dengan 4 bar vertikal $F_{z,\text{FL/FR/RL/RR}}$ (% bobot total) | `DynamicsSimTab.tsx` & `PowertrainJourneyPage.tsx` |
| 1368 | `hud-friction-circle-mini.svg` | `140×140` SVG | Lingkaran friksi kompak dengan crosshair $F_x/F_y$ & cincin batas 85% / 100% $\mu F_z$ | `DynamicsSimTab.tsx#L248` (kartu per-roda) |
| 1369 | `hud-pedal-throttle-brake-bars.svg` | `120×160` SVG | Bar vertikal kembar pedal akselerator (emerald) & rem (rose) dengan indikator persentase | `PowertrainJourneyPage.tsx` & `DynamicsSimTab.tsx` |
| 1370 | `hud-steering-wheel-angle-dial.svg` | `140×140` SVG | Indikator sudut kemudi $\delta_{\text{wheel}}$ (`-35°..+35°`) lengkap dengan busur arah belok | `DynamicsSimTab.tsx` (`lateral` & `traction`) |
| 1371 | `hud-gear-position-shift-gate.svg` | `140×140` SVG | Pola H-gate 6-percepatan (`1-2-3-4-5-6`) dengan penanda gigi aktif bercahaya cyan | `PowertrainSimTab.tsx` & `PowertrainJourneyPage.tsx` |
| 1372 | `hud-ev-regen-power-bar.svg` | `220×72` SVG | Bar daya bipolar EV (`-60 kW Regen` di kiri ungu/emerald ↔ `0` ↔ `+260 kW Drive` di kanan cyan) | `PowertrainJourneyPage.tsx#L73` & `PowertrainSimTab.tsx` |
| 1373 | `hud-battery-soc-thermal-pill.svg` | `200×80` SVG | Widget baterai kompak menampilkan SOC %, tegangan terminal $V_{\text{term}}$, arus $I$, & status sag | `PowertrainSimTab.tsx` (panel EV) |
| 1374 | `hud-torque-split-front-rear.svg` | `200×90` SVG | Pengukur distribusi torsi antar-poros Depan/Belakang (`100:0`, `50:50`, `40:60`, `0:100`) | `PowertrainJourneyPage.tsx` & `ComparisonSimTab.tsx` |
| 1375 | `hud-split-mu-left-right-gauge.svg` | `200×96` SVG | Widget traksi kiri vs kanan menampilkan $\mu_L$, $\mu_R$, dan indikator rasio bias diferensial | `PowertrainSimTab.tsx` (mode split-μ) |
| 1376 | `hud-understeer-gradient-meter.svg` | `220×84` SVG | Skala horizontal $K_{us}$ (`Oversteer < 0` ↔ `Neutral 0` ↔ `Understeer > 0`) dengan jarum status | `DynamicsSimTab.tsx#L218` |
| 1377 | `hud-grade-pitch-inclinometer.svg` | `160×100` SVG | Siluet samping mobil di atas garis miring dinamis menunjukkan `% grade` & sudut pitch *dive/squat* | `DynamicsSimTab.tsx` (`longitudinal` & `braking`) |
| 1378 | `hud-abs-modulation-pulse.svg` | `200×76` SVG | Indikator status 4-kanal ABS (`HOLD / DUMP / LOCK`) dengan gelombang pulsa tekanan hidrolik | `DynamicsSimTab.tsx#L34` |
| 1379 | `hud-4wd-transfer-selector.svg` | `180×88` SVG | Indikator posisi transfer case mekanis (`2H` / `4H` / `4L` + lencana kunci diferensial) | `PowertrainJourneyPage.tsx#L13` & `PowertrainSimTab.tsx` |
| 1380 | `hud-matched-baseline-seal.svg` | `210×64` SVG | Lencana HUD telemetri verifikasi *Controlled Matched Baseline* (`m = 1,400 kg · Same Tires · Same μ`) | `ComparisonSimTab.tsx#L21` |

---

## Kategori 35 — 20 Diagram Mekanika & Fisika Vektor Beranimasi Pure-CSS (CSP-Safe, Zero-JS SVGs) (20 Aset)

**Status Saat Ini:** Seluruh diagram di Wave 1 (`#232`–`#432`) dan Wave 2 (`#514`–`#548`, `#742`–`#854`) bersifat statis. Karena KINERA menerapkan *strict CSP* (`SECURITY_CONSIDERATIONS.md`), diagram beranimasi menggunakan **Pure CSS `@keyframes` di dalam `<style>` SVG (tanpa `<script>`, tanpa event handler inline)** — ringan (<25 KB), 60 fps mulus bahkan di perangkat tanpa WebGL, dan siap dipakai di `LibraryDiagrams.tsx`, `PowertrainJourneyPage.tsx`, & `InsightsPage.tsx`.

| # | Nama File Target (`public/assets/diagrams/animated/...`) | Spesifikasi | Animasi Fisika & Lokasi Pemasangan |
| :-: | :--- | :---: | :--- |
| 1381 | `anim-svg-01-four-stroke-cycle.svg` | `560×280` CSS-SVG | Siklus 4-Langkah ICE (Intake → Compression → Power → Exhaust) dengan gerak piston, katup, & kilatan busi → `LibraryDiagrams.tsx#L19`, `PowertrainJourneyPage.tsx`, & `InsightsPage.tsx` |
| 1382 | `anim-svg-02-crank-1342-firing.svg` | `560×280` CSS-SVG | Urutan pengapian inline-4 `1-3-4-2` berfase 180° dengan gelombang denyut torsi flywheel → `LibraryDiagrams.tsx#L19`, `PowertrainJourneyPage.tsx`, & `InsightsPage.tsx` |
| 1383 | `anim-svg-03-clutch-engage-release.svg` | `560×280` CSS-SVG | Animasi garpu tekan, pegas diafragma, & pelat kampas kopling menyatu/terlepas dari flywheel → `LibraryDiagrams.tsx#L19`, `PowertrainJourneyPage.tsx`, & `InsightsPage.tsx` |
| 1384 | `anim-svg-04-6mt-synchromesh-shift.svg` | `560×280` CSS-SVG | Animasi lengan *dog-collar* & cincin blocker kuningan menyamakan putaran gigi pada transmisi 6MT → `LibraryDiagrams.tsx#L19`, `PowertrainJourneyPage.tsx`, & `InsightsPage.tsx` |
| 1385 | `anim-svg-05-open-diff-split-mu-spin.svg` | `560×280` CSS-SVG | Animasi diferensial terbuka di jalur split-μ: roda es berputar cepat sementara roda aspal diam → `LibraryDiagrams.tsx#L19`, `PowertrainJourneyPage.tsx`, & `InsightsPage.tsx` |
| 1386 | `anim-svg-06-lsd-vs-locked-torque-bias.svg` | `560×280` CSS-SVG | Animasi kopling friksi LSD & dog-collar locker menyalurkan torsi ke roda bertraksi tinggi → `LibraryDiagrams.tsx#L19`, `PowertrainJourneyPage.tsx`, & `InsightsPage.tsx` |
| 1387 | `anim-svg-07-4wd-transfer-2h-4h-4l.svg` | `560×280` CSS-SVG | Animasi pergeseran garpu selektor transfer case dari `2H` → `4H` (rantai Hy-Vo) → `4L` (reduksi planetary 2.48:1) → `LibraryDiagrams.tsx#L19`, `PowertrainJourneyPage.tsx`, & `InsightsPage.tsx` |
| 1388 | `anim-svg-08-ev-dc-to-3phase-pwm.svg` | `560×280` CSS-SVG | Animasi pensaklaran jembatan 6-saklar SiC inverter mengubah tegangan DC 400V menjadi sinus 3-fasa UVW → `LibraryDiagrams.tsx#L19`, `PowertrainJourneyPage.tsx`, & `InsightsPage.tsx` |
| 1389 | `anim-svg-09-pmsm-rotating-stator-flux.svg` | `560×280` CSS-SVG | Animasi medan magnet putar stator 3-fasa menarik kutub V-magnet rotor PMSM secara sinkron → `LibraryDiagrams.tsx#L19`, `PowertrainJourneyPage.tsx`, & `InsightsPage.tsx` |
| 1390 | `anim-svg-10-acim-rotor-slip-currents.svg` | `560×280` CSS-SVG | Animasi arus induksi sangkar tupai (*squirrel-cage*) motor ACIM dengan perbedaan kecepatan slip $s > 0$ → `LibraryDiagrams.tsx#L19`, `PowertrainJourneyPage.tsx`, & `InsightsPage.tsx` |
| 1391 | `anim-svg-11-ev-regen-reverse-flow.svg` | `560×280` CSS-SVG | Animasi pembalikan aliran daya EV: energi kinetik roda → motor sebagai generator → inverter → pengisian baterai → `LibraryDiagrams.tsx#L19`, `PowertrainJourneyPage.tsx`, & `InsightsPage.tsx` |
| 1392 | `anim-svg-12-battery-voltage-sag-pulse.svg` | `560×280` CSS-SVG | Animasi penurunan tegangan terminal $V_{\text{term}} = V_{\text{OC}} - I R_{\text{int}}$ saat lonjakan arus akselerasi penuh → `LibraryDiagrams.tsx#L19`, `PowertrainJourneyPage.tsx`, & `InsightsPage.tsx` |
| 1393 | `anim-svg-13-longitudinal-weight-transfer.svg` | `560×280` CSS-SVG | Animasi *squat* (akselerasi) vs *dive* (pengereman) dengan panah beban vertikal $F_{z,f}$ dan $F_{z,r}$ berubah dinamis → `LibraryDiagrams.tsx#L19`, `PowertrainJourneyPage.tsx`, & `InsightsPage.tsx` |
| 1394 | `anim-svg-14-understeer-vs-oversteer-path.svg` | `560×280` CSS-SVG | Animasi dua lintasan mobil pada tikungan identik: jalur melebar *understeer* vs ekor mengayun *oversteer* → `LibraryDiagrams.tsx#L19`, `PowertrainJourneyPage.tsx`, & `InsightsPage.tsx` |
| 1395 | `anim-svg-15-friction-circle-vector-sweep.svg` | `560×280` CSS-SVG | Animasi vektor resultan $(F_x, F_y)$ menyapu lingkaran friksi dari pengereman lurus → *trail braking* → *apex* → *exit* → `LibraryDiagrams.tsx#L19`, `PowertrainJourneyPage.tsx`, & `InsightsPage.tsx` |
| 1396 | `anim-svg-16-abs-pulse-vs-lockup.svg` | `560×280` CSS-SVG | Animasi perbandingan roda terkunci (*skid* lurus) vs modulasi katup ABS mempertahankan kontrol kemudi → `LibraryDiagrams.tsx#L19`, `PowertrainJourneyPage.tsx`, & `InsightsPage.tsx` |
| 1397 | `anim-svg-17-ackermann-steering-sweep.svg` | `560×280` CSS-SVG | Animasi batang rack-and-pinion & tie-rod menggerakkan roda dalam lebih tajam daripada roda luar → `LibraryDiagrams.tsx#L19`, `PowertrainJourneyPage.tsx`, & `InsightsPage.tsx` |
| 1398 | `anim-svg-18-rk4-step-integration.svg` | `560×280` CSS-SVG | Animasi evaluasi 4 kemiringan $k_1, k_2, k_3, k_4$ solver Runge-Kutta orde-4 (`dt = 0.01 s`) memajukan kurva kecepatan → `LibraryDiagrams.tsx#L19`, `PowertrainJourneyPage.tsx`, & `InsightsPage.tsx` |
| 1399 | `anim-svg-19-ev-dual-motor-torque-vector.svg` | `560×280` CSS-SVG | Animasi pembagian torsi aktif motor depan/belakang EV-DUAL-AWD saat akselerasi & keluar tikungan → `LibraryDiagrams.tsx#L19`, `PowertrainJourneyPage.tsx`, & `InsightsPage.tsx` |
| 1400 | `anim-svg-20-cooling-thermal-circulation.svg` | `560×280` CSS-SVG | Animasi sirkulasi cairan pendingin melalui radiator, thermostat, water jacket / battery cold-plate → `LibraryDiagrams.tsx#L19`, `PowertrainJourneyPage.tsx`, & `InsightsPage.tsx` |

---

## Kategori 36 — User Personas, End-to-End Learning Journeys & Slide Kuliah Proyektor Offline (15 Aset)

**Status Saat Ini:** `docs/01-product-specification/USER_PERSONAS_AND_JOURNEYS.md` mendefinisikan **4 persona pengguna utama** (Alya, Rafi, Dr. Hendra, Dito) dan **3 perjalanan belajar end-to-end (J1–J3)**, termasuk kebutuhan khusus **Dr. Hendra** (Dosen Teknik Mesin) untuk menampilkan KINERA pada proyektor ruang kuliah universitas secara 100% offline. Kategori 36 menghadirkan seluruh paket visual persona, peta jalur belajar, dan 8 slide proyektor kontras tinggi `1920×1080`.

### 36A. 4 User Persona Profile & Workflow Cards (`public/assets/education/personas/...`, `480×260` SVG)

| # | Nama File Target | Persona (`USER_PERSONAS_AND_JOURNEYS.md`) | Deskripsi Kartu & Pemasangan |
| :-: | :--- | :--- | :--- |
| 1401 | `persona-01-alya-me-student.svg` | Alya — Mahasiswa Teknik Mesin (S1) | Kartu profil & alur kerja: menghubungkan rumus buku teks (*Gillespie/Heywood*) ke 3D cutaway & simulasi RK4 → `OverviewPage.tsx` (track selector V1.1) & `docs/01-product-specification/` |
| 1402 | `persona-02-rafi-ev-learner.svg` | Rafi — Pembelajar Transisi ICE → EV | Kartu profil & alur kerja: membandingkan 6MT vs single-speed PMSM, tegangan baterai 400V, & pengereman regeneratif → `OverviewPage.tsx` (track selector V1.1) & `docs/01-product-specification/` |
| 1403 | `persona-03-dr-hendra-lecturer.svg` | Dr. Hendra — Dosen Dinamika Kendaraan | Kartu profil & alur kerja: demo live proyektor offline, mode *Matched Baseline*, & eksperimen tugas kelas → `OverviewPage.tsx` (track selector V1.1) & `docs/01-product-specification/` |
| 1404 | `persona-04-dito-auto-enthusiast.svg` | Dito — Antusias Otomotif Analitis | Kartu profil & alur kerja: membongkar mitos FWD/RWD/AWD/4WD, split-μ, & *friction circle* berbasis fisika → `OverviewPage.tsx` (track selector V1.1) & `docs/01-product-specification/` |

### 36B. 3 End-to-End Guided Learning Journey Maps (`public/assets/education/journeys/...`, `960×260` SVG)

| # | Nama File Target | Jalur Belajar | Deskripsi Peta Rute & Pemasangan |
| :-: | :--- | :--- | :--- |
| 1405 | `journey-map-j1-mechanics-to-motion.svg` | J1: Mechanics-to-Motion (ICE-FWD vs ICE-RWD) | Peta rute 5-tahap: Overview → Anatomy Cutaway → Powertrain Journey → Powertrain Sim → Controlled Comparison → `OverviewPage.tsx` (guided learning paths) & `LibraryPage.tsx` |
| 1406 | `journey-map-j2-ev-propulsion-regen.svg` | J2: EV Architecture & Regenerative Loop | Peta rute 5-tahap: EV-RWD vs EV-DUAL-AWD → HV/Inverter/PMSM Inspection → Regen Flow → Field Weakening Sweep → `OverviewPage.tsx` (guided learning paths) & `LibraryPage.tsx` |
| 1407 | `journey-map-j3-cornering-friction-braking.svg` | J3: Cornering, Friction Circle & Braking | Peta rute 5-tahap: Library Mod 08–10 → 2-DOF Understeer Check → Friction Circle Saturation → Wet ABS Braking → `OverviewPage.tsx` (guided learning paths) & `LibraryPage.tsx` |

### 36C. 8 Offline University Classroom Projector Slides (`public/assets/education/slides/...`, `1920×1080` High-Contrast SVG)

| # | Nama File Target | Topik Kuliah Proyektor (`16:9` Offline-Ready) | Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 1408 | `slide-01-kinera-course-intro.svg` | Kuliah 01: Pengantar Sistem Kendaraan, Sumbu ISO 8855 & Satuan SI | Paket materi dosen `LibraryPage.tsx` (unduh slide offline) & presentasi kelas |
| 1409 | `slide-02-ice-thermodynamics-torque.svg` | Kuliah 02: Mesin Pembakaran Dalam 2.0L I4, Kurva Torsi WOT & Daya $P=T\omega$ | Paket materi dosen `LibraryPage.tsx` (unduh slide offline) & presentasi kelas |
| 1410 | `slide-03-transmissions-gear-ratios.svg` | Kuliah 03: Transmisi 6MT vs Reduksi Tunggal EV & Gaya Traktif Roda | Paket materi dosen `LibraryPage.tsx` (unduh slide offline) & presentasi kelas |
| 1411 | `slide-04-drivetrain-differentials-4wd.svg` | Kuliah 04: Topologi FWD/RWD/AWD/4WD, Split-μ Open/LSD/Locked & Risiko Wind-Up | Paket materi dosen `LibraryPage.tsx` (unduh slide offline) & presentasi kelas |
| 1412 | `slide-05-ev-battery-inverter-pmsm.svg` | Kuliah 05: Paket Baterai 400V Thevenin, Inverter 3Φ, PMSM Field Weakening & Regen | Paket materi dosen `LibraryPage.tsx` (unduh slide offline) & presentasi kelas |
| 1413 | `slide-06-longitudinal-weight-transfer.svg` | Kuliah 06: Dinamika Longitudinal, Tahanan Aero/Gelinding, Tanjakan & Transfer Beban | Paket materi dosen `LibraryPage.tsx` (unduh slide offline) & presentasi kelas |
| 1414 | `slide-07-lateral-2dof-understeer.svg` | Kuliah 07: Model Sepeda 2-DOF, Sudut Slip, Gradien Understeer $K_{us}$ & Stabilitas | Paket materi dosen `LibraryPage.tsx` (unduh slide offline) & presentasi kelas |
| 1415 | `slide-08-friction-circle-braking-abs.svg` | Kuliah 08: Lingkaran Friksi Ban, Distribusi Rem, Pitch Transfer & Konseptual ABS | Paket materi dosen `LibraryPage.tsx` (unduh slide offline) & presentasi kelas |

---

## Kategori 37 — 28 Dataset Referensi SI, Tabel Lookup Fisika & Golden Validation Benchmarks (`.csv` / `.json`) (28 Aset)

**Status Saat Ini:** `crates/kinera-core/src/{powertrain/mod,dynamics/mod,topology,performance,comparison}.rs` dan `tests/validation_suite.rs` menyimpan seluruh parameter kurva fisika dan 24 benchmark validasi matematika di dalam kode sumber Rust. Menyediakan tabel lookup `.csv` & `.json` siap-unduh di `public/assets/datasets/` langsung membuka fitur *exportable lab CSVs* (`MAINTENANCE_AND_FUTURE_EXPANSION.md` V1.1), verifikasi mandiri mahasiswa di Excel/Python/MATLAB, serta inspeksi grafik offline.

| # | Nama File Target (`public/assets/datasets/...`) | Format | Isi Dataset Referensi & Lokasi Pemasangan |
| :-: | :--- | :---: | :--- |
| 1416 | `ice-i4-2000cc-wot-torque-curve.csv` | `CSV` | Tabel WOT & kurva friksi mesin 2.0L I4 (`800–6.800 RPM`, step 200 RPM: `T_wot`, `T_fric`, `P_kW`, `omega_rad_s`) → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |
| 1417 | `ev-pmsm-150kw-envelope-curve.csv` | `CSV` | Kurva selubung motor PMSM `150 kW / 310 N·m` (`0–14.000 RPM`: zona torsi konstan vs *field weakening*) → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |
| 1418 | `ev-pmsm-110kw-front-envelope.csv` | `CSV` | Kurva selubung motor depan EV-DUAL-AWD `110 kW / 210 N·m` (`0–14.000 RPM`) → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |
| 1419 | `ev-pmsm-150kw-efficiency-grid-2d.json` | `JSON` | Matriks efisiensi 2D `(RPM × Torque → η)` untuk kontur peta efisiensi motor listrik 150 kW → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |
| 1420 | `ev-battery-400v-ocv-soc-curve.csv` | `CSV` | Tabel tegangan sirkuit terbuka baterai 400V (`SOC 0%–100%`, `V_oc`, `R_int`, `V_term @ 150 kW`) → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |
| 1421 | `gear-ratios-6mt-vs-ev-speed-table.csv` | `CSV` | Tabel kecepatan kendaraan (m/s & km/h) vs RPM untuk gigi 1–6 ICE-FWD/RWD/4WD (`4L`) dan 1-speed EV → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |
| 1422 | `seven-configs-si-master-specs.csv` | `CSV` | Tabel komparatif lengkap seluruh 7 konfigurasi kendaraan dalam satuan SI murni (`m, L, a, b, h, Cd, A, Crr, r_eff`) → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |
| 1423 | `seven-configs-si-master-specs.json` | `JSON` | Versi terstruktur JSON dari seluruh spesifikasi 7 konfigurasi + metadata baseline (`configs.ts` mirror) → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |
| 1424 | `matched-baseline-reference-spec.json` | `JSON` | Parameter standar *Controlled Matched Baseline* (`m=1400 kg`, `CdA`, `Crr`, `r_eff`, `μ`) untuk uji perbandingan adil → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |
| 1425 | `road-surfaces-friction-params.csv` | `CSV` | Tabel 5 permukaan jalan kanonik (`Dry Asphalt 0.90`, `Wet 0.55`, `Gravel 0.45`, `Snow 0.30`, `Ice 0.15`) + $C_{rr}$ → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |
| 1426 | `differential-split-mu-torque-table.csv` | `CSV` | Tabel keluaran torsi roda kiri/kanan pada kondisi split-μ (`0.15 vs 0.90`) untuk Open, LSD (`TBR=2.5`), & Locked → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |
| 1427 | `tractive-force-vs-speed-7configs.csv` | `CSV` | Tabel gaya traktif roda maksimum $F_{\text{tractive}}(v)$ (`0–60 m/s`) untuk seluruh 7 konfigurasi → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |
| 1428 | `aerodynamic-rolling-resist-table.csv` | `CSV` | Tabel gaya hambat aerodinamika $F_{\text{aero}}(v)$ & gelinding $F_{\text{roll}}$ (`0–220 km/h`, daya parasitik kW) → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |
| 1429 | `grade-climb-force-balance-table.csv` | `CSV` | Tabel komponen gravitasi $mg\sin\theta$ & beban normal $mg\cos\theta$ pada kemiringan `0%` hingga `30%` → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |
| 1430 | `longitudinal-weight-transfer-table.csv` | `CSV` | Tabel pergeseran beban normal $\Delta F_z$ vs akselerasi longitudinal (`-10` s/d `+8 m/s²`) untuk Unibody vs Ladder SUV → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |
| 1431 | `bicycle-2dof-understeer-sweep.csv` | `CSV` | Tabel gradien $K_{us}$, rasio yaw gain $r/\delta$, & kecepatan karakteristik/kritis untuk variasi CG `a/L = 0.40..0.60` → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |
| 1432 | `friction-circle-combined-budget.csv` | `CSV` | Tabel sisa kapasitas traksi longitudinal $F_{x,\max}$ pada pemanfaatan lateral `0%..100%` ($\mu = 0.90, 0.55, 0.30$) → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |
| 1433 | `braking-distance-abs-comparison.csv` | `CSV` | Tabel jarak henti (`50, 80, 100, 130 km/h`) di aspal kering/basah/salju/es: optimal bias + ABS vs lock-up → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |
| 1434 | `ev-regen-energy-recovery-table.csv` | `CSV` | Tabel energi kinetik yang pulih (kJ & Wh) saat pengereman dari `100→0 km/h` pada batas daya regen `30–100 kW` → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |
| 1435 | `golden-24-math-benchmarks.json` | `JSON` | Dataset referensi 24 kasus uji verifikasi analitis (`crates/kinera-core/tests/validation_suite.rs`) + toleransi relatif → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |
| 1436 | `golden-19-edge-cases-expected.json` | `JSON` | Dataset 19 kasus batas ekstrem (zero velocity, wheel lift, redline fuel cut, SOC=0%, 4WD windup) & kode `WARN_*`/`ERR_*` → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |
| 1437 | `canonical-76-components-index.csv` | `CSV` | Indeks CSV datar seluruh 76 komponen kanonik: ID, nama, kategori, file 3D, dan konfigurasi yang kompatibel → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |
| 1438 | `canonical-76-relations-graph.json` | `JSON` | Graf topologi JSON berarah (*nodes + edges*) seluruh relasi *upstream/downstream* 76 komponen (`components.ts`) → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |
| 1439 | `canonical-29-equations-index.json` | `JSON` | Indeks JSON seluruh 29 persamaan kanonik `eq.*` beserta string LaTeX, simbol variabel, unit SI, & `modelClass` → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |
| 1440 | `canonical-135-id-registry-export.json` | `JSON` | Ekspor lengkap 135 Canonical ID KINERA (configs, components, equations, animations, insights, modules) untuk audit → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |
| 1441 | `unit-conversion-si-factors.json` | `JSON` | Tabel faktor konversi eksak SI ↔ tampilan (`m/s ↔ km/h`, `W ↔ kW/hp`, `rad/s ↔ RPM`, `N·m ↔ lb-ft`, `J ↔ kWh`) → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |
| 1442 | `library-10-modules-curriculum-map.json` | `JSON` | Peta kurikulum JSON menghubungkan 10 modul Library ↔ 37 Insights ↔ 29 Equations ↔ 76 Components ↔ 8 References → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |
| 1443 | `lab-experiment-worksheet-template.csv` | `CSV` | Templat lembar pencatatan data kosong standar SI untuk laporan praktikum mahasiswa di Excel/Python/MATLAB → `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, & `LibraryPage.tsx` (unduh data lab) |

---

## Kategori 38 — UI Micro-Interactions: Skeleton Loaders (6), CAD Cursors (8), Control Micro-Icons (12), Toast Badges (4) & Device Mockups (6) (36 Aset)

**Status Saat Ini:** `AppShell.tsx#L32-L33`, `KineraViewport.tsx`, `PowertrainJourneyPage.tsx`, dan seluruh 6 halaman utama saat ini menggunakan kursor browser standar, transisi tanpa *loading skeleton* saat WASM/GLB dimuat, ikon kontrol teks polos, serta belum memiliki frame mockup responsif untuk dokumentasi/PWA store.

### 38A. 6 Page Loading Skeleton SVGs (`public/assets/ui/skeletons/...`)

| # | Nama File Target | Resolusi | Halaman Target Pemasangan |
| :-: | :--- | :---: | :--- |
| 1444 | `skeleton-page-overview.svg` | `480×270` SVG | Placeholder wireframe *shimmer-ready* tata letak `OverviewPage.tsx` (3D hero + 7 config cards) |
| 1445 | `skeleton-page-anatomy.svg` | `480×270` SVG | Placeholder tata letak `VehicleAnatomyPage.tsx` (tree kiri + 3D viewport + inspector kanan) |
| 1446 | `skeleton-page-journey.svg` | `480×270` SVG | Placeholder tata letak `PowertrainJourneyPage.tsx` (viewport + timeline scrubber + stage bar) |
| 1447 | `skeleton-page-simulator.svg` | `480×270` SVG | Placeholder tata letak `SimulatorPage.tsx` (slider panel kiri + dual telemetry chart kanan) |
| 1448 | `skeleton-page-insights.svg` | `480×270` SVG | Placeholder tata letak `InsightsPage.tsx` (filter domain + grid kartu 37 insight) |
| 1449 | `skeleton-page-library.svg` | `480×270` SVG | Placeholder tata letak `LibraryPage.tsx` (daftar 10 modul + artikel 9-bagian) |

### 38B. 8 Custom Precision CAD 3D Cursors (`public/assets/ui/cursors/...`, `32×32` SVG)

| # | Nama File Target | Fungsi Interaksi 3D & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 1450 | `cursor-cad-orbit.svg` | Kursor orbit 3D presisi (busur rotasi cyan tipis) saat *drag* kamera di `KineraViewport.tsx` |
| 1451 | `cursor-cad-pan.svg` | Kursor geser 4-arah presisi saat *right-click / Shift+drag* di `KineraViewport.tsx` |
| 1452 | `cursor-cad-zoom-in.svg` | Kursor pembesar `+` CAD saat zoom menuju sub-komponen di `VehicleAnatomyPage.tsx` |
| 1453 | `cursor-cad-zoom-out.svg` | Kursor perkecil `−` CAD saat keluar kembali ke tampilan penuh kendaraan |
| 1454 | `cursor-cad-raycast-pick.svg` | Kursor bidik *crosshair* presisi saat melayang di atas mesh 3D yang bisa diklik |
| 1455 | `cursor-cad-section-slice.svg` | Kursor bidang potong laser (`X/Y/Z`) saat menyeret *Section Cut* di `VehicleAnatomyPage.tsx` |
| 1456 | `cursor-cad-measure-caliper.svg` | Kursor kaliper ukur jarak metrik SI (V1.1 measurement tool di `KineraViewport.tsx`) |
| 1457 | `cursor-cad-isolate-solo.svg` | Kursor fokus target melingkar saat mengaktifkan mode isolasi `Solo / Ghost` |

### 38C. 12 Header, Playback, Unit & Control Micro-Icons (`public/assets/ui/icons/controls/...`, `24×24` SVG)

| # | Nama File Target | Fungsi UI & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 1458 | `ctrl-unit-si-strict.svg` | Ikon tombol mode satuan `SI Strict` (`m/s · W · rad/s`) di `AppShell.tsx` |
| 1459 | `ctrl-unit-display-metric.svg` | Ikon tombol mode tampilan ramah pembaca (`km/h · kW · RPM`) di `AppShell.tsx` |
| 1460 | `ctrl-status-online-ready.svg` | Ikon indikator koneksi `Online · PWA Cached` (emerald) di `AppShell.tsx#L32` |
| 1461 | `ctrl-status-offline-active.svg` | Ikon indikator `Offline Mode Active` (cyan) di `AppShell.tsx#L32` |
| 1462 | `ctrl-sw-update-available.svg` | Ikon pembaruan Service Worker (`Update Ready`) di `AppShell.tsx#L33` |
| 1463 | `ctrl-playback-play.svg` | Ikon tombol *Play* animasi perjalanan energi di `PowertrainJourneyPage.tsx#L1` |
| 1464 | `ctrl-playback-pause.svg` | Ikon tombol *Pause* animasi di `PowertrainJourneyPage.tsx` |
| 1465 | `ctrl-playback-step-back.svg` | Ikon mundur satu tahap (*Previous Stage*) di `PowertrainJourneyPage.tsx` |
| 1466 | `ctrl-playback-step-forward.svg` | Ikon maju satu tahap (*Next Stage*) di `PowertrainJourneyPage.tsx` |
| 1467 | `ctrl-sim-reset-defaults.svg` | Ikon atur ulang parameter ke nilai *baseline* di `PowertrainSimTab.tsx` & `DynamicsSimTab.tsx` |
| 1468 | `ctrl-export-csv-data.svg` | Ikon ekspor tabel telemetri ke berkas `.csv` di `SimulatorPage.tsx` |
| 1469 | `ctrl-audio-mute-toggle.svg` | Ikon sakelar akustik lab (*Muted by Default* ↔ *Audio On*) di `AppShell.tsx` & `PowertrainJourneyPage.tsx` |

### 38D. 4 Toast & Notification Status Badges (`public/assets/ui/toasts/...`, `320×64` SVG)

| # | Nama File Target | Peran & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 1470 | `toast-pwa-offline-cached.svg` | Badge notifikasi `100% Offline Ready — WASM & Assets Cached` di `AppShell.tsx` |
| 1471 | `toast-sw-new-version.svg` | Badge notifikasi `Versi Baru KINERA Tersedia — Muat Ulang` di `AppShell.tsx#L33` |
| 1472 | `toast-scenario-loaded.svg` | Badge konfirmasi `Preset Skenario Dimuat & Tervalidasi` di `SimulatorPage.tsx` |
| 1473 | `toast-export-ready.svg` | Badge konfirmasi `Data CSV / Kartu Spesifikasi Siap Diunduh` di `SimulatorPage.tsx` & `LibraryPage.tsx` |

### 38E. 6 Responsive Device Showcase Mockups (`public/assets/ui/mockups/...`, `960×540` SVG)

| # | Nama File Target | Isi Mockup & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 1474 | `mockup-desktop-1440-anatomy.svg` | Frame monitor desktop `1440×900` menampilkan antarmuka 3-kolom *Vehicle Anatomy* → `README.md`, PWA listing, & `docs/08-3d-and-visualization/` |
| 1475 | `mockup-desktop-1440-simulator.svg` | Frame monitor desktop `1440×900` menampilkan *Physics Simulator* & *EngineeringChart* → `README.md`, PWA listing, & `docs/08-3d-and-visualization/` |
| 1476 | `mockup-laptop-1280-journey.svg` | Frame laptop `1280×800` menampilkan *Powertrain Journey* EV Dual-AWD Regen → `README.md`, PWA listing, & `docs/08-3d-and-visualization/` |
| 1477 | `mockup-tablet-1024-comparison.svg` | Frame tablet lanskap `1024×768` menampilkan *7-Config Controlled Comparison* → `README.md`, PWA listing, & `docs/08-3d-and-visualization/` |
| 1478 | `mockup-mobile-390-library.svg` | Frame ponsel `390×844` menampilkan *Technical Library* & persamaan KaTeX → `README.md`, PWA listing, & `docs/08-3d-and-visualization/` |
| 1479 | `mockup-projector-1080-classroom.svg` | Frame proyektor ruang kuliah `1920×1080` menampilkan mode presentasi kontras tinggi → `README.md`, PWA listing, & `docs/08-3d-and-visualization/` |

---

## Kategori 39 — Extended 3D Lighting HDRIs (4), PBR Material Packs (8), 3D LUT `.cube` (6) & Procedural Mask Maps (6) (24 Aset)

**Status Saat Ini:** Wave 1 Kategori 7 (`#182`–`#219`) membangun 4 HDRI studio dasar dan 22 paket material PBR inti. Untuk mendukung tema presentasi ruang kuliah terang, pameran EV malam hari, material performa tinggi V1.2–V2.0 (karbon, titanium, kuningan synchro, kaca kabin), serta *post-processing color grading* standar `.cube` di `KineraViewport.tsx`, berikut 24 paket aset visual 3D lanjutan tanpa satu pun tabrakan nama.

### 39A. 4 Extended Studio HDRI Environment Maps (`public/assets/env/...`)

| # | Nama File Target | Format & Resolusi | Deskripsi Pencahayaan & Lokasi Pemasangan |
| :-: | :--- | :---: | :--- |
| 1480 | `studio-daylight-windtunnel-1k.hdr` | Radiance `.hdr` (`1024×512` 32-bit) | Pencahayaan terowongan angin (*wind tunnel*) terang dingin `6000K` ideal untuk proyektor ruang kelas terang → `KineraViewport.tsx` (theme/lighting switcher) |
| 1481 | `studio-ev-night-showcase-1k.hdr` | Radiance `.hdr` (`1024×512` 32-bit) | Pencahayaan pameran gelap kontras dramatis dengan *rim light* cyan-emerald untuk mode presentasi EV → `KineraViewport.tsx` (theme/lighting switcher) |
| 1482 | `studio-blueprint-neutral-1k.hdr` | Radiance `.hdr` (`1024×512` 32-bit) | Pencahayaan kubah difus super-rata tanpa bayangan keras untuk tampilan ortografik teknis / cetak → `KineraViewport.tsx` (theme/lighting switcher) |
| 1483 | `studio-xray-minimal-256.hdr` | Radiance `.hdr` (`256×128` 32-bit) | HDRI ultra-ringan khusus mode *X-Ray / Low-Tier Mobile* menjaga refleksi logam halus di bawah 90 KB → `KineraViewport.tsx` (theme/lighting switcher) |

### 39B. 8 Additional Automotive PBR Material Texture Packs (`public/assets/textures/pbr/<pack>/{albedo,normal,orm}.webp`, `1024×1024` — 24 Maps)

| # | Folder Paket Material Target | Kanal Peta | Aplikasi Material & Lokasi Pemasangan |
| :-: | :--- | :---: | :--- |
| 1484 | `pbr/carbon-fiber-twill-weave/` | `albedo`, `normal`, `orm` (WebP) | Anyaman serat karbon 2×2 twill berpelapis *clearcoat* untuk panel aero, driveshaft performa, & trim EV → `apps/web/src/scene3d/materials.ts` |
| 1485 | `pbr/brushed-titanium-exhaust/` | `albedo`, `normal`, `orm` (WebP) | Titanium disikat halus dengan kilau hangat keunguan untuk header knalpot performa & pengikat ringan → `apps/web/src/scene3d/materials.ts` |
| 1486 | `pbr/anodized-blue-billet/` | `albedo`, `normal`, `orm` (WebP) | Aluminium billet CNC anodized biru untuk komponen suspensi adjustable, fitting hidrolik, & rotor EV → `apps/web/src/scene3d/materials.ts` |
| 1487 | `pbr/matte-polypropylene-trim/` | `albedo`, `normal`, `orm` (WebP) | Polimer polipropilena bertekstur halus matte untuk rumah airbox intake, liner fender, & penutup mesin → `apps/web/src/scene3d/materials.ts` |
| 1488 | `pbr/ceramic-insulator-alumina/` | `albedo`, `normal`, `orm` (WebP) | Keramik alumina putih mengilap untuk isolator busi, substrat modul daya SiC, & kontaktor HV → `apps/web/src/scene3d/materials.ts` |
| 1489 | `pbr/brass-synchromesh-alloy/` | `albedo`, `normal`, `orm` (WebP) | Paduan kuningan-perunggu mesin bubut untuk cincin *synchromesh blocker* & bushing bantalan luncur → `apps/web/src/scene3d/materials.ts` |
| 1490 | `pbr/tinted-cabin-glass-coat/` | `albedo`, `normal`, `orm` (WebP) | Kaca kabin laminasi gelap semi-transparan ber-IOR 1.52 untuk kaca depan/jendela bodi kendaraan → `apps/web/src/scene3d/materials.ts` |
| 1491 | `pbr/powdercoat-chassis-satin/` | `albedo`, `normal`, `orm` (WebP) | Cat *powdercoat* hitam-grafit satin tahan gores untuk rangka *ladder frame*, lengan suspensi, & subframe → `apps/web/src/scene3d/materials.ts` |

### 39C. 6 Standard 3D Color-Grading LUTs (`public/assets/textures/luts/...`, `33×33×33` Adobe `.cube`)

| # | Nama File Target | Format | Efek Grading & Lokasi Pemasangan |
| :-: | :--- | :---: | :--- |
| 1492 | `lut3d-lab-neutral-rec709.cube` | `.cube` (`33³`) | Standar netral Rec.709 untuk akurasi warna material teknik laboratorium default → `KineraViewport.tsx` (post-processing `LUTCubeLoader`) |
| 1493 | `lut3d-cinema-high-contrast.cube` | `.cube` (`33³`) | Grading kontras tinggi *S-curve* dengan sorotan bayangan biru-grafit untuk mode Showcase → `KineraViewport.tsx` (post-processing `LUTCubeLoader`) |
| 1494 | `lut3d-blueprint-cyan-draft.cube` | `.cube` (`33³`) | Grading monokromatik cyan-indigo menyerupai cetak biru CAD untuk mode *Blueprint Inspection* → `KineraViewport.tsx` (post-processing `LUTCubeLoader`) |
| 1495 | `lut3d-thermal-inspection-flir.cube` | `.cube` (`33³`) | Pemetaan *false-color* termal (ungu→merah→kuning→putih) untuk audit panas rem & powertrain → `KineraViewport.tsx` (post-processing `LUTCubeLoader`) |
| 1496 | `lut3d-daylight-print-clean.cube` | `.cube` (`33³`) | Kurva gamma terang berlatar putih bersih untuk tangkapan layar bahan ajar / dokumen PDF → `KineraViewport.tsx` (post-processing `LUTCubeLoader`) |
| 1497 | `lut3d-colorblind-okabe-safe.cube` | `.cube` (`33³`) | Transformasi matriks warna aman buta warna (*Deuteranopia/Protanopia*) selaras palet Okabe-Ito → `KineraViewport.tsx` (post-processing `LUTCubeLoader`) |

### 39D. 6 Procedural Noise & Shader Detail Mask Maps (`public/assets/textures/masks/...`, `512×512` PNG)

| # | Nama File Target | Resolusi | Peran Shader & Lokasi Pemasangan |
| :-: | :--- | :---: | :--- |
| 1498 | `mask-brushed-radial-anisotropy.png` | `512×512` PNG | Masker arah anistropi radial 360° untuk kilau cakram rem, flywheel, & permukaan bubut CNC → `materials.ts` & custom GLSL shaders Wave 2 (`assets/shaders/`) |
| 1499 | `mask-cast-metal-micrograin.png` | `512×512` PNG | Noise mikro pasir cor tileable untuk detail blok mesin aluminium & rumah diferensial besi cor → `materials.ts` & custom GLSL shaders Wave 2 (`assets/shaders/`) |
| 1500 | `mask-wet-asphalt-puddle-rough.png` | `512×512` PNG | Masker genangan air bervariasi roughness (0.08–0.75) untuk permukaan `Wet Asphalt (μ=0.55)` → `materials.ts` & custom GLSL shaders Wave 2 (`assets/shaders/`) |
| 1501 | `mask-packed-snow-sparkle.png` | `512×512` PNG | Masker kilau kristal es mikro untuk permukaan `Packed Snow (μ=0.30)` & `Ice (μ=0.15)` → `materials.ts` & custom GLSL shaders Wave 2 (`assets/shaders/`) |
| 1502 | `mask-tire-microsipe-detail.png` | `512×512` PNG | Masker celah *micro-sipe* halus telapak ban untuk detail makro *contact patch* → `materials.ts` & custom GLSL shaders Wave 2 (`assets/shaders/`) |
| 1503 | `mask-exhaust-thermal-gradient.png` | `512×512` PNG | Gradien panas melengkung biru-ungu-emas untuk pewarnaan oksidasi manifold knalpot stainless/titanium → `materials.ts` & custom GLSL shaders Wave 2 (`assets/shaders/`) |

---

## Kategori 40 — Extended Acoustics: Component Foley Loops (8), Spatial Impulse Responses (6) & Universal MP3 Mirrors Wave 2 (20) (34 Aset)

**Status Saat Ini:** Wave 2 Kategori 27A membuat mirror `.mp3` Safari/iOS untuk 20 audio Wave 1, tetapi 20 audio baru Wave 2 (`audio/dynamics/` 12 file + `audio/ui-ext/` 8 file) baru tersedia dalam format `.ogg` Opus. Selain itu, mode isolasi komponen di `VehicleAnatomyPage.tsx` dan ruang akustik WebAudio `ConvolverNode` belum memiliki foley makro-komponen dan *impulse responses* (`.wav`). Seluruh audio tetap **opsional & muted by default**.

### 40A. 8 Component Macro-Inspection Foley Loops (`public/assets/audio/foley/...`, `.ogg` Opus 48 kHz)

| # | Nama File Target | Deskripsi Akustik & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 1504 | `foley-valvetrain-cam-tick.ogg` | Detak mekanis ritmis presisi tinggi cam lobe & katup poppet saat mengisolasi `ice.engine.valvetrain` → `ComponentInspectorPanel.tsx` (mode Solo Isolation) |
| 1505 | `foley-fuel-injector-solenoid.ogg` | Klik cepat frekuensi tinggi rel injektor solenoid saat menginspeksi `ice.fuel.delivery-system` → `ComponentInspectorPanel.tsx` (mode Solo Isolation) |
| 1506 | `foley-cooling-fan-radiator-hum.ogg` | Deru aliran udara kipas radiator lembut saat menyorot `ice.cooling.radiator-loop` → `ComponentInspectorPanel.tsx` (mode Solo Isolation) |
| 1507 | `foley-inverter-pwm-carrier-soft.ogg` | Nada harmonik halus *PWM carrier* (diperhalus non-lelah) saat menginspeksi `ev.inverter.front/rear` → `ComponentInspectorPanel.tsx` (mode Solo Isolation) |
| 1508 | `foley-ev-coolant-pump-whir.ogg` | Desis pompa sirkulasi glikol elektrik saat menginspeksi `ev.thermal.battery-motor-loop` → `ComponentInspectorPanel.tsx` (mode Solo Isolation) |
| 1509 | `foley-ev-avas-pedestrian-tone.ogg` | Nada peringatan pejalan kaki EV sintetis standar (*AVAS* 0–30 km/h) pada `PowertrainJourneyPage.tsx` → `ComponentInspectorPanel.tsx` (mode Solo Isolation) |
| 1510 | `foley-eps-steering-servo-whir.ogg` | Suara servo motor *Electric Power Steering* halus saat memutar slider sudut kemudi $\delta$ → `ComponentInspectorPanel.tsx` (mode Solo Isolation) |
| 1511 | `foley-brake-vacuum-booster-hiss.ogg` | Desis diafragma vakum booster rem lembut saat menekan pedal rem pada inspeksi `vehicle.braking.pedal-booster` → `ComponentInspectorPanel.tsx` (mode Solo Isolation) |

### 40B. 6 Spatial WebAudio `ConvolverNode` Impulse Responses (`public/assets/audio/impulse-responses/...`, 16-bit Stereo `.wav`)

| # | Nama File Target | Karakteristik Akustik Ruang & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 1512 | `ir-engineering-lab-bay.wav` | Gema pendek steril ruang laboratorium teknik otomotif (RT60 = `0.45 s`) → WebAudio `ConvolverNode` (mengikuti preset kamera & permukaan jalan di `KineraViewport.tsx`) |
| 1513 | `ir-chassis-dyno-cell.wav` | Ruang sel dinamometer berdinding peredam akustik rapat (RT60 = `0.25 s`, bass padat) → WebAudio `ConvolverNode` (mengikuti preset kamera & permukaan jalan di `KineraViewport.tsx`) |
| 1514 | `ir-open-asphalt-proving-ground.wav` | Pantulan lantai tunggal lapangan uji terbuka (RT60 = `0.18 s`, sangat natural) → WebAudio `ConvolverNode` (mengikuti preset kamera & permukaan jalan di `KineraViewport.tsx`) |
| 1515 | `ir-wet-track-high-reflection.wav` | Pantulan permukaan aspal basah dengan penekanan frekuensi tinggi (RT60 = `0.32 s`) → WebAudio `ConvolverNode` (mengikuti preset kamera & permukaan jalan di `KineraViewport.tsx`) |
| 1516 | `ir-snow-field-damped.wav` | Medan bersalju sangat teredam menyerap frekuensi menengah-tinggi (RT60 = `0.12 s`) → WebAudio `ConvolverNode` (mengikuti preset kamera & permukaan jalan di `KineraViewport.tsx`) |
| 1517 | `ir-underbody-inspection-pit.wav` | Ruang pit inspeksi kolong beton beresonansi rendah (RT60 = `0.60 s`) untuk preset `underbody-drivetrain` → WebAudio `ConvolverNode` (mengikuti preset kamera & permukaan jalan di `KineraViewport.tsx`) |

### 40C. 20 Universal Safari/iOS MP3 Mirrors untuk Audio Dinamika & UI-Ext Wave 2 (`public/assets/audio/fallback-mp3/{dynamics,ui-ext}/...`, 128 kbps MP3)

| # | Nama File Target | Sumber Opus Wave 2 | Peran Kompatibilitas |
| :-: | :--- | :--- | :--- |
| 1518 | `dynamics/aero-wind-100kmh.mp3` | `audio/dynamics/aero-wind-100kmh.ogg` | Fallback universal Safari/iOS untuk `DynamicsSimTab.tsx` |
| 1519 | `dynamics/aero-wind-180kmh.mp3` | `audio/dynamics/aero-wind-180kmh.ogg` | Fallback universal Safari/iOS untuk `DynamicsSimTab.tsx` |
| 1520 | `dynamics/brake-pad-bite-dry.mp3` | `audio/dynamics/brake-pad-bite-dry.ogg` | Fallback universal Safari/iOS untuk `DynamicsSimTab.tsx` |
| 1521 | `dynamics/brake-rotor-high-temp-hum.mp3` | `audio/dynamics/brake-rotor-high-temp-hum.ogg` | Fallback universal Safari/iOS untuk `DynamicsSimTab.tsx` |
| 1522 | `dynamics/diff-4wd-windup-groan.mp3` | `audio/dynamics/diff-4wd-windup-groan.ogg` | Fallback universal Safari/iOS untuk `DynamicsSimTab.tsx` |
| 1523 | `dynamics/ev-dual-motor-torque-vector-hum.mp3` | `audio/dynamics/ev-dual-motor-torque-vector-hum.ogg` | Fallback universal Safari/iOS untuk `DynamicsSimTab.tsx` |
| 1524 | `dynamics/road-roll-dry-asphalt.mp3` | `audio/dynamics/road-roll-dry-asphalt.ogg` | Fallback universal Safari/iOS untuk `DynamicsSimTab.tsx` |
| 1525 | `dynamics/road-roll-gravel-crunch.mp3` | `audio/dynamics/road-roll-gravel-crunch.ogg` | Fallback universal Safari/iOS untuk `DynamicsSimTab.tsx` |
| 1526 | `dynamics/road-roll-ice-glide.mp3` | `audio/dynamics/road-roll-ice-glide.ogg` | Fallback universal Safari/iOS untuk `DynamicsSimTab.tsx` |
| 1527 | `dynamics/road-roll-packed-snow.mp3` | `audio/dynamics/road-roll-packed-snow.ogg` | Fallback universal Safari/iOS untuk `DynamicsSimTab.tsx` |
| 1528 | `dynamics/road-roll-wet-spray.mp3` | `audio/dynamics/road-roll-wet-spray.ogg` | Fallback universal Safari/iOS untuk `DynamicsSimTab.tsx` |
| 1529 | `dynamics/suspension-bump-compression.mp3` | `audio/dynamics/suspension-bump-compression.ogg` | Fallback universal Safari/iOS untuk `DynamicsSimTab.tsx` |
| 1530 | `ui-ext/ui-error-validation-buzz.mp3` | `audio/ui-ext/ui-error-validation-buzz.ogg` | Fallback universal Safari/iOS untuk interaksi UI lab lanjutan |
| 1531 | `ui-ext/ui-export-complete-chime.mp3` | `audio/ui-ext/ui-export-complete-chime.ogg` | Fallback universal Safari/iOS untuk interaksi UI lab lanjutan |
| 1532 | `ui-ext/ui-isolate-focus-in.mp3` | `audio/ui-ext/ui-isolate-focus-in.ogg` | Fallback universal Safari/iOS untuk interaksi UI lab lanjutan |
| 1533 | `ui-ext/ui-isolate-focus-out.mp3` | `audio/ui-ext/ui-isolate-focus-out.ogg` | Fallback universal Safari/iOS untuk interaksi UI lab lanjutan |
| 1534 | `ui-ext/ui-preset-load-chime.mp3` | `audio/ui-ext/ui-preset-load-chime.ogg` | Fallback universal Safari/iOS untuk interaksi UI lab lanjutan |
| 1535 | `ui-ext/ui-quiz-correct-chime.mp3` | `audio/ui-ext/ui-quiz-correct-chime.ogg` | Fallback universal Safari/iOS untuk interaksi UI lab lanjutan |
| 1536 | `ui-ext/ui-slider-detent-tick.mp3` | `audio/ui-ext/ui-slider-detent-tick.ogg` | Fallback universal Safari/iOS untuk interaksi UI lab lanjutan |
| 1537 | `ui-ext/ui-tab-switch-soft.mp3` | `audio/ui-ext/ui-tab-switch-soft.ogg` | Fallback universal Safari/iOS untuk interaksi UI lab lanjutan |

---

## Kategori 41 — V1.2–V2.0 Deep Expansion Pack: 12 Next-Gen 3D GLBs, 12 Non-Linear V2.0 Diagrams & 12 University Lab Sheets (36 Aset)

**Status Saat Ini:** Wave 1 Kategori 14B (`#502`–`#513`) baru memuat 12 aset pengantar roadmap (eCVT, Tri-Motor, Pacejka dasar, Roll-DOF, ESC overlay, thermal derating, & 4 quiz badges). Kategori 41 ini menyediakan paket ekspansi teknik mendalam V1.2–V2.0 tanpa satu pun tumpang tindih: **12 komponen 3D generasi berikutnya**, **12 diagram rekayasa non-linear V2.0**, dan **12 lembar tugas praktikum universitas A4 siap cetak**.

### 41A. 12 Next-Gen Automotive 3D Component Cutaways (`public/assets/roadmap/v2-models/...`, `.glb` Draco)

| # | Nama File Target | Target Rilis | Deskripsi Komponen 3D & Rencana Pemasangan |
| :-: | :--- | :---: | :--- |
| 1538 | `v2-model-800v-sic-dual-inverter.glb` | `V1.2` | Inverter traksi 800V berbasis Silicon Carbide (SiC) berpendingin dua sisi + busbar induktansi ultra-rendah → Ekspansi `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` |
| 1539 | `v2-model-solid-state-cell-pack.glb` | `V2.0` | Cutaway modul baterai *All-Solid-State* dengan elektrolit keramik padat & pelat penekan anoda litium-logam → Ekspansi `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` |
| 1540 | `v2-model-in-wheel-hub-motor.glb` | `V2.0` | Cutaway motor hub *axial-flux* terintegrasi langsung di dalam pelek roda bersama cakram rem → Ekspansi `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` |
| 1541 | `v2-model-active-aero-rear-wing.glb` | `V2.0` | Sayap belakang *Active Aero* lengkap dengan aktuator hidrolik DRS & mode *airbrake* pengereman → Ekspansi `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` |
| 1542 | `v2-model-brake-by-wire-emb.glb` | `V2.0` | Kaliper *Electro-Mechanical Brake-by-Wire* (EMB) kering tanpa minyak rem dengan motor sekrup bola → Ekspansi `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` |
| 1543 | `v2-model-active-air-spring-strut.glb` | `V2.0` | Strut suspensi udara *dual-chamber* adaptif + katup solenoid peredam kontinu (CDC) → Ekspansi `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` |
| 1544 | `v2-model-rear-wheel-steering.glb` | `V2.0` | Aktuator *Active Rear-Axle Steering* (`±10°`) dengan motor listrik paralel & tie-rod belakang → Ekspansi `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` |
| 1545 | `v2-model-hydrogen-fcev-stack.glb` | `V2.0` | Cutaway tumpukan *PEM Hydrogen Fuel-Cell Stack* memperlihatkan pelat bipolar & membran pertukaran proton → Ekspansi `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` |
| 1546 | `v2-model-vgt-turbocharger-cutaway.glb` | `V1.2` | Cutaway *Variable-Geometry Turbocharger* (VGT) menampilkan sudut bilah turbin bergerak + kompresor sentrifugal → Ekspansi `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` |
| 1547 | `v2-model-dual-clutch-dct-cutaway.glb` | `V1.2` | Cutaway transmisi *Wet Dual-Clutch* 7-percepatan dengan poros input konsentris (kopling K1 ganjil / K2 genap) → Ekspansi `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` |
| 1548 | `v2-model-torsional-crank-damper.glb` | `V1.2` | Cutaway *Dual-Mass Flywheel* & peredam getaran puntir (*harmonic damper*) dengan pegas busur panjang → Ekspansi `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` |
| 1549 | `v2-model-heat-pump-octovalve.glb` | `V1.2` | Manifold katup 8-arah (*Octovalve*) pompa kalor EV menyatukan loop termal kabin, baterai, & motor → Ekspansi `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` |

### 41B. 12 Non-Linear V2.0 Dynamics, Control & EV Thermal Technical Diagrams (`public/assets/roadmap/v2-diagrams/...`, `640×320` SVG)

| # | Nama File Target | Isi Diagram Teknis V2.0 & Rencana Pemasangan |
| :-: | :--- | :--- |
| 1550 | `v2-diag-longitudinal-slip-ratio.svg` | Kurva non-linear $F_x(\kappa)$ rasio slip longitudinal (`0–100%`) menyorot zona puncak optimal ABS (`10–18%`) → `LibraryPage.tsx`, `DynamicsSimTab.tsx`, & `InsightsPage.tsx` V2.0 |
| 1551 | `v2-diag-camber-thrust-contact.svg` | Gaya dorong camber negatif & distribusi tekanan asimetris *contact patch* saat suspensi terkompresi → `LibraryPage.tsx`, `DynamicsSimTab.tsx`, & `InsightsPage.tsx` V2.0 |
| 1552 | `v2-diag-tire-relaxation-length.svg` | Respons transien ban terhadap input kemudi mendadak: keterlambatan fase panjang relaksasi $\sigma_y$ → `LibraryPage.tsx`, `DynamicsSimTab.tsx`, & `InsightsPage.tsx` V2.0 |
| 1553 | `v2-diag-ackermann-vs-parallel-steer.svg` | Geometri kemudi Ackermann 100% vs paralel & selisih sudut ban dalam/luar pada kecepatan rendah vs tinggi → `LibraryPage.tsx`, `DynamicsSimTab.tsx`, & `InsightsPage.tsx` V2.0 |
| 1554 | `v2-diag-anti-dive-anti-squat-ic.svg` | Konstruksi geometri *Instant Center* suspensi menentukan persentase *anti-dive* pengereman & *anti-squat* → `LibraryPage.tsx`, `DynamicsSimTab.tsx`, & `InsightsPage.tsx` V2.0 |
| 1555 | `v2-diag-esc-yaw-rate-feedback.svg` | Diagram blok kendali umpan balik tertutup ESC: $\delta \rightarrow r_{\text{ref}}$ vs $r_{\text{actual}} \rightarrow \Delta M_z$ rem selektif → `LibraryPage.tsx`, `DynamicsSimTab.tsx`, & `InsightsPage.tsx` V2.0 |
| 1556 | `v2-diag-abs-wheel-decel-cycle.svg` | Siklus modulasi 3-fase katup hidrolik ABS (*Build → Hold → Dump*) terhadap kurva deselerasi sudut roda → `LibraryPage.tsx`, `DynamicsSimTab.tsx`, & `InsightsPage.tsx` V2.0 |
| 1557 | `v2-diag-fast-charge-cc-cv-800v.svg` | Kurva pengisian cepat DC 400V vs 800V (*CC–CV* `10%→80% SOC`), kurva daya kW, & rugi panas $I^2 R$ kabel → `LibraryPage.tsx`, `DynamicsSimTab.tsx`, & `InsightsPage.tsx` V2.0 |
| 1558 | `v2-diag-motor-loss-breakdown.svg` | Pecahan rugi-rugi motor traksi pada peta RPM: *Copper* $I^2 R$, *Iron Core Eddy/Hysteresis*, *PWM Switching*, & *Windage* → `LibraryPage.tsx`, `DynamicsSimTab.tsx`, & `InsightsPage.tsx` V2.0 |
| 1559 | `v2-diag-wltp-vs-steady-cycle.svg` | Profil kecepatan siklus uji WLTP Kelas 3 (Low/Med/High/Extra-High) membandingkan energi traksi vs pemulihan regen → `LibraryPage.tsx`, `DynamicsSimTab.tsx`, & `InsightsPage.tsx` V2.0 |
| 1560 | `v2-diag-dct-preselect-shift.svg` | Diagram waktu perpindahan gigi *seamless* transmisi DCT: tumpang tindih torsi kopling K1 (gigi 2) → K2 (gigi 3) → `LibraryPage.tsx`, `DynamicsSimTab.tsx`, & `InsightsPage.tsx` V2.0 |
| 1561 | `v2-diag-battery-thermal-runaway-barrier.svg` | Anatomi mitigasi propagasi termal antar-sel baterai: lapisan aerogel, katup *venting* gas, & *cold-plate* bawah → `LibraryPage.tsx`, `DynamicsSimTab.tsx`, & `InsightsPage.tsx` V2.0 |

### 41C. 12 Printable University Lab Assignment & Grading Rubric Sheets (`public/assets/education/lab-sheets/...`, A4 `794×1123` SVG)

| # | Nama File Target | Modul Praktikum Universitas (Siap Cetak A4) & Pemasangan |
| :-: | :--- | :--- |
| 1562 | `lab-sheet-01-si-power-audit.svg` | Praktikum 01: Audit Satuan SI, Konversi RPM→rad/s, & Verifikasi $P = T\omega$ → `LibraryPage.tsx` (paket tugas mahasiswa) & `docs/01-product-specification/` |
| 1563 | `lab-sheet-02-ice-wot-shift-points.svg` | Praktikum 02: Pemetaan Kurva Torsi WOT 2.0L I4 & Penentuan Titik Shift Gigi Optimal → `LibraryPage.tsx` (paket tugas mahasiswa) & `docs/01-product-specification/` |
| 1564 | `lab-sheet-03-ev-vs-ice-tractive-envelope.svg` | Praktikum 03: Perbandingan Selubung Gaya Traktif 6MT vs Reduksi 1-Speed EV PMSM → `LibraryPage.tsx` (paket tugas mahasiswa) & `docs/01-product-specification/` |
| 1565 | `lab-sheet-04-split-mu-differential-bench.svg` | Praktikum 04: Pengujian Split-μ (`0.15/0.90`) Open vs LSD (`TBR=2.5`) vs Locked Axle → `LibraryPage.tsx` (paket tugas mahasiswa) & `docs/01-product-specification/` |
| 1566 | `lab-sheet-05-4wd-low-range-windup-audit.svg` | Praktikum 05: Multiplikasi Torsi Transfer Case `4L (2.48:1)` & Evaluasi Risiko *Driveline Wind-Up* → `LibraryPage.tsx` (paket tugas mahasiswa) & `docs/01-product-specification/` |
| 1567 | `lab-sheet-06-ev-thevenin-voltage-sag.svg` | Praktikum 06: Karakterisasi Model Thevenin Baterai 400V, Sag Tegangan, & Efisiensi Termal $I^2 R$ → `LibraryPage.tsx` (paket tugas mahasiswa) & `docs/01-product-specification/` |
| 1568 | `lab-sheet-07-pmsm-field-weakening-lab.svg` | Praktikum 07: Analisis Kecepatan Dasar Motor PMSM & Penurunan Torsi di Wilayah *Field Weakening* → `LibraryPage.tsx` (paket tugas mahasiswa) & `docs/01-product-specification/` |
| 1569 | `lab-sheet-08-longitudinal-grade-aero.svg` | Praktikum 08: Keseimbangan Gaya Longitudinal, Kecepatan Puncak Aero, & Kemampuan Tanjakan 15% → `LibraryPage.tsx` (paket tugas mahasiswa) & `docs/01-product-specification/` |
| 1570 | `lab-sheet-09-launch-weight-transfer-fwd-rwd.svg` | Praktikum 09: Transfer Beban Akselerasi FWD vs RWD pada *Matched Baseline* (`m = 1.400 kg`) → `LibraryPage.tsx` (paket tugas mahasiswa) & `docs/01-product-specification/` |
| 1571 | `lab-sheet-10-2dof-understeer-cg-sweep.svg` | Praktikum 10: Eksperimen Model Sepeda 2-DOF — Efek Pergeseran CG pada Gradien Understeer $K_{us}$ → `LibraryPage.tsx` (paket tugas mahasiswa) & `docs/01-product-specification/` |
| 1572 | `lab-sheet-11-friction-circle-corner-exit.svg` | Praktikum 11: Anggaran Lingkaran Friksi 4-Roda saat Akselerasi Keluar Tikungan di Aspal Kering & Basah → `LibraryPage.tsx` (paket tugas mahasiswa) & `docs/01-product-specification/` |
| 1573 | `lab-sheet-12-braking-bias-abs-stopping.svg` | Praktikum 12: Optimasi Distribusi Rem, Transfer Beban Pitch, Regen Blending, & Jarak Henti ABS → `LibraryPage.tsx` (paket tugas mahasiswa) & `docs/01-product-specification/` |

---

## Kategori 42 — Open-Source Publishing: 12 README Shield Badges, 6 Release Hero Banners & 6 Print Manual Covers (24 Aset)

**Status Saat Ini:** `README.md`, catatan rilis GitHub, dan dokumen spesifikasi cetak KINERA belum memiliki lencana metrik rekayasa SVG seragam (*self-hosted offline*, bukan bergantung pada `shields.io` eksternal yang melanggar prinsip offline-first), banner rilis per versi, maupun sampul buku manual cetak A4.

### 42A. 12 Self-Hosted Engineering Metric Shield Badges (`public/assets/marketing/badges/...`, `220×28` SVG)

| # | Nama File Target | Isi Lencana & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 1574 | `badge-strict-si-units.svg` | Lencana `Units | Strict SI (m·kg·s·N·W)` → `README.md`, `OverviewPage.tsx` (footer trust strip), & dokumentasi |
| 1575 | `badge-rust-wasm-rk4.svg` | Lencana `Physics | Rust/WASM RK4 dt=0.01s` → `README.md`, `OverviewPage.tsx` (footer trust strip), & dokumentasi |
| 1576 | `badge-7-vehicle-configs.svg` | Lencana `Configs | 7 ICE & EV Topologies` → `README.md`, `OverviewPage.tsx` (footer trust strip), & dokumentasi |
| 1577 | `badge-76-cutaway-parts.svg` | Lencana `3D Anatomy | 76 Canonical Parts` → `README.md`, `OverviewPage.tsx` (footer trust strip), & dokumentasi |
| 1578 | `badge-29-canonical-eq.svg` | Lencana `Equations | 29 Verified Formulas` → `README.md`, `OverviewPage.tsx` (footer trust strip), & dokumentasi |
| 1579 | `badge-37-insights.svg` | Lencana `Curriculum | 37 Physics Insights` → `README.md`, `OverviewPage.tsx` (footer trust strip), & dokumentasi |
| 1580 | `badge-10-library-modules.svg` | Lencana `Library | 10 Engineering Modules` → `README.md`, `OverviewPage.tsx` (footer trust strip), & dokumentasi |
| 1581 | `badge-offline-first-pwa.svg` | Lencana `PWA | 100% Offline-First` → `README.md`, `OverviewPage.tsx` (footer trust strip), & dokumentasi |
| 1582 | `badge-zero-telemetry.svg` | Lencana `Privacy | Zero Telemetry · Local Only` → `README.md`, `OverviewPage.tsx` (footer trust strip), & dokumentasi |
| 1583 | `badge-wcag-21-aa.svg` | Lencana `A11y | WCAG 2.1 AA · Okabe-Ito` → `README.md`, `OverviewPage.tsx` (footer trust strip), & dokumentasi |
| 1584 | `badge-iso-8855-coord.svg` | Lencana `Axes | ISO 8855 (+X Fwd · +Y Left · +Z Up)` → `README.md`, `OverviewPage.tsx` (footer trust strip), & dokumentasi |
| 1585 | `badge-gltf-draco-20.svg` | Lencana `3D Format | glTF 2.0 + Draco` → `README.md`, `OverviewPage.tsx` (footer trust strip), & dokumentasi |

### 42B. 6 Version & Audit Release Hero Banners (`public/assets/marketing/releases/...`, `1280×420` SVG)

| # | Nama File Target | Judul Banner & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 1586 | `release-banner-v1-0-launch.svg` | Banner rilis `KINERA v1.0.0 — Full 7-Config 3D Explorer & Rust/WASM RK4 Simulator` → GitHub Releases, `README.md`, & `docs/12-operations-and-maintenance/` |
| 1587 | `release-banner-v1-1-lab-export.svg` | Banner rilis `KINERA v1.1.0 — Interactive Quizzes, Classroom Slides & Lab CSV Datasets` → GitHub Releases, `README.md`, & `docs/12-operations-and-maintenance/` |
| 1588 | `release-banner-v1-2-hybrid-ev800.svg` | Banner rilis `KINERA v1.2.0 — Hybrid eCVT, 800V SiC, VGT Turbo & DCT Cutaways` → GitHub Releases, `README.md`, & `docs/12-operations-and-maintenance/` |
| 1589 | `release-banner-v2-0-nonlinear-dynamics.svg` | Banner rilis `KINERA v2.0.0 — Pacejka Non-Linear Tires, ESC, EMB & Higher-DOF Chassis` → GitHub Releases, `README.md`, & `docs/12-operations-and-maintenance/` |
| 1590 | `release-banner-engineering-audit.svg` | Banner verifikasi `100% Audit Verified — 24 Math Benchmarks · 19 Edge Cases · 0 Failures` → GitHub Releases, `README.md`, & `docs/12-operations-and-maintenance/` |
| 1591 | `release-banner-open-education.svg` | Banner kontribusi `Open Automotive Engineering Education — Offline Campus & Self-Study Ready` → GitHub Releases, `README.md`, & `docs/12-operations-and-maintenance/` |

### 42C. 6 Printable Technical Manual & Workbook Covers (`public/assets/marketing/covers/...`, A4 `794×1123` SVG)

| # | Nama File Target | Judul Sampul Cetak & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 1592 | `cover-technical-reference-manual.svg` | Sampul A4 *KINERA Technical Reference Manual — Equations, SI Baseline & Physics Kernel* → Bundel PDF/cetak dokumentasi & portal unduhan `LibraryPage.tsx` |
| 1593 | `cover-student-lab-workbook.svg` | Sampul A4 *Automotive Powertrain & Vehicle Dynamics — Student Lab Workbook (12 Labs)* → Bundel PDF/cetak dokumentasi & portal unduhan `LibraryPage.tsx` |
| 1594 | `cover-educator-lecture-pack.svg` | Sampul A4 *University Educator Slide & Classroom Demo Guide (Offline Edition)* → Bundel PDF/cetak dokumentasi & portal unduhan `LibraryPage.tsx` |
| 1595 | `cover-3d-asset-spec-handbook.svg` | Sampul A4 *KINERA 3D Cutaway & PBR Engineering Asset Specification Handbook* → Bundel PDF/cetak dokumentasi & portal unduhan `LibraryPage.tsx` |
| 1596 | `cover-verification-validation-report.svg` | Sampul A4 *Numerical Verification & Validation Report (24 Benchmarks + 19 Edge Cases)* → Bundel PDF/cetak dokumentasi & portal unduhan `LibraryPage.tsx` |
| 1597 | `cover-offline-quickstart-card.svg` | Sampul A4 *KINERA Offline Quick-Start & Keyboard/3D Viewport Reference Card* → Bundel PDF/cetak dokumentasi & portal unduhan `LibraryPage.tsx` |

---

## 16. Matriks Pemasangan Wave 3 Berdasarkan File Kode (File-by-File Placement Map)

| File Kode / Dokumen Target | Nomor Aset Wave 3 | Peran Aset Saat Pemasangan Nanti |
| :--- | :--- | :--- |
| `apps/web/src/features/anatomy/ComponentInspectorPanel.tsx` | `#1029–#1132`, `#1279–#1354`, `#1504–#1511` | 104 micro-GLB sisa `internalAnatomy.parts` (melengkapi 138/138), 76 Engineering Spec Flashcards, & 8 component foley loops |
| `apps/web/src/features/anatomy/VehicleAnatomyPage.tsx` | `#1133–#1195`, `#1279–#1354`, `#1445`, `#1450–#1457` | 42 preset kamera WebP, 21 reveal/exploded stills, hover spec cards, skeleton loader, & 8 kursor presisi CAD |
| `apps/web/src/scene3d/KineraViewport.tsx` & `CameraRig.tsx` | `#1133–#1174`, `#1364–#1366`, `#1450–#1457`, `#1480–#1483`, `#1492–#1497`, `#1512–#1517` | Zero-WebGL fallback renders, gizmo split-μ/grade/stopping markers, CAD cursors, 4 HDRI tambahan, 6 LUT `.cube`, & 6 spatial IRs |
| `apps/web/src/scene3d/VehicleAssembly.tsx` & `materials.ts` | `#1029–#1132`, `#1355–#1363`, `#1484–#1491`, `#1498–#1503`, `#1538–#1549` | 104 sub-part GLB, 9 gizmo dinamika 3D, 8 paket material PBR baru, 6 shader mask maps, & 12 model ekspansi V1.2–V2.0 |
| `apps/web/src/scene3d/PowerFlowOverlay.tsx` | `#1360`, `#1363` | Gizmo 3D `4WD Driveline Wind-Up Helix` & `Battery SOC Column Stack` |
| `apps/web/src/features/overview/OverviewPage.tsx` | `#1175–#1195`, `#1401–#1407`, `#1444`, `#1574–#1585` | 21 state showcase stills, 4 persona tracks, 3 learning journey maps, overview skeleton, & 12 trust shield badges |
| `apps/web/src/features/journey/PowertrainJourneyPage.tsx` | `#1360`, `#1363`, `#1367–#1379`, `#1381–#1400`, `#1446`, `#1463–#1466`, `#1509` | Gizmo SOC/windup, HUD telemetri, 20 diagram Pure-CSS beranimasi, skeleton, ikon playback, & AVAS tone |
| `apps/web/src/features/simulator/SimModelGuidePanel.tsx` | `#1273–#1278` | 6 kartu briefing visual langkah eksperimen untuk seluruh `exampleScenario` di `simulatorGuides.ts` |
| `apps/web/src/features/simulator/PowertrainSimTab.tsx` | `#1364`, `#1371–#1375`, `#1379`, `#1416–#1427`, `#1434`, `#1447`, `#1467–#1468`, `#1472–#1473` | Split-μ divider, HUD gear/EV/SOC/4WD, dataset CSV/JSON powertrain, kontrol reset/export, & toast notifikasi |
| `apps/web/src/features/simulator/DynamicsSimTab.tsx` | `#1355–#1362`, `#1365–#1370`, `#1376–#1378`, `#1428–#1435`, `#1518–#1529`, `#1550–#1561` | Gizmo 3D dinamika, HUD 4-corner/friction/understeer/ABS, dataset dinamika CSV, 12 MP3 mirror Safari/iOS, & diagram V2.0 |
| `apps/web/src/features/simulator/ComparisonSimTab.tsx` | `#1374`, `#1380`, `#1422–#1424`, `#1427`, `#1477` | HUD torque-split & Matched Baseline seal, dataset master 7-config CSV/JSON, & mockup komparasi |
| `apps/web/src/features/library/LibraryPage.tsx` & `LibraryDiagrams.tsx` | `#1196–#1272`, `#1381–#1400`, `#1408–#1415`, `#1437–#1443`, `#1449`, `#1562–#1573`, `#1592–#1597` | 37 glosarium, 10 prinsip operasi, 30 kartu worked/lab/tradeoff, 20 diagram CSS-animated, 8 slide kuliah, 12 lembar praktikum A4, & 6 sampul manual |
| `apps/web/src/features/insights/InsightsPage.tsx` | `#1381–#1400`, `#1448`, `#1550–#1561` | 20 diagram mekanika beranimasi Pure-CSS, skeleton halaman Insights, & 12 diagram V2.0 |
| `apps/web/src/app/AppShell.tsx` | `#1458–#1462`, `#1469–#1473`, `#1530–#1537` | Ikon unit `SI Strict / km/h·kW`, online/offline, SW update, audio toggle, 4 toast badges, & 8 MP3 mirror UI-Ext |
| `README.md` & `docs/01..12/*.md` | `#1401–#1407`, `#1474–#1479`, `#1574–#1597` | Persona/journey visual, 6 mockup perangkat responsif, 12 shield badges offline, 6 release hero banners, & 6 sampul manual cetak |

---

## 17. Prioritas Produksi Wave 3 & Checklist Validasi

### 17.1 Gelombang Prioritas Eksekusi Wave 3

| Gelombang | Kategori | Jumlah Aset | Dampak Utama pada Produk KINERA |
| :---: | :--- | :---: | :--- |
| **W3-P0** | Kat 29 (`104` Sub-Part GLB), Kat 30 (`63` Camera/State Renders), Kat 37 (`28` SI Datasets) | **195** | Menutup 100% `internalAnatomy.parts` (138/138), zero-WebGL multi-angle fallback, & ekspor data lab SI |
| **W3-P1** | Kat 31 (`47` Glosarium & Prinsip Operasi), Kat 32 (`36` Library 9-Bagian & Sim Guides), Kat 33 (`76` Spec Flashcards) | **159** | Transformasi visual 100% pada `LibraryPage.tsx`, `SimModelGuidePanel.tsx`, & `ComponentInspectorPanel.tsx` |
| **W3-P2** | Kat 34 (`26` 3D Gizmos & 2D HUD), Kat 35 (`20` Pure-CSS Animated SVGs), Kat 38 (`36` UI Micro-Interactions), Kat 39 (`24` HDRI/PBR/LUT/Masks) | **106** | Pengayaan interaktivitas lab 3D, animasi CSP-safe 60 fps, & visual post-processing kelas studio |
| **W3-P3** | Kat 36 (`15` Personas/Journeys/Slides), Kat 40 (`34` Foley/IR/MP3), Kat 41 (`36` V1.2–V2.0 & Lab Sheets), Kat 42 (`24` Badges/Releases/Covers) | **109** | Kesiapan kuliah universitas offline, paritas audio Safari/iOS 100%, ekspansi V2.0, & paket rilis open-source |

### 17.2 Checklist Validasi Produksi Wave 3 (Bila Diproduksi)

1. **Zero Collision & Additive-Only:** 0 file dari Wave 1 (`572` file) dan Wave 2 (`525` file) tertimpa; seluruh file Wave 3 berada di folder/nama uniknya masing-masing.
2. **Zero Source Code Edits:** Tidak ada perubahan apa pun pada `apps/web/src/`, `crates/`, `index.html`, maupun `vite.config.ts`.
3. **Validasi 3D GLB (`128` file baru: `104` Kat 29 + `12` Kat 34A + `12` Kat 41A):** Lolos `GLTFLoader` Three.js tanpa error, posisi vertex terhingga (tidak ada `NaN`), dan tetap di bawah anggaran poligon (`< 3.5k` tris per sub-part/gizmo).
4. **Validasi SVG & CSP Strict (`292` file SVG termasuk 20 Pure-CSS Animated):** Lolos parser XML (`xml.etree.ElementTree`), bebas `<script>`, bebas `onload=`/`onclick=`, bebas URL eksternal (`http://`/`https://`).
5. **Validasi Dataset CSV/JSON (`28` file: `18` CSV + `10` JSON):** Seluruh JSON lolos `json.load()`, seluruh CSV lolos `csv.reader` dengan header SI konsisten dan angka terverifikasi terhadap konstanta `crates/kinera-core`.
6. **Validasi Media & Audio (`63` WebP render, `4` HDR, `8` paket PBR = `24` WebP, `6` `.cube` LUT, `6` PNG mask, `8` OGG, `6` WAV, `20` MP3 — total `585` file produksi):** Seluruh gambar terbaca Pillow tanpa korup, seluruh `.cube` valid berdimensi `33×33×33` (`35.937` baris RGB), dan seluruh audio lolos `ffprobe` (48 kHz / 44.1 kHz, durasi non-zero).

---

*Dokumen Wave 3 ini melengkapi ekosistem katalog aset KINERA menjadi **1.597 aset unik** (`#1`–`#513` Wave 1 + `#514`–`#1028` Wave 2 + `#1029`–`#1597` Wave 3) di **42 kategori**. Seluruhnya dirancang siap diproduksi terpisah tanpa menyentuh kode aplikasi.*
