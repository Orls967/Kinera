# KINERA — Katalog Master Aset & Panduan Lokasi Pemasangan (Asset Placement Guide)

**Proyek:** KINERA — *Automotive Powertrain & Vehicle Dynamics Explorer*  
**Slogan:** *Explore the Mechanics. Understand the Motion.*  
**Ruang Lingkup Dokumen:** Analisis menyeluruh proyek dan inventarisasi **sebanyak mungkin aset** yang dapat dibuat beserta petunjuk spesifik lokasi pemasangannya nanti.  
**Catatan Batasan Kerja:** Dokumen ini adalah **katalog & petunjuk produksi aset** — seluruh aset dibuat terpisah terlebih dahulu, **tidak ada pemasangan/modifikasi kode aplikasi** yang dilakukan pada tahap ini.  
**Total Inventaris Terpetakan:** **513 item aset spesifik bernomor (`#1`–`#513`)** di **14 kategori** (mencakup **650+ file aset produksi** bila setiap channel tekstur PBR dihitung individual).

---

## Daftar Isi

1. [Hasil Analisis Proyek KINERA & Audit Celah Aset Saat Ini](#1-hasil-analisis-proyek-kinera--audit-celah-aset-saat-ini)
2. [Standar Teknis Global, Palet Warna & Struktur Folder Target](#2-standar-teknis-global-palet-warna--struktur-folder-target)
3. [Kategori 1 — Branding, Logo, Favicon, PWA Icons, SEO/OG & Screenshots (26 Aset)](#kategori-1--branding-logo-favicon-pwa-icons-seoog--screenshots-26-aset)
4. [Kategori 2 — Tipografi Offline-First: Self-Hosted Web Fonts (12 Aset)](#kategori-2--tipografi-offline-first-self-hosted-web-fonts-12-aset)
5. [Kategori 3 — 3D Modular Assembly GLB Packages, Body Shells & Asset Manifest (37 Aset)](#kategori-3--3d-modular-assembly-glb-packages-body-shells--asset-manifest-37-aset)
6. [Kategori 4 — 3D Individual Component Cutaway Meshes: Seluruh 76 Komponen Kanonik (76 Aset)](#kategori-4--3d-individual-component-cutaway-meshes-seluruh-76-komponen-kanonik-76-aset)
7. [Kategori 5 — 3D Hero Cutaway Close-Up & Interactive Mechanism Models (14 Aset)](#kategori-5--3d-hero-cutaway-close-up--interactive-mechanism-models-14-aset)
8. [Kategori 6 — 3D Studio Stage, Calibration Rig, Gizmos & Dynamic Physics Overlays (16 Aset)](#kategori-6--3d-studio-stage-calibration-rig-gizmos--dynamic-physics-overlays-16-aset)
9. [Kategori 7 — 3D Studio HDRI/PMREM, PBR Material Texture Packs & Shader/VFX/LUT Maps (38 Paket / 110+ Maps)](#kategori-7--3d-studio-hdripmrem-pbr-material-texture-packs--shadervfxlut-maps-38-paket--110-maps)
10. [Kategori 8 — 3D & Interactive Animation Clips, Timelines & Engineering Efficiency Maps (19 Aset)](#kategori-8--3d--interactive-animation-clips-timelines--engineering-efficiency-maps-19-aset)
11. [Kategori 9 — 2D Technical Library Master Diagrams & Module Cover Badges (20 Aset)](#kategori-9--2d-technical-library-master-diagrams--module-cover-badges-20-aset)
12. [Kategori 10 — 2D Engineering Insights Concept Diagrams: Seluruh 37 Topik Kurikulum (37 Aset)](#kategori-10--2d-engineering-insights-concept-diagrams-seluruh-37-topik-kurikulum-37-aset)
13. [Kategori 11 — 2D Vehicle Blueprints (7), Component Cutaway Thumbnails (76), Simulator FBD (5) & Journey Stage Visuals (14) (102 Aset)](#kategori-11--2d-vehicle-blueprints-7-component-cutaway-thumbnails-76-simulator-fbd-5--journey-stage-visuals-14-102-aset)
14. [Kategori 12 — Custom Automotive Engineering UI Iconography, Badges & State Illustrations (72 Aset)](#kategori-12--custom-automotive-engineering-ui-iconography-badges--state-illustrations-72-aset)
15. [Kategori 13 — Engineering Acoustic & UI Sound Effects — Opsional, Muted by Default (20 Aset)](#kategori-13--engineering-acoustic--ui-sound-effects--opsional-muted-by-default-20-aset)
16. [Kategori 14 — Documentation, Showcase Renders, Printable Templates & Post-V1 Expansion Assets (24 Aset)](#kategori-14--documentation-showcase-renders-printable-templates--post-v1-expansion-assets-24-aset)
17. [Matriks Pemasangan Berdasarkan File Kode (File-by-File Placement Map)](#15-matriks-pemasangan-berdasarkan-file-kode-file-by-file-placement-map)
18. [Prioritas Produksi Aset & Handoff Checklist Pra-Pemasangan](#16-prioritas-produksi-aset--handoff-checklist-pra-pemasangan)

---

## 1. Hasil Analisis Proyek KINERA & Audit Celah Aset Saat Ini

### 1.1 Peta Entitas & Arsitektur Proyek

KINERA adalah platform web **Offline-First Static PWA** (React 18 + TypeScript + Three.js / React Three Fiber + Drei + Rust/WASM RK4 Physics Engine + KaTeX) dengan struktur fungsional berikut:

| Dimensi Proyek | Jumlah | Sumber Kebenaran di Codebase |
| :--- | :---: | :--- |
| **Halaman / Seksi Aplikasi** | 6 | `OverviewPage.tsx`, `VehicleAnatomyPage.tsx`, `PowertrainJourneyPage.tsx`, `SimulatorPage.tsx`, `InsightsPage.tsx`, `LibraryPage.tsx` |
| **Konfigurasi Kendaraan Kanonik** | 7 | `apps/web/src/data/configs.ts` (`ICE-FWD`, `ICE-RWD`, `ICE-AWD`, `ICE-4WD`, `EV-FWD`, `EV-RWD`, `EV-DUAL-AWD`) |
| **Komponen Kanonik Terdaftar** | 76 | `apps/web/src/data/components.ts` & `apps/web/src/data/knowledge/*.ts` |
| **System Layer 3D** | 7 | `exterior`, `structure`, `powerplant`, `drivetrain`, `suspension`, `braking`, `wheels` |
| **Camera Preset 3D** | 7 | `isometric-front`, `side-profile`, `top-plan`, `front-axle`, `rear-axle`, `underbody-drivetrain`, `powertrain-focus` |
| **Tab & Sub-Tab Simulator** | 6 | `PowertrainSimTab`, `DynamicsSimTab` (`longitudinal`, `lateral`, `braking`, `traction`), `ComparisonSimTab` |
| **Mode Diferensial & 4WD** | 5 + 3 | Diff: `open`, `lsd`, `locked`, `center_diff`, `ev_electronic` · 4WD: `2H`, `4H`, `4L` |
| **Preset Permukaan Jalan ($\mu$)** | 5 | Dry Asphalt (`0.90`), Wet Asphalt (`0.55`), Gravel (`0.45`), Packed Snow (`0.30`), Ice (`0.15`) |
| **Topik Engineering Insights** | 37 | `apps/web/src/data/insights.ts` (Group A: 10, Group B: 9, Group C: 10, Group D: 8) |
| **Modul Technical Library** | 10 | `apps/web/src/data/library.ts` + `LibraryDiagrams.tsx` (masing-masing 9 bagian & 1 `diagramId`) |
| **Persamaan Kanonik (`eq.*`)** | 29 | `apps/web/src/data/equations.ts` |
| **Sekuens Animasi Kanonik (`anim.*`)** | 13 | `docs/08-3d-and-visualization/ANIMATION_SYSTEM.md` (baru 3 terdaftar di `animations.ts`) |
| **Model Dinamika (`vehicle.dynamics.*`)** | 5 | `apps/web/src/data/componentKnowledge.ts` (`DYNAMICS_MODEL_INFO`) |
| **Jenis Relasi Komponen** | 7 | `mechanical_drive`, `structural_mount`, `electrical_hv_dc`, `electrical_ac_phase`, `control_signal`, `hydraulic_pressure`, `tire_road_contact` |

### 1.2 Audit Celah Aset Saat Ini (*As-Is State*)

Hasil inspeksi penuh seluruh `apps/web/public/`, `apps/web/src/`, `apps/web/vite.config.ts`, dan `docs/08-3d-and-visualization/` menunjukkan bahwa hampir seluruh lapisan visual/media saat ini masih berupa *placeholder* prosedural:

1. **Aset Publik Saat Ini Sangat Minim:** Di `apps/web/public/` hanya ada **2 file**: `favicon.svg` (64×64 sederhana) dan `404.html`. Belum ada ikon PNG PWA (`192`, `512`, `maskable`, `apple-touch-icon`), `favicon.ico`, Open Graph social card, ataupun screenshot manifest PWA.
2. **Belum Ada Satu Pun Model 3D `.glb` CAD/Cutaway:** Seluruh visual 3D di `apps/web/src/scene3d/VehicleAssembly.tsx` masih menggunakan **primitif geometris Three.js** (`boxGeometry`, `cylinderGeometry`, `sphereGeometry`, `torusGeometry`, `ExtrudeGeometry` sederhana), padahal `configs.ts` sudah merujuk `rootAssemblyAssetId` (`asset.ice.drivetrain-fwd-transaxle`, dll.) dan `3D_ASSET_SPECIFICATION.md` mensyaratkan glTF 2.0 `.glb` terkompresi Draco + `assets-manifest.json`.
3. **11 dari 76 Komponen Kanonik Belum Memiliki Mesh 3D Sama Sekali:**
   - `vehicle.structure.powertrain-mounts`
   - `ice.engine.assembly` *(root group wrapper belum dipetakan sebagai mesh/assembly selectable)*
   - `ice.fuel.delivery-system` *(tangki bensin, pompa, fuel rail, injektor tidak ada di 3D)*
   - `ice.lubrication.oil-circuit` *(oil pan/sump, oil pump, oil filter, oil galleries tidak ada di 3D)*
   - `ev.battery.cell-module` *(sel modul di dalam `ev.battery.pack` belum selectable terpisah)*
   - `ev.thermal.battery-motor-loop` *(cold plate, chiller, glycol radiator & hoses EV tidak ada di 3D)*
   - `ev.motor.pmsm` *(model cutaway referensi rotor magnet permanen belum ada)*
   - `ev.motor.induction` *(model cutaway referensi rotor sangkar tupai ACIM belum ada)*
   - `ice.transmission.automatic-conceptual` *(model cutaway konseptual torque converter + planetary gearset belum ada)*
   - `vehicle.axle.front` & `vehicle.axle.rear` *(visual overlay/bracket agregasi as roda belum ada)*
4. **0 Environment Map (HDRI) & 0 PBR Texture Map:** `KineraViewport.tsx` tidak memuat `<Environment>` HDRI/PMREM sehingga material logam (`metalness: 0.7–0.9`) tampak datar dan kurang kontras studio; tidak ada normal map tapak ban, alur rotor rem, tekstur cast aluminum, belitan tembaga stator, maupun tekstur permukaan aspal/salju/es.
5. **Tipografi Offline Belum Lengkap:** `apps/web/src/index.css` mendefinisikan `Inter`, `Space Grotesk`, dan `JetBrains Mono`, tetapi **tidak ada satupun file `.woff2`** di `apps/web/public/fonts/` — saat dibuka offline (PWA), browser jatuh kembali ke system font.
6. **Visual Edukasi 2D Masih Sangat Minimalis:**
   - 10 diagram di `LibraryDiagrams.tsx` saat ini hanya berupa SVG kotak-teks dasar.
   - 37 topik di `InsightsPage.tsx` **belum memiliki diagram/ilustrasi konsep sama sekali** (100% teks + rumus KaTeX).
   - 76 komponen di `ComponentInspectorPanel.tsx` & `LibraryPage.tsx` belum memiliki *blueprint thumbnail* atau *orthographic cutaway diagram*.
   - 7 konfigurasi di `OverviewPage.tsx` belum memiliki siluet blueprint arsitektur *top-down* / *side-profile*.
   - 5 panduan simulator di `SimModelGuidePanel.tsx` belum memiliki Free-Body Diagram (FBD) visual.
7. **Ikon UI Belum Spesifik Otomotif:** Seluruh UI memakai ikon generik `lucide-react` (`Compass`, `Layers`, `Cpu`, `Gauge`). Belum ada ikon kustom otomotif (layout FWD/RWD/AWD/4WD, mode diff Open/LSD/Locked, 2H/4H/4L, ikon layer komponen, ikon preset kamera, dan ilustrasi empty/error/WebGL-fallback).
8. **Audio Teknikal Belum Ada:** Belum ada aset audio opsional (*muted by default*) untuk RPM sweep ICE/EV, regenerative whine, atau umpan balik taktil laboratorium.

### 1.3 Catatan Teknis Kritis untuk Fase Pemasangan Nanti (Jangan Diubah Sekarang)

- **Kolisi `assetReferences` di `apps/web/src/data/components.ts#L1088`:** Baris `assetReferences: [\`asset.${s.layer}.${s.id.split('.').slice(-1)[0]}\`]` saat ini menghasilkan 4 ID duplikat (`asset.powerplant.front` dipakai oleh `ev.inverter.front` & `ev.motor.front`; `asset.powerplant.rear` dipakai oleh `ev.inverter.rear` & `ev.motor.rear`; `asset.drivetrain.front-differential` & `asset.drivetrain.rear-differential` masing-masing bertabrakan di 4 komponen diferensial). Oleh karena itu, **semua nama file & Asset ID di panduan ini dibuat 100% unik per komponen** agar saat pemasangan nanti `components.ts` dapat diperbarui memakai ID unik dari katalog ini.
- **Konfigurasi PWA Workbox di `apps/web/vite.config.ts`:** `globPatterns` saat ini hanya `**/*.{js,css,html,svg,png,woff,woff2,wasm,json}` dengan `maximumFileSizeToCacheInBytes: 10 MiB`. Saat pemasangan aset 3D/tekstur/audio nanti, ekstensi `.glb`, `.hdr`, `.ktx2`, `.webp`, `.ogg` perlu diatur melalui *Workbox runtime caching (CacheFirst)* untuk aset berat agar *initial precache* tetap ringan dan memenuhi `KIN-3D-025` (lazy-load konfigurasi tidak aktif).
- **Path Base GitHub Pages:** Produksi menggunakan base path `/Kinera/` (`vite.config.ts#L8`), sehingga saat pemasangan nanti semua path aset di `public/` wajib diakses dengan path relatif `./assets/...` atau `import.meta.env.BASE_URL + 'assets/...'`.

---

## 2. Standar Teknis Global, Palet Warna & Struktur Folder Target

### 2.1 Palet Visual Wajib (*Premium Automotive Engineering Laboratory* — `VISUAL_IDENTITY.md` & `DESIGN_SYSTEM.md`)

| Peran Visual | Token / Material | Kode Hex | Penggunaan pada Aset |
| :--- | :--- | :---: | :--- |
| Kanvas Utama / Void | `--bg-canvas` | `#0E1116` | Latar belakang icon, OG card, diagram SVG, fallback stage |
| Panel Laboratorium | `--bg-panel-solid` | `#151A22` | Latar kartu blueprint, blok diagram, enclosure baterai |
| Permukaan Terangkat | `--bg-elevated` | `#1C232E` | Shading sekunder diagram, pelat dasar UI |
| Garis Hairline / Grid | `--border-hairline` | `#262F3D` | Garis kisi CAD, dimensi teknik, border ikon |
| Titanium Silver | `--metal-silver` | `#C8D0DC` | Logam mesin poles, crankshaft, piston, teks highlight |
| Machined Aluminum | Metal Accent | `#8E99AA` | Blok mesin, silinder head, rumah transmisi, pelek |
| Deep Structural Blue | Chassis Accent | `#1E3A5F` | Cangkang bodi transparan, rangka struktural |
| **Electric Cyan** | `--accent-cyan` | `#00E5FF` | Aliran energi EV, highlight seleksi, garis utama aktif |
| **Technical Blue** | `--accent-blue` | `#3B82F6` / `#2563EB` | Garis referensi sasis, relasi upstream, kurva pembanding B |
| **Controlled Amber** | `--accent-amber` | `#F59E0B` | Torsi mekanis ICE, peringatan batas linear, relasi downstream |
| **HV Safety Orange** | EV Cable Accent | `#F97316` | Kabel & PDU tegangan tinggi 400 V DC EV |
| **Regen Emerald** | `--accent-emerald` | `#10B981` | Aliran regeneratif EV, status terverifikasi, vektor +X |
| **Critical Red** | `--accent-red` | `#EF4444` | Saturasi friction circle (`Util >= 1.0`), kaliper rem, lockup/error |

### 2.2 Standar Produksi Model 3D (`3D_ASSET_SPECIFICATION.md` & `3D_PERFORMANCE_BUDGET.md`)

- **Format:** Binary glTF 2.0 (`.glb`) dengan **Draco mesh compression** (dan opsional `meshopt` quantization) + material PBR `metalness`/`roughness`.
- **Skala & Koordinat:** Ketat SI `1 unit = 1.0 meter`. World origin `[0, 0, 0]` berada di titik proyeksi tengah wheelbase tepat di bidang jalan (`y_3d = 0`). Pemetaan deterministik ISO 8855 → Three.js: `(x_iso, y_iso, z_iso) → (y_iso, z_iso, x_iso)` ($\det = +1$).
  - `+Z_3D` = Depan kendaraan (`+X_iso`) · `+X_3D` = Kiri pengemudi (`+Y_iso`) · `+Y_3D` = Atas (`+Z_iso`).
- **Pivot Rotasi:** Seluruh komponen berputar (`crankshaft`, `camshaft`, `flywheel`, `driveshaft`, `axle-shaft`, `motor-rotor`, `disc-rotor`, `rim`, `tire`, roda gigi) **wajib** memiliki origin lokal tepat di sumbu rotasi fisiknya.
- **Metadata Node:** Setiap node mesh yang dapat diklik wajib membawa glTF extras `userData.canonicalId` persis sesuai `CANONICAL_ID_REGISTRY.md` dan tag `layer` + `clipExclude` (untuk part internal yang tetap utuh saat housing dipotong section cut).
- **Cutaway Dual-Mesh (`KIN-3D-009`):** Housing (`ice.engine.block`, `ice.transmission.transaxle`, `ice.transmission.manual.gear-set`, semua differential housing, `drivetrain.4wd.transfer-case`, `ev.battery.enclosure`, `ev.motor.*` stator housing) **wajib** memisahkan mesh *outer shell* (`clippable: true`) dan *internal moving parts* (`clipExclude: true`) + permukaan penampang potong (cut-cap solid) agar bebas Z-fighting saat `gl.localClippingEnabled = true`.
- **Anggaran Segitiga & 3 Tier LOD (`KIN-3D-024..025`):**
  - `high` (Desktop): Total scene aktif $\le 150.000$ tris (maks keras $180.000$), $\le 120$ draw calls (Body 25k, Chassis 22k, Powertrain 42k, Drivetrain 24k, Suspension/Steering 15k, Brakes/Wheels 18k, Overlay/Grid 4k).
  - `medium` (Laptop/Tablet): Total scene aktif $\le 105.000$ tris (~70% decimation, normal-baked bevels).
  - `low` (Mobile/Battery Saver): Total scene aktif $\le 65.000$ tris (~43% decimation, instanced minimal).

### 2.3 Struktur Direktori Target Aset (Saat Nanti Dipasang di `apps/web/public/`)

```text
apps/web/public/
├── favicon.ico / favicon.svg / apple-touch-icon.png
├── icons/                              # PWA icons, maskable icons, brand logos
├── og/                                 # Social preview & PWA install screenshots
├── fonts/                              # Self-hosted Inter, Space Grotesk, JetBrains Mono (.woff2)
└── assets/
    ├── assets-manifest.json            # Registry pemetaan Asset ID -> path GLB/LOD/ukuran/hash
    ├── models/
    │   ├── shells/                     # 2 exterior body shells (3 LOD)
    │   ├── assemblies/                 # 9 modular assembly packages (3 LOD)
    │   ├── components/                 # 76 individual canonical component GLBs
    │   ├── cutaways/                   # 14 high-detail hero cutaway close-up GLBs
    │   └── stage/                      # 16 studio stage, gizmo & physics overlay GLBs
    ├── env/                            # 4 HDRI/EXR/PMREM studio lighting environments
    ├── textures/
    │   ├── pbr/                        # 22 automotive PBR material sets (KTX2/WebP)
    │   ├── surfaces/                   # 5 road friction surface texture sets
    │   └── vfx/                        # 7 power-flow, spark, flame, contact-patch, LUT textures
    ├── animations/                     # 13 canonical anim.* timeline JSON/GLB clips + 6 LUT/efficiency maps
    ├── diagrams/
    │   ├── library/                    # 10 master CAD-grade SVG diagrams + 10 module emblems
    │   ├── insights/                   # 37 Engineering Insights concept SVG diagrams
    │   ├── configs/                    # 7 vehicle architecture top/side blueprints
    │   ├── components/                 # 76 component orthographic cutaway thumbnails
    │   ├── simulator/                  # 5 simulator model Free-Body Diagrams
    │   └── journey/                    # 14 Powertrain Journey stage schematic strips
    ├── ui/
    │   ├── icons/                      # 66 custom automotive engineering SVG icons & badges
    │   └── states/                     # 6 empty/error/offline/WebGL-fallback SVG illustrations
    ├── audio/                          # 20 optional muted-by-default engineering & UI audio clips (.ogg/.mp3)
    └── marketing/                      # 24 showcase renders, print/export templates & post-V1 roadmap assets
```

---

## Kategori 1 — Branding, Logo, Favicon, PWA Icons, SEO/OG & Screenshots (26 Aset)

**Status Saat Ini:** Hanya ada 1 file `apps/web/public/favicon.svg` sederhana (64×64) dan inline SVG di `AppShell.tsx`.

| # | Asset ID / Nama File Target | Format & Spesifikasi | Deskripsi Visual Aset | Digunakan Di Mana Saat Pemasangan |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `public/favicon.svg` *(upgrade)* | SVG vector, viewBox `0 0 64 64` | Logo monogram mekanis KINERA (ring roda gigi + rotor cyan `#00E5FF` + sumbu torsi amber `#F59E0B` di atas dasar `#0E1116`), tajam di semua DPI | `apps/web/index.html#L11`, `apps/web/vite.config.ts#L16,L37` |
| 2 | `public/favicon.ico` | Multi-res ICO (`16×16`, `32×32`, `48×48`) | Fallback favicon untuk browser desktop lama & bookmark bar | `apps/web/index.html` (`<link rel="icon" sizes="any">`) |
| 3 | `public/icons/favicon-16x16.png` | PNG-32, `16×16 px` | Raster crisp tab browser DPI standar | `apps/web/index.html` (`<link rel="icon" sizes="16x16">`) |
| 4 | `public/icons/favicon-32x32.png` | PNG-32, `32×32 px` | Raster crisp tab browser Retina/HiDPI | `apps/web/index.html` (`<link rel="icon" sizes="32x32">`) |
| 5 | `public/apple-touch-icon.png` | PNG-24 opaque, `180×180 px` | Ikon home-screen iOS/iPadOS (latar penuh `#0E1116`, safe padding 18%) | `apps/web/index.html` (`<link rel="apple-touch-icon">`) |
| 6 | `public/icons/pwa-192x192.png` | PNG-32, `192×192 px` | Ikon PWA Android/Chrome standar | `apps/web/vite.config.ts` → `VitePWA.manifest.icons` |
| 7 | `public/icons/pwa-512x512.png` | PNG-32, `512×512 px` | Ikon PWA resolusi tinggi (splash screen & app drawer) | `apps/web/vite.config.ts` → `VitePWA.manifest.icons` |
| 8 | `public/icons/pwa-maskable-192x192.png` | PNG-24 opaque, `192×192 px` | Versi maskable Android adaptive icon (konten logo di dalam safe-zone lingkaran 80% tengah) | `apps/web/vite.config.ts` → `manifest.icons` (`purpose: "maskable"`) |
| 9 | `public/icons/pwa-maskable-512x512.png` | PNG-24 opaque, `512×512 px` | Versi maskable resolusi tinggi untuk adaptive shape | `apps/web/vite.config.ts` → `manifest.icons` (`purpose: "maskable"`) |
| 10 | `public/icons/safari-pinned-tab.svg` | SVG monokrom `#000000`, `64×64` | Mask icon satu warna untuk Safari pinned tab | `apps/web/index.html` (`<link rel="mask-icon" color="#00E5FF">`) |
| 11 | `public/icons/brand-logo-mark.svg` | SVG vector, `64×64` (tanpa background box) | Simbol monogram KINERA standalone untuk header bar & watermark | `apps/web/src/app/AppShell.tsx#L40-L46` (mengganti inline SVG hardcoded) |
| 12 | `public/icons/brand-logo-horizontal.svg` | SVG vector, `320×64` | Logo monogram + wordmark `KINERA` (`Space Grotesk` outlined) + garis aksen cyan untuk dark mode | `AppShell.tsx` header, `OverviewPage.tsx` hero, `README.md` |
| 13 | `public/icons/brand-logo-horizontal-light.svg` | SVG vector, `320×64` | Versi tema terang (ink `#0E1116` + aksen `#0284C7`) untuk ekspor PDF/print worksheet & dokumen | Export report header (`SimulatorPage.tsx` / dokumentasi cetak) |
| 14 | `public/icons/brand-logo-stacked.svg` | SVG vector, `200×180` | Lockup vertikal (monogram atas + wordmark + tagline) untuk splash screen & modal info | `404.html`, splash screen saat inisialisasi WASM (`App.tsx`) |
| 15 | `public/icons/brand-splash-loader.svg` | SVG vector (animasi CSS-ready stroke), `160×160` | Ring rotor & roda gigi presisi untuk indikator loading awal WebAssembly & scene 3D | `KineraViewport.tsx` (Suspense loader) & `App.tsx` (WASM init overlay) |
| 16 | `public/og/og-image-main.png` | PNG/WebP, `1200×630 px` | Kartu Open Graph utama: 3D cutaway transparan kendaraan + gelombang torsi cyan/amber + judul KINERA | `apps/web/index.html` (`og:image`, `og:image:width`, `og:image:height`) |
| 17 | `public/og/twitter-card-large.png` | PNG/WebP, `1200×600 px` | Kartu `summary_large_image` untuk X/Twitter, Discord, LinkedIn, Slack | `apps/web/index.html` (`twitter:image`, `twitter:card`) |
| 18 | `public/og/pwa-screenshot-desktop-overview.png` | PNG/WebP, `1280×720 px` (`form_factor: "wide"`) | Screenshot pameran halaman Overview (Hero 3D + matriks 7 konfigurasi) | `apps/web/vite.config.ts` → `manifest.screenshots` (Rich PWA Install UI) |
| 19 | `public/og/pwa-screenshot-desktop-anatomy.png` | PNG/WebP, `1280×720 px` (`form_factor: "wide"`) | Screenshot pameran Vehicle Anatomy 3D (Exploded View + Section Cut + Component Inspector) | `apps/web/vite.config.ts` → `manifest.screenshots` |
| 20 | `public/og/pwa-screenshot-desktop-journey.png` | PNG/WebP, `1280×720 px` (`form_factor: "wide"`) | Screenshot pameran Powertrain Journey (aliran daya EV/ICE + WASM telemetry) | `apps/web/vite.config.ts` → `manifest.screenshots` |
| 21 | `public/og/pwa-screenshot-desktop-simulator.png` | PNG/WebP, `1280×720 px` (`form_factor: "wide"`) | Screenshot pameran Engineering Simulator (grafik RK4, friction circle, comparison table) | `apps/web/vite.config.ts` → `manifest.screenshots` |
| 22 | `public/og/pwa-screenshot-mobile-overview.png` | PNG/WebP, `720×1280 px` (`form_factor: "narrow"`) | Screenshot mobile halaman Overview untuk Android Chrome install sheet | `apps/web/vite.config.ts` → `manifest.screenshots` |
| 23 | `public/og/pwa-screenshot-mobile-anatomy.png` | PNG/WebP, `720×1280 px` (`form_factor: "narrow"`) | Screenshot mobile halaman Vehicle Anatomy 3D | `apps/web/vite.config.ts` → `manifest.screenshots` |
| 24 | `public/icons/shortcut-anatomy-96.png` | PNG-32, `96×96 px` | Ikon PWA app shortcut langsung ke `/#/anatomy` | `apps/web/vite.config.ts` → `manifest.shortcuts[0].icons` |
| 25 | `public/icons/shortcut-journey-96.png` | PNG-32, `96×96 px` | Ikon PWA app shortcut langsung ke `/#/journey` | `apps/web/vite.config.ts` → `manifest.shortcuts[1].icons` |
| 26 | `public/icons/shortcut-simulator-96.png` | PNG-32, `96×96 px` | Ikon PWA app shortcut langsung ke `/#/simulator` | `apps/web/vite.config.ts` → `manifest.shortcuts[2].icons` |

---

## Kategori 2 — Tipografi Offline-First: Self-Hosted Web Fonts (12 Aset)

**Status Saat Ini:** `apps/web/src/index.css#L28-L30` dan `DESIGN_SYSTEM.md` mensyaratkan `Inter`, `Space Grotesk`, dan `JetBrains Mono` (dengan `tabular-nums`), namun belum ada satupun file font `.woff2` lokal sehingga saat offline UI jatuh ke system font. `vite.config.ts#L18` sudah otomatis mem-precache `*.woff2`.

| # | Nama File Target | Format & Subset | Weight / Style | Digunakan Di Mana Saat Pemasangan |
| :-: | :--- | :--- | :---: | :--- |
| 27 | `public/fonts/inter-400-latin.woff2` | WOFF2 (Latin + Math/Unit symbols `·°μΔηωαβδθΩ²³≤≥`) | 400 Regular | `apps/web/src/index.css` (`@font-face` untuk `--font-sans` body copy di seluruh 6 halaman) |
| 28 | `public/fonts/inter-500-latin.woff2` | WOFF2 (Latin + Engineering symbols) | 500 Medium | `index.css` — label tombol `.kin-btn`, `.kin-nav-link`, label parameter |
| 29 | `public/fonts/inter-600-latin.woff2` | WOFF2 (Latin + Engineering symbols) | 600 SemiBold | `index.css` — subjudul kartu, nama komponen, `.kin-badge` |
| 30 | `public/fonts/inter-700-latin.woff2` | WOFF2 (Latin + Engineering symbols) | 700 Bold | `index.css` — penekanan `<strong>` di `InsightsPage`, `LibraryPage`, `SimModelGuidePanel` |
| 31 | `public/fonts/space-grotesk-500-latin.woff2` | WOFF2 (Latin) | 500 Medium | `index.css` (`--font-display`) — sub-header & judul panel sekunder |
| 32 | `public/fonts/space-grotesk-600-latin.woff2` | WOFF2 (Latin) | 600 SemiBold | `index.css` — `.kin-panel-title` di semua panel HUD |
| 33 | `public/fonts/space-grotesk-700-latin.woff2` | WOFF2 (Latin) | 700 Bold | `index.css` — `.kin-brand-title`, `<h1>` hero `OverviewPage.tsx`, judul modul `LibraryPage.tsx` |
| 34 | `public/fonts/space-grotesk-400-latin.woff2` | WOFF2 (Latin) | 400 Regular | `index.css` — subtitle besar & header diagram SVG |
| 35 | `public/fonts/jetbrains-mono-400-latin.woff2` | WOFF2 (Latin + `tnum` tabular figures) | 400 Regular | `index.css` (`--font-mono`, `.mono`, `.tabular-nums`) — canonical ID, nilai tabel, tick sumbu `EngineeringChart.tsx` |
| 36 | `public/fonts/jetbrains-mono-500-latin.woff2` | WOFF2 (Latin + `tnum`) | 500 Medium | `index.css` — selector `.kin-select.mono`, slider readouts |
| 37 | `public/fonts/jetbrains-mono-600-latin.woff2` | WOFF2 (Latin + `tnum`) | 600 SemiBold | `index.css` — `.kin-metric-value` (telemetri real-time WASM di `PowertrainJourneyPage`, `PowertrainSimTab`, `DynamicsSimTab`) |
| 38 | `public/fonts/jetbrains-mono-700-latin.woff2` | WOFF2 (Latin + `tnum`) | 700 Bold | `index.css` — kode konfigurasi (`ICE-FWD`..`EV-DUAL-AWD`), badge peringatan (`WARN_*`), judul baris `ComparisonSimTab.tsx` |

---

## Kategori 3 — 3D Modular Assembly GLB Packages, Body Shells & Asset Manifest (37 Aset)

**Status Saat Ini:** Belum ada satupun `.glb` maupun `assets-manifest.json`. `configs.ts` sudah memiliki field `rootAssemblyAssetId` dan `3D_ASSET_SPECIFICATION.md` Bagian 4 sudah mendefinisikan struktur paket modular yang dapat di-lazy-load per konfigurasi dalam 3 tier kualitas (`high`, `medium`, `low` sesuai `KineraViewport.tsx` & `3D_PERFORMANCE_BUDGET.md`).

| # | Asset ID & File Target | Format & Budget Tris (High / Med / Low) | Isi Modul & Ketentuan Teknis | Digunakan Di Mana Saat Pemasangan |
| :-: | :--- | :--- | :--- | :--- |
| 39 | `public/assets/assets-manifest.json` | JSON (Draft 2020-12 compliant) | Katalog master pemetaan setiap `asset.*` ID → path `.glb` (`high`/`medium`/`low`), ukuran byte, checksum SHA-256, `boundingBox`, `explodeVector` default, dan daftar `canonicalId` di dalamnya | `apps/web/src/scene3d/VehicleAssembly.tsx` & loader baru (`assetLoader.ts`), validasi `src/registries/validator.ts` |
| 40–42 | `asset.vehicle.body-passenger` (`models/shells/body-passenger.{high,med,low}.glb`) | 3 file `.glb` Draco (`25k / 16k / 9k` tris) | Cangkang bodi aerodinamis Unibody Fastback/Sedan (`wheelbase = 2.70 m`, `track = 1.56 m`, `C_d ~ 0.25–0.30`): outer painted shell terpisah dari kaca kabin, headlamp LED cyan strip, taillamp LED merah, grill depan (ICE open-grille vs EV closed-aero fascia variant) | `VehicleAssembly.tsx#L80-L112,L440-L467` (mengganti `createBodyShellGeometry` untuk 6 config: `ICE-FWD`, `ICE-RWD`, `ICE-AWD`, `EV-FWD`, `EV-RWD`, `EV-DUAL-AWD`) |
| 43–45 | `asset.vehicle.body-utility-4wd` (`models/shells/body-utility-4wd.{high,med,low}.glb`) | 3 file `.glb` Draco (`25k / 16k / 9k` tris) | Cangkang bodi Utility Off-Road 4WD SUV (`wheelbase = 2.85 m`, `track = 1.60 m`, ground clearance tinggi `rockerY = 0.34 m`, wheel arch besar untuk ban `r_eff = 0.365 m`, roof rail, tow hooks) | `VehicleAssembly.tsx#L80-L112,L440-L467` khusus `vehicle.config.ice-4wd` |
| 46–48 | `asset.vehicle.shared-chassis-wheels` (`models/assemblies/shared-chassis-wheels.{high,med,low}.glb`) | 3 file `.glb` Draco (`55k / 38k / 24k` tris) | Paket bersama seluruh platform: Unibody rails, Front/Rear Subframes, 4-corner Suspension & Steering Rack, Braking System (Master Cylinder, ABS, Lines, Rotors, Calipers, Pads), & 4 Instanced Wheel/Hub/Tire corners | `3D_ASSET_SPECIFICATION.md#L32`, `VehicleAssembly.tsx#L469-L554,L1038-L1537` (dipakai semua 7 konfigurasi, dengan parameter skala wheelbase/track) |
| 49–51 | `asset.vehicle.chassis-ladder-4wd` (`models/assemblies/chassis-ladder-4wd.{high,med,low}.glb`) | 3 file `.glb` Draco (`24k / 17k / 10k` tris) | Paket sasis khusus `ICE-4WD`: Twin boxed steel ladder frame rails (`2.85 m` wheelbase), 4 crossmembers, skid plates, heavy-duty shock towers, & high-profile off-road tire/rim variant (`r_eff = 0.365 m`) | `VehicleAssembly.tsx#L476-L497` khusus `vehicle.config.ice-4wd` |
| 52–54 | `asset.ice.inline4-powerplant` (`models/assemblies/ice-inline4-cutaway.{high,med,low}.glb`) | 3 file `.glb` Draco (`42k / 29k / 18k` tris) | Paket mesin 2.0L NA Inline-4 cutaway (`B = 86 mm, S = 86 mm`): outer block/head shell clippable, 4 piston + ring + wrist pin + I-beam conrod + flat-plane crankshaft (`1-3-4-2`) + DOHC camshaft/16 valves + intake manifold/throttle body + 4-into-1 exhaust header + radiator + oil sump + fuel rail | `3D_ASSET_SPECIFICATION.md#L33`, `VehicleAssembly.tsx#L122-L321` (dipakai `ICE-FWD` [transverse 90°], `ICE-RWD`, `ICE-AWD`, `ICE-4WD` [longitudinal]) |
| 55–57 | `asset.ice.drivetrain-fwd-transaxle` (`models/assemblies/ice-drivetrain-fwd.{high,med,low}.glb`) | 3 file `.glb` Draco (`24k / 17k / 10k` tris) | Paket drivetrain `ICE-FWD`: Flywheel, Clutch Disc & Diaphragm Pressure Plate, Transverse 6-Speed Integrated Transaxle cutaway (input/counter shafts + helical ring gear `3.94:1`), Front Differential cutaway, CV joints & Front L/R half-shafts | `configs.ts#L111` (`rootAssemblyAssetId`), `VehicleAssembly.tsx#L568-L647` |
| 58–60 | `asset.ice.drivetrain-rwd` (`models/assemblies/ice-drivetrain-rwd.{high,med,low}.glb`) | 3 file `.glb` Draco (`24k / 17k / 10k` tris) | Paket drivetrain `ICE-RWD`: Longitudinal Flywheel/Clutch, 6-Speed Synchromesh Manual Gearbox cutaway, Front/Rear Cardan U-Joints, Main Longitudinal Driveshaft, 90° Hypoid Rear Differential cutaway, Rear CV/half-shafts | `configs.ts#L225` (`rootAssemblyAssetId`), `VehicleAssembly.tsx#L649-L808` |
| 61–63 | `asset.ice.drivetrain-awd` (`models/assemblies/ice-drivetrain-awd.{high,med,low}.glb`) | 3 file `.glb` Draco (`28k / 20k / 12k` tris) | Paket drivetrain `ICE-AWD`: Longitudinal 6-Speed Gearbox, Planetary/Bevel Center Differential cutaway, Front & Rear Propeller Shafts + U-Joints, Front & Rear Axle Differentials + 4 driven half-shafts | `configs.ts#L364` (`rootAssemblyAssetId`), `VehicleAssembly.tsx#L650-L828` |
| 64–66 | `asset.ice.drivetrain-4wd` (`models/assemblies/ice-drivetrain-4wd.{high,med,low}.glb`) | 3 file `.glb` Draco (`30k / 21k / 13k` tris) | Paket drivetrain `ICE-4WD`: Heavy-Duty 6-Speed Gearbox, 2-Speed Chain/Planetary Transfer Case cutaway (`2H/4H/4L` sliding engagement collar animated!), Front/Rear Propshafts, Heavy-Duty `4.10:1` Front & Rear Differentials + 4 driven axles | `configs.ts#L503` (`rootAssemblyAssetId`), `VehicleAssembly.tsx#L693-L828` |
| 67–69 | `asset.ev.battery-skate-pack` (`models/assemblies/ev-battery-pack.{high,med,low}.glb`) | 3 file `.glb` Draco (`22k / 15k / 9k` tris) | Paket baterai skateboard underfloor EV (`64.0 kWh` / `77.4 kWh` modul expandable): Extruded aluminum structural tray (clippable), 5–8 prismatic lithium-ion cell modules, liquid cold plate, BMS master controller PCB housing, HV orange PDU junction box, DC bus cabling & EV glycol thermal hoses | `3D_ASSET_SPECIFICATION.md#L35`, `VehicleAssembly.tsx#L835-L916` (dipakai `EV-FWD`, `EV-RWD`, `EV-DUAL-AWD`) |
| 70–72 | `asset.ev.e-axle-front` (`models/assemblies/ev-e-axle-front.{high,med,low}.glb`) | 3 file `.glb` Draco (`24k / 17k / 10k` tris) | Paket Front E-Axle 3-in-1 (`EV-FWD` 150 kW & `EV-DUAL-AWD` 110 kW): Front SiC/IGBT Traction Inverter cutaway, Front PMSM Motor cutaway (stator windings + IPM rotor), Two-Stage Helical Reduction Gearbox (`8.65:1` / `8.90:1`), Coaxial EV Front Differential + Front half-shafts | `configs.ts#L609` (`rootAssemblyAssetId`), `VehicleAssembly.tsx#L919-L975` |
| 73–75 | `asset.ev.e-axle-rear` (`models/assemblies/ev-e-axle-rear.{high,med,low}.glb`) | 3 file `.glb` Draco (`24k / 17k / 10k` tris) | Paket Rear E-Axle 3-in-1 (`EV-RWD` & `EV-DUAL-AWD` 150 kW): Rear Traction Inverter cutaway, Rear PMSM Motor cutaway, Two-Stage Helical Reduction Gearbox (`8.65:1`), Coaxial EV Rear Differential + Rear half-shafts | `configs.ts#L715` (`rootAssemblyAssetId`), `VehicleAssembly.tsx#L978-L1034` (dipakai bersama `asset.ev.e-axle-front` pada `EV-DUAL-AWD`) |

*(Catatan: Kategori 3 mencakup 1 `assets-manifest.json` + 2 Exterior Body Shells × 3 LOD + 10 Modular Assembly/Chassis Packages × 3 LOD = **37 file aset** `#39`–`#75`, termasuk dukungan varian grille ICE/EV pada `body-passenger` dan varian kapasitas `64 kWh` vs `77.4 kWh` pada `ev-battery-skate-pack`.)*

---

## Kategori 4 — 3D Individual Component Cutaway Meshes: Seluruh 76 Komponen Kanonik (76 Aset)

Setiap satu dari **76 komponen kanonik** di `apps/web/src/data/components.ts` dipetakan di bawah ini. File `.glb` individual memungkinkan **Isolation Mode (`Solo` / `Ghost`)**, **Exploded View bertahap (Stage 1–3)**, **Section Cut (`X/Y/Z`)**, dan **Raycast Selection** dengan `userData.canonicalId` yang akurat.

> **Legenda Status Saat Ini:** `PRIMITIVE` = saat ini hanya box/cylinder/sphere di `VehicleAssembly.tsx` (65 komponen) · **`MISSING_3D`** = **belum punya mesh 3D sama sekali** di `VehicleAssembly.tsx` (11 komponen — prioritas tinggi agar klik dari Assembly Hierarchy selalu menampilkan objek nyata!).

### 4A. Chassis Structure (5 Komponen)

| # | File Target (`public/assets/models/components/...`) | Canonical ID (`userData.canonicalId`) | Status | Spesifikasi Mesh, Cutaway & Pivot | Lokasi Pemasangan & Config |
| :-: | :--- | :--- | :---: | :--- | :--- |
| 76 | `structure/unibody.glb` | `vehicle.structure.unibody` | PRIMITIVE | Body-in-White (BIW) stamped AHSS floorpan, A/B/C pillars, rocker sills, shock towers, tunnel (ICE) vs flat floor (EV); clippable outer frame | `VehicleAssembly.tsx#L498-L514` (`ICE-FWD/RWD/AWD`, `EV-*`) |
| 77 | `structure/ladder-frame.glb` | `vehicle.structure.ladder-frame` | PRIMITIVE | Twin boxed C-channel steel rails (`L = 3.95 m`), 4 tubular/stamped crossmembers, body mounts, skid plate, tow brackets | `VehicleAssembly.tsx#L476-L497` (`ICE-4WD`) |
| 78 | `structure/front-subframe.glb` | `vehicle.structure.front-subframe` | PRIMITIVE | Hydroformed front cradle H-frame dengan mounting boss control arm, steering rack & rubber isolator bushings | `VehicleAssembly.tsx#L518-L535` (Semua 7 config) |
| 79 | `structure/rear-subframe.glb` | `vehicle.structure.rear-subframe` | PRIMITIVE | Rear multi-link cradle frame dengan bracket rear differential / rear e-axle & bushing mounts | `VehicleAssembly.tsx#L537-L554` (Semua 7 config) |
| 80 | `structure/powertrain-mounts.glb` | `vehicle.structure.powertrain-mounts` | **MISSING_3D** | 3–4 hydraulic elastomeric engine/e-axle mounts + dogbone torque strut (karet hitam + bracket cast aluminum) | **Tambahan baru di `VehicleAssembly.tsx`** di antara `front/rear-subframe` & mesin/e-axle (Semua 7 config) |

### 4B. ICE Powerplant, Fuel, Intake, Exhaust, Cooling & Lubrication (12 Komponen)

| # | File Target (`public/assets/models/components/...`) | Canonical ID (`userData.canonicalId`) | Status | Spesifikasi Mesh, Cutaway & Pivot | Lokasi Pemasangan & Config |
| :-: | :--- | :--- | :---: | :--- | :--- |
| 81 | `ice/engine-assembly-envelope.glb` | `ice.engine.assembly` | **MISSING_3D** | Root assembly wireframe/bounding mount & belt-drive front accessory assembly (alternator, pulleys, timing cover) pembungkus blok I4 | **Tambahan wrapper `CadPart` di `Inline4CutawayEngine`** (`VehicleAssembly.tsx#L122-L168`) (`ICE-*`) |
| 82 | `ice/engine-block.glb` | `ice.engine.block` | PRIMITIVE | Cast aluminum inline-4 block (`B=86 mm`, 4 cylinder liners baja, water jackets terbuka di sisi cutaway, main bearing caps); `clippable: true` | `VehicleAssembly.tsx#L169-L183` (`ICE-*`) |
| 83 | `ice/engine-cylinder-head.glb` | `ice.engine.cylinder-head` | PRIMITIVE | DOHC 16-valve aluminum head dengan pent-roof combustion chambers, 4 spark plugs + ignition coils, intake/exhaust ports cutaway; `clippable: true` | `VehicleAssembly.tsx#L186-L200` (`ICE-*`) |
| 84 | `ice/engine-piston.glb` | `ice.engine.piston` | PRIMITIVE | Forged aluminum piston (`Ø 86 mm`) dengan valve reliefs, 3 piston ring grooves, compression/oil rings & wrist pin (di-instance ×4); `clipExclude: true` | `VehicleAssembly.tsx#L205-L221` (`ICE-*`, animasi reciprocate 1-3-4-2) |
| 85 | `ice/engine-connecting-rod.glb` | `ice.engine.connecting-rod` | PRIMITIVE | Forged steel I-beam connecting rod dengan small-end bushing & split big-end cap + bolts; pivot tepat di center big-end/small-end (di-instance ×4) | `VehicleAssembly.tsx#L222-L238` (`ICE-*`, animasi slider-crank) |
| 86 | `ice/engine-crankshaft.glb` | `ice.engine.crankshaft` | PRIMITIVE | Counterweighted flat-plane I4 crankshaft (`r_c = 43 mm`, 5 main journals, 4 crankpins 180° phase, timing sprocket, rear flange); pivot tepat di main bearing axis | `VehicleAssembly.tsx#L243-L262` (`ICE-*`, rotasi `theta`) |
| 87 | `ice/engine-valvetrain.glb` | `ice.engine.valvetrain` | PRIMITIVE | Twin overhead camshafts (intake + exhaust lobes), timing chain/belt + tensioner, 16 poppet valves + valve springs & cam followers; pivot di axis cam | `VehicleAssembly.tsx#L265-L276` (`ICE-*`, rotasi `0.5 * theta`) |
| 88 | `ice/intake-manifold.glb` | `ice.intake.manifold` | PRIMITIVE | Airbox duct, butterfly throttle body (katup bergerak sesuai `u_th`), plenum chamber & 4 curved tuned intake runners | `VehicleAssembly.tsx#L279-L290` (`ICE-*`) |
| 89 | `ice/fuel-delivery-system.glb` | `ice.fuel.delivery-system` | **MISSING_3D** | Rear underseat fuel tank (semi-transparan amber), in-tank fuel pump, underbody fuel feed line, billet fuel rail & 4 electromagnetic injectors | **Tambahan baru di `VehicleAssembly.tsx`** pada grup `{isIce}` (`ICE-*`) |
| 90 | `ice/exhaust-manifold-system.glb` | `ice.exhaust.manifold-system` | PRIMITIVE | 4-into-1 tubular stainless exhaust header, catalytic converter canister (cutaway honeycomb substrate), mid-pipe, muffler & tailpipe | `VehicleAssembly.tsx#L293-L304` (`ICE-*`) |
| 91 | `ice/cooling-radiator-loop.glb` | `ice.cooling.radiator-loop` | PRIMITIVE | Crossflow aluminum finned radiator, dual electric cooling fans, upper/lower silicone hoses, thermostat housing & belt-driven water pump | `VehicleAssembly.tsx#L307-L318` (`ICE-*`) |
| 92 | `ice/lubrication-oil-circuit.glb` | `ice.lubrication.oil-circuit` | **MISSING_3D** | Finned wet-sump oil pan (cutaway), oil pickup strainer, gerotor oil pump, spin-on oil filter canister & highlighted internal oil gallery tubes | **Tambahan baru di `Inline4CutawayEngine`** di bawah blok mesin (`ICE-*`) |

### 4C. EV Energy Storage, Power Electronics & Electric Drive (12 Komponen)

| # | File Target (`public/assets/models/components/...`) | Canonical ID (`userData.canonicalId`) | Status | Spesifikasi Mesh, Cutaway & Pivot | Lokasi Pemasangan & Config |
| :-: | :--- | :--- | :---: | :--- | :--- |
| 93 | `ev/battery-pack.glb` | `ev.battery.pack` | PRIMITIVE | Rakitan penuh baterai traksi 400 V (interconnect busbars, service disconnect plug, pyro-fuse, frame modul); mendukung varian 64 kWh & 77.4 kWh | `VehicleAssembly.tsx#L857-L878` (`EV-FWD`, `EV-RWD`, `EV-DUAL-AWD`) |
| 94 | `ev/battery-enclosure.glb` | `ev.battery.enclosure` | PRIMITIVE | Extruded aluminum skateboard crush tray dengan side impact ribs, mounting flanges ke rocker sills & top sealed lid; `clippable: true` | `VehicleAssembly.tsx#L838-L856` (`EV-*`) |
| 95 | `ev/battery-cell-module.glb` | `ev.battery.cell-module` | **MISSING_3D** | Modular prismatic/pouch lithium-ion cell stack (12–24 sel per modul, aluminium compression plates, sense harness, nickel busbar welds), cutaway 1 sel memperlihatkan jelly-roll/electrode layers | **Tambahan `CadPart` anak di dalam `ev.battery.pack`** di `VehicleAssembly.tsx#L864-L877` (`EV-*`) |
| 96 | `ev/bms-controller.glb` | `ev.bms.controller` | PRIMITIVE | Master BMS aluminum ECU enclosure cutaway memperlihatkan PCB hijau-gelap, mikrokontroler, opto-isolator & konektor CAN/HV sense | `VehicleAssembly.tsx#L881-L892` (`EV-*`) |
| 97 | `ev/hv-pdu-cabling.glb` | `ev.hv.pdu-cabling` | PRIMITIVE | HV Junction Box / PDU cutaway (main contactors + pre-charge resistor) + kabel busbar 400 V berpelindung corrugated safety orange `#F97316` dengan konektor HV ber-interlock | `VehicleAssembly.tsx#L895-L916` (`EV-*`, cabang depan/belakang/dual) |
| 98 | `ev/thermal-battery-motor-loop.glb` | `ev.thermal.battery-motor-loop` | **MISSING_3D** | Under-pack serpentine aluminum liquid cold plate, front compact EV radiator/chiller, electric coolant pump, 4-way thermal valve & glycol hoses ke inverter dan motor | **Tambahan baru di `VehicleAssembly.tsx`** pada grup `{!isIce}` (`EV-*`) |
| 99 | `ev/inverter-front.glb` | `ev.inverter.front` | PRIMITIVE | Front 3-phase SiC/IGBT inverter housing (fin pendingin aluminium + cutaway memperlihatkan DC-link film capacitor, 6 power modules & 3-phase busbars U/V/W) | `VehicleAssembly.tsx#L921-L932` (`EV-FWD`, `EV-DUAL-AWD`) |
| 100 | `ev/inverter-rear.glb` | `ev.inverter.rear` | PRIMITIVE | Rear 3-phase SiC/IGBT inverter housing (150 kW rating) dengan konektor HV DC & 3-phase AC output langsung ke rear motor | `VehicleAssembly.tsx#L980-L991` (`EV-RWD`, `EV-DUAL-AWD`) |
| 101 | `ev/motor-front.glb` | `ev.motor.front` | PRIMITIVE | Front e-axle PMSM housing cutaway (`clippable: true`) + copper hairpin stator windings + laminated steel rotor dengan V-shaped permanent magnets; pivot di shaft axis | `VehicleAssembly.tsx#L933-L949` (`EV-FWD`, `EV-DUAL-AWD`, rotasi `omega_motor`) |
| 102 | `ev/motor-rear.glb` | `ev.motor.rear` | PRIMITIVE | Rear e-axle 150 kW PMSM housing cutaway (diameter sedikit lebih besar `r = 0.155 m`) + hairpin copper stator + IPM rotor + resolver sensor; pivot di shaft axis | `VehicleAssembly.tsx#L992-L1008` (`EV-RWD`, `EV-DUAL-AWD`) |
| 103 | `ev/motor-pmsm-reference.glb` | `ev.motor.pmsm` | **MISSING_3D** | Model cutaway edukasi khusus PMSM (menonjolkan kutub magnet permanen NdFeB N/S berwarna biru/merah di dalam laminasi rotor untuk kontras vs ACIM) | **Tambahan/swap mode Isolation di `VehicleAssembly.tsx`** saat `ev.motor.pmsm` dipilih di Anatomy / Insights (`EV-*`) |
| 104 | `ev/motor-induction-reference.glb` | `ev.motor.induction` | **MISSING_3D** | Model cutaway edukasi khusus AC Induction Motor (menonjolkan *squirrel-cage* aluminum/copper rotor bars & end-rings tanpa magnet permanen) | **Tambahan/swap mode Isolation di `VehicleAssembly.tsx`** saat `ev.motor.induction` dipilih (`EV-DUAL-AWD`) |

### 4D. Transmission, Clutch, Driveshafts, Differentials & Axle Half-Shafts (26 Komponen)

| # | File Target (`public/assets/models/components/...`) | Canonical ID (`userData.canonicalId`) | Status | Spesifikasi Mesh, Cutaway & Pivot | Lokasi Pemasangan & Config |
| :-: | :--- | :--- | :---: | :--- | :--- |
| 105 | `drivetrain/clutch-flywheel.glb` | `ice.clutch.flywheel` | PRIMITIVE | Balanced steel/dual-mass flywheel dengan starter ring gear teeth & machined friction face; pivot di crankshaft axis | `VehicleAssembly.tsx#L568-L586` (`ICE-*`) |
| 106 | `drivetrain/clutch-disc-pressure-plate.glb` | `ice.clutch.disc-pressure-plate` | PRIMITIVE | Organic-lined friction disc (torsion damper springs terlihat), diaphragm spring fingers, pressure plate cover & throw-out bearing | `VehicleAssembly.tsx#L588-L606` (`ICE-*`) |
| 107 | `drivetrain/manual-gearbox-6spd.glb` | `ice.transmission.manual.gear-set` | PRIMITIVE | Longitudinal 6-speed gearbox cutaway housing (`clippable: true`), input shaft, layshaft, mainshaft, 6 helical gear pairs + reverse idler + brass synchromesh rings & shift forks | `VehicleAssembly.tsx#L651-L669` (`ICE-RWD`, `ICE-AWD`, `ICE-4WD`) |
| 108 | `drivetrain/transaxle-fwd.glb` | `ice.transmission.transaxle` | PRIMITIVE | Transverse aluminum transaxle cutaway (`clippable: true`) menggabungkan 6-speed parallel shafts + helical ring gear final drive `3.94:1` | `VehicleAssembly.tsx#L610-L628` (`ICE-FWD`) |
| 109 | `drivetrain/automatic-transmission-conceptual.glb` | `ice.transmission.automatic-conceptual` | **MISSING_3D** | Cutaway konseptual transmisi otomatis: Hydrodynamic Torque Converter (impeller, turbine, stator vanes) + Ravigneaux/Simpson planetary gearset + multi-plate clutch packs | **Tambahan/swap mode Isolation di `VehicleAssembly.tsx`** saat `ice.transmission.automatic-conceptual` dipilih (`ICE-*`) |
| 110 | `drivetrain/ev-reduction-gearbox-front.glb` | `ev.transmission.reduction-gearbox-front` | PRIMITIVE | Two-stage precision helical reduction gearset (`8.65:1` / `8.90:1`) dalam compact cast aluminum cutaway case; pivot sejajar front motor shaft | `VehicleAssembly.tsx#L950-L961` (`EV-FWD`, `EV-DUAL-AWD`) |
| 111 | `drivetrain/ev-reduction-gearbox-rear.glb` | `ev.transmission.reduction-gearbox-rear` | PRIMITIVE | Two-stage precision helical reduction gearset (`8.65:1`) dalam compact rear e-axle cutaway case | `VehicleAssembly.tsx#L1009-L1020` (`EV-RWD`, `EV-DUAL-AWD`) |
| 112 | `drivetrain/universal-joint.glb` | `drivetrain.common.universal-joint` | PRIMITIVE | Cardan U-joint dengan forged yokes, cross trunnion & needle bearing caps; pivot tepat di pusat silang trunnion | `VehicleAssembly.tsx#L715-L732` (`ICE-RWD`, `ICE-AWD`, `ICE-4WD`) |
| 113 | `drivetrain/driveshaft-main.glb` | `drivetrain.common.driveshaft-main` | PRIMITIVE | Balanced tubular steel/aluminum longitudinal propeller shaft dengan slip-yoke spline & balancing weights; pivot di sumbu longitudinal | `VehicleAssembly.tsx#L733-L768` (`ICE-RWD`) |
| 114 | `drivetrain/driveshaft-front.glb` | `drivetrain.common.driveshaft-front` | PRIMITIVE | Forward propeller shaft dari center diff / transfer case ke front differential dengan end yokes | `VehicleAssembly.tsx#L771-L788` (`ICE-AWD`, `ICE-4WD`) |
| 115 | `drivetrain/driveshaft-rear.glb` | `drivetrain.common.driveshaft-rear` | PRIMITIVE | Rearward propeller shaft dari center diff / transfer case ke rear differential dengan slip-yoke spline | `VehicleAssembly.tsx#L733-L768` (`ICE-AWD`, `ICE-4WD`) |
| 116 | `drivetrain/diff-fwd-front.glb` | `drivetrain.fwd.front-differential` | PRIMITIVE | Coaxial helical ring-gear bevel differential cutaway (carrier cage, 2 spider pinions, 2 side gears) di dalam transaxle | `VehicleAssembly.tsx#L629-L646` (`ICE-FWD`) |
| 117 | `drivetrain/diff-rwd-rear.glb` | `drivetrain.rwd.rear-differential` | PRIMITIVE | 90° hypoid cast-iron pumpkin housing cutaway (`clippable: true`), hypoid pinion + crown ring gear (`3.94:1`), spider carrier & optional LSD clutch plates | `VehicleAssembly.tsx#L791-L808` (`ICE-RWD`) |
| 118 | `drivetrain/diff-awd-center.glb` | `drivetrain.awd.center-differential` | PRIMITIVE | Planetary/bevel center differential cutaway dengan sun/planet/ring carrier + viscous/LSD coupling pack & front output drop chain | `VehicleAssembly.tsx#L672-L691` (`ICE-AWD`) |
| 119 | `drivetrain/diff-awd-front.glb` | `drivetrain.awd.front-differential` | PRIMITIVE | Compact front axle hypoid differential cutaway (`3.94:1`) + output flanges | `VehicleAssembly.tsx#L811-L828` (`ICE-AWD`) |
| 120 | `drivetrain/diff-awd-rear.glb` | `drivetrain.awd.rear-differential` | PRIMITIVE | Rear axle hypoid differential cutaway (`3.94:1`) berpendingin sirip | `VehicleAssembly.tsx#L791-L808` (`ICE-AWD`) |
| 121 | `drivetrain/transfer-case-4wd.glb` | `drivetrain.4wd.transfer-case` | PRIMITIVE | Heavy-duty finned aluminum 2-speed transfer case cutaway (`clippable: true`): planetary `2.48:1` low-range gearset, wide Hy-Vo silent chain, front output drop & animated 2H/4H/4L mode selector collar | `VehicleAssembly.tsx#L693-L712` (`ICE-4WD`) |
| 122 | `drivetrain/diff-4wd-front.glb` | `drivetrain.4wd.front-differential` | PRIMITIVE | Heavy-duty off-road `4.10:1` front axle differential cutaway dengan locker actuator housing | `VehicleAssembly.tsx#L811-L828` (`ICE-4WD`) |
| 123 | `drivetrain/diff-4wd-rear.glb` | `drivetrain.4wd.rear-differential` | PRIMITIVE | Heavy-duty off-road `4.10:1` rear axle differential cutaway dengan solid ribbed cover & spool/locker collar | `VehicleAssembly.tsx#L791-L808` (`ICE-4WD`) |
| 124 | `drivetrain/diff-ev-front.glb` | `drivetrain.ev.front-differential` | PRIMITIVE | Ultra-compact coaxial EV front differential cutaway terintegrasi dengan final helical bull gear | `VehicleAssembly.tsx#L962-L973` (`EV-FWD`, `EV-DUAL-AWD`) |
| 125 | `drivetrain/diff-ev-rear.glb` | `drivetrain.ev.rear-differential` | PRIMITIVE | Ultra-compact coaxial EV rear differential cutaway (150 kW torque rating) | `VehicleAssembly.tsx#L1021-L1032` (`EV-RWD`, `EV-DUAL-AWD`) |
| 126 | `drivetrain/cv-joint.glb` | `drivetrain.common.cv-joint` | PRIMITIVE | Rzeppa 6-ball CV joint dengan corrugated rubber boot (setengah cutaway memperlihatkan cage & 6 steel balls) | `VehicleAssembly.tsx#L1286-L1303` (Semua 7 config pada sudut driven) |
| 127 | `drivetrain/axle-shaft-front-left.glb` | `drivetrain.common.axle-shaft-front-left` | PRIMITIVE | Solid alloy front-left splined half-shaft dengan inner/outer spline stubs | `VehicleAssembly.tsx#L1268-L1285` (`ICE-FWD/AWD/4WD`, `EV-FWD/DUAL`) |
| 128 | `drivetrain/axle-shaft-front-right.glb` | `drivetrain.common.axle-shaft-front-right` | PRIMITIVE | Solid alloy front-right half-shaft (termasuk intermediate carrier bearing bracket untuk layout transverse) | `VehicleAssembly.tsx#L1268-L1285` (`ICE-FWD/AWD/4WD`, `EV-FWD/DUAL`) |
| 129 | `drivetrain/axle-shaft-rear-left.glb` | `drivetrain.common.axle-shaft-rear-left` | PRIMITIVE | Rear-left splined axle shaft penghubung rear differential ke hub RL | `VehicleAssembly.tsx#L1268-L1285` (`ICE-RWD/AWD/4WD`, `EV-RWD/DUAL`) |
| 130 | `drivetrain/axle-shaft-rear-right.glb` | `drivetrain.common.axle-shaft-rear-right` | PRIMITIVE | Rear-right splined axle shaft penghubung rear differential ke hub RR | `VehicleAssembly.tsx#L1268-L1285` (`ICE-RWD/AWD/4WD`, `EV-RWD/DUAL`) |

### 4E. Suspension, Steering, Braking, Wheels & Axles (21 Komponen)

| # | File Target (`public/assets/models/components/...`) | Canonical ID (`userData.canonicalId`) | Status | Spesifikasi Mesh, Cutaway & Pivot | Lokasi Pemasangan & Config |
| :-: | :--- | :--- | :---: | :--- | :--- |
| 131 | `chassis/front-control-arm.glb` | `vehicle.suspension.front-control-arm` | PRIMITIVE | Forged aluminum lower A-arm (wishbone) dengan 2 rubber subframe bushings & outboard ball joint stud + steering knuckle upright | `VehicleAssembly.tsx#L1308-L1329` (Semua 7 config, FL/FR) |
| 132 | `chassis/rear-control-arm.glb` | `vehicle.suspension.rear-control-arm` | PRIMITIVE | Multi-link rear control arm assembly (lower H-arm, upper camber link, toe control link, rear upright carrier) | `VehicleAssembly.tsx#L1308-L1329` (Semua 7 config, RL/RR) |
| 133 | `chassis/coil-spring.glb` | `vehicle.suspension.coil-spring` | PRIMITIVE | Precision helical spring steel coil dengan flat-ground top/bottom perches & rubber spring pads (morph-target/scale-ready untuk animasi jounce) | `VehicleAssembly.tsx#L1332-L1348` (mengganti `createHelixCoilGeometry` di `materials.ts`) |
| 134 | `chassis/damper.glb` | `vehicle.suspension.damper` | PRIMITIVE | Monotube telescopic hydraulic shock absorber (cutaway setengah tabung memperlihatkan piston, shim valve stack, chrome rod & gas chamber) | `VehicleAssembly.tsx#L1350-L1367` (Semua 7 config, 4 sudut) |
| 135 | `chassis/anti-roll-bar.glb` | `vehicle.suspension.anti-roll-bar` | PRIMITIVE | U-shaped torsion sway bar dengan 2 chassis D-bushings & vertical ball-joint end links | `VehicleAssembly.tsx#L1122-L1139` (Semua 7 config, depan & belakang) |
| 136 | `chassis/steering-column-wheel.glb` | `vehicle.steering.column-wheel` | PRIMITIVE | Sport-engineering 3-spoke flat-bottom steering wheel (top center cyan marker) + collapsible steering shaft & firewall intermediate U-joint | `VehicleAssembly.tsx#L1058-L1087` (Semua 7 config) |
| 137 | `chassis/steering-rack-pinion.glb` | `vehicle.steering.rack-pinion` | PRIMITIVE | Cast aluminum steering rack housing (cutaway jendela kecil memperlihatkan meshing helical pinion & toothed rack) + bellows boots + EPS motor pod | `VehicleAssembly.tsx#L1039-L1056` (Semua 7 config) |
| 138 | `chassis/steering-tie-rod.glb` | `vehicle.steering.tie-rod` | PRIMITIVE | Inner ball joint, threaded adjustment sleeve, locknut & outer tie-rod end berpasangan L/R | `VehicleAssembly.tsx#L1090-L1119` (Semua 7 config) |
| 139 | `chassis/brake-pedal-booster.glb` | `vehicle.braking.pedal-booster` | PRIMITIVE | Firewall-mounted vacuum diaphragm booster drum (atau electro-hydraulic EV booster housing), pushrod clevis & forged aluminum brake pedal lever | `VehicleAssembly.tsx#L1142-L1171` (Semua 7 config) |
| 140 | `chassis/brake-master-cylinder.glb` | `vehicle.braking.master-cylinder` | PRIMITIVE | Tandem dual-circuit master cylinder cutaway (primary + secondary pistons, return springs) + translucent DOT 4 fluid reservoir cap | `VehicleAssembly.tsx#L1173-L1190` (Semua 7 config) |
| 141 | `chassis/brake-abs-modulator.glb` | `vehicle.braking.abs-modulator` | PRIMITIVE | Machined aluminum ABS hydraulic control block (8 solenoid valve bosses), electric return pump cylinder & black ECU cover dengan 6 brake line ports | `VehicleAssembly.tsx#L1192-L1209` (Semua 7 config) |
| 142 | `chassis/brake-hydraulic-lines.glb` | `vehicle.braking.hydraulic-lines` | PRIMITIVE | Dual-diagonal steel hardlines sepanjang chassis rail + braided stainless flex hoses ke 4 kaliper roda dengan brass flare fittings | `VehicleAssembly.tsx#L1211-L1250` (Semua 7 config) |
| 143 | `chassis/brake-caliper.glb` | `vehicle.braking.caliper` | PRIMITIVE | 4-piston fixed monoblock anodized red (`#EF4444`) aluminum caliper (sisi cutaway opsional memperlihatkan piston hidrolik & dust boot) + bleed nipple | `VehicleAssembly.tsx#L1389-L1406` (Semua 7 config, 4 sudut) |
| 144 | `chassis/brake-pads.glb` | `vehicle.braking.pads` | PRIMITIVE | Sepasang steel-backed ceramic composite brake pads dengan center heat-expansion slot, chamfered edges & anti-squeal shims | `VehicleAssembly.tsx#L1408-L1425` (Semua 7 config, 4 sudut) |
| 145 | `chassis/brake-disc-rotor.glb` | `vehicle.braking.disc-rotor` | PRIMITIVE | Radially vented cast-iron disc rotor (`Ø 330 mm`) dengan internal directional cooling vanes terlihat di tepi, slotted friction ring & aluminum hat bell | `VehicleAssembly.tsx#L1370-L1387` (Semua 7 config, 4 sudut) |
| 146 | `chassis/wheel-rim.glb` | `vehicle.wheel.rim` | PRIMITIVE | Flow-formed 18" split-5-spoke machined titanium alloy rim (varian passenger & varian 17" rugged 6-spoke untuk `ICE-4WD`) + 5 lug nuts + center cap logo KINERA; pivot di hub axis | `VehicleAssembly.tsx#L1448-L1483` (Semua 7 config, `InstancedMesh` ×4) |
| 147 | `chassis/wheel-hub-bearing.glb` | `vehicle.wheel.hub-bearing` | PRIMITIVE | Double-row angular-contact wheel bearing unit (cutaway memperlihatkan steel bearing balls), splined center bore, 5 wheel studs & ABS tone ring | `VehicleAssembly.tsx#L1428-L1445` (Semua 7 config, 4 sudut) |
| 148 | `chassis/wheel-tire.glb` | `vehicle.wheel.tire` | PRIMITIVE | Radial pneumatic tire dengan profil bahu realistis, circumferential rain grooves & shoulder blocks (2 ukuran: `r_eff = 0.315 m` passenger & `0.365 m` A/T 4WD); pivot di wheel axis | `VehicleAssembly.tsx#L1486-L1515` (Semua 7 config, `InstancedMesh` ×4) |
| 149 | `chassis/wheel-contact-patch.glb` | `vehicle.wheel.contact-patch` | PRIMITIVE | Mesh planar terdeformasi elastis dengan zona adhesi depan & micro-slip belakang + garis vektor gaya $F_x, F_y$ | `VehicleAssembly.tsx#L1518-L1534` (Semua 7 config, 4 sudut) |
| 150 | `chassis/axle-front-assembly-overlay.glb` | `vehicle.axle.front` | **MISSING_3D** | Bracket/beam hologram-teknis garis dimensi *track width* $t$, garis *kingpin/steer axis* & indikator beban $F_{z,F}$ untuk agregasi logis Front Axle | **Tambahan `CadPart` di `VehicleAssembly.tsx`** saat `vehicle.axle.front` dipilih/disorot (Semua 7 config) |
| 151 | `chassis/axle-rear-assembly-overlay.glb` | `vehicle.axle.rear` | **MISSING_3D** | Bracket/beam hologram-teknis garis dimensi *track width* $t$, indikator beban $F_{z,R}$ & penanda propulsi belakang untuk agregasi logis Rear Axle | **Tambahan `CadPart` di `VehicleAssembly.tsx`** saat `vehicle.axle.rear` dipilih/disorot (Semua 7 config) |

---

## Kategori 5 — 3D Hero Cutaway Close-Up & Interactive Mechanism Models (14 Aset)

Model 3D berdetail tinggi (*hero showcase* khusus saat pengguna masuk ke **Isolation Mode / Solo** di `VehicleAnatomyPage.tsx` atau modal close-up mekanisme di `PowertrainJourneyPage.tsx` / `InsightsPage.tsx`). Tidak dimuat bersamaan saat tampilan full-vehicle agar tetap di bawah 150k tris (`KIN-3D-024`), melainkan *lazy-loaded* saat diisolasi.

| # | Nama File Target (`public/assets/models/cutaways/...`) | Format & Tris | Detail Mekanisme Internal | Digunakan Di Mana Saat Pemasangan |
| :-: | :--- | :---: | :--- | :--- |
| 152 | `cutaway-ice-single-cylinder-4stroke.glb` | `.glb` Draco (~28k tris) | 1 silinder transparan penuh: piston, 3 ring, connecting rod, crank throw, 2 intake + 2 exhaust valves, pegas katup, spark plug animatable, zona warna 4 langkah (Intake biru, Comp amber, Power merah-oranye, Exhaust abu) | `VehicleAnatomyPage.tsx` (Isolation `ice.engine.piston`), `PowertrainJourneyPage.tsx` (Stage `ice-four-stroke`), `InsightsPage.tsx` (`insight.powertrain.four-stroke-cycle`) |
| 153 | `cutaway-diff-open-bevel.glb` | `.glb` Draco (~22k tris) | Open bevel differential terbuka: ring gear, pinion, carrier cage, 2 spider bevel gears & 2 side gears dengan animasi perbedaan kecepatan $\omega_L \neq \omega_R$ | `VehicleAnatomyPage.tsx` (Isolation differential), `PowertrainSimTab.tsx` (mode `OPEN`), `ANIMATION_SYSTEM.md` (`anim.inspection.differential-action`) |
| 154 | `cutaway-diff-lsd-clutchpack.glb` | `.glb` Draco (~26k tris) | Limited-Slip Differential (LSD) cutaway: pressure rings, ramp angles, multi-plate friction clutch pack & preload Belleville spring | `PowertrainSimTab.tsx` (mode `LSD`), `InsightsPage.tsx` (`insight.powertrain.differential-operation`) |
| 155 | `cutaway-diff-locked-spool.glb` | `.glb` Draco (~20k tris) | Differential dengan dog-clutch locking collar / pneumatic locker yang mengunci side gear secara kaku ($\omega_L = \omega_R$) | `PowertrainSimTab.tsx` (mode `LOCKED`), `VehicleAnatomyPage.tsx` (`drivetrain.4wd.rear-differential`) |
| 156 | `cutaway-gearbox-6spd-synchromesh.glb` | `.glb` Draco (~38k tris) | Gearbox manual 6-percepatan + Reverse terbuka: input shaft, layshaft, mainshaft, 6 pasang helical gears, 3 synchronizer hubs/sleeves bergerak saat gear `1..6` diubah | `VehicleAnatomyPage.tsx` (Isolation `ice.transmission.manual.gear-set`), `PowertrainJourneyPage.tsx` (`ice-gearbox`) |
| 157 | `cutaway-automatic-torque-converter-planetary.glb` | `.glb` Draco (~35k tris) | Torque converter cutaway (impeller, turbine, stator + jalur aliran fluida ATF) terhubung ke compound planetary gearset + wet clutch packs | `VehicleAnatomyPage.tsx` (Isolation `ice.transmission.automatic-conceptual`), `LibraryPage.tsx` (Module 3) |
| 158 | `cutaway-transfer-case-2h-4h-4l.glb` | `.glb` Draco (~32k tris) | Transfer case 4WD terbuka: input shaft, planetary `2.48:1` low-range carrier, shift fork 2H/4H/4L, silent Hy-Vo drive chain & front output sprocket | `VehicleAnatomyPage.tsx` & `PowertrainJourneyPage.tsx` saat `ICE-4WD` switching `2H` ↔ `4H` ↔ `4L` |
| 159 | `cutaway-ev-pmsm-rotor-stator.glb` | `.glb` Draco (~30k tris) | Motor PMSM terbelah 90°: laminasi stator, belitan tembaga hairpin 3-fasa (U/V/W color-coded), rotor interior permanent magnets (V-shaped N/S NdFeB) & panah medan magnet berputar | `VehicleAnatomyPage.tsx` (Isolation `ev.motor.pmsm` / `ev.motor.front` / `ev.motor.rear`), `InsightsPage.tsx` (`insight.ev.pmsm`) |
| 160 | `cutaway-ev-induction-squirrel-cage.glb` | `.glb` Draco (~26k tris) | Motor AC Induction terbelah 90°: belitan stator 3-fasa + rotor sangkar tupai (*skewed aluminum/copper bars* + end rings tanpa magnet permanen) | `VehicleAnatomyPage.tsx` (Isolation `ev.motor.induction`), `InsightsPage.tsx` (`insight.ev.induction-motor`) |
| 161 | `cutaway-ev-inverter-igbt-sic.glb` | `.glb` Draco (~24k tris) | Inverter traksi terbuka: DC-link film capacitor bank, 6 modul SiC/IGBT half-bridge di atas pin-fin liquid heatsink, gate driver PCB & busbar AC 3-fasa | `VehicleAnatomyPage.tsx` (Isolation `ev.inverter.front` / `rear`), `PowertrainJourneyPage.tsx` (`ev-inverter`) |
| 162 | `cutaway-ev-battery-cell-thermal.glb` | `.glb` Draco (~22k tris) | 1 modul baterai cutaway memperlihatkan sel prismatik, lapisan katoda/anoda/separator, cell-balancing harness BMS & saluran fluida cooling cold plate | `VehicleAnatomyPage.tsx` (Isolation `ev.battery.cell-module` / `ev.thermal.battery-motor-loop`), `InsightsPage.tsx` (`insight.ev.battery-architecture`) |
| 163 | `cutaway-rzeppa-cv-joint.glb` | `.glb` Draco (~18k tris) | Rzeppa CV joint terbuka dengan outer race, inner race, ball cage & 6 bola baja yang mengartikulasi sudut belok secara halus | `VehicleAnatomyPage.tsx` (Isolation `drivetrain.common.cv-joint`), `LibraryPage.tsx` (Module 4) |
| 164 | `cutaway-steering-rack-pinion.glb` | `.glb` Draco (~20k tris) | Rack-and-pinion cutaway memperlihatkan gigi helical pinion menggerakkan batang rack linear + motor assist EPS | `VehicleAnatomyPage.tsx` (Isolation `vehicle.steering.rack-pinion`), `InsightsPage.tsx` (`insight.architecture.steering`) |
| 165 | `cutaway-brake-caliper-vented-rotor.glb` | `.glb` Draco (~24k tris) | Kaliper 4-piston terbelah memperlihatkan ruang minyak rem DOT 4, piston mendorong pad ke permukaan disc rotor berventilasi internal | `VehicleAnatomyPage.tsx` (Isolation `vehicle.braking.caliper` / `pads` / `disc-rotor`), `LibraryPage.tsx` (Module 10) |

---

## Kategori 6 — 3D Studio Stage, Calibration Rig, Gizmos & Dynamic Physics Overlays (16 Aset)

**Status Saat Ini:** `KineraViewport.tsx#L142-L156` hanya memakai `<Grid>` Drei standar dan 1 `ringGeometry` polos; `PowerFlowOverlay.tsx` memakai `TubeGeometry` + `sphereGeometry` polos. Aset-aset ini meningkatkan kesan *Premium Automotive Engineering Laboratory* (`KIN-3D-001`, `KIN-3D-003`, `ANIMATION_SYSTEM.md`).

| # | Nama File Target (`public/assets/models/stage/...`) | Format & Spesifikasi | Deskripsi Visual Aset | Digunakan Di Mana Saat Pemasangan |
| :-: | :--- | :--- | :--- | :--- |
| 166 | `lab-turntable-platform.glb` | `.glb` Draco (~3.5k tris) | Platform meja putar laboratorium rekayasa berdiameter `5.4 m` dengan bevel titanium `#262F3D`, cincin LED cyan tepi, dan tanda sudut derajat setiap 15° | `KineraViewport.tsx#L153-L156` (mengganti ring polos di Overview & Anatomy) |
| 167 | `lab-floor-calibration-ticks.glb` | `.glb` / Decal plane (~1k tris) | Penanda kisi metrik $0.5\text{ m}$ / $1.0\text{ m}$ dengan label angka jarak (`-2m, -1m, 0, +1m, +2m`) di lantai studio | `KineraViewport.tsx#L142-L152` (`VISUAL_IDENTITY.md#L30`) |
| 168 | `gizmo-iso8855-axis-triad.glb` | `.glb` (~1.2k tris) | Panah 3-sumbu ISO 8855 berlabel (`+X` Emerald Forward, `+Y` Amber Left, `+Z` Cyan Up) untuk sudut viewport atau origin kendaraan | `KineraViewport.tsx` (HUD corner triad / toggle di `VehicleAnatomyPage.tsx`) |
| 169 | `gizmo-cg-marker-sphere.glb` | `.glb` (~1k tris) | Simbol standar *Center of Gravity* (bola kuadran hitam-kuning/amber-graphite klasik otomotif + garis proyeksi vertikal tinggi $h$ ke tanah) | `VehicleAssembly.tsx` (diposisikan dinamis di `cgToFrontAxleM`, `cgHeightM` pada Anatomy & Dynamics) |
| 170 | `overlay-wheelbase-dimension-brackets.glb` | `.glb` (~1.2k tris) | Garis dimensi CAD melayang untuk Wheelbase $L$, Track Width $t$, jarak $a$/$b$, dan CG height $h$ | `VehicleAssembly.tsx` (preset kamera `side-profile` & `top-plan` di `CameraRig.tsx`) |
| 171 | `overlay-weight-transfer-load-bars.glb` | `.glb` (~1.5k tris, instanced ×4) | 4 pilar bar 3D transparan di tiap sudut roda (`FL/FR/RL/RR`) yang memanjang/memendek proporsional terhadap $F_{z,i}$ saat simulasi | `VehicleAssembly.tsx` & `ANIMATION_SYSTEM.md` (`anim.inspection.weight-transfer-cues`) |
| 172 | `overlay-friction-circle-ground-ring.glb` | `.glb` (~1.6k tris, instanced ×4) | Cincin lingkaran friksi 3D di bawah tiap ban (`radius ∝ μ·Fz`) lengkap dengan panah vektor gabungan $(F_x, F_y)$ yang berubah warna Cyan → Amber → Merah | `VehicleAssembly.tsx` (`vehicle.wheel.contact-patch`) & sinkron dengan `DynamicsSimTab.tsx` (`traction`) |
| 173 | `overlay-force-vector-arrow.glb` | `.glb` (~800 tris, instanced) | Panah gaya vektor 3D bermaterial emissive (untuk gaya traksi $F_{\text{tractive}}$, aero drag $F_{\text{drag}}$, lateral $F_{yf}/F_{yr}$, dan pengereman $F_{\text{brake}}$) | `VehicleAssembly.tsx` / overlay simulasi dinamika |
| 174 | `overlay-torque-rotation-arc.glb` | `.glb` (~900 tris, instanced) | Panah melengkung 3D mengelilingi sumbu poros untuk menandakan arah & intensitas torsi $T$ dan kecepatan sudut $\omega$ | `PowerFlowOverlay.tsx` & `PowertrainJourneyPage.tsx` |
| 175 | `overlay-powerflow-chevron-pulse.glb` | `.glb` (~500 tris, `InstancedMesh`) | Marker chevron 3D arah aliran energi (mengganti `sphereGeometry` polos) agar arah maju vs regeneratif terbaca instan | `PowerFlowOverlay.tsx#L190-L203` |
| 176 | `overlay-section-cut-laser-frame.glb` | `.glb` (~800 tris) | Bingkai persegi laser cyan transparan yang ikut bergeser sepanjang sumbu `X`, `Y`, atau `Z` saat `sectionCutEnabled = true` | `VehicleAssembly.tsx#L383-L392` & `VehicleAnatomyPage.tsx#L345-L387` |
| 177 | `overlay-relationship-bezier-connector.glb` | `.glb` (~1k tris) | Konektor panah 3D *upstream* (`#3B82F6`) dan *downstream* (`#F59E0B`) antar komponen saat tombol `Relations` aktif | `VehicleAssembly.tsx#L362-L371` (`showRelationships`) |
| 178 | `mini-trajectory-vehicle-marker.glb` | `.glb` (~2.2k tris) | Model miniatur kendaraan low-poly presisi (plus penanda sudut slip $\beta$ & heading $\psi$) untuk melaju di sepanjang lintasan $(X, Y)$ bicycle model | `ANIMATION_SYSTEM.md` (`anim.inspection.vehicle-trajectory`), `DynamicsSimTab.tsx` (`lateral`) |
| 179 | `overlay-chassis-pitch-roll-wireframe.glb` | `.glb` (~1.2k tris) | Referensi *ghost wireframe* sasis statis untuk membandingkan sudut *dive* (pengereman), *squat* (akselerasi), dan *body roll* (belok) | `ANIMATION_SYSTEM.md` (`anim.inspection.weight-transfer-cues`) |
| 180 | `overlay-aero-streamlines.glb` | `.glb` (~2.5k tris) | 5 pita aliran udara aerodinamis melintasi kontur atap & kap kendaraan (skala intensitas sesuai $C_d$ & kecepatan $v_x$) | `VehicleAssembly.tsx` (opsional pada `insight.dynamics.aero-drag` & `DynamicsSimTab` longitudinal) |
| 181 | `stage-soft-shadow-catcher.glb` | `.glb` / Quad (~2 tris) | Bidang penangkap *ground blob shadow* bergradien halus untuk tier kualitas `Low` (`3D_PERFORMANCE_BUDGET.md#L39`) | `KineraViewport.tsx#L110` saat `qualityTier === 'low'` |

---

## Kategori 7 — 3D Studio HDRI/PMREM, PBR Material Texture Packs & Shader/VFX/LUT Maps (38 Paket / 110+ Maps)

**Status Saat Ini:** 0 environment map dan 0 tekstur PBR. Seluruh material di `VehicleAssembly.tsx` hanya memakai angka warna hex statis (`color`, `metalness`, `roughness`).

### 7A. Studio Lighting Environment Maps — HDRI / EXR / PMREM (4 Aset)

| # | Nama File Target (`public/assets/env/...`) | Format & Resolusi | Deskripsi Pencahayaan | Digunakan Di Mana Saat Pemasangan |
| :-: | :--- | :---: | :--- | :--- |
| 182 | `studio-engineering-lab-1k.hdr` | Radiance `.hdr` (atau `.ktx2` PMREM), `1024×512` | Studio engineering 3-point gelap: softbox overhead putih dingin `#F8FAFC`, strip rim titanium `#C8D0DC`, refleksi tipis cyan `#00E5FF` dari lantai gelap `#0E1116` (`VISUAL_IDENTITY.md#L30`) | `KineraViewport.tsx` (`<Environment files="./assets/env/studio-engineering-lab-1k.hdr" />`) untuk tier `High` & `Medium` |
| 183 | `studio-engineering-lab-256.hdr` | Radiance `.hdr`, `256×128` | Versi ultra-ringan (<60 KB) untuk fallback cepat / tier `Low` mobile & offline cache cepat | `KineraViewport.tsx` saat `qualityTier === 'low'` |
| 184 | `studio-cutaway-highcontrast-1k.hdr` | Radiance `.hdr`, `1024×512` | Softbox kontras tajam khusus mode *Isolation* / *Hero Cutaway* agar tepi gigi helical, piston, dan belitan tembaga sangat jelas | `KineraViewport.tsx` saat `isolatedComponentId !== null` |
| 185 | `studio-underbody-inspection-1k.hdr` | Radiance `.hdr`, `1024×512` | Studio dengan *bounce light* bawah lembut agar kamera `underbody-drivetrain` memperlihatkan terowongan driveshaft & tray baterai tanpa gelap total | `KineraViewport.tsx` saat `cameraPreset === 'underbody-drivetrain'` |

### 7B. Automotive PBR Material Texture Sets (22 Paket Material × 4–5 Channel = ~95 Texture Maps)

*Setiap paket PBR mencakup channel yang sesuai: `_albedo` (sRGB WebP/KTX2), `_normal` (Linear OpenGL), `_orm` (packed R=AO, G=Roughness, B=Metalness), dan opsional `_emissive` / `_alpha`. Resolusi `1024×1024` (High) / `512×512` (Med/Low), seamless tileable kecuali UV-baked.*

| # | Paket Material (`public/assets/textures/pbr/<nama>/`) | Channel Maps | Karakter Permukaan | Digunakan Pada Komponen 3D (`VehicleAssembly.tsx`) |
| :-: | :--- | :--- | :--- | :--- |
| 186 | `cast-aluminum-sand/` | Albedo, Normal, ORM | Aluminium cor sand-cast berbutir mikro (`#64748B`, metalness 0.75, roughness 0.42) | `ice.engine.block`, `ice.transmission.transaxle`, `drivetrain.4wd.transfer-case`, `ev.battery.enclosure`, steering rack housing |
| 187 | `machined-aluminum-cnc/` | Albedo, Normal, ORM | Aluminium bubut/CNC bergaris mikro halus (`#94A3B8`, metalness 0.88, roughness 0.22) | `ice.engine.cylinder-head`, `ice.engine.piston`, `ev.inverter.*` heatsink, `vehicle.braking.master-cylinder`, `vehicle.braking.abs-modulator` |
| 188 | `forged-steel-dark/` | Albedo, Normal, ORM | Baja tempa gelap satin (`#475569`, metalness 0.85, roughness 0.34) | `ice.engine.crankshaft` counterweights, `vehicle.structure.ladder-frame`, `vehicle.structure.front/rear-subframe`, `drivetrain.common.universal-joint` |
| 189 | `polished-chrome-shaft/` | Albedo, Normal, ORM | Baja krom/induksi mengkilap dengan micro-scratches aksial (`#E2E8F0`, metalness 0.95, roughness 0.14) | `ice.engine.crankshaft` journals, `vehicle.suspension.damper` rod, `drivetrain.common.driveshaft-*`, `drivetrain.common.axle-shaft-*` |
| 190 | `hardened-gear-steel/` | Albedo, Normal, ORM | Baja roda gigi carburized satin-amber/steel dengan tekstur permukaan gigi presisi | `ice.transmission.manual.gear-set`, `ev.transmission.reduction-gearbox-*`, internal differential spider/ring gears |
| 191 | `copper-stator-winding/` | Albedo, Normal, ORM | Kawat tembaga enamel berjajar rapat (`#D97706`/`#B45309`, metalness 0.9, roughness 0.26) | `ev.motor.front`, `ev.motor.rear`, `ev.motor.pmsm`, `ev.motor.induction` stator windings |
| 192 | `laminated-silicon-steel/` | Albedo, Normal, ORM | Tumpukan pelat baja silikon tipis bertumpuk horizontal (efek laminasi inti motor) | Rotor & stator core pada `ev.motor.*` & Hero Cutaway PMSM/ACIM |
| 193 | `exhaust-heat-tinted-stainless/` | Albedo, Normal, ORM | Baja tahan karat dengan gradasi termal biru-emas-perunggu khas exhaust header | `ice.exhaust.manifold-system` |
| 194 | `cast-iron-diff-housing/` | Albedo, Normal, ORM | Besi cor nodular gelap bertekstur kasar (`#334155`, metalness 0.65, roughness 0.55) | `drivetrain.rwd/awd/4wd.*-differential` outer housings, `ice.clutch.flywheel` hub |
| 195 | `brake-rotor-radial-brushed/` | Albedo, Normal, ORM | Besi cor rotor rem dengan guratan melingkar konsentris (*anisotropic radial grooves*) & ventilasi gelap | `vehicle.braking.disc-rotor` |
| 196 | `anodized-red-caliper/` | Albedo, Normal, ORM | Aluminium anodisasi/powder-coat merah pekat `#EF4444` semi-gloss dengan micro-orange-peel | `vehicle.braking.caliper`, aksen tutup `vehicle.braking.abs-modulator` |
| 197 | `ceramic-brake-pad-friction/` | Albedo, Normal, ORM | Komposit keramik-metalik berbintik tembaga/grafit matte (`roughness 0.78`) | `vehicle.braking.pads` & `ice.clutch.disc-pressure-plate` friction lining |
| 198 | `body-clearcoat-graphite/` | Albedo, Normal, ORM | Cat bodi clearcoat metalik gelap `#1E293B` (passenger) / `#263449` (4WD) dengan metallic flake mikro | `BodyShellGroup` (`VehicleAssembly.tsx#L447-L456`) |
| 199 | `unibody-stamped-steel/` | Albedo, Normal, ORM | Pelat baja AHSS e-coat abu-biru struktural dengan tanda titik las (*spot-weld dimples*) | `vehicle.structure.unibody` |
| 200 | `tire-tread-passenger/` | Albedo, Normal, ORM | Karet vulkanisir gelap `#181C22` dengan normal map alur tapak ban jalan raya asimetris + sipes | `vehicle.wheel.tire` (6 konfigurasi passenger, `r_eff = 0.315 m`) |
| 201 | `tire-tread-allterrain-4wd/` | Albedo, Normal, ORM | Karet ban All-Terrain blok dalam berprofil agresif & sidewall lugs | `vehicle.wheel.tire` khusus `vehicle.config.ice-4wd` (`r_eff = 0.365 m`) |
| 202 | `tire-sidewall-radial/` | Albedo, Normal, ORM | Tekstur sidewall melingkar dengan emboss ukuran ban metrik (`235/45 R18` / `265/70 R17`) & cincin konsentris | `vehicle.wheel.tire` sidewall cylinder (`VehicleAssembly.tsx#L1510-L1513`) |
| 203 | `rubber-corrugated-boot/` | Albedo, Normal, ORM | Karet elastomer hitam matte untuk boot CV joint, steering bellows & elastomeric bushings | `drivetrain.common.cv-joint`, `vehicle.structure.powertrain-mounts`, `vehicle.steering.rack-pinion` |
| 204 | `hv-orange-conduit/` | Albedo, Normal, ORM | Selongsong kabel berulir (*corrugated loom*) warna HV safety orange `#F97316` dengan stiker peringatan petir kecil | `ev.hv.pdu-cabling` |
| 205 | `ev-cell-module-prismatic/` | Albedo, Normal, ORM, Emissive | Bungkus sel litium biru-cyan aluminium + strip busbar nikel + garis indikator SOC bercahaya halus | `ev.battery.pack`, `ev.battery.cell-module` |
| 206 | `pcb-bms-controller/` | Albedo, Normal, ORM, Emissive | Papan sirkuit hijau-grafit gelap dengan jalur tembaga, IC chip, dan LED status cyan | `ev.bms.controller` cutaway & `ev.inverter.*` gate driver |
| 207 | `cad-section-cut-hatch/` | Albedo, Alpha, Emissive | Pola arsir diagonal 45° bergaya gambar teknik CAD untuk permukaan dinding terpotong saat Section Cut aktif | `VehicleAssembly.tsx` stencil cap saat `sectionCutEnabled = true` (`EXPLODED_VIEW_AND_SECTION_CUT.md#L31`) |

### 7C. Road Friction Surface Texture Packs (5 Preset Permukaan dari `PowertrainSimTab.tsx` & `ComparisonSimTab.tsx`)

| # | Paket Permukaan (`public/assets/textures/surfaces/...`) | Channel Maps | Parameter $\mu$ | Digunakan Di Mana Saat Pemasangan |
| :-: | :--- | :--- | :---: | :--- |
| 208 | `surface-dry-asphalt/` | Albedo, Normal, ORM (`1024²`) | `μ = 0.90` | Lantai/swatch preset `Dry Asphalt (0.90)` di `KineraViewport.tsx` (saat sinkron dengan simulator), `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx` |
| 209 | `surface-wet-asphalt/` | Albedo, Normal, ORM (low roughness specular puddles) | `μ = 0.55` | Preset `Wet Asphalt (0.55)` — refleksi basah pada stage & swatch UI |
| 210 | `surface-gravel/` | Albedo, Normal, ORM | `μ = 0.45` | Preset `Gravel (0.45)` — agregat batu halus gelap |
| 211 | `surface-packed-snow/` | Albedo, Normal, ORM | `μ = 0.30` | Preset `Packed Snow (0.30)` — salju padat berjejak ban tipis |
| 212 | `surface-ice/` | Albedo, Normal, ORM (glossy icy clearcoat) | `μ = 0.15` | Preset `Ice (0.15)` — es translusen licin untuk demo split-$\mu$ differential |

### 7D. VFX, Particle, Flow Overlay & Decal Textures (7 Aset)

| # | Nama File Target (`public/assets/textures/vfx/...`) | Format & Resolusi | Deskripsi Visual | Digunakan Di Mana Saat Pemasangan |
| :-: | :--- | :---: | :--- | :--- |
| 213 | `powerflow-energy-ribbon-alpha.png` | PNG/WebP, `512×64` seamless | Tekstur strip pulsa bergradasi dengan pola panah berulang untuk UV scrolling pada tabung aliran daya | `PowerFlowOverlay.tsx#L179-L189` (mengganti warna solid tabung) |
| 214 | `powerflow-pulse-glow-sprite.png` | PNG/WebP, `256×256` radial alpha | Soft additive glow halo di sekitar partikel aliran energi (cyan EV / amber ICE / emerald regen) | `PowerFlowOverlay.tsx#L190-L203` |
| 215 | `contact-patch-pressure-heatmap.png` | PNG/WebP, `256×256` | Distribusi tekanan kontak tapak ban (oval inti tekanan tinggi tengah → tepi lembut) | `VehicleAssembly.tsx#L1518-L1534` (`vehicle.wheel.contact-patch`) |
| 216 | `combustion-spark-flash.png` | PNG/WebP, `256×256` sprite sheet (4×2) | Kilatan busi & ekspansi api silinder untuk langkah *Power* (360°–540°) di cutaway 4-stroke | `Inline4CutawayEngine` (`VehicleAssembly.tsx`) & `cutaway-ice-single-cylinder-4stroke.glb` |
| 217 | `floor-calibration-ring-decal.png` | PNG/WebP, `2048×2048` alpha | Cincin kalibrasi derajat `0°–360°`, panah `FRONT (+X ISO)` & tanda skala metrik presisi untuk lantai 3D | `KineraViewport.tsx#L153-L156` |
| 218 | `tire-slip-smoke-soft.png` | PNG/WebP, `256×256` soft particle | Partikel asap/debu lembut (opsional) saat `WARN_TRACTION_SATURATED` / wheelspin terjadi | `VehicleAssembly.tsx` / `DynamicsSimTab.tsx` visual feedback |
| 219 | `ground-blob-shadow-ao.png` | PNG/WebP, `512×512` alpha | Ambient occlusion soft contact shadow di bawah kolong kendaraan untuk tier `Low` & peningkatan realisme semua tier | `KineraViewport.tsx` (`stage-soft-shadow-catcher.glb`) |

---

## Kategori 8 — 3D & Interactive Animation Clips, Timelines & Engineering Efficiency Maps (19 Aset)

**Status Saat Ini:** `ANIMATION_SYSTEM.md` mendefinisikan **13 sekuens animasi kanonik (`anim.*`)**, tetapi baru 3 yang terdaftar di `apps/web/src/data/animations.ts` (`turntable-360`, `ice-four-stroke`, `ev-single-propulsion`). Semuanya dapat dibuat sebagai aset JSON timeline sesuai `docs/schemas/animation-sequence.schema.json` + keyframe clip `.glb` & peta kontur efisiensi.

### 8A. 13 Canonical Animation Sequence Timelines & Keyframe Presets (`public/assets/animations/...`)

| # | Asset / File Target | Canonical ID (`ANIMATION_SYSTEM.md`) | Config Scope & Durasi | Digunakan Di Mana Saat Pemasangan |
| :-: | :--- | :--- | :---: | :--- |
| 220 | `anim-cinematic-turntable-360.json` | `anim.cinematic.turntable-360` | Semua 7 (`12.0 s`) | `OverviewPage.tsx` (tombol `360° Turntable`), `animations.ts` |
| 221 | `anim-cinematic-exterior-chassis-reveal.json` | `anim.cinematic.exterior-chassis-reveal` | Semua 7 (`4.5 s`) | `OverviewPage.tsx#L112-L122` (transisi halus `Exterior` → `Chassis Reveal` → `Powertrain Reveal`) |
| 222 | `anim-inspection-explode-assembly.json` | `anim.inspection.explode-assembly` | Semua 7 (`3.0 s`) | `VehicleAnatomyPage.tsx` (Stage 1→2→3 sequential exploded animation, bukan hanya linear scalar) |
| 223 | `anim-journey-ice-four-stroke.json` | `anim.journey.ice-four-stroke` | `ICE-*` (`4.0 s` loop) | `PowertrainJourneyPage.tsx` (Stage `ice-four-stroke`) & `Inline4CutawayEngine` |
| 224 | `anim-journey-ice-fwd-flow.json` | `anim.journey.ice-fwd-flow` | `ICE-FWD` (`16.0 s`) | `PowertrainJourneyPage.tsx` (`buildJourneyStagesForConfig` untuk `ICE-FWD`) |
| 225 | `anim-journey-ice-rwd-flow.json` | `anim.journey.ice-rwd-flow` | `ICE-RWD` (`16.0 s`) | `PowertrainJourneyPage.tsx` (untuk `ICE-RWD`) |
| 226 | `anim-journey-ice-awd-flow.json` | `anim.journey.ice-awd-flow` | `ICE-AWD` (`18.0 s`) | `PowertrainJourneyPage.tsx` (untuk `ICE-AWD`) |
| 227 | `anim-journey-ice-4wd-flow.json` | `anim.journey.ice-4wd-flow` | `ICE-4WD` (`18.0 s`) | `PowertrainJourneyPage.tsx` (untuk `ICE-4WD`, termasuk animasi shift fork `2H`/`4H`/`4L`) |
| 228 | `anim-journey-ev-single-propulsion.json` | `anim.journey.ev-single-propulsion` | `EV-FWD`, `EV-RWD` (`12.0 s`, +regen) | `PowertrainJourneyPage.tsx` (Propulsion & Reverse Regen untuk single-motor EV) |
| 229 | `anim-journey-ev-dual-awd-flow.json` | `anim.journey.ev-dual-awd-flow` | `EV-DUAL-AWD` (`14.0 s`, +dual regen) | `PowertrainJourneyPage.tsx` (Propulsion & Dual-Axle Regen sesuai slider `Front/Rear Split`) |
| 230 | `anim-inspection-differential-action.json` | `anim.inspection.differential-action` | Semua 7 (`6.0 s`) | `VehicleAnatomyPage.tsx` & `PowertrainSimTab.tsx` (perbandingan putaran spider gear Open vs LSD vs Locked) |
| 231 | `anim-inspection-weight-transfer-cues.json` | `anim.inspection.weight-transfer-cues` | Semua 7 (`5.0 s`) | `DynamicsSimTab.tsx` (`braking` / `longitudinal` / `lateral`) — animasi pitch/roll & normal load bars |
| 232 | `anim-inspection-vehicle-trajectory.json` | `anim.inspection.vehicle-trajectory` | Semua 7 (Dynamic) | `DynamicsSimTab.tsx` (`lateral`) — penggerak miniatur kendaraan di jalur $(X, Y)$ |

### 8B. Color-Grading LUTs & 2D Engineering Efficiency Contour Maps (6 Aset)

| # | Nama File Target (`public/assets/animations/...`) | Format & Spesifikasi | Deskripsi Aset | Digunakan Di Mana Saat Pemasangan |
| :-: | :--- | :---: | :--- | :--- |
| 233 | `lut-thermal-braking.png` | 1D Color LUT PNG (`256×8`) | Gradasi suhu cakram rem (cast-iron steel → amber hangat → merah-oranye panas saat pengereman berat) | `VehicleAssembly.tsx` (`vehicle.braking.disc-rotor`) saat mode simulasi braking |
| 234 | `lut-friction-utilization.png` | 1D Color LUT PNG (`256×8`) | Gradasi utilisasi ban: Cyan (`0–84%`) → Amber (`85–98%`) → Critical Red (`99–100%`) | `DynamicsSimTab.tsx` (`traction`) & `overlay-friction-circle-ground-ring.glb` |
| 235 | `lut-torque-intensity.png` | 1D Color LUT PNG (`256×8`) | Gradasi intensitas torsi poros/roda gigi (slate idle → blue ringan → cyan/amber beban puncak) | `PowerFlowOverlay.tsx` & `PowertrainJourneyPage.tsx` |
| 236 | `lut-ev-efficiency-contour.png` | 1D Color LUT PNG (`256×8`) | Skala warna kontur efisiensi motor listrik (`78%` biru gelap → `96%` emerald/cyan cerah) | `PowertrainSimTab.tsx` (background heatmap chart EV) |
| 237 | `map-ev-pmsm-efficiency-contour.svg` | Vector SVG + PNG (`1200×640`) | Peta kontur 2D efisiensi motor PMSM (`0–14.000 RPM` vs `0–310 N·m`) menampilkan pulau efisiensi 94–96% & batas *field weakening* | `PowertrainSimTab.tsx#L592-L598` (overlay/backdrop chart EV), `LibraryPage.tsx` (Module 7) |
| 238 | `map-ice-i4-2000cc-torque-bsfc.svg` | Vector SVG + PNG (`1200×640`) | Peta kurva WOT 2.0L NA Inline-4 (`800–6.800 RPM`, puncak `205 N·m @ 4400`, `118 kW @ 6400`, zona redline fuel-cut, dan referensi kontur efisiensi termal ~34%) | `PowertrainSimTab.tsx#L592-L598` (backdrop chart ICE), `LibraryPage.tsx` (Module 2) |

---

## Kategori 9 — 2D Technical Library Master Diagrams & Module Cover Badges (20 Aset)

**Status Saat Ini:** `apps/web/src/features/library/LibraryDiagrams.tsx` sudah merender 10 `diagramId`, namun semuanya masih berupa SVG kotak dan teks minimalis (`640×170`). Meng-upgrade ke ilustrasi teknis *CAD-grade vector* akan mengubah kualitas visual halaman `Technical Library` secara drastis.

### 9A. 10 Master CAD-Grade Vector Diagrams (`public/assets/diagrams/library/...`)

| # | Nama File Target | `diagramId` di `library.ts` | Modul Terkait (`LibraryPage.tsx`) | Isi Ilustrasi Teknik Vector CAD (`1200×520`, dark `#0B0E13`) |
| :-: | :--- | :--- | :--- | :--- |
| 239 | `diag-fundamentals-iso8855.svg` | `diag.fundamentals.iso8855` | Module 01: Automotive Engineering Fundamentals | Perspektif isometrik kendaraan rangka kawat menampilkan sumbu ISO 8855 (`+X, +Y, +Z`, yaw $+r$ CCW, pitch, roll) berdampingan dengan matriks permutasi siklik Three.js ($\det = +1$) & diagram unibody vs ladder frame |
| 240 | `diag-ice-four-stroke.svg` | `diag.ice.four-stroke` | Module 02: Internal Combustion Engines | 4 penampang silinder berjajar (Intake 0–180°, Compression 180–360°, Power 360–540°, Exhaust 540–720°) lengkap posisi katup, busi, piston + Gantt chart overlap firing order `1-3-4-2` & dimensi $B=86, S=86, r_c=43\text{ mm}$ |
| 241 | `diag-transmission-cascade.svg` | `diag.transmission.cascade` | Module 03: Transmission and Gear Systems | Skema kaskade gigi transmisi 6-speed manual (`3.62..0.69`) vs single-speed EV (`8.65:1`) + diagram kecepatan sudut $\omega$ vs torsi $T$ + bagan kopling & planetary 4L (`2.48:1`) |
| 242 | `diag-diff-modes.svg` | `diag.diff.modes` | Module 04: Drivetrain and Differential Systems | Potongan skematis 3 mode diferensial di atas jalan *split-$\mu$* (kiri es $\mu=0.15$, kanan aspal $\mu=0.90$): Open (`250+250 = 500 N·m`), LSD (`250+665 = 915 N·m`), Locked (`250+1350 = 1600 N·m`) lengkap spider gear & panah torsi |
| 243 | `diag-arch-topologies.svg` | `diag.arch.topologies` | Module 05: Vehicle Architecture and Layout | Matriks 7 siluet *top-down X-ray* (`ICE-FWD`, `ICE-RWD`, `ICE-AWD`, `ICE-4WD`, `EV-FWD`, `EV-RWD`, `EV-DUAL-AWD`) menyorot posisi prime mover, poros/kabel HV, roda penggerak, efisiensi $\eta$, dan lokasi CG |
| 244 | `diag-ev-battery-bus.svg` | `diag.ev.battery-bus` | Module 06: Electric Vehicle Powertrain | Rangkaian ekuivalen Thevenin ($V_{oc}(\text{SOC}) - I R_{int}$) + diagram blok arsitektur 400 V DC (Cell Modules → BMS Guardrails → Pre-charge PDU → Dual Inverters) + ilustrasi arah arus *Drive* vs *Regen* |
| 245 | `diag-ev-motor-envelope.svg` | `diag.ev.motor-envelope` | Module 07: Electric Motors and Power Electronics | Grafik presisi karakteristik PMSM (`T_peak = 310 N·m` → $\omega_{base} = 4621\text{ RPM}$ → hiperbola *field weakening* `150 kW` hingga `14.000 RPM`) + perbandingan potongan melintang rotor PMSM vs AC Induction |
| 246 | `diag-dynamics-bicycle.svg` | `diag.dynamics.bicycle` | Module 08: Vehicle Dynamics Fundamentals | Diagram teknik *2-DOF Planar Bicycle Model*: sasis dengan jarak $a, b, L$, sudut steer $\delta$, vektor kecepatan $v_x, v_y$, sudut sideslip $\beta$, slip angle $\alpha_f, \alpha_r$, gaya $F_{yf}, F_{yr}$, dan perbandingan lintasan Understeer vs Neutral vs Oversteer |
| 247 | `diag-dynamics-friction-circle.svg` | `diag.dynamics.friction-circle` | Module 09: Tire Mechanics and Traction | Lingkaran friksi isotropik radius $\mu F_z$ dengan dekomposisi vektor $(F_x, F_y)$, contoh numerik 80% akselerasi menyisakan 60% grip belok, + efek pembesaran/pengecilan lingkaran saat *weight transfer* |
| 248 | `diag-braking-transfer.svg` | `diag.braking.transfer` | Module 10: Braking Systems and Vehicle Stability | Profil samping kendaraan saat pengereman keras menampilkan pitch moment $\Delta F_z = m|a_x|h/L$ (beban depan 75% vs belakang 25%), sirkuit hidrolik dual-diagonal, kurva ABS ON (`0.95μ`) vs Locked (`0.80μ`), dan *EV regen blending* |

### 9B. 10 Technical Library Module Cover Emblems (`public/assets/diagrams/library/covers/...`)

| # | Nama File Target | Format & Ukuran | Digunakan Di Mana Saat Pemasangan (`LibraryPage.tsx`) |
| :-: | :--- | :---: | :--- |
| 249 | `cover-mod-01-fundamentals.svg` | SVG (`128×128`) | Header & kartu daftar `library.module.automotive-fundamentals` (`LibraryPage.tsx#L74-L93,L100-L106`) |
| 250 | `cover-mod-02-ice.svg` | SVG (`128×128`) | Header & kartu `library.module.internal-combustion-engine` |
| 251 | `cover-mod-03-transmission.svg` | SVG (`128×128`) | Header & kartu `library.module.transmission-systems` |
| 252 | `cover-mod-04-drivetrain.svg` | SVG (`128×128`) | Header & kartu `library.module.drivetrain-differential` |
| 253 | `cover-mod-05-architecture.svg` | SVG (`128×128`) | Header & kartu `library.module.vehicle-architecture` |
| 254 | `cover-mod-06-ev-powertrain.svg` | SVG (`128×128`) | Header & kartu `library.module.ev-powertrain` |
| 255 | `cover-mod-07-ev-motors.svg` | SVG (`128×128`) | Header & kartu `library.module.ev-motors-electronics` |
| 256 | `cover-mod-08-dynamics.svg` | SVG (`128×128`) | Header & kartu `library.module.vehicle-dynamics` |
| 257 | `cover-mod-09-tire-traction.svg` | SVG (`128×128`) | Header & kartu `library.module.tire-traction` |
| 258 | `cover-mod-10-braking.svg` | SVG (`128×128`) | Header & kartu `library.module.braking-stability` |

---

## Kategori 10 — 2D Engineering Insights Concept Diagrams: Seluruh 37 Topik Kurikulum (37 Aset)

**Status Saat Ini:** Seluruh 37 topik di `apps/web/src/data/insights.ts` dan `InsightsPage.tsx` **belum memiliki aset diagram visual sama sekali**. Setiap aset berikut berformat vector SVG (`880×360 px`, tema gelap laboratorium `#0B0E13`, font `Space Grotesk` / `JetBrains Mono`) dan dipasang di bawah bagian *Core Operating Principle* pada `<article data-testid="insight-detail">` di `InsightsPage.tsx#L211`.

### Group A — Powertrain Fundamentals (10 Aset)

| # | Nama File Target (`public/assets/diagrams/insights/...`) | Canonical Insight ID | Subjek Diagram Konsep |
| :-: | :--- | :--- | :--- |
| 259 | `ins-01-torque-rotational-motion.svg` | `insight.powertrain.torque-rotational-motion` | Lengan torsi $T = F \times r$ pada poros berputar, konversi visual `RPM` ↔ $\omega = 2\pi \cdot \text{RPM}/60$ |
| 260 | `ins-02-mechanical-power.svg` | `insight.powertrain.mechanical-power` | Grafik $P = T \cdot \omega$, titik persilangan kurva torsi vs daya, dan invarian daya ideal melintasi rasio gigi $G$ |
| 261 | `ins-03-engine-displacement.svg` | `insight.powertrain.engine-displacement` | Potongan silinder tunggal dengan anotasi Bore $B=86\text{ mm}$, Stroke $S=86\text{ mm}$, TDC/BDC, crank throw $r_c = S/2$, dan perkalian $N_{\text{cyl}}=4$ |
| 262 | `ins-04-compression-ratio.svg` | `insight.powertrain.compression-ratio` | Perbandingan volume ruang bakar BDC vs clearance TDC (`10.5:1`) + diagram Sankey energi ICE (~34% kerja poros, ~66% panas buang/pendingin) vs EV (~90%) |
| 263 | `ins-05-four-stroke-cycle.svg` | `insight.powertrain.four-stroke-cycle` | Lingkaran fase 720° crank vs 360° camshaft (`2:1`), urutan langkah Intake-Comp-Power-Exhaust, dan bar 1-3-4-2 |
| 264 | `ins-06-torque-power-curves.svg` | `insight.powertrain.torque-power-curves` | Kurva WOT (`205 N·m @ 4400`, `118 kW @ 6400`), area *part-throttle* $u_{\text{th}}$, daerah engine braking negatif $-T_{\text{fric}}$, dan dinding rev-limiter `6800 RPM` |
| 265 | `ins-07-gear-ratios.svg` | `insight.powertrain.gear-ratios` | Pasangan roda gigi input/output untuk Gear 1 (`3.62:1` torsi besar) vs Gear 4 (`1.03:1`) vs Gear 6 Overdrive (`0.69:1` kecepatan tinggi) + kurva tractive force bertingkat |
| 266 | `ins-08-manual-transmission.svg` | `insight.powertrain.manual-transmission` | Alur daya mekanis Flywheel → Friction Clutch → Input Shaft → Layshaft → Synchronizer Sleeve → Mainshaft + posisi Neutral (putus) & Reverse Idler |
| 267 | `ins-09-differential-operation.svg` | `insight.powertrain.differential-operation` | Analogi timbangan (*balance beam*) bevel spider gear pada jalan split-$\mu$ membandingkan angka Open (`300+300`) vs LSD (`300+800`) vs Locked (`300+900`) |
| 268 | `ins-10-drivetrain-efficiency.svg` | `insight.powertrain.drivetrain-efficiency` | Diagram Sankey kerugian daya single-pass membandingkan `ICE-FWD` (91.7%), `ICE-RWD` (88.5%), dan `ICE-AWD` (84.9%) pada input 100 kW |

### Group B — Vehicle Architecture (9 Aset)

| # | Nama File Target (`public/assets/diagrams/insights/...`) | Canonical Insight ID | Subjek Diagram Konsep |
| :-: | :--- | :--- | :--- |
| 269 | `ins-11-arch-fwd.svg` | `insight.architecture.fwd` | X-ray `ICE-FWD`: paket transverse compact + kompetisi grip *steering + propulsion* pada ban depan saat akselerasi melepas beban depan ($-\Delta F_z$) |
| 270 | `ins-12-arch-rwd.svg` | `insight.architecture.rwd` | X-ray `ICE-RWD`: pemisahan fungsi ban depan (steer murni) & belakang (propulsi + bonus $+\Delta F_z$ saat launch) serta terowongan driveshaft |
| 271 | `ins-13-arch-awd.svg` | `insight.architecture.awd` | X-ray `ICE-AWD`: center differential membagi torsi ke poros depan & belakang secara kontinu + perbandingan grip 4 ban di salju ($\mu=0.30$) vs 2WD |
| 272 | `ins-14-arch-4wd.svg` | `insight.architecture.4wd` | Skema 3 mode transfer case `2H` (RWD), `4H` (`1.00:1` locked), dan `4L` (`2.48:1`, total `36.81:1`) + ilustrasi *driveline wind-up* saat belok di aspal kering |
| 273 | `ins-15-arch-transaxle.svg` | `insight.architecture.transaxle` | Perbandingan potongan gear *parallel helical final drive* transaxle (`~96% η`) vs *90° offset hypoid bevel* RWD (`~95.5% η`) |
| 274 | `ins-16-chassis-subframes.svg` | `insight.architecture.chassis-subframes` | Perbandingan struktur penampang Unibody Monocoque vs Boxed Ladder Frame + peran elastomeric subframe & EV structural floor battery (CG $0.48\text{ m}$ vs $0.65\text{ m}$) |
| 275 | `ins-17-suspension.svg` | `insight.architecture.suspension` | Skema suspensi independen: control arm, pegas koil (menyimpan energi), damper hidrolik (meredam osilasi) & kerja anti-roll bar saat *roll* vs *bump* simetris |
| 276 | `ins-18-steering.svg` | `insight.architecture.steering` | Rantai kinematika handwheel (rasio 15:1) → rack-and-pinion → tie rod → geometri Ackermann ($\delta_{\text{in}} > \delta_{\text{out}}$) menghasilkan slip angle $\alpha_f$ |
| 277 | `ins-19-braking-arch.svg` | `insight.architecture.braking` | Skema sirkuit rem dual-diagonal: pedal/booster → tandem master cylinder → ABS modulator → kaliper depan/belakang (bias 70/30) + overlay *EV regen blending* |

### Group C — Vehicle Dynamics (10 Aset)

| # | Nama File Target (`public/assets/diagrams/insights/...`) | Canonical Insight ID | Subjek Diagram Konsep |
| :-: | :--- | :--- | :--- |
| 278 | `ins-20-longitudinal.svg` | `insight.dynamics.longitudinal` | Free-Body Diagram longitudinal lengkap: $F_{\text{tractive}}$ ke depan melawan $F_{\text{drag}}$, $F_{\text{rolling}}$, dan $F_{\text{grade}}$ pada bidang miring $\theta$ |
| 279 | `ins-21-aero-drag.svg` | `insight.dynamics.aero-drag` | Kurva kembar gaya drag kuadratik ($F \propto v^2$) dan daya drag kubik ($P \propto v^3$) + visual garis aliran area frontal $A$ & $C_d$ |
| 280 | `ins-22-rolling-grade.svg` | `insight.dynamics.rolling-resistance` | Deformasi histeresis kontak ban ($C_{rr}mg\cos\theta$) vs komponen gravitasi tanjakan $mg\sin\theta$ pada kemiringan 5%–15% |
| 281 | `ins-23-tire-friction.svg` | `insight.dynamics.tire-friction` | Perbandingan bar batas traksi $F_{\max} = \mu F_z$ pada 5 permukaan (`Dry 0.90`, `Wet 0.55`, `Gravel 0.45`, `Snow 0.30`, `Ice 0.15`) dan fenomena wheelspin saat torsi > cap |
| 282 | `ins-24-weight-transfer.svg` | `insight.dynamics.weight-transfer` | Dua panel: transfer beban longitudinal ($\Delta F_{z,\text{long}} = m a_x h / L$) dan lateral ($\Delta F_{z,\text{lat}} = m a_y h / t$) + konsep *Static Stability Factor* ($\text{SSF} = t/2h$) |
| 283 | `ins-25-lateral-bicycle.svg` | `insight.dynamics.lateral-bicycle` | Konstruksi penyederhanaan 4 roda → model sepeda 2-DOF, definisi geometris $\alpha_f, \alpha_r$, grafik linear $F_y = C_\alpha \alpha$, dan batas validitas ($|\alpha| \le 6^\circ, |a_y| \le 0.4g$) |
| 284 | `ins-26-yaw-response.svg` | `insight.dynamics.yaw-response` | Respons transien *step-steer* terhadap waktu: input $\delta(t)$ → grafik settling $r(t)$ & $\beta(t)$ pada kecepatan rendah vs tinggi + skema sudut heading $\psi$ vs vektor kecepatan |
| 285 | `ins-27-understeer-oversteer.svg` | `insight.dynamics.understeer-oversteer` | 3 kurva sudut belok vs $a_y$ (Understeer $K_{us}>0$, Neutral $K_{us}=0$, Oversteer $K_{us}<0$ + asimtot kecepatan kritis $v_{\text{crit}}$) & peta lintasan beloknya |
| 286 | `ins-28-braking-dynamics.svg` | `insight.dynamics.braking` | Kurva jarak berhenti kuadratik $d = v_0^2/(2|a|)$ (50 vs 100 km/h = 4× jarak!) + diagram instabilitas yaw saat roda belakang terkunci tanpa ABS |
| 287 | `ins-29-combined-tire-forces.svg` | `insight.dynamics.combined-tire-forces` | Lingkaran friksi dengan contoh trail-braking & mid-corner throttle pada FWD vs RWD + zona aman (<85% cyan), batas (85–99% amber), saturasi (100% merah) |

### Group D — EV Engineering (8 Aset)

| # | Nama File Target (`public/assets/diagrams/insights/...`) | Canonical Insight ID | Subjek Diagram Konsep |
| :-: | :--- | :--- | :--- |
| 288 | `ins-30-ev-battery-arch.svg` | `insight.ev.battery-architecture` | Diagram tata letak skateboard pack 400 V (`64 kWh = 230.4 MJ` vs `77.4 kWh = 278.64 MJ`), grafik *voltage sag* $V_{\text{term}} = V_{oc} - I R_{\text{int}}$ & penurunan CG |
| 289 | `ins-31-ev-bms.svg` | `insight.ev.bms` | Amplop proteksi BMS terhadap SOC (`0–100%`): zona cutoff propulsi (`≤ 2%`), zona penuh (`2–95%`), dan kurva *regen taper* halus (`> 95%`) + limit daya 165/240 kW |
| 290 | `ins-32-ev-inverter.svg` | `insight.ev.inverter` | Topologi jembatan 6 sakelar SiC/IGBT mengubah 400 V DC menjadi gelombang sinus PWM 3-fasa (U, V, W) dan arah balik penyearah aktif saat regenerasi |
| 291 | `ins-33-ev-pmsm.svg` | `insight.ev.pmsm` | Kurva torsi konstan (`310 N·m` dari `0 RPM`) → transisi $\omega_{\text{base}}$ → daya konstan (`150 kW` *field weakening* hingga `14.000 RPM`) + diagram vektor flux d-q |
| 292 | `ins-34-ev-induction-motor.svg` | `insight.ev.induction-motor` | Perbandingan *side-by-side* PMSM (magnet permanen → back-EMF saat coast) vs AC Induction (arus induksi slip → nol drag saat inverter mati di jalan tol) |
| 293 | `ins-35-ev-reduction-gearbox.svg` | `insight.ev.reduction-gearbox` | Perbandingan rentang RPM & ukuran fisik: transmisi manual 6-speed ICE (`800–6800 RPM`) vs 2-stage helical single-speed EV (`8.65:1`, `0–14000 RPM` → `0–192 km/h`) |
| 294 | `ins-36-ev-regen-braking.svg` | `insight.ev.regenerative-braking` | Aliran energi balik Roda → Motor/Generator → Inverter → Baterai + diagram *blended braking* (regen dulu, kaliper gesek mengisi sisanya saat panik/SOC penuh) |
| 295 | `ins-37-ev-energy-efficiency.svg` | `insight.ev.energy-efficiency` | Skema `EV-DUAL-AWD`: distribusi bus DC paralel ke e-axle depan & belakang tanpa driveshaft, ilustrasi *software torque split* (`0:100` hingga `100:0`) & perbandingan `Wh/km` |

---

## Kategori 11 — 2D Vehicle Blueprints (7), Component Cutaway Thumbnails (76), Simulator FBD (5) & Journey Stage Visuals (14) (102 Aset)

### 11A. 7 Vehicle Configuration Architecture Blueprints (`public/assets/diagrams/configs/...`)

*Format: Vector SVG (`480×220 px`, kombinasi tampilan top-down X-ray + profil samping mini, menyorot roda penggerak, posisi mesin/motor, poros/kabel HV, dan penanda CG `a / b / h`).*

| # | Nama File Target | Config Canonical ID | Fokus Visual Blueprint | Digunakan Di Mana Saat Pemasangan |
| :-: | :--- | :--- | :--- | :--- |
| 296 | `blueprint-ice-fwd.svg` | `vehicle.config.ice-fwd` | Mesin I4 melintang + transaxle depan, 2 roda depan cyan/amber aktif, tidak ada driveshaft tunnel | `OverviewPage.tsx#L157-L226` (kartu matriks), `SimulatorPage.tsx` header, `ComparisonSimTab.tsx` |
| 297 | `blueprint-ice-rwd.svg` | `vehicle.config.ice-rwd` | Mesin I4 membujur + gearbox + driveshaft tengah + diff belakang hypoid, 2 roda belakang aktif | `OverviewPage.tsx`, `SimulatorPage.tsx`, `ComparisonSimTab.tsx` |
| 298 | `blueprint-ice-awd.svg` | `vehicle.config.ice-awd` | Mesin I4 membujur + center differential + front & rear propshaft + 2 axle diff, ke-4 roda aktif | `OverviewPage.tsx`, `SimulatorPage.tsx`, `ComparisonSimTab.tsx` |
| 299 | `blueprint-ice-4wd.svg` | `vehicle.config.ice-4wd` | Siluet SUV tinggi + ladder frame rails + transfer case `2H/4H/4L` + heavy-duty axles, ke-4 roda besar (`r_eff=0.365 m`) | `OverviewPage.tsx`, `SimulatorPage.tsx`, `ComparisonSimTab.tsx` |
| 300 | `blueprint-ev-fwd.svg` | `vehicle.config.ev-fwd` | Baterai lantai rata 64 kWh + kabel HV orange ke front e-axle (inverter + PMSM + reducer), 2 roda depan cyan aktif | `OverviewPage.tsx`, `SimulatorPage.tsx`, `ComparisonSimTab.tsx` |
| 301 | `blueprint-ev-rwd.svg` | `vehicle.config.ev-rwd` | Baterai lantai rata 64 kWh + kabel HV orange ke rear e-axle, bebas tunnel tengah, 2 roda belakang cyan aktif | `OverviewPage.tsx`, `SimulatorPage.tsx`, `ComparisonSimTab.tsx` |
| 302 | `blueprint-ev-dual-awd.svg` | `vehicle.config.ev-dual-awd` | Baterai lantai 77.4 kWh + jalur HV dual ke front e-axle (110 kW) & rear e-axle (150 kW) tanpa driveshaft mekanis, ke-4 roda aktif | `OverviewPage.tsx`, `SimulatorPage.tsx`, `ComparisonSimTab.tsx` |

### 11B. 76 Component Orthographic Cutaway Blueprint Thumbnails (`public/assets/diagrams/components/...`)

*Format: Vector SVG (`320×200 px`, gaya blueprint garis halus titanium `#C8D0DC` + aksen cyan `#00E5FF` / amber `#F59E0B` dengan 2–4 label callout sub-komponen internal sesuai `internalAnatomy.parts` di `apps/web/src/data/knowledge/*.ts`).*  
*Lokasi Pemasangan: Header `ComponentInspectorPanel.tsx#L78-L94` (tab `Principle` & `Anatomy`) + kartu `3. Component Breakdown` di `LibraryPage.tsx#L151-L197`.*

| # | Nama File Target | Canonical Component ID | Callout Anatomi Utama di Thumbnail |
| :-: | :--- | :--- | :--- |
| 303 | `comp-structure-unibody.svg` | `vehicle.structure.unibody` | A/B/C pillars, rocker sills, crumple zones, shock towers |
| 304 | `comp-structure-ladder-frame.svg` | `vehicle.structure.ladder-frame` | Boxed rails, 4 crossmembers, body-mount isolators |
| 305 | `comp-structure-front-subframe.svg` | `vehicle.structure.front-subframe` | Cradle arms, steering rack bosses, hydro-bushings |
| 306 | `comp-structure-rear-subframe.svg` | `vehicle.structure.rear-subframe` | Multi-link pickup points, diff/e-axle cradle |
| 307 | `comp-structure-powertrain-mounts.svg` | `vehicle.structure.powertrain-mounts` | Elastomeric core, hydraulic chamber, torque roll strut |
| 308 | `comp-ice-engine-assembly.svg` | `ice.engine.assembly` | 2.0L I4 overview: DOHC head, block, crank, accessory belt |
| 309 | `comp-ice-engine-block.svg` | `ice.engine.block` | 4× 86 mm bores, coolant water jackets, main bearing webs |
| 310 | `comp-ice-engine-cylinder-head.svg` | `ice.engine.cylinder-head` | Pent-roof chamber, 4 valves/cyl, spark plug well, ports |
| 311 | `comp-ice-engine-piston.svg` | `ice.engine.piston` | Piston crown, 2 compression rings, oil ring, wrist pin |
| 312 | `comp-ice-engine-connecting-rod.svg` | `ice.engine.connecting-rod` | Small-end eye, I-beam shank, split big-end bearing cap |
| 313 | `comp-ice-engine-crankshaft.svg` | `ice.engine.crankshaft` | Main journals, 43 mm throw crankpins, counterweights |
| 314 | `comp-ice-engine-valvetrain.svg` | `ice.engine.valvetrain` | Twin cams, lobes, 2:1 timing chain, poppet valves & springs |
| 315 | `comp-ice-intake-manifold.svg` | `ice.intake.manifold` | Butterfly throttle valve ($u_{\text{th}}$), plenum, 4 tuned runners |
| 316 | `comp-ice-fuel-delivery-system.svg` | `ice.fuel.delivery-system` | Fuel tank, pump, pressurized rail, 4 solenoid injectors |
| 317 | `comp-ice-exhaust-manifold.svg` | `ice.exhaust.manifold-system` | 4-into-1 tubular header, O₂ port, catalytic honeycomb, muffler |
| 318 | `comp-ice-cooling-radiator.svg` | `ice.cooling.radiator-loop` | Crossflow core fins, water pump, thermostat, coolant hoses |
| 319 | `comp-ice-lubrication-oil.svg` | `ice.lubrication.oil-circuit` | Wet sump pan, pickup screen, gerotor pump, filter, oil galleries |
| 320 | `comp-ev-battery-pack.svg` | `ev.battery.pack` | 400 V pack layout, series-parallel busbars, pyro-fuse |
| 321 | `comp-ev-battery-enclosure.svg` | `ev.battery.enclosure` | Extruded aluminum tray, side crush beams, bottom skid shield |
| 322 | `comp-ev-battery-cell-module.svg` | `ev.battery.cell-module` | Prismatic cell stack, cathode/anode layers, busbar weld tabs |
| 323 | `comp-ev-bms-controller.svg` | `ev.bms.controller` | Master ECU, cell voltage sense lines, SOC/current/temp limits |
| 324 | `comp-ev-hv-pdu-cabling.svg` | `ev.hv.pdu-cabling` | Main + pre-charge contactors, shielded orange 400 V DC cables |
| 325 | `comp-ev-thermal-loop.svg` | `ev.thermal.battery-motor-loop` | Battery cold plate, chiller, 4-way valve, inverter/stator coolant |
| 326 | `comp-ev-inverter-front.svg` | `ev.inverter.front` | DC-link capacitor, 6 SiC/IGBT switches, 3-phase U/V/W output |
| 327 | `comp-ev-inverter-rear.svg` | `ev.inverter.rear` | 150 kW bidirectional IGBT/SiC bridge & liquid pin-fin heatsink |
| 328 | `comp-ev-motor-front.svg` | `ev.motor.front` | Coaxial front PMSM: stator hairpin windings, IPM rotor, resolver |
| 329 | `comp-ev-motor-rear.svg` | `ev.motor.rear` | 150 kW / 310 N·m rear PMSM cutaway & shaft output spline |
| 330 | `comp-ev-motor-pmsm.svg` | `ev.motor.pmsm` | Interior V-shaped NdFeB permanent magnets & synchronous flux |
| 331 | `comp-ev-motor-induction.svg` | `ev.motor.induction` | Squirrel-cage rotor bars, slip-induced current, zero coast drag |
| 332 | `comp-ice-clutch-flywheel.svg` | `ice.clutch.flywheel` | Dual-mass inertia rim, starter ring teeth, friction face |
| 333 | `comp-ice-clutch-disc.svg` | `ice.clutch.disc-pressure-plate` | Diaphragm spring fingers, pressure plate, damped friction disc |
| 334 | `comp-ice-manual-gearbox.svg` | `ice.transmission.manual.gear-set` | Input/layshaft/mainshaft, 6 helical ratios + reverse + synchros |
| 335 | `comp-ice-transaxle.svg` | `ice.transmission.transaxle` | Transverse integrated gearbox + parallel helical `3.94:1` final drive |
| 336 | `comp-ice-automatic-conceptual.svg` | `ice.transmission.automatic-conceptual` | Torque converter (impeller/stator/turbine) + planetary gearset |
| 337 | `comp-ev-reduction-front.svg` | `ev.transmission.reduction-gearbox-front` | 2-stage helical reducer (`8.65:1` / `8.90:1`) input pinion → bull gear |
| 338 | `comp-ev-reduction-rear.svg` | `ev.transmission.reduction-gearbox-rear` | 2-stage coaxial `8.65:1` rear helical gearset |
| 339 | `comp-dt-universal-joint.svg` | `drivetrain.common.universal-joint` | Cross trunnion, needle bearings, dual articulated yokes |
| 340 | `comp-dt-driveshaft-main.svg` | `drivetrain.common.driveshaft-main` | Hollow steel/aluminum tube, slip-yoke spline, balance weights |
| 341 | `comp-dt-driveshaft-front.svg` | `drivetrain.common.driveshaft-front` | Forward AWD/4WD propeller shaft & companion flanges |
| 342 | `comp-dt-driveshaft-rear.svg` | `drivetrain.common.driveshaft-rear` | Rear AWD/4WD propeller shaft & telescoping slip spline |
| 343 | `comp-dt-diff-fwd-front.svg` | `drivetrain.fwd.front-differential` | Helical ring gear, bevel carrier, spider & side gears |
| 344 | `comp-dt-diff-rwd-rear.svg` | `drivetrain.rwd.rear-differential` | 90° hypoid pinion + crown gear (`3.94:1`), bevel spider cage |
| 345 | `comp-dt-diff-awd-center.svg` | `drivetrain.awd.center-differential` | Planetary center split (`50/50`) + viscous/LSD coupling pack |
| 346 | `comp-dt-diff-awd-front.svg` | `drivetrain.awd.front-differential` | Compact front AWD hypoid differential (`3.94:1`) |
| 347 | `comp-dt-diff-awd-rear.svg` | `drivetrain.awd.rear-differential` | Matched rear AWD hypoid differential (`3.94:1`) |
| 348 | `comp-dt-transfer-case-4wd.svg` | `drivetrain.4wd.transfer-case` | Planetary `2.48:1` 4L low-range, Hy-Vo chain, `2H/4H/4L` fork |
| 349 | `comp-dt-diff-4wd-front.svg` | `drivetrain.4wd.front-differential` | Heavy-duty `4.10:1` front diff + freewheel/locker sleeve |
| 350 | `comp-dt-diff-4wd-rear.svg` | `drivetrain.4wd.rear-differential` | Heavy-duty `4.10:1` rear diff + mechanical locker spool |
| 351 | `comp-dt-diff-ev-front.svg` | `drivetrain.ev.front-differential` | Coaxial bidirectional EV front bevel differential |
| 352 | `comp-dt-diff-ev-rear.svg` | `drivetrain.ev.rear-differential` | Coaxial bidirectional EV rear bevel differential |
| 353 | `comp-dt-cv-joint.svg` | `drivetrain.common.cv-joint` | Rzeppa outer race, ball cage, 6 steel balls, elastomer boot |
| 354 | `comp-dt-axle-fl.svg` | `drivetrain.common.axle-shaft-front-left` | Front-left splined half-shaft + inboard/outboard CV joints |
| 355 | `comp-dt-axle-fr.svg` | `drivetrain.common.axle-shaft-front-right` | Front-right half-shaft + intermediate jackshaft bearing |
| 356 | `comp-dt-axle-rl.svg` | `drivetrain.common.axle-shaft-rear-left` | Rear-left driven axle shaft + hub flange spline |
| 357 | `comp-dt-axle-rr.svg` | `drivetrain.common.axle-shaft-rear-right` | Rear-right driven axle shaft + torque reaction path |
| 358 | `comp-susp-front-arm.svg` | `vehicle.suspension.front-control-arm` | Forged lower A-arm, subframe bushings, knuckle ball joint |
| 359 | `comp-susp-rear-arm.svg` | `vehicle.suspension.rear-control-arm` | Multi-link camber/toe/trailing links & upright knuckle |
| 360 | `comp-susp-coil-spring.svg` | `vehicle.suspension.coil-spring` | Helical wire torsion, top/bottom seats, Hooke's law $F = kx$ |
| 361 | `comp-susp-damper.svg` | `vehicle.suspension.damper` | Monotube piston, compression/rebound shim valves, gas chamber |
| 362 | `comp-susp-anti-roll-bar.svg` | `vehicle.suspension.anti-roll-bar` | Torsion bar, chassis D-bushings, left/right drop links |
| 363 | `comp-steer-column-wheel.svg` | `vehicle.steering.column-wheel` | Handwheel, collapsible column shaft, firewall U-joint |
| 364 | `comp-steer-rack-pinion.svg` | `vehicle.steering.rack-pinion` | Helical pinion gear, linear rack teeth, EPS assist housing |
| 365 | `comp-steer-tie-rod.svg` | `vehicle.steering.tie-rod` | Inner ball socket, toe adjuster sleeve, outer knuckle joint |
| 366 | `comp-brake-pedal-booster.svg` | `vehicle.braking.pedal-booster` | 4:1 lever pedal, vacuum/electro-hydraulic booster diaphragm |
| 367 | `comp-brake-master-cylinder.svg` | `vehicle.braking.master-cylinder` | Tandem dual pistons, DOT 4 reservoir, primary/secondary ports |
| 368 | `comp-brake-abs-modulator.svg` | `vehicle.braking.abs-modulator` | Solenoid inlet/outlet valves, hydraulic return pump, wheel-speed ECU |
| 369 | `comp-brake-hydraulic-lines.svg` | `vehicle.braking.hydraulic-lines` | Dual-diagonal safety split (FL+RR / FR+RL) hardlines & flex hoses |
| 370 | `comp-brake-caliper.svg` | `vehicle.braking.caliper` | 4-piston fixed bridge, fluid gallery, clamping force $F = P \cdot A$ |
| 371 | `comp-brake-pads.svg` | `vehicle.braking.pads` | Steel backing plate, composite friction lining, expansion slot |
| 372 | `comp-brake-disc-rotor.svg` | `vehicle.braking.disc-rotor` | Radial cooling vanes, cast-iron friction ring, hat mounting bell |
| 373 | `comp-wheel-rim.svg` | `vehicle.wheel.rim` | Barrel drop-center, bead seats, 5-spoke web, bolt pattern |
| 374 | `comp-wheel-hub-bearing.svg` | `vehicle.wheel.hub-bearing` | Double-row angular ball bearing, splined bore, ABS tone ring |
| 375 | `comp-wheel-tire.svg` | `vehicle.wheel.tire` | Radial ply carcass, steel belts, sidewall, tread grooves ($r_{\text{eff}}$) |
| 376 | `comp-wheel-contact-patch.svg` | `vehicle.wheel.contact-patch` | Footprint adhesion/slip zones + $F_x, F_y, F_z$ vector diagram |
| 377 | `comp-axle-front.svg` | `vehicle.axle.front` | Logical front axle aggregation (FL+FR steer + optional drive) |
| 378 | `comp-axle-rear.svg` | `vehicle.axle.rear` | Logical rear axle aggregation (RL+RR load + RWD/AWD/4WD/EV drive) |

### 11C. 5 Simulator Model Guide Free-Body & Reference Schematics (`public/assets/diagrams/simulator/...`)

*Dipasang di dalam drawer `SimModelGuidePanel.tsx#L48-L135` sesuai `guide.id` di `simulatorGuides.ts`.*

| # | Nama File Target | Guide ID (`simulatorGuides.ts`) | Deskripsi Diagram Referensi (`720×260 px` SVG) |
| :-: | :--- | :--- | :--- |
| 379 | `sim-fbd-powertrain.svg` | `powertrain` | Diagram alir blok steady-state: Prime Mover ($T_{\text{pm}}, \omega$) → Gearbox ($G_k, \eta$) → Diff (`Open/LSD/Locked`) → 4 roda ($\mu_L, \mu_R$) |
| 380 | `sim-fbd-dynamics-longitudinal.svg` | `dynamics-longitudinal` | Free-Body Diagram tanjakan $\theta$: $F_{\text{tractive}}$, $F_{\text{drag}}(v^2)$, $F_{\text{rolling}}$, $F_{\text{grade}}$, dan hasil RK4 $a_x = F_{\text{net}}/m$ |
| 381 | `sim-fbd-dynamics-lateral.svg` | `dynamics-lateral` | Free-Body Diagram 2-DOF Bicycle Model: jarak $a, b$, steer $\delta$, slip $\alpha_f, \alpha_r$, yaw $r$, $v_y$, dan batas validitas linear $6^\circ / 0.4g$ |
| 382 | `sim-fbd-dynamics-braking.svg` | `dynamics-braking` | Free-Body Diagram pengereman: bias depan $\beta_f$, pitch transfer $\Delta F_z = m|a_x|h/L$, clamping ABS `0.95μ` vs locked `0.80μ` |
| 383 | `sim-fbd-dynamics-traction-comp.svg` | `dynamics-traction` & `comparison` | Diagram 4-wheel Friction Circle + ilustrasi perbandingan *Matched Baseline Lock* (kunci $m, C_d, \mu, r_{\text{eff}}$) vs *Native Specs* |

### 11D. 14 Powertrain Journey Stage Schematic Strips (`public/assets/diagrams/journey/...`)

*Format: Vector SVG mini-schematic (`340×110 px`) untuk dipasang di Right Rail `PowertrainJourneyPage.tsx#L345-L355` agar tiap tahap perjalanan torsi/energi punya gambar skematis pendukung di samping viewport 3D.*

| # | Nama File Target | Stage ID (`animations.ts`) | Deskripsi Skema Tahap |
| :-: | :--- | :--- | :--- |
| 384 | `journey-ice-01-intake-fuel.svg` | `ice-intake-fuel` | Butterfly throttle + injektor menyemprotkan kabut bahan bakar `14.7:1` |
| 385 | `journey-ice-02-four-stroke.svg` | `ice-four-stroke` | Animasi-ready diagram 4-langkah silinder & pembakaran TDC |
| 386 | `journey-ice-03-crankshaft.svg` | `ice-crankshaft` | Konversi gerak linear piston/conrod menjadi torsi putar crankshaft + flywheel |
| 387 | `journey-ice-04-clutch.svg` | `ice-clutch` | Pegas diafragma menjepit kampas kopling ke flywheel |
| 388 | `journey-ice-05-gearbox.svg` | `ice-gearbox` | Pertautan roda gigi reduksi/overdrive ($G_k$) & transaxle |
| 389 | `journey-ice-06-rwd-driveshaft.svg` | `ice-rwd-driveshaft` | U-joint + main longitudinal propeller shaft meneruskan torsi ke belakang |
| 390 | `journey-ice-06-awd-center-diff.svg` | `ice-awd-center-diff` | Center differential membagi torsi ke poros depan & belakang |
| 391 | `journey-ice-06-4wd-transfer-case.svg` | `ice-4wd-transfer-case` | Transfer case `2H / 4H / 4L (2.48:1)` mengunci atau melepas poros depan |
| 392 | `journey-ice-07-differentials.svg` | `ice-differentials` | Final drive 90° hypoid/helical + pembagian kiri/kanan bevel differential |
| 393 | `journey-ice-08-axles-wheels.svg` | `ice-axles-wheels` | Half-shaft + CV joint menggerakkan roda hingga menghasilkan gaya dorong di contact patch |
| 394 | `journey-ev-01-battery-bms.svg` | `ev-battery-bms` | Paket baterai 400 V DC + BMS guardrails & PDU (arah bolak-balik drive/regen) |
| 395 | `journey-ev-02-inverter.svg` | `ev-inverter` | Konversi 400 V DC ↔ gelombang 3-fasa AC PWM pada efisiensi 96% |
| 396 | `journey-ev-03-motor.svg` | `ev-motor` | Interaksi medan stator AC dengan rotor magnet permanen (drive & generator regen) |
| 397 | `journey-ev-04-reduction-diff-wheels.svg` | `ev-reduction` / `ev-differential` / `ev-wheels` | Reduksi heliks `8.65:1` → coaxial EV diff → half-shaft & contact patch (single & dual e-axle) |

---

## Kategori 12 — Custom Automotive Engineering UI Iconography, Badges & State Illustrations (72 Aset)

**Status Saat Ini:** Seluruh UI memakai ikon generik `lucide-react`. Set SVG kustom (`24×24`, `stroke-width: 1.75`, `currentColor` + aksen `#00E5FF`/`#F59E0B`) memberikan identitas khas laboratorium teknik otomotif.

### 12A. 7 Drivetrain Layout Mini-Icons (`public/assets/ui/icons/layouts/...`)

| # | Nama File Target | Deskripsi Visual | Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 398 | `ico-layout-ice-fwd.svg` | Ikon sasis mini: blok mesin depan + 2 roda depan menyala amber | `AppShell.tsx` config selector, `OverviewPage.tsx`, `ComparisonSimTab.tsx` |
| 399 | `ico-layout-ice-rwd.svg` | Ikon sasis mini: mesin depan + garis poros tengah + 2 roda belakang menyala amber | Sama seperti atas |
| 400 | `ico-layout-ice-awd.svg` | Ikon sasis mini: simbol center diff + 4 roda menyala amber | Sama seperti atas |
| 401 | `ico-layout-ice-4wd.svg` | Ikon sasis mini: simbol transfer-case lock + 4 roda off-road menyala amber | Sama seperti atas |
| 402 | `ico-layout-ev-fwd.svg` | Ikon sasis mini: baterai lantai petir + 2 roda depan menyala cyan | Sama seperti atas |
| 403 | `ico-layout-ev-rwd.svg` | Ikon sasis mini: baterai lantai petir + 2 roda belakang menyala cyan | Sama seperti atas |
| 404 | `ico-layout-ev-dual-awd.svg` | Ikon sasis mini: baterai lantai + 2 motor F/R + 4 roda menyala cyan | Sama seperti atas |

### 12B. 7 System Layer Icons (`public/assets/ui/icons/layers/...`)

*Dipasang di sebelah 7 judul layer pada Assembly Hierarchy (`VehicleAnatomyPage.tsx#L21-L29,L159-L186`).*

| # | Nama File Target | `SystemLayerId` | Simbol Visual |
| :-: | :--- | :--- | :--- |
| 405 | `ico-layer-exterior.svg` | `exterior` | Kontur siluet bodi kendaraan transparan |
| 406 | `ico-layer-structure.svg` | `structure` | Rangka sasis/unibody truss |
| 407 | `ico-layer-powerplant.svg` | `powerplant` | Blok piston ICE / kumparan motor EV |
| 408 | `ico-layer-drivetrain.svg` | `drivetrain` | Roda gigi bertaut + poros penggerak |
| 409 | `ico-layer-suspension.svg` | `suspension` | Pegas koil + peredam teleskopik |
| 410 | `ico-layer-braking.svg` | `braking` | Cakram rem berventilasi + kaliper |
| 411 | `ico-layer-wheels.svg` | `wheels` | Pelek multi-spoke + profil tapak ban |

### 12C. 7 Camera Preset Orthographic Icons (`public/assets/ui/icons/camera/...`)

*Dipasang pada Camera Presets Bar (`VehicleAnatomyPage.tsx#L31-L39,L260-L272`).*

| # | Nama File Target | `CameraPresetId` | Simbol Visual |
| :-: | :--- | :--- | :--- |
| 412 | `ico-cam-isometric-front.svg` | `isometric-front` | Kubus isometrik 3/4 dengan panah depan |
| 413 | `ico-cam-side-profile.svg` | `side-profile` | Siluet tampak samping kendaraan sejajar |
| 414 | `ico-cam-top-plan.svg` | `top-plan` | Siluet tampak atas (*plan view*) |
| 415 | `ico-cam-front-axle.svg` | `front-axle` | Sorotan area as roda depan + panah kamera |
| 416 | `ico-cam-rear-axle.svg` | `rear-axle` | Sorotan area as roda belakang + panah kamera |
| 417 | `ico-cam-underbody.svg` | `underbody-drivetrain` | Panah pandangan dari bawah kolong ke atas |
| 418 | `ico-cam-powertrain-focus.svg` | `powertrain-focus` | Bingkai bidik (*reticle*) fokus pada engine/motor |

### 12D. 5 Differential Modes, 3 4WD Modes & 5 Road Surface Icons (`public/assets/ui/icons/sim/...`)

*Dipasang di `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx`, `ComparisonSimTab.tsx`, `VehicleAnatomyPage.tsx`, dan `PowertrainJourneyPage.tsx`.*

| # | Nama File Target | Mode / Preset | Simbol Visual |
| :-: | :--- | :--- | :--- |
| 419 | `ico-diff-open.svg` | `open` | Simbol gigi diferensial terbuka bebas (panah kiri/kanan bebas) |
| 420 | `ico-diff-lsd.svg` | `lsd` | Simbol diferensial + pelat kopling friksi parsial |
| 421 | `ico-diff-locked.svg` | `locked` | Simbol gembok kaku pada poros as roda ($\omega_L = \omega_R$) |
| 422 | `ico-diff-center.svg` | `center_diff` | Simbol pembagi torsi tengah di antara poros depan & belakang |
| 423 | `ico-diff-ev-electronic.svg` | `ev_electronic` | Simbol gelombang sinyal elektronik membagi torsi dua motor |
| 424 | `ico-4wd-2h.svg` | `2H` | Badge skematik 4WD: hanya roda belakang terhubung (`1:1`) |
| 425 | `ico-4wd-4h.svg` | `4H` | Badge skematik 4WD: 4 roda terkunci high-range (`1:1`) |
| 426 | `ico-4wd-4l.svg` | `4L` | Badge skematik 4WD: 4 roda + ikon roda gigi crawler (`2.48:1`) |
| 427 | `ico-surface-dry-asphalt.svg` | `Dry Asphalt (0.90)` | Swatch tekstur aspal gelap + ikon matahari / grip penuh |
| 428 | `ico-surface-wet-asphalt.svg` | `Wet Asphalt (0.55)` | Swatch aspal basah + tetesan air |
| 429 | `ico-surface-gravel.svg` | `Gravel (0.45)` | Swatch kerikil / batu lepas |
| 430 | `ico-surface-snow.svg` | `Packed Snow (0.30)` | Swatch salju + kristal keping salju |
| 431 | `ico-surface-ice.svg` | `Ice (0.15)` | Swatch es licin transparan + ikon slip ban |

### 12E. 7 Component Relationship Icons & 5 Energy Flow Mode Icons (`public/assets/ui/icons/flow/...`)

*Dipasang di `ComponentInspectorPanel.tsx#L337-L366` (tombol relasi upstream/downstream) & `PowertrainJourneyPage.tsx#L256` (badge `flowMode`).*

| # | Nama File Target | Tipe Relasi / Flow Mode | Simbol Visual |
| :-: | :--- | :--- | :--- |
| 432 | `ico-rel-mechanical-drive.svg` | `mechanical_drive` | Dua roda gigi saling memutar (amber) |
| 433 | `ico-rel-structural-mount.svg` | `structural_mount` | Baut & bracket tumpuan sasis (silver) |
| 434 | `ico-rel-electrical-hv-dc.svg` | `electrical_hv_dc` | Garis arus searah `⎓` + petir HV orange |
| 435 | `ico-rel-electrical-ac-phase.svg` | `electrical_ac_phase` | Gelombang sinus 3-fasa `~` (cyan) |
| 436 | `ico-rel-control-signal.svg` | `control_signal` | Gelombang pulsa digital CAN/ECU (blue) |
| 437 | `ico-rel-hydraulic-pressure.svg` | `hydraulic_pressure` | Tetesan fluida bertekanan di dalam pipa (red) |
| 438 | `ico-rel-tire-road-contact.svg` | `tire_road_contact` | Tapak ban menekan bidang jalan + vektor gaya |
| 439 | `ico-flow-chemical.svg` | `chemical` | Nyala pembakaran terkontrol / tetes bahan bakar |
| 440 | `ico-flow-mechanical.svg` | `mechanical` | Poros berputar + panah torsi melingkar |
| 441 | `ico-flow-electrical-dc.svg` | `electrical_dc` | Sel baterai + aliran muatan DC searah |
| 442 | `ico-flow-electrical-ac.svg` | `electrical_ac` | Medan elektromagnetik 3-fasa berputar |
| 443 | `ico-flow-regen.svg` | `regen` | Panah melingkar balik berwarna emerald `#10B981` menuju baterai |

### 12F. 4 Insight Domain Badges, 5 Dynamics Model Icons, 3 Overview Pillar Hero Emblems & 8 Spatial Tool Icons (`public/assets/ui/icons/domain/...`)

| # | Nama File Target | Lokasi Pemasangan | Deskripsi Visual |
| :-: | :--- | :--- | :--- |
| 444 | `ico-domain-powertrain.svg` | `InsightsPage.tsx#L14-L20` (`powertrain-fundamentals`) | Piston & panah torsi melingkar (amber/cyan) |
| 445 | `ico-domain-architecture.svg` | `InsightsPage.tsx` (`vehicle-architecture`) | X-ray sasis kendaraan isometrik |
| 446 | `ico-domain-dynamics.svg` | `InsightsPage.tsx` (`vehicle-dynamics`) | Lintasan belok kendaraan & vektor gaya |
| 447 | `ico-domain-ev.svg` | `InsightsPage.tsx` (`ev-engineering`) | Stator motor listrik + simbol baterai 400 V |
| 448 | `ico-dyn-longitudinal.svg` | `DynamicsSimTab.tsx#L245`, `LibraryPage.tsx` (`vehicle.dynamics.longitudinal`) | Kendaraan + panah gaya akselerasi & drag udara |
| 449 | `ico-dyn-lateral.svg` | `DynamicsSimTab.tsx#L246` (`vehicle.dynamics.lateral`) | Model sepeda tampak atas + sudut steer $\delta$ |
| 450 | `ico-dyn-braking.svg` | `DynamicsSimTab.tsx#L247` (`vehicle.dynamics.braking`) | Cakram rem + panah pitch transfer ke depan |
| 451 | `ico-dyn-weight-transfer.svg` | `LibraryPage.tsx`, `InsightsPage.tsx` (`vehicle.dynamics.weight-transfer`) | Dua panah beban vertikal $F_{z,F} \leftrightarrow F_{z,R}$ pada CG |
| 452 | `ico-dyn-tire-traction.svg` | `DynamicsSimTab.tsx#L248` (`vehicle.dynamics.tire-traction`) | Lingkaran friksi mini dengan vektor $(F_x, F_y)$ |
| 453 | `emblem-pillar-1-architecture.svg` | `OverviewPage.tsx#L232-L249` (`Pillar 1 · Vehicle Architecture`, `96×96`) | Ilustrasi emblem CAD cutaway sasis + 7 layout nodes |
| 454 | `emblem-pillar-2-powertrain.svg` | `OverviewPage.tsx#L251-L268` (`Pillar 2 · Powertrain Engineering`, `96×96`) | Ilustrasi emblem gabungan gigi transmisi ICE & stator motor EV |
| 455 | `emblem-pillar-3-dynamics.svg` | `OverviewPage.tsx#L270-L282` (`Pillar 3 · Vehicle Dynamics`, `96×96`) | Ilustrasi emblem grafik RK4 + friction circle + vektor dinamika |
| 456 | `ico-tool-reveal-exterior.svg` | `OverviewPage.tsx#L112-L122` (`Exterior`) | Siluet bodi solid |
| 457 | `ico-tool-reveal-chassis.svg` | `OverviewPage.tsx#L112-L122` (`Chassis Reveal`) | Siluet bodi transparan memperlihatkan rangka |
| 458 | `ico-tool-reveal-powertrain.svg` | `OverviewPage.tsx#L112-L122` (`Powertrain Reveal`) | Sorotan drivetrain penuh menyala di dalam ghost shell |
| 459 | `ico-tool-explode.svg` | `VehicleAnatomyPage.tsx#L310` (`Exploded View`) | Kubus terpecah simetris keluar sepanjang vektor |
| 460 | `ico-tool-section-x.svg` | `VehicleAnatomyPage.tsx#L357` (`Section Cut X`) | Bidang potong longitudinal X membelah kendaraan |
| 461 | `ico-tool-section-y.svg` | `VehicleAnatomyPage.tsx#L357` (`Section Cut Y`) | Bidang potong horizontal Y membelah kendaraan |
| 462 | `ico-tool-section-z.svg` | `VehicleAnatomyPage.tsx#L357` (`Section Cut Z`) | Bidang potong transversal Z membelah kendaraan |
| 463 | `ico-tool-isolate-solo-ghost.svg` | `VehicleAnatomyPage.tsx#L419-L427` (`Solo` / `Ghost`) | Komponen solid di tengah lingkungan wireframe transparan |

### 12G. 6 Empty State, Error Recovery, WebGL Fallback & Offline Illustrations (`public/assets/ui/states/...`)

*Format: Vector SVG (`320×200 px`, gaya blueprint garis tipis laboratorium).*

| # | Nama File Target | Digunakan Di Mana Saat Pemasangan | Deskripsi Visual |
| :-: | :--- | :--- | :--- |
| 464 | `state-select-component.svg` | `VehicleAnatomyPage.tsx#L448-L455` (empty inspector state) | Ilustrasi kursor presisi memilih komponen pada sasis cutaway transparan |
| 465 | `state-webgl-fallback.svg` | `KineraViewport.tsx#L72-L101` (`WebGL 3D Viewport Recovery`) | Blueprint 2D wireframe CAD fallback + simbol GPU recovery amber agar tetap informatif saat WebGL lost |
| 466 | `state-error-boundary.svg` | `ErrorBoundary.tsx#L26-L55` (`Recovery` card) | Ilustrasi diagnostik osiloskop/rangkaian terputus dengan badge peringatan merah |
| 467 | `state-no-search-results.svg` | `VehicleAnatomyPage.tsx`, `InsightsPage.tsx`, `LibraryPage.tsx` (saat filter kosong) | Ilustrasi kaca pembesar di atas grid blueprint kosong |
| 468 | `state-offline-ready.svg` | `AppShell.tsx#L98-L104` (tooltip/modal status PWA offline) | Ilustrasi laboratorium mandiri + simbol cache lokal + WASM chip aktif |
| 469 | `state-404-redirect.svg` | `apps/web/public/404.html#L22-L24` | Emblem monokrom KINERA + indikator pengalihan rute SPA GitHub Pages |

---

## Kategori 13 — Engineering Acoustic & UI Sound Effects — Opsional, Muted by Default (20 Aset)

**Catatan UX:** Sesuai identitas *Premium Automotive Engineering Laboratory* dan aksesibilitas (`KIN-NFR-014`), seluruh aset audio bersifat **opsional & muted secara default** (diaktifkan oleh pengguna via tombol audio di viewport/simulator). Format target: **Ogg Opus** (`.ogg`, ~48–64 kbps, loop seamless tanpa click) + fallback **MP3** (`.mp3`), *peak-normalized* ke `-12 LUFS` agar halus dan profesional.

### 13A. ICE 2.0L Inline-4 & EV PMSM Acoustic Loops (11 Aset — `public/assets/audio/powertrain/...`)

| # | Nama File Target | Karakter Akustik | Digunakan Di Mana Saat Pemasangan |
| :-: | :--- | :--- | :--- |
| 470 | `ice-i4-idle-800rpm.ogg` | Loop seamless 4-silinder NA idle halus (`800 RPM`, fundamental 26.7 Hz + harmonik ke-2) | `PowertrainSimTab.tsx` (RPM slider), `PowertrainJourneyPage.tsx` (ICE stage) |
| 471 | `ice-i4-cruise-2500rpm.ogg` | Loop seamless beban sedang (`2500 RPM`) untuk crossfade granular/pitch-shift | `PowertrainSimTab.tsx`, `PowertrainJourneyPage.tsx` |
| 472 | `ice-i4-torque-4400rpm.ogg` | Loop seamless resonansi puncak torsi (`4400 RPM`, intake growl bersih) | `PowertrainSimTab.tsx`, `PowertrainJourneyPage.tsx` |
| 473 | `ice-i4-power-6400rpm.ogg` | Loop seamless puncak daya (`6400 RPM`, harmonik bersih) | `PowertrainSimTab.tsx`, `DynamicsSimTab.tsx` |
| 474 | `ice-i4-rev-limiter-6800rpm.ogg` | Loop pendek pemutusan bahan bakar (`> 6800 RPM` fuel-cut pulse) | `PowertrainSimTab.tsx` saat melewati redline `6800 RPM` |
| 475 | `ice-four-stroke-slowmo-tick.ogg` | Detak mekanis presisi (katup buka, kompresi, letupan busi lembut, buang) sinkron 4 detik | `PowertrainJourneyPage.tsx` (`anim.journey.ice-four-stroke`) |
| 476 | `ev-pmsm-low-0-3000rpm.ogg` | Dengung elektromagnetik stator halus & lembut pada torsi awal (`0–3000 RPM`) | `PowertrainSimTab.tsx` & `PowertrainJourneyPage.tsx` (EV configs) |
| 477 | `ev-pmsm-mid-3000-8000rpm.ogg` | Whine inverter SiC/IGBT pitch naik bersih melewati `omega_base` (`4620 RPM`) | `PowertrainSimTab.tsx`, `PowertrainJourneyPage.tsx` |
| 478 | `ev-pmsm-high-8000-14000rpm.ogg` | Harmonik motor berkecepatan tinggi zona *field weakening* hingga `14.000 RPM` | `PowertrainSimTab.tsx`, `PowertrainJourneyPage.tsx` |
| 479 | `ev-regen-decel-whine.ogg` | Pitch turun elektromagnetik halus khas regenerative braking | `PowertrainJourneyPage.tsx` saat `journeyEvRegen = true`, `DynamicsSimTab.tsx` (`braking` EV) |
| 480 | `ev-bms-contactor-engage.ogg` | Klik relai HV contactor presisi saat mengaktifkan konfigurasi EV | `AppShell.tsx` / `OverviewPage.tsx` saat berpindah ke `EV-*` |

### 13B. Mechanical Drivetrain & Subtle Engineering Lab UI Cues (9 Aset — `public/assets/audio/ui/...`)

| # | Nama File Target | Karakter Akustik | Digunakan Di Mana Saat Pemasangan |
| :-: | :--- | :--- | :--- |
| 481 | `mech-gear-shift-synchro.ogg` | Klik mekanis tuas synchromesh saat berpindah gigi `R / N / 1..6` | `PowertrainSimTab.tsx#L261-L272` |
| 482 | `mech-4wd-transfer-engage.ogg` | Bunyi engagement mekanis berat saat berpindah `2H` ↔ `4H` ↔ `4L` | `VehicleAnatomyPage.tsx`, `PowertrainJourneyPage.tsx`, `PowertrainSimTab.tsx` (`ICE-4WD`) |
| 483 | `mech-abs-threshold-pulse.ogg` | Pulsa katup hidrolik halus saat pengereman ABS aktif di permukaan licin | `DynamicsSimTab.tsx` (`braking` saat `simAbsEnabled = true`) |
| 484 | `mech-tire-slip-warning-scrub.ogg` | Isyarat audio pendek halus saat `WARN_TRACTION_SATURATED` / wheelspin | `DynamicsSimTab.tsx` (`traction`) & `PowertrainSimTab.tsx` |
| 485 | `ui-component-select.ogg` | Klik taktil *low-frequency damped* (40 ms) khas instrumen lab saat memilih komponen 3D | `VehicleAssembly.tsx` (`selectComponent`) & `VehicleAnatomyPage.tsx` |
| 486 | `ui-camera-preset-whoosh.ogg` | Sapuan udara ultra-halus (200 ms) saat kamera berpindah antar 7 preset | `CameraRig.tsx` (`cameraPresetTrigger`) |
| 487 | `ui-explode-servo-sweep.ogg` | Desir servo presisi halus saat slider Exploded View digeser / animasi jalan | `VehicleAnatomyPage.tsx#L314-L324` |
| 488 | `ui-section-cut-tick.ogg` | Detak halus presisi saat menggeser bidang potong `Section Cut Offset` | `VehicleAnatomyPage.tsx#L376-L385` |
| 489 | `ui-warning-validity-chime.ogg` | Nada peringatan instrumen amber (lembut, non-intrusif) saat melampaui batas linear bicycle (`> 6° / 0.4g`) atau BMS low-SOC | `DynamicsSimTab.tsx` & `PowertrainSimTab.tsx` (`warnings`) |

---

## Kategori 14 — Documentation, Showcase Renders, Printable Templates & Post-V1 Expansion Assets (24 Aset)

### 14A. Showcase Renders, Repository Banner & Printable/Export Templates (12 Aset — `public/assets/marketing/...`)

| # | Nama File Target | Format & Resolusi | Deskripsi Visual | Digunakan Di Mana Saat Pemasangan |
| :-: | :--- | :---: | :--- | :--- |
| 490 | `github-social-preview.png` | PNG, `1280×640 px` | Banner sosial repositori GitHub (`Orls967/Kinera`) bergaya CAD engineering lab | GitHub Repository Settings → Social Preview & `README.md` hero |
| 491 | `render-hero-ice-fwd.webp` | WebP/PNG, `1920×1080` | Render isometrik cutaway resolusi tinggi `ICE-FWD` (fallback non-WebGL & dokumentasi) | `KineraViewport.tsx` (fallback WebGL per config), `README.md`, `docs/` |
| 492 | `render-hero-ice-rwd.webp` | WebP/PNG, `1920×1080` | Render isometrik cutaway resolusi tinggi `ICE-RWD` | Sama seperti atas |
| 493 | `render-hero-ice-awd.webp` | WebP/PNG, `1920×1080` | Render isometrik cutaway resolusi tinggi `ICE-AWD` | Sama seperti atas |
| 494 | `render-hero-ice-4wd.webp` | WebP/PNG, `1920×1080` | Render isometrik cutaway resolusi tinggi `ICE-4WD` (ladder frame + transfer case) | Sama seperti atas |
| 495 | `render-hero-ev-fwd.webp` | WebP/PNG, `1920×1080` | Render isometrik cutaway resolusi tinggi `EV-FWD` | Sama seperti atas |
| 496 | `render-hero-ev-rwd.webp` | WebP/PNG, `1920×1080` | Render isometrik cutaway resolusi tinggi `EV-RWD` | Sama seperti atas |
| 497 | `render-hero-ev-dual-awd.webp` | WebP/PNG, `1920×1080` | Render isometrik cutaway resolusi tinggi `EV-DUAL-AWD` | Sama seperti atas |
| 498 | `poster-7-configs-comparison.png` | PNG/SVG, `2400×1350` | Infografis perbandingan lengkap 7 konfigurasi KINERA dalam 1 lembar (*wallchart* edukasi) | `README.md`, `docs/02-vehicle-architecture/`, halaman unduhan edukasi |
| 499 | `template-sim-report-header.svg` | Vector SVG (`1200×160`, print-safe) | Kop dokumen teknik untuk fitur cetak / ekspor laporan simulasi (`.kinera.json` → PDF/Print) | `SimulatorPage.tsx` (saat print/export report visual ditambahkan) |
| 500 | `template-chart-export-watermark.svg` | Vector SVG (`240×40`) | Watermark halus `KINERA · Simulated Model Estimate (V1)` untuk fitur ekspor grafik PNG/SVG | `EngineeringChart.tsx` (saat tombol *Export Chart* ditambahkan) |
| 501 | `template-lab-worksheet-grid.svg` | Vector SVG (`A4 landscape`) | Latar lembar kerja praktikum mahasiswa (ruang grafik + tabel baseline audit + catatan batas validitas) | Modul praktikum / `MAINTENANCE_AND_FUTURE_EXPANSION.md` (V1.1 Lab Worksheets) |

### 14B. Post-V1 Roadmap Expansion Assets — V1.1 s/d V2.0 (`MAINTENANCE_AND_FUTURE_EXPANSION.md`, 12 Aset)

*Disiapkan dalam folder `public/assets/roadmap/` agar tidak menumpuk di V1, tetapi siap pakai begitu fase ekspansi V1.1–V2.0 dimulai.*

| # | Nama File Target (`public/assets/roadmap/...`) | Target Rilis | Deskripsi Aset | Rencana Pemasangan |
| :-: | :--- | :---: | :--- | :--- |
| 502 | `model-hev-ecvt-power-split.glb` | V1.2 | Cutaway 3D planetary power-split device (eCVT: Sun MG1, Carrier ICE, Ring MG2) untuk arsitektur Hybrid HEV/PHEV | Ekspansi `VehicleAssembly.tsx` (`HEV`/`PHEV` config baru) |
| 503 | `blueprint-hev-parallel-series.svg` | V1.2 | Blueprint 2D top-down arsitektur Series/Parallel Hybrid & dual-source energy flow | `OverviewPage.tsx` & `LibraryDiagrams.tsx` V1.2 |
| 504 | `model-ev-tri-motor-torque-vectoring.glb` | V1.2 | Cutaway 3D rear twin-motor torque-vectoring e-axle (1 motor depan + 2 motor independen belakang) | Ekspansi `VehicleAssembly.tsx` (Tri-Motor EV) |
| 505 | `blueprint-ev-tri-motor.svg` | V1.2 | Blueprint 2D top-down EV Tri-Motor dengan panah *active yaw torque vectoring* | `OverviewPage.tsx` & `ComparisonSimTab.tsx` V1.2 |
| 506 | `diag-pacejka-magic-formula.svg` | V2.0 | Diagram kurva non-linear Pacejka Magic Formula ($F_y(\alpha)$ puncak & drop-off) + elips combined-slip vs lingkaran isotropik V1 | `DynamicsSimTab.tsx` (toggle `v1_linear` vs `v2_nonlinear`) & `LibraryPage.tsx` |
| 507 | `diag-roll-dof-kinematics.svg` | V2.0 | Diagram dinamika *roll center*, *roll axis*, *anti-dive* & *anti-squat* suspensi untuk model Higher-DOF V2.0 | `LibraryPage.tsx` & `SimModelGuidePanel.tsx` V2.0 |
| 508 | `overlay-3d-esc-brake-intervention.glb` | V2.0 | Visualisasi 3D intervensi ESC (pengereman satu roda asimetris + momen yaw korektif untuk mencegah spin/understeer) | `VehicleAssembly.tsx` mode demo ESC V2.0 |
| 509 | `diag-thermal-derating-envelope.svg` | V1.2 | Grafik penurunan daya termal baterai/inverter/stator & *brake fade* rotor pada beban berkelanjutan | `InsightsPage.tsx` & `PowertrainSimTab.tsx` V1.2 |
| 510 | `ui-quiz-badge-powertrain.svg` | V1.1 | Badge penyelesaian kuis interaktif domain *Powertrain Fundamentals* | `InsightsPage.tsx` (guided interactive quizzes V1.1) |
| 511 | `ui-quiz-badge-architecture.svg` | V1.1 | Badge penyelesaian kuis interaktif domain *Vehicle Architecture* | `InsightsPage.tsx` V1.1 |
| 512 | `ui-quiz-badge-dynamics.svg` | V1.1 | Badge penyelesaian kuis interaktif domain *Vehicle Dynamics* | `InsightsPage.tsx` V1.1 |
| 513 | `ui-quiz-badge-ev.svg` | V1.1 | Badge penyelesaian kuis interaktif domain *EV Engineering* | `InsightsPage.tsx` V1.1 |

---

## 15. Matriks Pemasangan Berdasarkan File Kode (File-by-File Placement Map)

Tabel ringkas ini membalik sudut pandang: bila tim pemasang membuka **1 file kode tertentu**, aset nomor berapa saja dari katalog di atas yang dipasang di file tersebut.

| File Kode / Konfigurasi Target | Nomor Aset yang Dipasang | Ringkasan Peran Aset di File Tersebut |
| :--- | :--- | :--- |
| `apps/web/index.html` | `#1–#5`, `#10`, `#16–#17` | Favicon SVG/ICO/PNG, Apple Touch Icon, Safari pinned tab, meta `og:image` & `twitter:image` |
| `apps/web/vite.config.ts` | `#1`, `#6–#9`, `#18–#26` + aturan cache `#39–#489` | PWA `manifest.icons`, `manifest.screenshots`, `manifest.shortcuts`, & Workbox runtime cache `.glb/.hdr/.ktx2/.webp/.ogg` |
| `apps/web/public/404.html` | `#14`, `#469` | Stacked logo + ilustrasi redirect SPA GitHub Pages |
| `apps/web/src/index.css` | `#27–#38` | `@font-face` lokal `.woff2` untuk `Inter`, `Space Grotesk`, dan `JetBrains Mono` (offline-first) |
| `apps/web/src/App.tsx` | `#14–#15` | Splash loader animasi saat inisialisasi WASM & preload manifest |
| `apps/web/src/app/AppShell.tsx` | `#11–#12`, `#398–#404`, `#468`, `#480` | Brand mark & wordmark header, mini-icon 7 konfigurasi, ilustrasi status offline, klik relai EV opsional |
| `apps/web/src/features/overview/OverviewPage.tsx` | `#12`, `#220–#221`, `#296–#302`, `#398–#404`, `#453–#458` | 7 blueprint konfigurasi di kartu matriks, 3 emblem Product Pillars, ikon tombol reveal mode, animasi turntable/reveal |
| `apps/web/src/scene3d/KineraViewport.tsx` | `#15`, `#166–#168`, `#181`, `#182–#185`, `#208–#212`, `#217`, `#219`, `#465`, `#491–#497` | Studio HDRI `<Environment>`, turntable platform & calibration ticks, ISO triad, shadow catcher, fallback WebGL + hero render per config |
| `apps/web/src/scene3d/VehicleAssembly.tsx` | `#39–#151`, `#152–#165`, `#169–#173`, `#176–#180`, `#186–#207`, `#215–#216`, `#218`, `#233`, `#485` | Seluruh model 3D GLB (shells, 9 assemblies × 3 LOD, 76 individual components termasuk 11 part baru, 14 hero cutaways), 22 paket tekstur PBR, gizmo CG/load bars/section-cut frame |
| `apps/web/src/scene3d/PowerFlowOverlay.tsx` | `#174–#175`, `#213–#214`, `#235` | Chevron 3D aliran energi, tekstur UV-scroll energy ribbon, glow halo sprite, LUT intensitas torsi |
| `apps/web/src/scene3d/CameraRig.tsx` | `#486` | Cue audio lembut transisi kamera opsional |
| `apps/web/src/features/anatomy/VehicleAnatomyPage.tsx` | `#222`, `#230`, `#405–#418`, `#424–#426`, `#459–#464`, `#467`, `#482`, `#487–#488` | Ikon 7 layer, 7 preset kamera, badge 4WD `2H/4H/4L`, ikon spatial tools (`Explode`, `Section X/Y/Z`, `Solo/Ghost`), empty state pilih komponen |
| `apps/web/src/features/anatomy/ComponentInspectorPanel.tsx` | `#303–#378`, `#432–#438` | 76 thumbnail blueprint ortografis komponen (di tab `Principle`/`Anatomy`) + 7 ikon jenis relasi upstream/downstream |
| `apps/web/src/features/journey/PowertrainJourneyPage.tsx` | `#152`, `#156`, `#158`, `#161`, `#223–#229`, `#384–#397`, `#424–#426`, `#439–#443`, `#470–#480` | 14 skema strip tahap perjalanan daya, 5 ikon flow mode, 7 animasi timeline journey, audio opsional ICE/EV/regen |
| `apps/web/src/features/simulator/SimulatorPage.tsx` | `#13`, `#296–#302`, `#499`, `#501` | Blueprint aktif di header & template header laporan cetak/ekspor |
| `apps/web/src/features/simulator/SimModelGuidePanel.tsx` | `#379–#383` | 5 Free-Body Diagram (FBD) referensi model fisika di dalam panel panduan |
| `apps/web/src/features/simulator/PowertrainSimTab.tsx` | `#153–#155`, `#208–#212`, `#236–#238`, `#419–#431`, `#470–#482`, `#484`, `#489` | Kontur efisiensi PMSM & kurva ICE, ikon diff/4WD/permukaan jalan, hero cutaway diff, audio RPM sweep opsional |
| `apps/web/src/features/simulator/DynamicsSimTab.tsx` | `#171–#172`, `#178`, `#208–#212`, `#231–#232`, `#234`, `#427–#431`, `#448–#452`, `#483–#484`, `#489` | Ikon 4 sub-tab dinamika & permukaan, LUT friction circle, animasi trajectory & load bars, audio ABS/warning opsional |
| `apps/web/src/features/simulator/ComparisonSimTab.tsx` | `#296–#302`, `#383`, `#398–#404`, `#427–#431` | Mini-icon & blueprint 7 konfigurasi pada tombol toggle & header matriks perbandingan |
| `apps/web/src/shared/EngineeringChart.tsx` | `#500` | Watermark halus saat ekspor grafik SVG/PNG |
| `apps/web/src/shared/ErrorBoundary.tsx` | `#466` | Ilustrasi diagnostik crash recovery |
| `apps/web/src/features/insights/InsightsPage.tsx` | `#259–#295`, `#444–#447`, `#451`, `#467`, `#510–#513` | Seluruh **37 diagram konsep Engineering Insights**, 4 badge domain filter, ilustrasi pencarian kosong |
| `apps/web/src/features/library/LibraryPage.tsx` | `#249–#258`, `#303–#378`, `#448–#452`, `#467` | 10 cover emblem modul, thumbnail 76 komponen di seksi `3. Component Breakdown`, ikon model dinamika |
| `apps/web/src/features/library/LibraryDiagrams.tsx` | `#239–#248` | Upgrade seluruh **10 master CAD-grade vector SVG diagrams** |
| `apps/web/src/data/components.ts` & `configs.ts` & `animations.ts` | `#39`, `#46–#75`, `#76–#151`, `#220–#232` | Referensi unik `assetReferences` (perbaikan kolisi), `rootAssemblyAssetId`, dan 13 definisi `ANIMATION_SEQUENCES` |

---

## 16. Prioritas Produksi Aset & Handoff Checklist Pra-Pemasangan

### 16.1 Gelombang Prioritas Pembuatan Aset

| Gelombang | Prioritas | Kelompok Aset | Dampak Visual & Teknis |
| :--- | :---: | :--- | :--- |
| **Wave 1 (Pondasi Cepat)** | **P0** | Kategori 1 (26 PWA/Branding/OG), Kategori 2 (12 Font `.woff2`), Kategori 7A (4 HDRI Studio), Kategori 9A (10 Master Library SVG Diagrams), Kategori 11A (7 Config Blueprints), Kategori 12G (6 State Illustrations) | Langsung memperbaiki offline typography, melengkapi instalabilitas PWA + OG share card, meningkatkan refleksi 3D instan via HDRI, dan mempercantik Overview + Technical Library |
| **Wave 2 (Inti 3D CAD)** | **P1** | Kategori 3 (Manifest + 2 Body Shells + 9 Modular Assemblies × 3 LOD), Kategori 4 (11 komponen `MISSING_3D` dahulu → lalu 65 upgrade dari primitive), Kategori 7B–7D (22 PBR packs + 5 surfaces + 7 VFX), Kategori 6 (16 Stage & Physics Overlays) | Mengganti seluruh box/cylinder prosedural menjadi CAD cutaway presisi tinggi berstandar SI sesuai `3D_ASSET_SPECIFICATION.md` |
| **Wave 3 (Kedalaman Edukasi & UI)** | **P2** | Kategori 5 (14 Hero Cutaways), Kategori 8 (13 Animation Timelines + 6 LUT/Contour Maps), Kategori 9B (10 Module Emblems), Kategori 10 (37 Engineering Insights Diagrams), Kategori 11B–11D (76 Component Thumbnails + 5 Simulator FBD + 14 Journey Strips), Kategori 12A–12F (66 Custom Automotive UI Icons) | Menyempurnakan seluruh pengalaman belajar visual di 6 halaman aplikasi dari hulu ke hilir |
| **Wave 4 (Imersi & Ekspansi)** | **P3** | Kategori 13 (20 Audio/SFX opsional muted-by-default), Kategori 14A (12 Showcase Renders & Print Templates), Kategori 14B (12 Roadmap V1.1–V2.0 Expansion Assets) | Menambah dimensi akustik laboratorium, materi presentasi/cetak, dan kesiapan rilis HEV/Pacejka/V2.0 |

### 16.2 Checklist Handoff Saat Nanti Akan Dipasang

1. **Validasi 3D GLB:** Jalankan inspeksi di *glTF Validator* (0 errors), cek skala SI `1 unit = 1 m` (wheelbase `2.70 m` / `2.85 m`), cek pivot rotasi di sumbu fisik, cek `userData.canonicalId` persis cocok dengan `CANONICAL_ID_REGISTRY.md`, dan verifikasi total segitiga scene aktif $\le 150.000$ tris (`High`), $\le 105.000$ (`Medium`), $\le 65.000$ (`Low`).
2. **Validasi SVG & Raster:** Semua SVG dioptimalkan (SVGO) tanpa script inline (`SECURITY_CONSIDERATIONS.md` CSP compliance), menggunakan `viewBox` responsif tanpa width/height keras, serta warna sesuai token `DESIGN_SYSTEM.md`.
3. **Perbaiki Kolisi `assetReferences`:** Saat memasang aset ke `apps/web/src/data/components.ts#L1088`, ganti rumus otomatis `asset.${s.layer}.${lastSegment}` menjadi pemetaan ID unik dari `assets-manifest.json` (`#39`).
4. **Update Strategi Cache PWA:** Saat menambahkan aset besar (`.glb`, `.hdr`, `.ktx2`, `.ogg`) ke `apps/web/public/assets/`, konfigurasikan *runtimeCaching* (`CacheFirst`) di `apps/web/vite.config.ts` agar ukuran *initial precache* tetap kecil namun tetap bisa berjalan **100% offline** begitu konfigurasi selesai dimuat.
5. **Validasi Base Path GitHub Pages:** Pastikan seluruh URL aset memakai path relatif `./assets/...` atau `import.meta.env.BASE_URL` agar tidak rusak pada subpath `/Kinera/`.
