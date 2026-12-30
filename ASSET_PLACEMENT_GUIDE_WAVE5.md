# KINERA — Katalog Master Aset Gelombang 5 & Panduan Lokasi Pemasangan (Deep Layer-5 Asset Placement Guide · Wave 5)

**Proyek:** KINERA — *Automotive Powertrain & Vehicle Dynamics Explorer*  
**Slogan:** *Explore the Mechanics. Understand the Motion.*  
**Hubungan dengan Gelombang 1–4:** Dokumen ini adalah **kelanjutan non-duplikat lapisan ke-5** dari:
- [`ASSET_PLACEMENT_GUIDE.md`](ASSET_PLACEMENT_GUIDE.md) — **Wave 1** (`#1`–`#513`, Kategori 1–14, `572` file selesai)
- [`ASSET_PLACEMENT_GUIDE_WAVE2.md`](ASSET_PLACEMENT_GUIDE_WAVE2.md) — **Wave 2** (`#514`–`#1028`, Kategori 15–28, `525` file selesai)
- [`ASSET_PLACEMENT_GUIDE_WAVE3.md`](ASSET_PLACEMENT_GUIDE_WAVE3.md) — **Wave 3** (`#1029`–`#1597`, Kategori 29–42, `585` file selesai)
- [`ASSET_PLACEMENT_GUIDE_WAVE4.md`](ASSET_PLACEMENT_GUIDE_WAVE4.md) — **Wave 4** (`#1598`–`#2156`, Kategori 43–56, `583` file selesai)

**Catatan Batasan Kerja:** Fokus penuh pada analisis, pemetaan, dan inventarisasi aset tambahan — **tidak ada modifikasi atau pemasangan ke kode aplikasi** (`apps/web/src/`, `crates/`, `index.html`, `vite.config.ts`) dan **tidak ada satu pun dari 2.265 file Wave 1–4 yang ditimpa**.  
**Total Inventaris Tambahan Wave 5:** **566 item aset spesifik bernomor (`#2157`–`#2722`, 575 file produksi)** di **12 kategori baru (Kategori 57–68)** → membawa total ekosistem katalog aset KINERA menjadi **2.722 item aset unik** (2.840 file produksi total, 0 duplikat & 0 tabrakan nama file).

---

## Daftar Isi

1. [1. Hasil Analisis Ulang Mendalam (Audit Celah Lapisan 5)](#1-hasil-analisis-ulang-mendalam-audit-celah-lapisan-5)
2. [2. Struktur Folder Target Tambahan Wave 5 (`apps/web/public/assets/...`)](#2-struktur-folder-target-tambahan-wave-5)
3. [Kategori 57 — Paket `LOD1` (Medium) & `LOD2` (Low) untuk Seluruh 76 Komponen Kanonik 3D (152 Aset: `#2157`–`#2308`)](#kategori-57--paket-lod1-medium--lod2-low-untuk-seluruh-76-komponen-kanonik-3d-152-aset)
4. [Kategori 58 — Paket `LOD1` (Medium) untuk 54 Stage, Trim Variants, Lab Props & Telemetry Gizmos 3D (54 Aset: `#2309`–`#2362`)](#kategori-58--paket-lod1-medium-untuk-54-stage-trim-variants-lab-props--telemetry-gizmos-3d-54-aset)
5. [Kategori 59 — 76 Render Studio 3D Shaded Pre-Rendered dari Mesh `.glb` Aktual Seluruh Komponen (`640×400` WebP) (76 Aset: `#2363`–`#2438`)](#kategori-59--76-render-studio-3d-shaded-pre-rendered-dari-mesh-glb-aktual-seluruh-komponen-640400-webp-76-aset)
6. [Kategori 60 — 29 Kartu Analisis Dimensi SI & 29 Kartu Manipulasi Aljabar Persamaan Kanonik (`equations.ts`) (58 Aset: `#2439`–`#2496`)](#kategori-60--29-kartu-analisis-dimensi-si--29-kartu-manipulasi-aljabar-persamaan-kanonik-equationsts-58-aset)
7. [Kategori 61 — 37 Peta Prasyarat/Capaian Belajar (`objectives/prerequisites`) & 37 Kartu Tantangan Simulator (`simLink`) Insights (74 Aset: `#2497`–`#2570`)](#kategori-61--37-peta-prasyaratcapaian-belajar-objectivesprerequisites--37-kartu-tantangan-simulator-simlink-insights-74-aset)
8. [Kategori 62 — 30 Paket Diagram Tema Terang / Kertas Cetak & Proyektor Ruang Terang WCAG AAA (`print-light/`) (30 Aset: `#2571`–`#2600`)](#kategori-62--30-paket-diagram-tema-terang--kertas-cetak--proyektor-ruang-terang-wcag-aaa-print-light-30-aset)
9. [Kategori 63 — 10 Bank Soal Ujian Modul Library (100 Soal JSON), 10 Stimulus Ujian & 4 Sertifikat Kelulusan A4 (24 Aset: `#2601`–`#2624`)](#kategori-63--10-bank-soal-ujian-modul-library-100-soal-json-10-stimulus-ujian--4-sertifikat-kelulusan-a4-24-aset)
10. [Kategori 64 — 9 Pasang Custom GLSL Shaders Lanjutan (`.vert/.frag`) & 9 Preset Render-Pipeline / Transisi Kamera JSON (18 Aset: `#2625`–`#2642`)](#kategori-64--9-pasang-custom-glsl-shaders-lanjutan-vertfrag--9-preset-render-pipeline--transisi-kamera-json-18-aset)
11. [Kategori 65 — 18 Design-System Tokens, Master Asset/LOD Registries & Bundel Lokalisasi `EN`/`ID` JSON (18 Aset: `#2643`–`#2660`)](#kategori-65--18-design-system-tokens-master-assetlod-registries--bundel-lokalisasi-enid-json-18-aset)
12. [Kategori 66 — 12 Mirror MP3 Safari/iOS Audio Wave 4 (Paritas 100%) & 10 Isyarat Earcon Aksesibilitas WCAG 2.1 AA (22 Aset: `#2661`–`#2682`)](#kategori-66--12-mirror-mp3-safariios-audio-wave-4-paritas-100--10-isyarat-earcon-aksesibilitas-wcag-21-aa-22-aset)
13. [Kategori 67 — 8 Target Kalibrasi Studio 3D, 6 Skybox Panorama LDR Fallback (`2048×1024`) & 6 Sprite VFX (20 Aset: `#2683`–`#2702`)](#kategori-67--8-target-kalibrasi-studio-3d-6-skybox-panorama-ldr-fallback-20481024--6-sprite-vfx-20-aset)
14. [Kategori 68 — 8 Storyboard Video Demo (`1920×1080`), 6 Pelat Gambar Jurnal IEEE/SAE & 6 Media Promosi/Workshop (20 Aset: `#2703`–`#2722`)](#kategori-68--8-storyboard-video-demo-19201080-6-pelat-gambar-jurnal-ieeesae--6-media-promosiworkshop-20-aset)
15. [14. Matriks Pemasangan Wave 5 Berdasarkan File Kode (File-by-File Placement Map)](#14-matriks-pemasangan-wave-5-berdasarkan-file-kode-file-by-file-placement-map)
16. [15. Prioritas Produksi Wave 5 & Checklist Validasi](#15-prioritas-produksi-wave-5--checklist-validasi)

---

## 1. Hasil Analisis Ulang Mendalam (Audit Celah Lapisan 5)

Setelah audit forensik lapisan ke-5 terhadap seluruh `2.265` file aset Wave 1–4, skema `equations.ts`, `insights.ts`, `library.ts`, anggaran 3D mobile `3D_PERFORMANCE_BUDGET.md`, kontras ruang terang/cetak `DESIGN_SYSTEM.md`, aksesibilitas audio `KIN-NFR-014`, serta paritas codec audio lintas browser, ditemukan **12 celah aset konkret bernilai tinggi** yang **belum tercakup di Wave 1–4 (`#1`–`#2156`)**:

| Celah Teknis / Visual / Aksesibilitas Lapisan 5 | Bukti Langsung di Codebase & Ekosistem | Jumlah Aset Baru |
| :--- | :--- | :---: |
| **76 Komponen Kanonik 3D Belum Punya Tier `LOD1` & `LOD2`** | Wave 4 baru membuat `LOD1/LOD2` untuk 50 *assemblies/shells/cutaways*; 76 model komponen di `models/components/` masih `LOD0` tunggal | **152** (`#2157`–`#2308`) |
| **54 Stage, Variants, Lab Props & Telemetry Gizmos Belum Punya `LOD1`** | `models/stage/` (16), `variants/` (14), `lab-props/` (12), & `gizmos/` (12) perlu tier `LOD1` mobile agar 100% scene utama memenuhi budget 60 fps | **54** (`#2309`–`#2362`) |
| **76 Komponen Belum Punya Render 3D Shaded Nyata (`640×400` WebP)** | Wave 1–4 baru memiliki diagram 2D untuk 76 komponen; belum ada render studio 3D WebP yang diproyeksikan langsung dari geometri `.glb` aktual untuk preview hover & zero-WebGL | **76** (`#2363`–`#2438`) |
| **29 Persamaan Kanonik Belum Punya Kartu Analisis Dimensi & Manipulasi Aljabar** | `EquationDrawer.tsx` & `equations.ts` butuh visual pembuktian dimensi SI `[M][L][T]` (29) + bentuk penyelesaian aljabar balik (29) | **58** (`#2439`–`#2496`) |
| **Blok `objectives`, `prerequisites` & `simLink` di 37 Insights Masih Teks Polos** | `insights.ts` memiliki field terstruktur `objectives`, `prerequisites`, & `simLink` untuk semua 37 topik yang belum tervisualisasi | **74** (`#2497`–`#2570`) |
| **Belum Ada Paket Diagram Tema Terang / Kertas Cetak WCAG AAA (`≥7:1`)** | Seluruh diagram Wave 1–4 memakai tema gelap `#0B111C`; dosen & mahasiswa butuh versi latar putih bersih untuk cetak hemat tinta & proyektor ruang terang | **30** (`#2571`–`#2600`) |
| **Evaluasi Per-Modul Library (100 Soal), Stimulus Ujian & Sertifikat Cetak** | Wave 2 baru membuat 4 kuis domain Insights; 10 modul `LibraryPage.tsx` butuh bank soal ujian masing-masing (10 JSON + 10 stimulus) & 4 sertifikat cetak A4 | **24** (`#2601`–`#2624`) |
| **9 Shader GLSL Fisika Lanjutan (Aero $C_p$, Tire Patch, Stress, Ink Outline) & 9 Preset Pipeline** | Memperluas 10 shader Wave 2 ke visualisasi tekanan kontak ban, denyut knalpot 1-3-4-2, tegangan pegas, torsi 4WD, $C_p$ aero, & Sobel outline CAD | **18** (`#2625`–`#2642`) |
| **Design-System Tokens, Master Asset/LOD Registries & Bundel JSON `EN`/`ID`** | Mengotomatiskan wiring kode nantinya melalui 18 berkas JSON terstruktur (palet dark/light/Okabe-Ito, indeks LOD, indeks 138 sub-parts, 42 PBR, & kamus `EN`/`ID`) | **18** (`#2643`–`#2660`) |
| **Paritas MP3 100% Audio Wave 4 + 10 Earcon Aksesibilitas WCAG 2.1 AA** | 12 file `.ogg` Wave 4 (`foley-ext/` 10 + `ambience/` 2) butuh mirror `.mp3` Safari/iOS; plus 10 earcon navigasi/warning ramah aksesibilitas (`KIN-NFR-014`) | **22** (`#2661`–`#2682`) |
| **Target Kalibrasi Studio 3D, Skybox LDR Fallback & Sprite VFX** | Perangkat tanpa WebGL float HDR butuh 6 skybox panorama LDR (`2048×1024` WebP) + 8 target kalibrasi PBR/UV/warna + 6 sprite VFX alpha | **20** (`#2683`–`#2702`) |
| **Storyboard Video Demo, Pelat Gambar Jurnal IEEE/SAE & Media Kit Workshop** | Kebutuhan publikasi akademis, dokumentasi demo rilis `1920×1080`, & promosi workshop kampus | **20** (`#2703`–`#2722`) |

---

## 2. Struktur Folder Target Tambahan Wave 5

Seluruh folder baru ditempatkan bersih di bawah `apps/web/public/assets/` tanpa menimpa satu pun dari **2.265 file** hasil Wave 1–4:

```text
apps/web/public/assets/
├── models/
│   ├── lod1/
│   │   ├── components/{chassis,drivetrain,ev,ice,structure}/  # Kat 57A: 76 LOD1 component GLBs
│   │   └── {stage,variants,lab-props,gizmos}/                 # Kat 58: 54 LOD1 scene prop GLBs
│   └── lod2/
│       └── components/{chassis,drivetrain,ev,ice,structure}/  # Kat 57B: 76 LOD2 component GLBs
├── renders/
│   └── components-3d/                  # Kat 59: 76 3D studio cutaway stills (640x400 WebP)
├── diagrams/
│   ├── eq-dimensions/                  # Kat 60A: 29 SI dimensional-analysis cards
│   ├── eq-rearrangements/              # Kat 60B: 29 algebraic rearrangement & sensitivity cards
│   ├── insights-prereqs/               # Kat 61A: 37 prerequisite & learning-objective maps
│   ├── insights-challenges/            # Kat 61B: 37 live simulator challenge cards
│   └── print-light/                    # Kat 62: 30 WCAG AAA light-theme print/projector SVGs
├── education/
│   ├── quizzes-ext/                    # Kat 63A-B: 10 module quiz JSONs + 10 exam stimulus SVGs
│   └── certificates/                   # Kat 63C: 4 printable A4 domain mastery certificates
├── shaders-ext/
│   ├── *.vert / *.frag                 # Kat 64A: 9 advanced engineering GLSL shader pairs
│   └── pipelines/                      # Kat 64B: 9 post-processing & camera transition JSONs
├── tokens/                             # Kat 65: 18 design tokens, LOD/asset registries & i18n JSON
├── audio/
│   ├── a11y-cues/                      # Kat 66B: 10 WCAG 2.1 AA accessibility earcon cues (.ogg)
│   └── fallback-mp3/
│       ├── foley-ext/                  # Kat 66A: 10 Safari/iOS MP3 mirrors for Wave 4 foley-ext
│       └── ambience/                   # Kat 66A: 2 Safari/iOS MP3 mirrors for Wave 4 ambience
├── textures/
│   ├── calibration/                    # Kat 67A: 8 studio optical/PBR/UV calibration targets
│   ├── skyboxes/                       # Kat 67B: 6 2048x1024 LDR WebP panorama fallbacks
│   └── vfx-sprites/                    # Kat 67C: 6 procedural VFX alpha sprite sheets
└── marketing/
    └── promo-kit/                      # Kat 68: 8 storyboards + 6 IEEE/SAE figures + 6 social cards
```

---

## Kategori 57 — Paket `LOD1` (Medium) & `LOD2` (Low) untuk Seluruh 76 Komponen Kanonik 3D (152 Aset)

**Status Saat Ini:** Wave 4 Kategori 43 telah melengkapi `LOD1`/`LOD2` untuk 50 rakitan, shell, & hero cutaway. Kategori 57 melengkapi **100% seluruh 76 komponen individu kanonik** (`assets/models/components/*/*.glb`) dengan tier **`LOD1` (~45% tris)** dan **`LOD2` (~18% tris)** sehingga isolasi & inspeksi komponen pada perangkat mobile/tablet tetap mulus 60 fps (`KIN-3D-025`).

### 57A. 76 Model Komponen Kanonik `LOD1` — Medium Tier (`public/assets/models/lod1/components/...`, `.glb`)

| # | Nama File Target | Sumber `LOD0` Wave 1 | Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 2157 | `chassis/anti-roll-bar.glb` | `models/components/chassis/anti-roll-bar.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2158 | `chassis/axle-front-assembly-overlay.glb` | `models/components/chassis/axle-front-assembly-overlay.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2159 | `chassis/axle-rear-assembly-overlay.glb` | `models/components/chassis/axle-rear-assembly-overlay.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2160 | `chassis/brake-abs-modulator.glb` | `models/components/chassis/brake-abs-modulator.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2161 | `chassis/brake-caliper.glb` | `models/components/chassis/brake-caliper.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2162 | `chassis/brake-disc-rotor.glb` | `models/components/chassis/brake-disc-rotor.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2163 | `chassis/brake-hydraulic-lines.glb` | `models/components/chassis/brake-hydraulic-lines.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2164 | `chassis/brake-master-cylinder.glb` | `models/components/chassis/brake-master-cylinder.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2165 | `chassis/brake-pads.glb` | `models/components/chassis/brake-pads.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2166 | `chassis/brake-pedal-booster.glb` | `models/components/chassis/brake-pedal-booster.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2167 | `chassis/coil-spring.glb` | `models/components/chassis/coil-spring.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2168 | `chassis/damper.glb` | `models/components/chassis/damper.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2169 | `chassis/front-control-arm.glb` | `models/components/chassis/front-control-arm.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2170 | `chassis/rear-control-arm.glb` | `models/components/chassis/rear-control-arm.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2171 | `chassis/steering-column-wheel.glb` | `models/components/chassis/steering-column-wheel.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2172 | `chassis/steering-rack-pinion.glb` | `models/components/chassis/steering-rack-pinion.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2173 | `chassis/steering-tie-rod.glb` | `models/components/chassis/steering-tie-rod.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2174 | `chassis/wheel-contact-patch.glb` | `models/components/chassis/wheel-contact-patch.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2175 | `chassis/wheel-hub-bearing.glb` | `models/components/chassis/wheel-hub-bearing.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2176 | `chassis/wheel-rim.glb` | `models/components/chassis/wheel-rim.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2177 | `chassis/wheel-tire.glb` | `models/components/chassis/wheel-tire.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2178 | `drivetrain/automatic-transmission-conceptual.glb` | `models/components/drivetrain/automatic-transmission-conceptual.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2179 | `drivetrain/axle-shaft-front-left.glb` | `models/components/drivetrain/axle-shaft-front-left.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2180 | `drivetrain/axle-shaft-front-right.glb` | `models/components/drivetrain/axle-shaft-front-right.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2181 | `drivetrain/axle-shaft-rear-left.glb` | `models/components/drivetrain/axle-shaft-rear-left.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2182 | `drivetrain/axle-shaft-rear-right.glb` | `models/components/drivetrain/axle-shaft-rear-right.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2183 | `drivetrain/clutch-disc-pressure-plate.glb` | `models/components/drivetrain/clutch-disc-pressure-plate.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2184 | `drivetrain/clutch-flywheel.glb` | `models/components/drivetrain/clutch-flywheel.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2185 | `drivetrain/cv-joint.glb` | `models/components/drivetrain/cv-joint.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2186 | `drivetrain/diff-4wd-front.glb` | `models/components/drivetrain/diff-4wd-front.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2187 | `drivetrain/diff-4wd-rear.glb` | `models/components/drivetrain/diff-4wd-rear.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2188 | `drivetrain/diff-awd-center.glb` | `models/components/drivetrain/diff-awd-center.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2189 | `drivetrain/diff-awd-front.glb` | `models/components/drivetrain/diff-awd-front.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2190 | `drivetrain/diff-awd-rear.glb` | `models/components/drivetrain/diff-awd-rear.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2191 | `drivetrain/diff-ev-front.glb` | `models/components/drivetrain/diff-ev-front.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2192 | `drivetrain/diff-ev-rear.glb` | `models/components/drivetrain/diff-ev-rear.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2193 | `drivetrain/diff-fwd-front.glb` | `models/components/drivetrain/diff-fwd-front.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2194 | `drivetrain/diff-rwd-rear.glb` | `models/components/drivetrain/diff-rwd-rear.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2195 | `drivetrain/driveshaft-front.glb` | `models/components/drivetrain/driveshaft-front.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2196 | `drivetrain/driveshaft-main.glb` | `models/components/drivetrain/driveshaft-main.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2197 | `drivetrain/driveshaft-rear.glb` | `models/components/drivetrain/driveshaft-rear.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2198 | `drivetrain/ev-reduction-gearbox-front.glb` | `models/components/drivetrain/ev-reduction-gearbox-front.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2199 | `drivetrain/ev-reduction-gearbox-rear.glb` | `models/components/drivetrain/ev-reduction-gearbox-rear.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2200 | `drivetrain/manual-gearbox-6spd.glb` | `models/components/drivetrain/manual-gearbox-6spd.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2201 | `drivetrain/transaxle-fwd.glb` | `models/components/drivetrain/transaxle-fwd.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2202 | `drivetrain/transfer-case-4wd.glb` | `models/components/drivetrain/transfer-case-4wd.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2203 | `drivetrain/universal-joint.glb` | `models/components/drivetrain/universal-joint.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2204 | `ev/battery-cell-module.glb` | `models/components/ev/battery-cell-module.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2205 | `ev/battery-enclosure.glb` | `models/components/ev/battery-enclosure.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2206 | `ev/battery-pack.glb` | `models/components/ev/battery-pack.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2207 | `ev/bms-controller.glb` | `models/components/ev/bms-controller.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2208 | `ev/hv-pdu-cabling.glb` | `models/components/ev/hv-pdu-cabling.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2209 | `ev/inverter-front.glb` | `models/components/ev/inverter-front.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2210 | `ev/inverter-rear.glb` | `models/components/ev/inverter-rear.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2211 | `ev/motor-front.glb` | `models/components/ev/motor-front.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2212 | `ev/motor-induction-reference.glb` | `models/components/ev/motor-induction-reference.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2213 | `ev/motor-pmsm-reference.glb` | `models/components/ev/motor-pmsm-reference.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2214 | `ev/motor-rear.glb` | `models/components/ev/motor-rear.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2215 | `ev/thermal-battery-motor-loop.glb` | `models/components/ev/thermal-battery-motor-loop.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2216 | `ice/cooling-radiator-loop.glb` | `models/components/ice/cooling-radiator-loop.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2217 | `ice/engine-assembly-envelope.glb` | `models/components/ice/engine-assembly-envelope.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2218 | `ice/engine-block.glb` | `models/components/ice/engine-block.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2219 | `ice/engine-connecting-rod.glb` | `models/components/ice/engine-connecting-rod.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2220 | `ice/engine-crankshaft.glb` | `models/components/ice/engine-crankshaft.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2221 | `ice/engine-cylinder-head.glb` | `models/components/ice/engine-cylinder-head.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2222 | `ice/engine-piston.glb` | `models/components/ice/engine-piston.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2223 | `ice/engine-valvetrain.glb` | `models/components/ice/engine-valvetrain.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2224 | `ice/exhaust-manifold-system.glb` | `models/components/ice/exhaust-manifold-system.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2225 | `ice/fuel-delivery-system.glb` | `models/components/ice/fuel-delivery-system.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2226 | `ice/intake-manifold.glb` | `models/components/ice/intake-manifold.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2227 | `ice/lubrication-oil-circuit.glb` | `models/components/ice/lubrication-oil-circuit.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2228 | `structure/front-subframe.glb` | `models/components/structure/front-subframe.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2229 | `structure/ladder-frame.glb` | `models/components/structure/ladder-frame.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2230 | `structure/powertrain-mounts.glb` | `models/components/structure/powertrain-mounts.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2231 | `structure/rear-subframe.glb` | `models/components/structure/rear-subframe.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |
| 2232 | `structure/unibody.glb` | `models/components/structure/unibody.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Medium/Tablet) |

### 57B. 76 Model Komponen Kanonik `LOD2` — Low Tier (`public/assets/models/lod2/components/...`, `.glb`)

| # | Nama File Target | Sumber `LOD0` Wave 1 | Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 2233 | `chassis/anti-roll-bar.glb` | `models/components/chassis/anti-roll-bar.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2234 | `chassis/axle-front-assembly-overlay.glb` | `models/components/chassis/axle-front-assembly-overlay.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2235 | `chassis/axle-rear-assembly-overlay.glb` | `models/components/chassis/axle-rear-assembly-overlay.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2236 | `chassis/brake-abs-modulator.glb` | `models/components/chassis/brake-abs-modulator.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2237 | `chassis/brake-caliper.glb` | `models/components/chassis/brake-caliper.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2238 | `chassis/brake-disc-rotor.glb` | `models/components/chassis/brake-disc-rotor.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2239 | `chassis/brake-hydraulic-lines.glb` | `models/components/chassis/brake-hydraulic-lines.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2240 | `chassis/brake-master-cylinder.glb` | `models/components/chassis/brake-master-cylinder.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2241 | `chassis/brake-pads.glb` | `models/components/chassis/brake-pads.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2242 | `chassis/brake-pedal-booster.glb` | `models/components/chassis/brake-pedal-booster.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2243 | `chassis/coil-spring.glb` | `models/components/chassis/coil-spring.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2244 | `chassis/damper.glb` | `models/components/chassis/damper.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2245 | `chassis/front-control-arm.glb` | `models/components/chassis/front-control-arm.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2246 | `chassis/rear-control-arm.glb` | `models/components/chassis/rear-control-arm.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2247 | `chassis/steering-column-wheel.glb` | `models/components/chassis/steering-column-wheel.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2248 | `chassis/steering-rack-pinion.glb` | `models/components/chassis/steering-rack-pinion.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2249 | `chassis/steering-tie-rod.glb` | `models/components/chassis/steering-tie-rod.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2250 | `chassis/wheel-contact-patch.glb` | `models/components/chassis/wheel-contact-patch.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2251 | `chassis/wheel-hub-bearing.glb` | `models/components/chassis/wheel-hub-bearing.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2252 | `chassis/wheel-rim.glb` | `models/components/chassis/wheel-rim.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2253 | `chassis/wheel-tire.glb` | `models/components/chassis/wheel-tire.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2254 | `drivetrain/automatic-transmission-conceptual.glb` | `models/components/drivetrain/automatic-transmission-conceptual.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2255 | `drivetrain/axle-shaft-front-left.glb` | `models/components/drivetrain/axle-shaft-front-left.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2256 | `drivetrain/axle-shaft-front-right.glb` | `models/components/drivetrain/axle-shaft-front-right.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2257 | `drivetrain/axle-shaft-rear-left.glb` | `models/components/drivetrain/axle-shaft-rear-left.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2258 | `drivetrain/axle-shaft-rear-right.glb` | `models/components/drivetrain/axle-shaft-rear-right.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2259 | `drivetrain/clutch-disc-pressure-plate.glb` | `models/components/drivetrain/clutch-disc-pressure-plate.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2260 | `drivetrain/clutch-flywheel.glb` | `models/components/drivetrain/clutch-flywheel.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2261 | `drivetrain/cv-joint.glb` | `models/components/drivetrain/cv-joint.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2262 | `drivetrain/diff-4wd-front.glb` | `models/components/drivetrain/diff-4wd-front.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2263 | `drivetrain/diff-4wd-rear.glb` | `models/components/drivetrain/diff-4wd-rear.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2264 | `drivetrain/diff-awd-center.glb` | `models/components/drivetrain/diff-awd-center.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2265 | `drivetrain/diff-awd-front.glb` | `models/components/drivetrain/diff-awd-front.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2266 | `drivetrain/diff-awd-rear.glb` | `models/components/drivetrain/diff-awd-rear.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2267 | `drivetrain/diff-ev-front.glb` | `models/components/drivetrain/diff-ev-front.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2268 | `drivetrain/diff-ev-rear.glb` | `models/components/drivetrain/diff-ev-rear.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2269 | `drivetrain/diff-fwd-front.glb` | `models/components/drivetrain/diff-fwd-front.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2270 | `drivetrain/diff-rwd-rear.glb` | `models/components/drivetrain/diff-rwd-rear.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2271 | `drivetrain/driveshaft-front.glb` | `models/components/drivetrain/driveshaft-front.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2272 | `drivetrain/driveshaft-main.glb` | `models/components/drivetrain/driveshaft-main.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2273 | `drivetrain/driveshaft-rear.glb` | `models/components/drivetrain/driveshaft-rear.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2274 | `drivetrain/ev-reduction-gearbox-front.glb` | `models/components/drivetrain/ev-reduction-gearbox-front.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2275 | `drivetrain/ev-reduction-gearbox-rear.glb` | `models/components/drivetrain/ev-reduction-gearbox-rear.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2276 | `drivetrain/manual-gearbox-6spd.glb` | `models/components/drivetrain/manual-gearbox-6spd.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2277 | `drivetrain/transaxle-fwd.glb` | `models/components/drivetrain/transaxle-fwd.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2278 | `drivetrain/transfer-case-4wd.glb` | `models/components/drivetrain/transfer-case-4wd.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2279 | `drivetrain/universal-joint.glb` | `models/components/drivetrain/universal-joint.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2280 | `ev/battery-cell-module.glb` | `models/components/ev/battery-cell-module.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2281 | `ev/battery-enclosure.glb` | `models/components/ev/battery-enclosure.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2282 | `ev/battery-pack.glb` | `models/components/ev/battery-pack.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2283 | `ev/bms-controller.glb` | `models/components/ev/bms-controller.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2284 | `ev/hv-pdu-cabling.glb` | `models/components/ev/hv-pdu-cabling.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2285 | `ev/inverter-front.glb` | `models/components/ev/inverter-front.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2286 | `ev/inverter-rear.glb` | `models/components/ev/inverter-rear.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2287 | `ev/motor-front.glb` | `models/components/ev/motor-front.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2288 | `ev/motor-induction-reference.glb` | `models/components/ev/motor-induction-reference.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2289 | `ev/motor-pmsm-reference.glb` | `models/components/ev/motor-pmsm-reference.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2290 | `ev/motor-rear.glb` | `models/components/ev/motor-rear.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2291 | `ev/thermal-battery-motor-loop.glb` | `models/components/ev/thermal-battery-motor-loop.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2292 | `ice/cooling-radiator-loop.glb` | `models/components/ice/cooling-radiator-loop.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2293 | `ice/engine-assembly-envelope.glb` | `models/components/ice/engine-assembly-envelope.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2294 | `ice/engine-block.glb` | `models/components/ice/engine-block.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2295 | `ice/engine-connecting-rod.glb` | `models/components/ice/engine-connecting-rod.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2296 | `ice/engine-crankshaft.glb` | `models/components/ice/engine-crankshaft.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2297 | `ice/engine-cylinder-head.glb` | `models/components/ice/engine-cylinder-head.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2298 | `ice/engine-piston.glb` | `models/components/ice/engine-piston.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2299 | `ice/engine-valvetrain.glb` | `models/components/ice/engine-valvetrain.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2300 | `ice/exhaust-manifold-system.glb` | `models/components/ice/exhaust-manifold-system.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2301 | `ice/fuel-delivery-system.glb` | `models/components/ice/fuel-delivery-system.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2302 | `ice/intake-manifold.glb` | `models/components/ice/intake-manifold.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2303 | `ice/lubrication-oil-circuit.glb` | `models/components/ice/lubrication-oil-circuit.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2304 | `structure/front-subframe.glb` | `models/components/structure/front-subframe.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2305 | `structure/ladder-frame.glb` | `models/components/structure/ladder-frame.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2306 | `structure/powertrain-mounts.glb` | `models/components/structure/powertrain-mounts.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2307 | `structure/rear-subframe.glb` | `models/components/structure/rear-subframe.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |
| 2308 | `structure/unibody.glb` | `models/components/structure/unibody.glb` | `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` (tier Low/Battery-Saver) |

---

## Kategori 58 — Paket `LOD1` (Medium) untuk 54 Stage, Trim Variants, Lab Props & Telemetry Gizmos 3D (54 Aset)

**Status Saat Ini:** Seluruh 54 objek pendukung ruang 3D (`16` stage, `14` trim/section-cut variants, `12` dyno/lab props, `12` telemetry gizmos) baru tersedia pada `LOD0`. Kategori 58 menyediakan varian `LOD1` (~45% poligon) untuk seluruhnya.

| # | Nama File Target (`public/assets/models/lod1/...`) | Sumber `LOD0` | Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 2309 | `stage/gizmo-cg-marker-sphere.glb` | `models/stage/gizmo-cg-marker-sphere.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `PowerFlowOverlay.tsx` |
| 2310 | `stage/gizmo-iso8855-axis-triad.glb` | `models/stage/gizmo-iso8855-axis-triad.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `PowerFlowOverlay.tsx` |
| 2311 | `stage/lab-floor-calibration-ticks.glb` | `models/stage/lab-floor-calibration-ticks.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `PowerFlowOverlay.tsx` |
| 2312 | `stage/lab-turntable-platform.glb` | `models/stage/lab-turntable-platform.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `PowerFlowOverlay.tsx` |
| 2313 | `stage/mini-trajectory-vehicle-marker.glb` | `models/stage/mini-trajectory-vehicle-marker.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `PowerFlowOverlay.tsx` |
| 2314 | `stage/overlay-aero-streamlines.glb` | `models/stage/overlay-aero-streamlines.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `PowerFlowOverlay.tsx` |
| 2315 | `stage/overlay-chassis-pitch-roll-wireframe.glb` | `models/stage/overlay-chassis-pitch-roll-wireframe.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `PowerFlowOverlay.tsx` |
| 2316 | `stage/overlay-force-vector-arrow.glb` | `models/stage/overlay-force-vector-arrow.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `PowerFlowOverlay.tsx` |
| 2317 | `stage/overlay-friction-circle-ground-ring.glb` | `models/stage/overlay-friction-circle-ground-ring.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `PowerFlowOverlay.tsx` |
| 2318 | `stage/overlay-powerflow-chevron-pulse.glb` | `models/stage/overlay-powerflow-chevron-pulse.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `PowerFlowOverlay.tsx` |
| 2319 | `stage/overlay-relationship-bezier-connector.glb` | `models/stage/overlay-relationship-bezier-connector.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `PowerFlowOverlay.tsx` |
| 2320 | `stage/overlay-section-cut-laser-frame.glb` | `models/stage/overlay-section-cut-laser-frame.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `PowerFlowOverlay.tsx` |
| 2321 | `stage/overlay-torque-rotation-arc.glb` | `models/stage/overlay-torque-rotation-arc.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `PowerFlowOverlay.tsx` |
| 2322 | `stage/overlay-weight-transfer-load-bars.glb` | `models/stage/overlay-weight-transfer-load-bars.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `PowerFlowOverlay.tsx` |
| 2323 | `stage/overlay-wheelbase-dimension-brackets.glb` | `models/stage/overlay-wheelbase-dimension-brackets.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `PowerFlowOverlay.tsx` |
| 2324 | `stage/stage-soft-shadow-catcher.glb` | `models/stage/stage-soft-shadow-catcher.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `PowerFlowOverlay.tsx` |
| 2325 | `variants/section-cap-ev-dual-awd.glb` | `models/variants/section-cap-ev-dual-awd.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` |
| 2326 | `variants/section-cap-ev-fwd.glb` | `models/variants/section-cap-ev-fwd.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` |
| 2327 | `variants/section-cap-ev-rwd.glb` | `models/variants/section-cap-ev-rwd.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` |
| 2328 | `variants/section-cap-ice-4wd.glb` | `models/variants/section-cap-ice-4wd.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` |
| 2329 | `variants/section-cap-ice-awd.glb` | `models/variants/section-cap-ice-awd.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` |
| 2330 | `variants/section-cap-ice-fwd.glb` | `models/variants/section-cap-ice-fwd.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` |
| 2331 | `variants/section-cap-ice-rwd.glb` | `models/variants/section-cap-ice-rwd.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` |
| 2332 | `variants/variant-4wd-roof-rack-snorkel.glb` | `models/variants/variant-4wd-roof-rack-snorkel.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` |
| 2333 | `variants/variant-fascia-ev-closed-aero.glb` | `models/variants/variant-fascia-ev-closed-aero.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` |
| 2334 | `variants/variant-fascia-ice-open-grille.glb` | `models/variants/variant-fascia-ice-open-grille.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` |
| 2335 | `variants/variant-rim-offroad-beadlock.glb` | `models/variants/variant-rim-offroad-beadlock.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` |
| 2336 | `variants/variant-rim-sport-10spoke.glb` | `models/variants/variant-rim-sport-10spoke.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` |
| 2337 | `variants/variant-rotor-slotted-drilled.glb` | `models/variants/variant-rotor-slotted-drilled.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` |
| 2338 | `variants/variant-underbody-ev-flat-aero.glb` | `models/variants/variant-underbody-ev-flat-aero.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `VehicleAnatomyPage.tsx` |
| 2339 | `lab-props/prop-acoustic-mic-array.glb` | `models/lab-props/prop-acoustic-mic-array.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `DynamicsSimTab.tsx` |
| 2340 | `lab-props/prop-aero-wind-smoke-rake.glb` | `models/lab-props/prop-aero-wind-smoke-rake.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `DynamicsSimTab.tsx` |
| 2341 | `lab-props/prop-corner-weight-scales.glb` | `models/lab-props/prop-corner-weight-scales.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `DynamicsSimTab.tsx` |
| 2342 | `lab-props/prop-dyno-4wd-rollers.glb` | `models/lab-props/prop-dyno-4wd-rollers.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `DynamicsSimTab.tsx` |
| 2343 | `lab-props/prop-ev-dc-fast-charger-prop.glb` | `models/lab-props/prop-ev-dc-fast-charger-prop.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `DynamicsSimTab.tsx` |
| 2344 | `lab-props/prop-grade-test-ramp-15pct.glb` | `models/lab-props/prop-grade-test-ramp-15pct.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `DynamicsSimTab.tsx` |
| 2345 | `lab-props/prop-laser-alignment-pillars.glb` | `models/lab-props/prop-laser-alignment-pillars.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `DynamicsSimTab.tsx` |
| 2346 | `lab-props/prop-overhead-softbox-rig.glb` | `models/lab-props/prop-overhead-softbox-rig.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `DynamicsSimTab.tsx` |
| 2347 | `lab-props/prop-si-metric-scale-bar.glb` | `models/lab-props/prop-si-metric-scale-bar.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `DynamicsSimTab.tsx` |
| 2348 | `lab-props/prop-skidpad-circle-pad.glb` | `models/lab-props/prop-skidpad-circle-pad.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `DynamicsSimTab.tsx` |
| 2349 | `lab-props/prop-split-mu-road-pad.glb` | `models/lab-props/prop-split-mu-road-pad.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `DynamicsSimTab.tsx` |
| 2350 | `lab-props/prop-wheel-chocks-safety.glb` | `models/lab-props/prop-wheel-chocks-safety.glb` | `LOD1 Medium` → `KineraViewport.tsx` & `DynamicsSimTab.tsx` |
| 2351 | `gizmos/gizmo-4wd-driveline-windup-helix.glb` | `models/gizmos/gizmo-4wd-driveline-windup-helix.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `PowerFlowOverlay.tsx` |
| 2352 | `gizmos/gizmo-ackermann-steer-arcs.glb` | `models/gizmos/gizmo-ackermann-steer-arcs.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `PowerFlowOverlay.tsx` |
| 2353 | `gizmos/gizmo-battery-soc-column-stack.glb` | `models/gizmos/gizmo-battery-soc-column-stack.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `PowerFlowOverlay.tsx` |
| 2354 | `gizmos/gizmo-brake-heat-plume-ribbons.glb` | `models/gizmos/gizmo-brake-heat-plume-ribbons.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `PowerFlowOverlay.tsx` |
| 2355 | `gizmos/gizmo-contact-patch-footprint-morph.glb` | `models/gizmos/gizmo-contact-patch-footprint-morph.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `PowerFlowOverlay.tsx` |
| 2356 | `gizmos/gizmo-grade-slope-inclinometer.glb` | `models/gizmos/gizmo-grade-slope-inclinometer.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `PowerFlowOverlay.tsx` |
| 2357 | `gizmos/gizmo-split-mu-traction-divider.glb` | `models/gizmos/gizmo-split-mu-traction-divider.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `PowerFlowOverlay.tsx` |
| 2358 | `gizmos/gizmo-stopping-distance-markers.glb` | `models/gizmos/gizmo-stopping-distance-markers.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `PowerFlowOverlay.tsx` |
| 2359 | `gizmos/gizmo-suspension-travel-sleeve.glb` | `models/gizmos/gizmo-suspension-travel-sleeve.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `PowerFlowOverlay.tsx` |
| 2360 | `gizmos/gizmo-tire-slip-angle-wedge.glb` | `models/gizmos/gizmo-tire-slip-angle-wedge.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `PowerFlowOverlay.tsx` |
| 2361 | `gizmos/gizmo-wheel-lift-clearance-beam.glb` | `models/gizmos/gizmo-wheel-lift-clearance-beam.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `PowerFlowOverlay.tsx` |
| 2362 | `gizmos/gizmo-yaw-rate-compass-arc.glb` | `models/gizmos/gizmo-yaw-rate-compass-arc.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `PowerFlowOverlay.tsx` |

---

## Kategori 59 — 76 Render Studio 3D Shaded Pre-Rendered dari Mesh `.glb` Aktual Seluruh Komponen (`640×400` WebP) (76 Aset)

**Status Saat Ini:** Seluruh preview 76 komponen pada Wave 1–4 berupa diagram skematis 2D SVG. Kategori 59 menghadirkan **76 render studio 3D shaded (`640×400` WebP)** yang diproyeksikan **langsung dari geometri mesh `.glb` asli** setiap komponen — ideal untuk pratinjau instan di pohon komponen (`VehicleAnatomyPage.tsx`), hasil pencarian, *fallback* tanpa WebGL, dan kartu inspeksi.

| # | Nama File Target (`public/assets/renders/components-3d/...`) | Canonical ID | Komponen & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 2363 | `render3d-vehicle-structure-unibody.webp` | `vehicle.structure.unibody` | Render 3D shaded studio **Unibody Monocoque Shell** (`Chassis Structure`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2364 | `render3d-vehicle-structure-ladder-frame.webp` | `vehicle.structure.ladder-frame` | Render 3D shaded studio **Body-on-Frame Ladder Chassis** (`Chassis Structure`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2365 | `render3d-vehicle-structure-front-subframe.webp` | `vehicle.structure.front-subframe` | Render 3D shaded studio **Front Subframe Cradle** (`Chassis Structure`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2366 | `render3d-vehicle-structure-rear-subframe.webp` | `vehicle.structure.rear-subframe` | Render 3D shaded studio **Rear Subframe Cradle** (`Chassis Structure`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2367 | `render3d-vehicle-structure-powertrain-mounts.webp` | `vehicle.structure.powertrain-mounts` | Render 3D shaded studio **Engine / E-Axle Elastic Mounts** (`Chassis Structure`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2368 | `render3d-ice-engine-assembly.webp` | `ice.engine.assembly` | Render 3D shaded studio **2.0L Inline-4 Gasoline Engine** (`ICE Powerplant`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2369 | `render3d-ice-engine-block.webp` | `ice.engine.block` | Render 3D shaded studio **Engine Cylinder Block** (`ICE Powerplant`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2370 | `render3d-ice-engine-cylinder-head.webp` | `ice.engine.cylinder-head` | Render 3D shaded studio **DOHC Cylinder Head** (`ICE Powerplant`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2371 | `render3d-ice-engine-piston.webp` | `ice.engine.piston` | Render 3D shaded studio **Piston Assembly** (`ICE Powerplant`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2372 | `render3d-ice-engine-connecting-rod.webp` | `ice.engine.connecting-rod` | Render 3D shaded studio **Connecting Rod** (`ICE Powerplant`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2373 | `render3d-ice-engine-crankshaft.webp` | `ice.engine.crankshaft` | Render 3D shaded studio **Crankshaft** (`ICE Powerplant`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2374 | `render3d-ice-engine-valvetrain.webp` | `ice.engine.valvetrain` | Render 3D shaded studio **Camshaft & Valvetrain** (`ICE Powerplant`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2375 | `render3d-ice-intake-manifold.webp` | `ice.intake.manifold` | Render 3D shaded studio **Intake Manifold & Throttle Body** (`ICE Fuel & Air`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2376 | `render3d-ice-fuel-delivery-system.webp` | `ice.fuel.delivery-system` | Render 3D shaded studio **Fuel Tank, Pump & Injectors** (`ICE Fuel & Air`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2377 | `render3d-ice-exhaust-manifold-system.webp` | `ice.exhaust.manifold-system` | Render 3D shaded studio **Exhaust Manifold & Catalytic Pipe** (`ICE Fuel & Air`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2378 | `render3d-ice-cooling-radiator-loop.webp` | `ice.cooling.radiator-loop` | Render 3D shaded studio **Liquid Cooling Radiator & Water Pump** (`ICE Thermal`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2379 | `render3d-ice-lubrication-oil-circuit.webp` | `ice.lubrication.oil-circuit` | Render 3D shaded studio **Oil Sump, Pump & Galleries** (`ICE Thermal`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2380 | `render3d-ev-battery-pack.webp` | `ev.battery.pack` | Render 3D shaded studio **High-Voltage Traction Battery Pack** (`EV Energy Storage`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2381 | `render3d-ev-battery-enclosure.webp` | `ev.battery.enclosure` | Render 3D shaded studio **Structural Battery Tray & Shield** (`EV Energy Storage`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2382 | `render3d-ev-battery-cell-module.webp` | `ev.battery.cell-module` | Render 3D shaded studio **Battery Cell Modules** (`EV Energy Storage`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2383 | `render3d-ev-bms-controller.webp` | `ev.bms.controller` | Render 3D shaded studio **Battery Management System (BMS)** (`EV Control`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2384 | `render3d-ev-hv-pdu-cabling.webp` | `ev.hv.pdu-cabling` | Render 3D shaded studio **HV Junction Box & Bus Cabling** (`EV Power Electronics`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2385 | `render3d-ev-thermal-battery-motor-loop.webp` | `ev.thermal.battery-motor-loop` | Render 3D shaded studio **EV Liquid Thermal Loop** (`EV Thermal`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2386 | `render3d-ev-inverter-front.webp` | `ev.inverter.front` | Render 3D shaded studio **Front Traction Inverter** (`EV Power Electronics`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2387 | `render3d-ev-inverter-rear.webp` | `ev.inverter.rear` | Render 3D shaded studio **Rear Traction Inverter** (`EV Power Electronics`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2388 | `render3d-ev-motor-front.webp` | `ev.motor.front` | Render 3D shaded studio **Front E-Axle Traction Motor** (`EV Electric Drive`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2389 | `render3d-ev-motor-rear.webp` | `ev.motor.rear` | Render 3D shaded studio **Rear E-Axle Traction Motor** (`EV Electric Drive`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2390 | `render3d-ev-motor-pmsm.webp` | `ev.motor.pmsm` | Render 3D shaded studio **PMSM Architecture Reference** (`EV Electric Drive`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2391 | `render3d-ev-motor-induction.webp` | `ev.motor.induction` | Render 3D shaded studio **AC Induction Motor (Concept Variant)** (`EV Electric Drive`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2392 | `render3d-ice-clutch-flywheel.webp` | `ice.clutch.flywheel` | Render 3D shaded studio **Engine Flywheel** (`Transmission & Clutch`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2393 | `render3d-ice-clutch-disc-pressure-plate.webp` | `ice.clutch.disc-pressure-plate` | Render 3D shaded studio **Friction Clutch Disc & Pressure Plate** (`Transmission & Clutch`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2394 | `render3d-ice-transmission-manual-gear-set.webp` | `ice.transmission.manual.gear-set` | Render 3D shaded studio **6-Speed Manual Gearbox** (`Transmission & Clutch`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2395 | `render3d-ice-transmission-transaxle.webp` | `ice.transmission.transaxle` | Render 3D shaded studio **Integrated Front Transaxle** (`Transmission & Clutch`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2396 | `render3d-ice-transmission-automatic-conceptual.webp` | `ice.transmission.automatic-conceptual` | Render 3D shaded studio **Automatic Transmission (Conceptual)** (`Transmission & Clutch`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2397 | `render3d-ev-transmission-reduction-gearbox-front.webp` | `ev.transmission.reduction-gearbox-front` | Render 3D shaded studio **Front Single-Speed Reduction Gearbox** (`Transmission & Clutch`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2398 | `render3d-ev-transmission-reduction-gearbox-rear.webp` | `ev.transmission.reduction-gearbox-rear` | Render 3D shaded studio **Rear Single-Speed Reduction Gearbox** (`Transmission & Clutch`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2399 | `render3d-drivetrain-common-universal-joint.webp` | `drivetrain.common.universal-joint` | Render 3D shaded studio **Universal Joint (U-Joint)** (`Drivetrain Shafts`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2400 | `render3d-drivetrain-common-driveshaft-main.webp` | `drivetrain.common.driveshaft-main` | Render 3D shaded studio **Main Longitudinal Driveshaft** (`Drivetrain Shafts`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2401 | `render3d-drivetrain-common-driveshaft-front.webp` | `drivetrain.common.driveshaft-front` | Render 3D shaded studio **Front Propeller Shaft** (`Drivetrain Shafts`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2402 | `render3d-drivetrain-common-driveshaft-rear.webp` | `drivetrain.common.driveshaft-rear` | Render 3D shaded studio **Rear Propeller Shaft** (`Drivetrain Shafts`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2403 | `render3d-drivetrain-fwd-front-differential.webp` | `drivetrain.fwd.front-differential` | Render 3D shaded studio **ICE FWD Front Differential** (`Differentials`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2404 | `render3d-drivetrain-rwd-rear-differential.webp` | `drivetrain.rwd.rear-differential` | Render 3D shaded studio **ICE RWD Rear Differential** (`Differentials`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2405 | `render3d-drivetrain-awd-center-differential.webp` | `drivetrain.awd.center-differential` | Render 3D shaded studio **AWD Center Differential** (`Differentials`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2406 | `render3d-drivetrain-awd-front-differential.webp` | `drivetrain.awd.front-differential` | Render 3D shaded studio **AWD Front Differential** (`Differentials`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2407 | `render3d-drivetrain-awd-rear-differential.webp` | `drivetrain.awd.rear-differential` | Render 3D shaded studio **AWD Rear Differential** (`Differentials`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2408 | `render3d-drivetrain-4wd-transfer-case.webp` | `drivetrain.4wd.transfer-case` | Render 3D shaded studio **4WD Transfer Case (2H / 4H / 4L)** (`Differentials`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2409 | `render3d-drivetrain-4wd-front-differential.webp` | `drivetrain.4wd.front-differential` | Render 3D shaded studio **4WD Front Differential** (`Differentials`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2410 | `render3d-drivetrain-4wd-rear-differential.webp` | `drivetrain.4wd.rear-differential` | Render 3D shaded studio **4WD Rear Differential** (`Differentials`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2411 | `render3d-drivetrain-ev-front-differential.webp` | `drivetrain.ev.front-differential` | Render 3D shaded studio **EV Front Differential** (`Differentials`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2412 | `render3d-drivetrain-ev-rear-differential.webp` | `drivetrain.ev.rear-differential` | Render 3D shaded studio **EV Rear Differential** (`Differentials`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2413 | `render3d-drivetrain-common-cv-joint.webp` | `drivetrain.common.cv-joint` | Render 3D shaded studio **Constant-Velocity (CV) Joint** (`Drivetrain Shafts`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2414 | `render3d-drivetrain-common-axle-shaft-front-left.webp` | `drivetrain.common.axle-shaft-front-left` | Render 3D shaded studio **Front-Left Half-Shaft** (`Drivetrain Shafts`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2415 | `render3d-drivetrain-common-axle-shaft-front-right.webp` | `drivetrain.common.axle-shaft-front-right` | Render 3D shaded studio **Front-Right Half-Shaft** (`Drivetrain Shafts`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2416 | `render3d-drivetrain-common-axle-shaft-rear-left.webp` | `drivetrain.common.axle-shaft-rear-left` | Render 3D shaded studio **Rear-Left Axle Shaft** (`Drivetrain Shafts`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2417 | `render3d-drivetrain-common-axle-shaft-rear-right.webp` | `drivetrain.common.axle-shaft-rear-right` | Render 3D shaded studio **Rear-Right Axle Shaft** (`Drivetrain Shafts`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2418 | `render3d-vehicle-suspension-front-control-arm.webp` | `vehicle.suspension.front-control-arm` | Render 3D shaded studio **Front Control Arms** (`Suspension`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2419 | `render3d-vehicle-suspension-rear-control-arm.webp` | `vehicle.suspension.rear-control-arm` | Render 3D shaded studio **Rear Multi-Link Arms** (`Suspension`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2420 | `render3d-vehicle-suspension-coil-spring.webp` | `vehicle.suspension.coil-spring` | Render 3D shaded studio **Helical Coil Springs** (`Suspension`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2421 | `render3d-vehicle-suspension-damper.webp` | `vehicle.suspension.damper` | Render 3D shaded studio **Hydraulic Telescopic Dampers** (`Suspension`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2422 | `render3d-vehicle-suspension-anti-roll-bar.webp` | `vehicle.suspension.anti-roll-bar` | Render 3D shaded studio **Anti-Roll Stabilizer Bar** (`Suspension`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2423 | `render3d-vehicle-steering-column-wheel.webp` | `vehicle.steering.column-wheel` | Render 3D shaded studio **Steering Column & Wheel** (`Steering`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2424 | `render3d-vehicle-steering-rack-pinion.webp` | `vehicle.steering.rack-pinion` | Render 3D shaded studio **Rack-and-Pinion Steering Gear** (`Steering`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2425 | `render3d-vehicle-steering-tie-rod.webp` | `vehicle.steering.tie-rod` | Render 3D shaded studio **Steering Tie Rods** (`Steering`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2426 | `render3d-vehicle-braking-pedal-booster.webp` | `vehicle.braking.pedal-booster` | Render 3D shaded studio **Brake Pedal & Booster** (`Braking System`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2427 | `render3d-vehicle-braking-master-cylinder.webp` | `vehicle.braking.master-cylinder` | Render 3D shaded studio **Tandem Brake Master Cylinder** (`Braking System`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2428 | `render3d-vehicle-braking-abs-modulator.webp` | `vehicle.braking.abs-modulator` | Render 3D shaded studio **ABS Hydraulic Modulator** (`Braking System`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2429 | `render3d-vehicle-braking-hydraulic-lines.webp` | `vehicle.braking.hydraulic-lines` | Render 3D shaded studio **Brake Hydraulic Circuit & Lines** (`Braking System`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2430 | `render3d-vehicle-braking-caliper.webp` | `vehicle.braking.caliper` | Render 3D shaded studio **Hydraulic Brake Caliper** (`Braking System`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2431 | `render3d-vehicle-braking-pads.webp` | `vehicle.braking.pads` | Render 3D shaded studio **Friction Brake Pads** (`Braking System`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2432 | `render3d-vehicle-braking-disc-rotor.webp` | `vehicle.braking.disc-rotor` | Render 3D shaded studio **Vented Cast-Iron Disc Rotors** (`Braking System`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2433 | `render3d-vehicle-wheel-rim.webp` | `vehicle.wheel.rim` | Render 3D shaded studio **Alloy Wheel Rim** (`Wheels & Tires`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2434 | `render3d-vehicle-wheel-hub-bearing.webp` | `vehicle.wheel.hub-bearing` | Render 3D shaded studio **Wheel Hub & Bearing Unit** (`Wheels & Tires`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2435 | `render3d-vehicle-wheel-tire.webp` | `vehicle.wheel.tire` | Render 3D shaded studio **Pneumatic Radial Tire** (`Wheels & Tires`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2436 | `render3d-vehicle-wheel-contact-patch.webp` | `vehicle.wheel.contact-patch` | Render 3D shaded studio **Tire-Road Contact Patch** (`Wheels & Tires`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2437 | `render3d-vehicle-axle-front.webp` | `vehicle.axle.front` | Render 3D shaded studio **Front Axle Assembly** (`Vehicle Axles`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |
| 2438 | `render3d-vehicle-axle-rear.webp` | `vehicle.axle.rear` | Render 3D shaded studio **Rear Axle Assembly** (`Vehicle Axles`) → `VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` |

---

## Kategori 60 — 29 Kartu Analisis Dimensi SI & 29 Kartu Manipulasi Aljabar Persamaan Kanonik (`equations.ts`) (58 Aset)

**Status Saat Ini:** Wave 2 Kategori 15 membuat diagram intuisi visual untuk 29 persamaan kanonik `eq.*`. Untuk memperkuat literasi analisis dimensi mahasiswa Teknik Mesin di `EquationDrawer.tsx` & `LibraryPage.tsx`, Kategori 60 menambahkan **29 Kartu Bukti Dimensi SI (`[M][L][T]` & pencoretan satuan)** serta **29 Kartu Bentuk Aljabar Balik & Sensitivitas Variabel**.

### 60A. 29 Kartu Analisis Dimensi SI & Pembuktian Satuan (`public/assets/diagrams/eq-dimensions/...`, `480×180` SVG)

| # | Nama File Target | Equation ID (`equations.ts`) | Judul Persamaan & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 2439 | `dim-powertrain-angular-velocity.svg` | `eq.powertrain.angular-velocity` | Bukti dimensi SI & pencoretan satuan **Angular Velocity** → `EquationDrawer.tsx` |
| 2440 | `dim-powertrain-mechanical-power.svg` | `eq.powertrain.mechanical-power` | Bukti dimensi SI & pencoretan satuan **Mechanical Shaft Power** → `EquationDrawer.tsx` |
| 2441 | `dim-powertrain-ice-displacement.svg` | `eq.powertrain.ice-displacement` | Bukti dimensi SI & pencoretan satuan **ICE Swept Displacement** → `EquationDrawer.tsx` |
| 2442 | `dim-powertrain-ice-torque-output.svg` | `eq.powertrain.ice-torque-output` | Bukti dimensi SI & pencoretan satuan **Throttle-Modulated ICE Torque** → `EquationDrawer.tsx` |
| 2443 | `dim-powertrain-gearbox-torque.svg` | `eq.powertrain.gearbox-torque` | Bukti dimensi SI & pencoretan satuan **Gear Stage Torque Multiplication** → `EquationDrawer.tsx` |
| 2444 | `dim-powertrain-wheel-rpm.svg` | `eq.powertrain.wheel-rpm` | Bukti dimensi SI & pencoretan satuan **Driven Wheel Rotational Speed** → `EquationDrawer.tsx` |
| 2445 | `dim-powertrain-tractive-force.svg` | `eq.powertrain.tractive-force` | Bukti dimensi SI & pencoretan satuan **Wheel Tractive Force** → `EquationDrawer.tsx` |
| 2446 | `dim-powertrain-open-diff.svg` | `eq.powertrain.open-diff` | Bukti dimensi SI & pencoretan satuan **Open Differential Split** → `EquationDrawer.tsx` |
| 2447 | `dim-powertrain-lsd-diff.svg` | `eq.powertrain.lsd-diff` | Bukti dimensi SI & pencoretan satuan **Simplified LSD Split** → `EquationDrawer.tsx` |
| 2448 | `dim-powertrain-locked-diff.svg` | `eq.powertrain.locked-diff` | Bukti dimensi SI & pencoretan satuan **Locked Differential** → `EquationDrawer.tsx` |
| 2449 | `dim-ev-motor-envelope.svg` | `eq.ev.motor-envelope` | Bukti dimensi SI & pencoretan satuan **EV Motor Torque-Speed Envelope** → `EquationDrawer.tsx` |
| 2450 | `dim-ev-electrical-power.svg` | `eq.ev.electrical-power` | Bukti dimensi SI & pencoretan satuan **DC Electrical Power** → `EquationDrawer.tsx` |
| 2451 | `dim-ev-motor-efficiency.svg` | `eq.ev.motor-efficiency` | Bukti dimensi SI & pencoretan satuan **Motor Conversion Efficiency** → `EquationDrawer.tsx` |
| 2452 | `dim-ev-energy-consumption.svg` | `eq.ev.energy-consumption` | Bukti dimensi SI & pencoretan satuan **Battery Energy & SOC Evolution** → `EquationDrawer.tsx` |
| 2453 | `dim-dynamics-longitudinal-net-force.svg` | `eq.dynamics.longitudinal-net-force` | Bukti dimensi SI & pencoretan satuan **Longitudinal Force Sum** → `EquationDrawer.tsx` |
| 2454 | `dim-dynamics-longitudinal-accel.svg` | `eq.dynamics.longitudinal-accel` | Bukti dimensi SI & pencoretan satuan **Longitudinal Acceleration** → `EquationDrawer.tsx` |
| 2455 | `dim-dynamics-aero-drag.svg` | `eq.dynamics.aero-drag` | Bukti dimensi SI & pencoretan satuan **Aerodynamic Drag** → `EquationDrawer.tsx` |
| 2456 | `dim-dynamics-rolling-resistance.svg` | `eq.dynamics.rolling-resistance` | Bukti dimensi SI & pencoretan satuan **Rolling Resistance** → `EquationDrawer.tsx` |
| 2457 | `dim-dynamics-grade-resistance.svg` | `eq.dynamics.grade-resistance` | Bukti dimensi SI & pencoretan satuan **Road Gradient Force** → `EquationDrawer.tsx` |
| 2458 | `dim-dynamics-bicycle-lateral.svg` | `eq.dynamics.bicycle-lateral` | Bukti dimensi SI & pencoretan satuan **2-DOF Bicycle Lateral Force** → `EquationDrawer.tsx` |
| 2459 | `dim-dynamics-bicycle-yaw.svg` | `eq.dynamics.bicycle-yaw` | Bukti dimensi SI & pencoretan satuan **2-DOF Bicycle Yaw Moment** → `EquationDrawer.tsx` |
| 2460 | `dim-dynamics-tire-linear-lateral.svg` | `eq.dynamics.tire-linear-lateral` | Bukti dimensi SI & pencoretan satuan **Linear Cornering Force** → `EquationDrawer.tsx` |
| 2461 | `dim-dynamics-understeer-gradient.svg` | `eq.dynamics.understeer-gradient` | Bukti dimensi SI & pencoretan satuan **Understeer Gradient** → `EquationDrawer.tsx` |
| 2462 | `dim-dynamics-braking-force.svg` | `eq.dynamics.braking-force` | Bukti dimensi SI & pencoretan satuan **Ideal Braking Force** → `EquationDrawer.tsx` |
| 2463 | `dim-dynamics-stopping-distance.svg` | `eq.dynamics.stopping-distance` | Bukti dimensi SI & pencoretan satuan **Constant-Deceleration Stopping Distance** → `EquationDrawer.tsx` |
| 2464 | `dim-dynamics-weight-transfer-longitudinal.svg` | `eq.dynamics.weight-transfer-longitudinal` | Bukti dimensi SI & pencoretan satuan **Longitudinal Weight Transfer** → `EquationDrawer.tsx` |
| 2465 | `dim-dynamics-weight-transfer-lateral.svg` | `eq.dynamics.weight-transfer-lateral` | Bukti dimensi SI & pencoretan satuan **Lateral Weight Transfer** → `EquationDrawer.tsx` |
| 2466 | `dim-dynamics-friction-limit.svg` | `eq.dynamics.friction-limit` | Bukti dimensi SI & pencoretan satuan **Peak Tire Friction Limit** → `EquationDrawer.tsx` |
| 2467 | `dim-dynamics-friction-circle.svg` | `eq.dynamics.friction-circle` | Bukti dimensi SI & pencoretan satuan **Simplified Friction Circle** → `EquationDrawer.tsx` |

### 60B. 29 Kartu Manipulasi Aljabar Balik & Sensitivitas (`public/assets/diagrams/eq-rearrangements/...`, `480×180` SVG)

| # | Nama File Target | Equation ID (`equations.ts`) | Bentuk Invers & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 2468 | `alg-powertrain-angular-velocity.svg` | `eq.powertrain.angular-velocity` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **Angular Velocity** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2469 | `alg-powertrain-mechanical-power.svg` | `eq.powertrain.mechanical-power` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **Mechanical Shaft Power** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2470 | `alg-powertrain-ice-displacement.svg` | `eq.powertrain.ice-displacement` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **ICE Swept Displacement** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2471 | `alg-powertrain-ice-torque-output.svg` | `eq.powertrain.ice-torque-output` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **Throttle-Modulated ICE Torque** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2472 | `alg-powertrain-gearbox-torque.svg` | `eq.powertrain.gearbox-torque` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **Gear Stage Torque Multiplication** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2473 | `alg-powertrain-wheel-rpm.svg` | `eq.powertrain.wheel-rpm` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **Driven Wheel Rotational Speed** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2474 | `alg-powertrain-tractive-force.svg` | `eq.powertrain.tractive-force` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **Wheel Tractive Force** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2475 | `alg-powertrain-open-diff.svg` | `eq.powertrain.open-diff` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **Open Differential Split** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2476 | `alg-powertrain-lsd-diff.svg` | `eq.powertrain.lsd-diff` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **Simplified LSD Split** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2477 | `alg-powertrain-locked-diff.svg` | `eq.powertrain.locked-diff` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **Locked Differential** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2478 | `alg-ev-motor-envelope.svg` | `eq.ev.motor-envelope` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **EV Motor Torque-Speed Envelope** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2479 | `alg-ev-electrical-power.svg` | `eq.ev.electrical-power` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **DC Electrical Power** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2480 | `alg-ev-motor-efficiency.svg` | `eq.ev.motor-efficiency` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **Motor Conversion Efficiency** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2481 | `alg-ev-energy-consumption.svg` | `eq.ev.energy-consumption` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **Battery Energy & SOC Evolution** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2482 | `alg-dynamics-longitudinal-net-force.svg` | `eq.dynamics.longitudinal-net-force` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **Longitudinal Force Sum** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2483 | `alg-dynamics-longitudinal-accel.svg` | `eq.dynamics.longitudinal-accel` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **Longitudinal Acceleration** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2484 | `alg-dynamics-aero-drag.svg` | `eq.dynamics.aero-drag` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **Aerodynamic Drag** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2485 | `alg-dynamics-rolling-resistance.svg` | `eq.dynamics.rolling-resistance` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **Rolling Resistance** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2486 | `alg-dynamics-grade-resistance.svg` | `eq.dynamics.grade-resistance` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **Road Gradient Force** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2487 | `alg-dynamics-bicycle-lateral.svg` | `eq.dynamics.bicycle-lateral` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **2-DOF Bicycle Lateral Force** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2488 | `alg-dynamics-bicycle-yaw.svg` | `eq.dynamics.bicycle-yaw` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **2-DOF Bicycle Yaw Moment** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2489 | `alg-dynamics-tire-linear-lateral.svg` | `eq.dynamics.tire-linear-lateral` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **Linear Cornering Force** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2490 | `alg-dynamics-understeer-gradient.svg` | `eq.dynamics.understeer-gradient` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **Understeer Gradient** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2491 | `alg-dynamics-braking-force.svg` | `eq.dynamics.braking-force` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **Ideal Braking Force** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2492 | `alg-dynamics-stopping-distance.svg` | `eq.dynamics.stopping-distance` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **Constant-Deceleration Stopping Distance** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2493 | `alg-dynamics-weight-transfer-longitudinal.svg` | `eq.dynamics.weight-transfer-longitudinal` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **Longitudinal Weight Transfer** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2494 | `alg-dynamics-weight-transfer-lateral.svg` | `eq.dynamics.weight-transfer-lateral` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **Lateral Weight Transfer** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2495 | `alg-dynamics-friction-limit.svg` | `eq.dynamics.friction-limit` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **Peak Tire Friction Limit** → `EquationDrawer.tsx` & `LibraryPage.tsx` |
| 2496 | `alg-dynamics-friction-circle.svg` | `eq.dynamics.friction-circle` | Solusi aljabar untuk setiap variabel bebas & arah sensitivitas **Simplified Friction Circle** → `EquationDrawer.tsx` & `LibraryPage.tsx` |

---

## Kategori 61 — 37 Peta Prasyarat/Capaian Belajar (`objectives/prerequisites`) & 37 Kartu Tantangan Simulator (`simLink`) Insights (74 Aset)

**Status Saat Ini:** Setiap topik di `apps/web/src/data/insights.ts` memiliki field terstruktur `objectives`, `prerequisites`, dan `simLink` yang masih ditampilkan sebagai teks polos di `InsightsPage.tsx`. Kategori 61 memvisualisasikan 100% sisa field pedagogis tersebut.

### 61A. 37 Peta Prasyarat & Capaian Belajar (`public/assets/diagrams/insights-prereqs/...`, `480×160` SVG)

| # | Nama File Target | Insight ID | Peta Prasyarat & Capaian Belajar |
| :-: | :--- | :--- | :--- |
| 2497 | `prereq-powertrain-torque-rotational-motion.svg` | `insight.powertrain.torque-rotational-motion` | Graf prasyarat → capaian belajar **Torque and Rotational Motion** → `InsightsPage.tsx` |
| 2498 | `prereq-powertrain-mechanical-power.svg` | `insight.powertrain.mechanical-power` | Graf prasyarat → capaian belajar **Mechanical Power (P = T · ω)** → `InsightsPage.tsx` |
| 2499 | `prereq-powertrain-engine-displacement.svg` | `insight.powertrain.engine-displacement` | Graf prasyarat → capaian belajar **Engine Displacement & Geometry** → `InsightsPage.tsx` |
| 2500 | `prereq-powertrain-compression-ratio.svg` | `insight.powertrain.compression-ratio` | Graf prasyarat → capaian belajar **Compression Ratio & Cycle Context** → `InsightsPage.tsx` |
| 2501 | `prereq-powertrain-four-stroke-cycle.svg` | `insight.powertrain.four-stroke-cycle` | Graf prasyarat → capaian belajar **Four-Stroke Combustion Cycle** → `InsightsPage.tsx` |
| 2502 | `prereq-powertrain-torque-power-curves.svg` | `insight.powertrain.torque-power-curves` | Graf prasyarat → capaian belajar **Engine Torque and Power Curves** → `InsightsPage.tsx` |
| 2503 | `prereq-powertrain-gear-ratios.svg` | `insight.powertrain.gear-ratios` | Graf prasyarat → capaian belajar **Gear Ratios & Speed-Torque Trade-Off** → `InsightsPage.tsx` |
| 2504 | `prereq-powertrain-manual-transmission.svg` | `insight.powertrain.manual-transmission` | Graf prasyarat → capaian belajar **Manual Transmission Operation** → `InsightsPage.tsx` |
| 2505 | `prereq-powertrain-differential-operation.svg` | `insight.powertrain.differential-operation` | Graf prasyarat → capaian belajar **Differential Operation (Open, LSD, Locked)** → `InsightsPage.tsx` |
| 2506 | `prereq-powertrain-drivetrain-efficiency.svg` | `insight.powertrain.drivetrain-efficiency` | Graf prasyarat → capaian belajar **Drivetrain Efficiency & Stage Losses** → `InsightsPage.tsx` |
| 2507 | `prereq-architecture-fwd.svg` | `insight.architecture.fwd` | Graf prasyarat → capaian belajar **Front-Wheel Drive (FWD)** → `InsightsPage.tsx` |
| 2508 | `prereq-architecture-rwd.svg` | `insight.architecture.rwd` | Graf prasyarat → capaian belajar **Rear-Wheel Drive (RWD)** → `InsightsPage.tsx` |
| 2509 | `prereq-architecture-awd.svg` | `insight.architecture.awd` | Graf prasyarat → capaian belajar **All-Wheel Drive (AWD) & Variants** → `InsightsPage.tsx` |
| 2510 | `prereq-architecture-4wd.svg` | `insight.architecture.4wd` | Graf prasyarat → capaian belajar **Four-Wheel Drive (4WD) & Transfer Cases** → `InsightsPage.tsx` |
| 2511 | `prereq-architecture-transaxle.svg` | `insight.architecture.transaxle` | Graf prasyarat → capaian belajar **Transaxle Packaging Architecture** → `InsightsPage.tsx` |
| 2512 | `prereq-architecture-chassis-subframes.svg` | `insight.architecture.chassis-subframes` | Graf prasyarat → capaian belajar **Chassis, Unibody, Ladder Frame & Subframes** → `InsightsPage.tsx` |
| 2513 | `prereq-architecture-suspension.svg` | `insight.architecture.suspension` | Graf prasyarat → capaian belajar **Suspension Fundamentals & Anatomy** → `InsightsPage.tsx` |
| 2514 | `prereq-architecture-steering.svg` | `insight.architecture.steering` | Graf prasyarat → capaian belajar **Steering Geometry & Rack-Pinion** → `InsightsPage.tsx` |
| 2515 | `prereq-architecture-braking.svg` | `insight.architecture.braking` | Graf prasyarat → capaian belajar **Hydraulic & Blended Braking Architecture** → `InsightsPage.tsx` |
| 2516 | `prereq-dynamics-longitudinal.svg` | `insight.dynamics.longitudinal` | Graf prasyarat → capaian belajar **Longitudinal Dynamics & Net Force** → `InsightsPage.tsx` |
| 2517 | `prereq-dynamics-aero-drag.svg` | `insight.dynamics.aero-drag` | Graf prasyarat → capaian belajar **Aerodynamic Drag (v² Force & v³ Power)** → `InsightsPage.tsx` |
| 2518 | `prereq-dynamics-rolling-resistance.svg` | `insight.dynamics.rolling-resistance` | Graf prasyarat → capaian belajar **Rolling Resistance & Grade Force** → `InsightsPage.tsx` |
| 2519 | `prereq-dynamics-tire-friction.svg` | `insight.dynamics.tire-friction` | Graf prasyarat → capaian belajar **Tire-Road Friction Limits (μ · F_z)** → `InsightsPage.tsx` |
| 2520 | `prereq-dynamics-weight-transfer.svg` | `insight.dynamics.weight-transfer` | Graf prasyarat → capaian belajar **Longitudinal & Lateral Weight Transfer** → `InsightsPage.tsx` |
| 2521 | `prereq-dynamics-lateral-bicycle.svg` | `insight.dynamics.lateral-bicycle` | Graf prasyarat → capaian belajar **Lateral Dynamics & Linear Bicycle Model** → `InsightsPage.tsx` |
| 2522 | `prereq-dynamics-yaw-response.svg` | `insight.dynamics.yaw-response` | Graf prasyarat → capaian belajar **Yaw Rate, Sideslip & Transient Response** → `InsightsPage.tsx` |
| 2523 | `prereq-dynamics-understeer-oversteer.svg` | `insight.dynamics.understeer-oversteer` | Graf prasyarat → capaian belajar **Understeer, Oversteer & Critical Speed** → `InsightsPage.tsx` |
| 2524 | `prereq-dynamics-braking.svg` | `insight.dynamics.braking` | Graf prasyarat → capaian belajar **Braking Dynamics & Stopping Distance** → `InsightsPage.tsx` |
| 2525 | `prereq-dynamics-combined-tire-forces.svg` | `insight.dynamics.combined-tire-forces` | Graf prasyarat → capaian belajar **Combined Tire Forces & Friction Circle** → `InsightsPage.tsx` |
| 2526 | `prereq-ev-battery-architecture.svg` | `insight.ev.battery-architecture` | Graf prasyarat → capaian belajar **EV Battery Pack & Energy Capacity** → `InsightsPage.tsx` |
| 2527 | `prereq-ev-bms.svg` | `insight.ev.bms` | Graf prasyarat → capaian belajar **Battery Management System (BMS)** → `InsightsPage.tsx` |
| 2528 | `prereq-ev-inverter.svg` | `insight.ev.inverter` | Graf prasyarat → capaian belajar **Traction Inverter (DC <-> 3-Phase AC)** → `InsightsPage.tsx` |
| 2529 | `prereq-ev-pmsm.svg` | `insight.ev.pmsm` | Graf prasyarat → capaian belajar **Permanent Magnet Synchronous Motor (PMSM)** → `InsightsPage.tsx` |
| 2530 | `prereq-ev-induction-motor.svg` | `insight.ev.induction-motor` | Graf prasyarat → capaian belajar **AC Induction Motor Principles** → `InsightsPage.tsx` |
| 2531 | `prereq-ev-reduction-gearbox.svg` | `insight.ev.reduction-gearbox` | Graf prasyarat → capaian belajar **Single-Speed EV Reduction Gearbox** → `InsightsPage.tsx` |
| 2532 | `prereq-ev-regenerative-braking.svg` | `insight.ev.regenerative-braking` | Graf prasyarat → capaian belajar **Regenerative Braking & Blending** → `InsightsPage.tsx` |
| 2533 | `prereq-ev-energy-efficiency.svg` | `insight.ev.energy-efficiency` | Graf prasyarat → capaian belajar **EV Energy Efficiency & Dual-Motor Strategy** → `InsightsPage.tsx` |

### 61B. 37 Kartu Tantangan Eksperimen Simulator (`public/assets/diagrams/insights-challenges/...`, `480×160` SVG)

| # | Nama File Target | Insight ID | Tantangan Interaktif `simLink` |
| :-: | :--- | :--- | :--- |
| 2534 | `chal-powertrain-torque-rotational-motion.svg` | `insight.powertrain.torque-rotational-motion` | Kartu misi uji parameter di Simulator untuk membuktikan **Torque and Rotational Motion** → `InsightsPage.tsx` |
| 2535 | `chal-powertrain-mechanical-power.svg` | `insight.powertrain.mechanical-power` | Kartu misi uji parameter di Simulator untuk membuktikan **Mechanical Power (P = T · ω)** → `InsightsPage.tsx` |
| 2536 | `chal-powertrain-engine-displacement.svg` | `insight.powertrain.engine-displacement` | Kartu misi uji parameter di Simulator untuk membuktikan **Engine Displacement & Geometry** → `InsightsPage.tsx` |
| 2537 | `chal-powertrain-compression-ratio.svg` | `insight.powertrain.compression-ratio` | Kartu misi uji parameter di Simulator untuk membuktikan **Compression Ratio & Cycle Context** → `InsightsPage.tsx` |
| 2538 | `chal-powertrain-four-stroke-cycle.svg` | `insight.powertrain.four-stroke-cycle` | Kartu misi uji parameter di Simulator untuk membuktikan **Four-Stroke Combustion Cycle** → `InsightsPage.tsx` |
| 2539 | `chal-powertrain-torque-power-curves.svg` | `insight.powertrain.torque-power-curves` | Kartu misi uji parameter di Simulator untuk membuktikan **Engine Torque and Power Curves** → `InsightsPage.tsx` |
| 2540 | `chal-powertrain-gear-ratios.svg` | `insight.powertrain.gear-ratios` | Kartu misi uji parameter di Simulator untuk membuktikan **Gear Ratios & Speed-Torque Trade-Off** → `InsightsPage.tsx` |
| 2541 | `chal-powertrain-manual-transmission.svg` | `insight.powertrain.manual-transmission` | Kartu misi uji parameter di Simulator untuk membuktikan **Manual Transmission Operation** → `InsightsPage.tsx` |
| 2542 | `chal-powertrain-differential-operation.svg` | `insight.powertrain.differential-operation` | Kartu misi uji parameter di Simulator untuk membuktikan **Differential Operation (Open, LSD, Locked)** → `InsightsPage.tsx` |
| 2543 | `chal-powertrain-drivetrain-efficiency.svg` | `insight.powertrain.drivetrain-efficiency` | Kartu misi uji parameter di Simulator untuk membuktikan **Drivetrain Efficiency & Stage Losses** → `InsightsPage.tsx` |
| 2544 | `chal-architecture-fwd.svg` | `insight.architecture.fwd` | Kartu misi uji parameter di Simulator untuk membuktikan **Front-Wheel Drive (FWD)** → `InsightsPage.tsx` |
| 2545 | `chal-architecture-rwd.svg` | `insight.architecture.rwd` | Kartu misi uji parameter di Simulator untuk membuktikan **Rear-Wheel Drive (RWD)** → `InsightsPage.tsx` |
| 2546 | `chal-architecture-awd.svg` | `insight.architecture.awd` | Kartu misi uji parameter di Simulator untuk membuktikan **All-Wheel Drive (AWD) & Variants** → `InsightsPage.tsx` |
| 2547 | `chal-architecture-4wd.svg` | `insight.architecture.4wd` | Kartu misi uji parameter di Simulator untuk membuktikan **Four-Wheel Drive (4WD) & Transfer Cases** → `InsightsPage.tsx` |
| 2548 | `chal-architecture-transaxle.svg` | `insight.architecture.transaxle` | Kartu misi uji parameter di Simulator untuk membuktikan **Transaxle Packaging Architecture** → `InsightsPage.tsx` |
| 2549 | `chal-architecture-chassis-subframes.svg` | `insight.architecture.chassis-subframes` | Kartu misi uji parameter di Simulator untuk membuktikan **Chassis, Unibody, Ladder Frame & Subframes** → `InsightsPage.tsx` |
| 2550 | `chal-architecture-suspension.svg` | `insight.architecture.suspension` | Kartu misi uji parameter di Simulator untuk membuktikan **Suspension Fundamentals & Anatomy** → `InsightsPage.tsx` |
| 2551 | `chal-architecture-steering.svg` | `insight.architecture.steering` | Kartu misi uji parameter di Simulator untuk membuktikan **Steering Geometry & Rack-Pinion** → `InsightsPage.tsx` |
| 2552 | `chal-architecture-braking.svg` | `insight.architecture.braking` | Kartu misi uji parameter di Simulator untuk membuktikan **Hydraulic & Blended Braking Architecture** → `InsightsPage.tsx` |
| 2553 | `chal-dynamics-longitudinal.svg` | `insight.dynamics.longitudinal` | Kartu misi uji parameter di Simulator untuk membuktikan **Longitudinal Dynamics & Net Force** → `InsightsPage.tsx` |
| 2554 | `chal-dynamics-aero-drag.svg` | `insight.dynamics.aero-drag` | Kartu misi uji parameter di Simulator untuk membuktikan **Aerodynamic Drag (v² Force & v³ Power)** → `InsightsPage.tsx` |
| 2555 | `chal-dynamics-rolling-resistance.svg` | `insight.dynamics.rolling-resistance` | Kartu misi uji parameter di Simulator untuk membuktikan **Rolling Resistance & Grade Force** → `InsightsPage.tsx` |
| 2556 | `chal-dynamics-tire-friction.svg` | `insight.dynamics.tire-friction` | Kartu misi uji parameter di Simulator untuk membuktikan **Tire-Road Friction Limits (μ · F_z)** → `InsightsPage.tsx` |
| 2557 | `chal-dynamics-weight-transfer.svg` | `insight.dynamics.weight-transfer` | Kartu misi uji parameter di Simulator untuk membuktikan **Longitudinal & Lateral Weight Transfer** → `InsightsPage.tsx` |
| 2558 | `chal-dynamics-lateral-bicycle.svg` | `insight.dynamics.lateral-bicycle` | Kartu misi uji parameter di Simulator untuk membuktikan **Lateral Dynamics & Linear Bicycle Model** → `InsightsPage.tsx` |
| 2559 | `chal-dynamics-yaw-response.svg` | `insight.dynamics.yaw-response` | Kartu misi uji parameter di Simulator untuk membuktikan **Yaw Rate, Sideslip & Transient Response** → `InsightsPage.tsx` |
| 2560 | `chal-dynamics-understeer-oversteer.svg` | `insight.dynamics.understeer-oversteer` | Kartu misi uji parameter di Simulator untuk membuktikan **Understeer, Oversteer & Critical Speed** → `InsightsPage.tsx` |
| 2561 | `chal-dynamics-braking.svg` | `insight.dynamics.braking` | Kartu misi uji parameter di Simulator untuk membuktikan **Braking Dynamics & Stopping Distance** → `InsightsPage.tsx` |
| 2562 | `chal-dynamics-combined-tire-forces.svg` | `insight.dynamics.combined-tire-forces` | Kartu misi uji parameter di Simulator untuk membuktikan **Combined Tire Forces & Friction Circle** → `InsightsPage.tsx` |
| 2563 | `chal-ev-battery-architecture.svg` | `insight.ev.battery-architecture` | Kartu misi uji parameter di Simulator untuk membuktikan **EV Battery Pack & Energy Capacity** → `InsightsPage.tsx` |
| 2564 | `chal-ev-bms.svg` | `insight.ev.bms` | Kartu misi uji parameter di Simulator untuk membuktikan **Battery Management System (BMS)** → `InsightsPage.tsx` |
| 2565 | `chal-ev-inverter.svg` | `insight.ev.inverter` | Kartu misi uji parameter di Simulator untuk membuktikan **Traction Inverter (DC <-> 3-Phase AC)** → `InsightsPage.tsx` |
| 2566 | `chal-ev-pmsm.svg` | `insight.ev.pmsm` | Kartu misi uji parameter di Simulator untuk membuktikan **Permanent Magnet Synchronous Motor (PMSM)** → `InsightsPage.tsx` |
| 2567 | `chal-ev-induction-motor.svg` | `insight.ev.induction-motor` | Kartu misi uji parameter di Simulator untuk membuktikan **AC Induction Motor Principles** → `InsightsPage.tsx` |
| 2568 | `chal-ev-reduction-gearbox.svg` | `insight.ev.reduction-gearbox` | Kartu misi uji parameter di Simulator untuk membuktikan **Single-Speed EV Reduction Gearbox** → `InsightsPage.tsx` |
| 2569 | `chal-ev-regenerative-braking.svg` | `insight.ev.regenerative-braking` | Kartu misi uji parameter di Simulator untuk membuktikan **Regenerative Braking & Blending** → `InsightsPage.tsx` |
| 2570 | `chal-ev-energy-efficiency.svg` | `insight.ev.energy-efficiency` | Kartu misi uji parameter di Simulator untuk membuktikan **EV Energy Efficiency & Dual-Motor Strategy** → `InsightsPage.tsx` |

---

## Kategori 62 — 30 Paket Diagram Tema Terang / Kertas Cetak & Proyektor Ruang Terang WCAG AAA (`print-light/`) (30 Aset)

**Status Saat Ini:** Seluruh diagram di Wave 1–4 didesain untuk tema *dark engineering lab* (`#0B111C`). Ketika dosen mencetak diktat atau mempresentasikan di ruang kuliah dengan cahaya matahari terang, latar gelap boros tinta dan berkurang kontrasnya. Kategori 62 menyediakan **30 diagram inti versi tema terang (`#FFFFFF`/`#F8FAFC` dengan tinta `#0F172A`, rasio kontras WCAG AAA `≥ 7:1`)**.

| # | Nama File Target (`public/assets/diagrams/print-light/...`) | Kategori | Deskripsi Versi Terang/Cetak (`720×400` SVG) |
| :-: | :--- | :---: | :--- |
| 2571 | `light-lib-01-automotive-fundamentals.svg` | Library Mod 01 (Light) | Sumbu ISO 8855, konversi RPM↔rad/s, & rantai torsi-daya versi cetak terang → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2572 | `light-lib-02-ice-engine.svg` | Library Mod 02 (Light) | Siklus 4-langkah 2.0L I4, urutan 1-3-4-2, & kurva WOT versi cetak terang → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2573 | `light-lib-03-transmission-systems.svg` | Library Mod 03 (Light) | Multiplikasi gigi 6MT vs reduksi tunggal EV versi cetak terang → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2574 | `light-lib-04-drivetrain-differential.svg` | Library Mod 04 (Light) | Diferensial Open/LSD/Locked & transfer case 2H/4H/4L versi cetak terang → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2575 | `light-lib-05-vehicle-architecture.svg` | Library Mod 05 (Light) | Matriks 7 topologi kendaraan & distribusi CG versi cetak terang → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2576 | `light-lib-06-ev-powertrain.svg` | Library Mod 06 (Light) | Arsitektur EV 400V Thevenin, BMS, PDU, & regen versi cetak terang → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2577 | `light-lib-07-ev-motors-electronics.svg` | Library Mod 07 (Light) | Inverter 3Φ FOC, PMSM vs ACIM, & wilayah field weakening versi cetak terang → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2578 | `light-lib-08-vehicle-dynamics.svg` | Library Mod 08 (Light) | Model Sepeda 2-DOF, sudut slip α, & gradien understeer K_us versi cetak terang → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2579 | `light-lib-09-tire-traction.svg` | Library Mod 09 (Light) | Lingkaran friksi ban 4-roda & kapasitas μ·Fz versi cetak terang → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2580 | `light-lib-10-braking-stability.svg` | Library Mod 10 (Light) | Bias rem, transfer beban pitch, bauran regen, & ABS versi cetak terang → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2581 | `light-cfg-ice-fwd.svg` | Blueprint ICE-FWD (Light) | Blueprint teknik garis hitam-biru di atas kertas putih `ICE-FWD` → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2582 | `light-cfg-ice-rwd.svg` | Blueprint ICE-RWD (Light) | Blueprint teknik garis hitam-biru di atas kertas putih `ICE-RWD` → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2583 | `light-cfg-ice-awd.svg` | Blueprint ICE-AWD (Light) | Blueprint teknik garis hitam-biru di atas kertas putih `ICE-AWD` → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2584 | `light-cfg-ice-4wd.svg` | Blueprint ICE-4WD (Light) | Blueprint teknik garis hitam-biru di atas kertas putih `ICE-4WD` → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2585 | `light-cfg-ev-fwd.svg` | Blueprint EV-FWD (Light) | Blueprint teknik garis hitam-biru di atas kertas putih `EV-FWD` → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2586 | `light-cfg-ev-rwd.svg` | Blueprint EV-RWD (Light) | Blueprint teknik garis hitam-biru di atas kertas putih `EV-RWD` → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2587 | `light-cfg-ev-dual-awd.svg` | Blueprint EV-DUAL-AWD (Light) | Blueprint teknik garis hitam-biru di atas kertas putih `EV-DUAL-AWD` → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2588 | `light-phys-01-fbd-longitudinal.svg` | Physics FBD (Light) | Diagram benda bebas longitudinal lengkap untuk diktat kuliah cetak → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2589 | `light-phys-02-fbd-lateral-bicycle.svg` | Physics 2-DOF (Light) | Diagram benda bebas model sepeda 2-DOF cetak kontras tinggi → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2590 | `light-phys-03-fbd-braking-pitch.svg` | Physics Braking (Light) | Diagram gaya pengereman & transfer beban pitch cetak → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2591 | `light-phys-04-friction-circle-4w.svg` | Physics Traction (Light) | Diagram 4 lingkaran friksi roda cetak kontras tinggi → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2592 | `light-phys-05-split-mu-diff-bench.svg` | Physics Split-μ (Light) | Diagram uji split-μ Open vs LSD vs Locked cetak → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2593 | `light-phys-06-ice-wot-torque-power.svg` | Curve ICE WOT (Light) | Grafik kurva torsi & daya WOT 2.0L I4 cetak → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2594 | `light-phys-07-pmsm-envelope.svg` | Curve EV PMSM (Light) | Grafik selubung torsi konstan & field weakening PMSM cetak → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2595 | `light-phys-08-battery-thevenin-sag.svg` | Circuit Battery (Light) | Rangkaian ekuivalen Thevenin & kurva sag tegangan 400V cetak → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2596 | `light-phys-09-aero-rolling-power.svg` | Curve Aero/Roll (Light) | Grafik gaya & daya hambat aerodinamika vs gelinding cetak → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2597 | `light-phys-10-understeer-kus-sweep.svg` | Curve Understeer (Light) | Grafik sudut kemudi δ vs a_y (Understeer/Neutral/Oversteer) cetak → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2598 | `light-phys-11-brake-ideal-icurve.svg` | Curve Brake Bias (Light) | Kurva parabola distribusi gaya rem ideal (I-curve) cetak → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2599 | `light-phys-12-rk4-integration-steps.svg` | Numerical RK4 (Light) | Diagram langkah integrasi numerik RK4 (k1..k4) cetak → `LibraryPage.tsx` (`@media print` & proyektor terang) |
| 2600 | `light-phys-13-iso8855-axes-guide.svg` | Standard ISO 8855 (Light) | Diagram sumbu ISO 8855 (+X/+Y/+Z & +Roll/+Pitch/+Yaw) cetak → `LibraryPage.tsx` (`@media print` & proyektor terang) |

---

## Kategori 63 — 10 Bank Soal Ujian Modul Library (100 Soal JSON), 10 Stimulus Ujian & 4 Sertifikat Kelulusan A4 (24 Aset)

**Status Saat Ini:** Wave 2 Kategori 28B menyediakan 4 bank kuis umum domain Insights (40 soal). Kategori 63 memperluas sistem evaluasi ke **seluruh 10 modul Technical Library** (10 soal per modul = **100 soal baru berpenjelasan lengkap & tautan `eq.*`**), 10 diagram stimulus soal, dan **4 Sertifikat Kelulusan Domain siap cetak A4**.

### 63A. 10 Bank Soal Ujian Modul Library (`public/assets/education/quizzes-ext/...`, 10 Soal/JSON = 100 Soal)

| # | Nama File Target | Modul Pustaka | Konten Bank Soal & Pemasangan |
| :-: | :--- | :--- | :--- |
| 2601 | `exam-mod01-fundamentals.json` | Mod 01 — Automotive Fundamentals | 10 soal pilihan ganda & numerik SI lengkap kunci + pembahasan → `LibraryPage.tsx` V1.1 |
| 2602 | `exam-mod02-ice-engine.json` | Mod 02 — Internal Combustion Engine | 10 soal pilihan ganda & numerik SI lengkap kunci + pembahasan → `LibraryPage.tsx` V1.1 |
| 2603 | `exam-mod03-transmissions.json` | Mod 03 — Transmission & Gear Systems | 10 soal pilihan ganda & numerik SI lengkap kunci + pembahasan → `LibraryPage.tsx` V1.1 |
| 2604 | `exam-mod04-drivetrain-diff.json` | Mod 04 — Drivetrain & Differentials | 10 soal pilihan ganda & numerik SI lengkap kunci + pembahasan → `LibraryPage.tsx` V1.1 |
| 2605 | `exam-mod05-architecture.json` | Mod 05 — Vehicle Architecture & Layout | 10 soal pilihan ganda & numerik SI lengkap kunci + pembahasan → `LibraryPage.tsx` V1.1 |
| 2606 | `exam-mod06-ev-powertrain.json` | Mod 06 — Electric Vehicle Powertrain | 10 soal pilihan ganda & numerik SI lengkap kunci + pembahasan → `LibraryPage.tsx` V1.1 |
| 2607 | `exam-mod07-ev-motors.json` | Mod 07 — EV Motors & Power Electronics | 10 soal pilihan ganda & numerik SI lengkap kunci + pembahasan → `LibraryPage.tsx` V1.1 |
| 2608 | `exam-mod08-dynamics.json` | Mod 08 — Vehicle Dynamics Fundamentals | 10 soal pilihan ganda & numerik SI lengkap kunci + pembahasan → `LibraryPage.tsx` V1.1 |
| 2609 | `exam-mod09-tire-traction.json` | Mod 09 — Tire Mechanics & Traction | 10 soal pilihan ganda & numerik SI lengkap kunci + pembahasan → `LibraryPage.tsx` V1.1 |
| 2610 | `exam-mod10-braking-stability.json` | Mod 10 — Braking Systems & Stability | 10 soal pilihan ganda & numerik SI lengkap kunci + pembahasan → `LibraryPage.tsx` V1.1 |

### 63B. 10 Diagram Stimulus Soal Ujian Modul (`public/assets/education/quizzes-ext/...`, `480×220` SVG)

| # | Nama File Target | Modul Pustaka | Stimulus Visual Ujian |
| :-: | :--- | :--- | :--- |
| 2611 | `exam-stim-mod01-fundamentals.svg` | Mod 01 — Automotive Fundamentals | Stimulus gambar numerik tanpa label jawaban untuk ujian **Mod 01 — Automotive Fundamentals** → `LibraryPage.tsx` V1.1 |
| 2612 | `exam-stim-mod02-ice-engine.svg` | Mod 02 — Internal Combustion Engine | Stimulus gambar numerik tanpa label jawaban untuk ujian **Mod 02 — Internal Combustion Engine** → `LibraryPage.tsx` V1.1 |
| 2613 | `exam-stim-mod03-transmissions.svg` | Mod 03 — Transmission & Gear Systems | Stimulus gambar numerik tanpa label jawaban untuk ujian **Mod 03 — Transmission & Gear Systems** → `LibraryPage.tsx` V1.1 |
| 2614 | `exam-stim-mod04-drivetrain-diff.svg` | Mod 04 — Drivetrain & Differentials | Stimulus gambar numerik tanpa label jawaban untuk ujian **Mod 04 — Drivetrain & Differentials** → `LibraryPage.tsx` V1.1 |
| 2615 | `exam-stim-mod05-architecture.svg` | Mod 05 — Vehicle Architecture & Layout | Stimulus gambar numerik tanpa label jawaban untuk ujian **Mod 05 — Vehicle Architecture & Layout** → `LibraryPage.tsx` V1.1 |
| 2616 | `exam-stim-mod06-ev-powertrain.svg` | Mod 06 — Electric Vehicle Powertrain | Stimulus gambar numerik tanpa label jawaban untuk ujian **Mod 06 — Electric Vehicle Powertrain** → `LibraryPage.tsx` V1.1 |
| 2617 | `exam-stim-mod07-ev-motors.svg` | Mod 07 — EV Motors & Power Electronics | Stimulus gambar numerik tanpa label jawaban untuk ujian **Mod 07 — EV Motors & Power Electronics** → `LibraryPage.tsx` V1.1 |
| 2618 | `exam-stim-mod08-dynamics.svg` | Mod 08 — Vehicle Dynamics Fundamentals | Stimulus gambar numerik tanpa label jawaban untuk ujian **Mod 08 — Vehicle Dynamics Fundamentals** → `LibraryPage.tsx` V1.1 |
| 2619 | `exam-stim-mod09-tire-traction.svg` | Mod 09 — Tire Mechanics & Traction | Stimulus gambar numerik tanpa label jawaban untuk ujian **Mod 09 — Tire Mechanics & Traction** → `LibraryPage.tsx` V1.1 |
| 2620 | `exam-stim-mod10-braking-stability.svg` | Mod 10 — Braking Systems & Stability | Stimulus gambar numerik tanpa label jawaban untuk ujian **Mod 10 — Braking Systems & Stability** → `LibraryPage.tsx` V1.1 |

### 63C. 4 Sertifikat Kelulusan Domain Siap Cetak A4 (`public/assets/education/certificates/...`, `1123×794` SVG)

| # | Nama File Target | Jenis Sertifikat & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 2621 | `cert-a4-powertrain-mastery.svg` | Sertifikat Cetak A4 Lanskap: *Powertrain Engineering Mastery* (ICE, 6MT & Differentials) → `InsightsPage.tsx` & `LibraryPage.tsx` (unduh setelah lulus ujian) |
| 2622 | `cert-a4-architecture-mastery.svg` | Sertifikat Cetak A4 Lanskap: *Vehicle Architecture & Layout Mastery* (7 Topologies & CG) → `InsightsPage.tsx` & `LibraryPage.tsx` (unduh setelah lulus ujian) |
| 2623 | `cert-a4-dynamics-mastery.svg` | Sertifikat Cetak A4 Lanskap: *Vehicle Dynamics & Stability Mastery* (RK4, 2-DOF & Braking) → `InsightsPage.tsx` & `LibraryPage.tsx` (unduh setelah lulus ujian) |
| 2624 | `cert-a4-ev-engineering-mastery.svg` | Sertifikat Cetak A4 Lanskap: *EV Powertrain & Power Electronics Mastery* (400V, SiC, PMSM & Regen) → `InsightsPage.tsx` & `LibraryPage.tsx` (unduh setelah lulus ujian) |

---

## Kategori 64 — 9 Pasang Custom GLSL Shaders Lanjutan (`.vert/.frag`) & 9 Preset Render-Pipeline / Transisi Kamera JSON (18 Aset)

**Status Saat Ini:** Wave 2 Kategori 18 menyediakan 10 pasang shader dasar & 8 preset rig pencahayaan. Kategori 64 menambah **9 pasang shader GLSL rekayasa khusus** (`18` file `.vert/.frag`) untuk visualisasi fisik tingkat lanjut + **9 preset JSON render-pipeline & animasi transisi kamera sinematik**.

### 64A. 9 Pasang Custom GLSL Shaders Lanjutan (`public/assets/shaders-ext/...`, `.vert` + `.frag` = 18 File)

| # | Pasang File Shader Target | Efek Fisika / Visual Real-Time & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 2625 | `shader-tire-contact-pressure.vert` + `.frag` | Pemetaan gradien tekanan normal & zona geser adhesi/slip pada *contact patch* ban 3D → `VehicleAssembly.tsx`, `materials.ts`, & `KineraViewport.tsx` |
| 2626 | `shader-battery-soc-glow.vert` + `.frag` | Shader sel baterai EV 400V: gradien warna SOC (`emerald→amber→rose`) + denyut *voltage sag* → `VehicleAssembly.tsx`, `materials.ts`, & `KineraViewport.tsx` |
| 2627 | `shader-coolant-thermal-flow.vert` + `.frag` | Aliran konveksi cairan pendingin beranimasi biru dingin → oranye panas sepanjang selang/radiator → `VehicleAssembly.tsx`, `materials.ts`, & `KineraViewport.tsx` |
| 2628 | `shader-exhaust-gas-pulse.vert` + `.frag` | Gelombang pulsa gas buang 4-silinder berfase `1-3-4-2` mengalir menyusuri header knalpot → `VehicleAssembly.tsx`, `materials.ts`, & `KineraViewport.tsx` |
| 2629 | `shader-suspension-stress-strain.vert` + `.frag` | Skala warna tegangan Von Mises pada pegas heliks yang berubah seiring kompresi suspensi → `VehicleAssembly.tsx`, `materials.ts`, & `KineraViewport.tsx` |
| 2630 | `shader-driveline-torsion-twist.vert` + `.frag` | Visualisasi puntiran torsi (*torsional twist*) sepanjang poros propeler saat mode `4H/4L` wind-up → `VehicleAssembly.tsx`, `materials.ts`, & `KineraViewport.tsx` |
| 2631 | `shader-aero-pressure-cp.vert` + `.frag` | Pemetaan koefisien tekanan aerodinamika $C_p$ (stagnasi merah di hidung, hisapan biru di atap) → `VehicleAssembly.tsx`, `materials.ts`, & `KineraViewport.tsx` |
| 2632 | `shader-metallic-clearcoat-carpaint.vert` + `.frag` | Shader cat bodi otomotif *micro-flake clearcoat* dengan refleksi Fresnel fisik ganda → `VehicleAssembly.tsx`, `materials.ts`, & `KineraViewport.tsx` |
| 2633 | `shader-depth-edge-contour.vert` + `.frag` | Shader *post-processing* deteksi tepi Sobel untuk menghasilkan garis tinta CAD teknis yang tajam → `VehicleAssembly.tsx`, `materials.ts`, & `KineraViewport.tsx` |

### 64B. 9 Preset Render-Pipeline & Transisi Kamera Sinematik (`public/assets/shaders-ext/pipelines/...`, JSON)

| # | Nama File Target | Peran Konfigurasi & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 2634 | `pipeline-studio-high-tier.json` | Preset post-processing `High Tier`: MSAA 4×, ACES Filmic tone mapping, soft bloom, SSAO ringan → `KineraViewport.tsx` & `CameraRig.tsx` |
| 2635 | `pipeline-tablet-medium-tier.json` | Preset post-processing `Medium Tier`: FXAA, DPR 1.5, LOD1 otomatis, tanpa SSAO berat → `KineraViewport.tsx` & `CameraRig.tsx` |
| 2636 | `pipeline-mobile-low-tier.json` | Preset post-processing `Low Tier`: MatCap mode, DPR 1.0, LOD2 otomatis, 0 post-pass → `KineraViewport.tsx` & `CameraRig.tsx` |
| 2637 | `pipeline-blueprint-cad-ink.json` | Preset *Technical Ink Mode*: shader Sobel contour + LUT Blueprint Cyan + orthographic camera → `KineraViewport.tsx` & `CameraRig.tsx` |
| 2638 | `pipeline-thermal-audit-flir.json` | Preset *Thermal Inspection*: LUT FLIR + brake/exhaust/battery thermal shader overrides → `KineraViewport.tsx` & `CameraRig.tsx` |
| 2639 | `pipeline-print-daylight-white.json` | Preset *Print Screenshot Mode*: latar `#FFFFFF`, HDRI windtunnel, LUT Daylight Print → `KineraViewport.tsx` & `CameraRig.tsx` |
| 2640 | `cam-rail-overview-reveal.json` | Keyframe kurva kamera sinematik 6 detik: orbit isometrik → zoom kap mesin → reveal sasis → `KineraViewport.tsx` & `CameraRig.tsx` |
| 2641 | `cam-rail-powertrain-trace.json` | Keyframe kamera menyusuri rantai energi dari prime mover → transmisi → diferensial → roda → `KineraViewport.tsx` & `CameraRig.tsx` |
| 2642 | `cam-rail-underbody-sweep.json` | Keyframe kamera menyapu kolong bawah dari subframe depan → baterai/driveshaft → gardan belakang → `KineraViewport.tsx` & `CameraRig.tsx` |

---

## Kategori 65 — 18 Design-System Tokens, Master Asset/LOD Registries & Bundel Lokalisasi `EN`/`ID` JSON (18 Aset)

**Status Saat Ini:** Seluruh 2.700+ aset siap pakai ini akan sangat mudah dipasang ke kode nantinya bila tersedia **18 berkas token & registri JSON terindeks** (`public/assets/tokens/...`) yang memetakan tema warna, skala tipografi, daftar lengkap LOD, 138 sub-parts, 42 material PBR, 19 shader, katalog audio, dan kamus antarmuka bilingual `EN`/`ID`.

| # | Nama File Target (`public/assets/tokens/...`) | Isi Token / Registri JSON & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 2643 | `tokens-colors-dark.json` | Palet token warna resmi *Dark Automotive Lab* (`DESIGN_SYSTEM.md`: canvas, surface, cyan/amber/emerald/rose) → `useKineraStore.ts`, `AppShell.tsx`, `KineraViewport.tsx`, & `vite.config.ts` |
| 2644 | `tokens-colors-light-print.json` | Palet token warna tema terang / cetak kertas kontras WCAG AAA (`≥ 7:1`) → `useKineraStore.ts`, `AppShell.tsx`, `KineraViewport.tsx`, & `vite.config.ts` |
| 2645 | `tokens-colors-okabe-a11y.json` | Palet token warna ramah buta warna Okabe-Ito 8-kanal untuk grafik & badge domain → `useKineraStore.ts`, `AppShell.tsx`, `KineraViewport.tsx`, & `vite.config.ts` |
| 2646 | `tokens-typography-scale.json` | Skala tipografi Inter + JetBrains Mono (ukuran, line-height, tracking, tabular-nums) → `useKineraStore.ts`, `AppShell.tsx`, `KineraViewport.tsx`, & `vite.config.ts` |
| 2647 | `tokens-spacing-layout.json` | Grid spasi 4px, radius border, breakpoints responsif (`390/1024/1280/1440/1920`), & z-index → `useKineraStore.ts`, `AppShell.tsx`, `KineraViewport.tsx`, & `vite.config.ts` |
| 2648 | `tokens-motion-easings.json` | Kurva easing animasi UI & 3D kamera (`cubic-bezier`, durasi, & aturan `prefers-reduced-motion`) → `useKineraStore.ts`, `AppShell.tsx`, `KineraViewport.tsx`, & `vite.config.ts` |
| 2649 | `registry-lod-map.json` | Indeks JSON lengkap memetakan seluruh 126 model `LOD0` ke jalur `LOD1` & `LOD2` serta rasio poligonnya → `useKineraStore.ts`, `AppShell.tsx`, `KineraViewport.tsx`, & `vite.config.ts` |
| 2650 | `registry-subparts-138.json` | Indeks terpadu seluruh 138 `internalAnatomy.parts` (Wave 2 `45` + Wave 3 `104` micro-GLBs) → `useKineraStore.ts`, `AppShell.tsx`, `KineraViewport.tsx`, & `vite.config.ts` |
| 2651 | `registry-pbr-materials-42.json` | Katalog JSON seluruh 42 paket material PBR (`22` W1 + `8` W3 + `12` W4) dengan path albedo/normal/orm → `useKineraStore.ts`, `AppShell.tsx`, `KineraViewport.tsx`, & `vite.config.ts` |
| 2652 | `registry-shaders-19.json` | Katalog JSON seluruh 19 pasang shader GLSL (`10` W2 + `9` W5) lengkap daftar uniform & tipe data → `useKineraStore.ts`, `AppShell.tsx`, `KineraViewport.tsx`, & `vite.config.ts` |
| 2653 | `registry-audio-catalog.json` | Katalog JSON seluruh file audio OGG/WAV/MP3 (100% paritas Safari/iOS) + metadata RT60 & pemicu → `useKineraStore.ts`, `AppShell.tsx`, `KineraViewport.tsx`, & `vite.config.ts` |
| 2654 | `registry-camera-presets-7.json` | Indeks JSON 7 preset kamera (`CameraRig.tsx`) + jalur 42 render fallback WebP + posisi/target SI → `useKineraStore.ts`, `AppShell.tsx`, `KineraViewport.tsx`, & `vite.config.ts` |
| 2655 | `i18n-id-glossary-37.json` | Terjemahan Bahasa Indonesia baku teknik seluruh 37 `glossaryTerms` dari `library.ts` → `useKineraStore.ts`, `AppShell.tsx`, `KineraViewport.tsx`, & `vite.config.ts` |
| 2656 | `i18n-id-ui-strings.json` | Kamus string UI Bahasa Indonesia untuk navigasi, kontrol viewport, simulator, & pesan `WARN_*` → `useKineraStore.ts`, `AppShell.tsx`, `KineraViewport.tsx`, & `vite.config.ts` |
| 2657 | `i18n-en-ui-strings.json` | Kamus string UI Bahasa Inggris kanonik sebagai baseline kunci lokalisasi → `useKineraStore.ts`, `AppShell.tsx`, `KineraViewport.tsx`, & `vite.config.ts` |
| 2658 | `curriculum-learning-tracks.json` | Konfigurasi JSON 4 persona (`Alya/Rafi/Dr.Hendra/Dito`) & 3 jalur belajar (`J1–J3`) + estimasi waktu → `useKineraStore.ts`, `AppShell.tsx`, `KineraViewport.tsx`, & `vite.config.ts` |
| 2659 | `asset-master-manifest-v5.json` | Ringkasan manifest induk seluruh 5 gelombang aset (68 kategori, 2.722 item, strategi lazy-load) → `useKineraStore.ts`, `AppShell.tsx`, `KineraViewport.tsx`, & `vite.config.ts` |
| 2660 | `pwa-precache-tiers.json` | Klasifikasi strategi Workbox PWA: Tier-0 Critical Precache vs Tier-1 Lazy On-Demand vs Tier-2 Optional Print/V2 → `useKineraStore.ts`, `AppShell.tsx`, `KineraViewport.tsx`, & `vite.config.ts` |

---

## Kategori 66 — 12 Mirror MP3 Safari/iOS Audio Wave 4 (Paritas 100%) & 10 Isyarat Earcon Aksesibilitas WCAG 2.1 AA (22 Aset)

**Status Saat Ini:** 12 file audio `.ogg` baru dari Wave 4 (`10` `foley-ext/` + `2` `ambience/`) belum memiliki mirror `.mp3` Safari/iOS. Selain itu, `NON_FUNCTIONAL_REQUIREMENTS.md` (`KIN-NFR-014`) membuka peluang dukungan isyarat audio aksesibilitas (*earcons*, tetap *muted by default*) bagi pengguna pembaca layar & navigasi keyboard penuh.

### 66A. 12 Universal Safari/iOS MP3 Mirrors untuk Audio Wave 4 (`public/assets/audio/fallback-mp3/{foley-ext,ambience}/...`, 128 kbps MP3)

| # | Nama File Target | Sumber Opus Wave 4 | Peran Kompatibilitas |
| :-: | :--- | :--- | :--- |
| 2661 | `foley-ext/foley-air-spring-release.mp3` | `audio/foley-ext/foley-air-spring-release.ogg` | Mirror Safari/iOS — paritas MP3 100% seluruh gelombang |
| 2662 | `foley-ext/foley-caliper-piston-clamp.mp3` | `audio/foley-ext/foley-caliper-piston-clamp.ogg` | Mirror Safari/iOS — paritas MP3 100% seluruh gelombang |
| 2663 | `foley-ext/foley-clutch-pedal-spring.mp3` | `audio/foley-ext/foley-clutch-pedal-spring.ogg` | Mirror Safari/iOS — paritas MP3 100% seluruh gelombang |
| 2664 | `foley-ext/foley-differential-spider-turn.mp3` | `audio/foley-ext/foley-differential-spider-turn.ogg` | Mirror Safari/iOS — paritas MP3 100% seluruh gelombang |
| 2665 | `foley-ext/foley-gear-mesh-whir.mp3` | `audio/foley-ext/foley-gear-mesh-whir.ogg` | Mirror Safari/iOS — paritas MP3 100% seluruh gelombang |
| 2666 | `foley-ext/foley-hv-contactor-clunk.mp3` | `audio/foley-ext/foley-hv-contactor-clunk.ogg` | Mirror Safari/iOS — paritas MP3 100% seluruh gelombang |
| 2667 | `foley-ext/foley-piston-ring-slide.mp3` | `audio/foley-ext/foley-piston-ring-slide.ogg` | Mirror Safari/iOS — paritas MP3 100% seluruh gelombang |
| 2668 | `foley-ext/foley-suspension-spring-creak.mp3` | `audio/foley-ext/foley-suspension-spring-creak.ogg` | Mirror Safari/iOS — paritas MP3 100% seluruh gelombang |
| 2669 | `foley-ext/foley-tire-rubber-scrub.mp3` | `audio/foley-ext/foley-tire-rubber-scrub.ogg` | Mirror Safari/iOS — paritas MP3 100% seluruh gelombang |
| 2670 | `foley-ext/foley-turbo-spool-whistle.mp3` | `audio/foley-ext/foley-turbo-spool-whistle.ogg` | Mirror Safari/iOS — paritas MP3 100% seluruh gelombang |
| 2671 | `ambience/ambience-dyno-control-room.mp3` | `audio/ambience/ambience-dyno-control-room.ogg` | Mirror Safari/iOS untuk suasana ruang lab opsional |
| 2672 | `ambience/ambience-engineering-lab-roomtone.mp3` | `audio/ambience/ambience-engineering-lab-roomtone.ogg` | Mirror Safari/iOS untuk suasana ruang lab opsional |

### 66B. 10 Isyarat Earcon Aksesibilitas WCAG 2.1 AA (`public/assets/audio/a11y-cues/...`, `.ogg` Opus 48 kHz)

| # | Nama File Target | Pemicu Aksesibilitas & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 2673 | `a11y-focus-3d-viewport.ogg` | Nada lembut naik (C5→E5) saat fokus keyboard memasuki kanvas 3D `KineraViewport.tsx` → `AppShell.tsx`, `KineraViewport.tsx`, & `EngineeringChart.tsx` |
| 2674 | `a11y-component-picked.ogg` | Konfirmasi dua-nada bersih saat komponen 3D dipilih lewat keyboard/raycast → `AppShell.tsx`, `KineraViewport.tsx`, & `EngineeringChart.tsx` |
| 2675 | `a11y-warn-tier1-info.ogg` | Isyarat info halus non-mengganggu untuk batas operasi ringan (mis. `WARN_LINEAR_MODEL_LIMIT`) → `AppShell.tsx`, `KineraViewport.tsx`, & `EngineeringChart.tsx` |
| 2676 | `a11y-warn-tier2-caution.ogg` | Isyarat peringatan sedang (amber) untuk saturasi ban / sag baterai → `AppShell.tsx`, `KineraViewport.tsx`, & `EngineeringChart.tsx` |
| 2677 | `a11y-warn-tier3-critical.ogg` | Isyarat bahaya jelas (dua ketuk pendek) untuk `WARN_4WD_WINDUP_RISK` / `WARN_WHEEL_LIFT` → `AppShell.tsx`, `KineraViewport.tsx`, & `EngineeringChart.tsx` |
| 2678 | `a11y-sim-converged-ok.ogg` | Akord harmonis tenang menandakan solver RK4 WASM selesai menghitung dengan sukses → `AppShell.tsx`, `KineraViewport.tsx`, & `EngineeringChart.tsx` |
| 2679 | `a11y-chart-sonify-rise.ogg` | Sapuan nada *sonification* naik lembut untuk tren kurva meningkat di `EngineeringChart.tsx` → `AppShell.tsx`, `KineraViewport.tsx`, & `EngineeringChart.tsx` |
| 2680 | `a11y-chart-sonify-peak.ogg` | Nada penanda titik maksimum/puncak (*peak torque / peak power*) pada pembacaan grafik audio → `AppShell.tsx`, `KineraViewport.tsx`, & `EngineeringChart.tsx` |
| 2681 | `a11y-section-plane-lock.ogg` | Klik presisi mengonfirmasi bidang potong *Section Cut* terkunci pada sumbu X/Y/Z → `AppShell.tsx`, `KineraViewport.tsx`, & `EngineeringChart.tsx` |
| 2682 | `a11y-unit-mode-toggle.ogg` | Isyarat sakelar pendek pembeda pergantian mode `SI Strict` ↔ `km/h · kW` → `AppShell.tsx`, `KineraViewport.tsx`, & `EngineeringChart.tsx` |

---

## Kategori 67 — 8 Target Kalibrasi Studio 3D, 6 Skybox Panorama LDR Fallback (`2048×1024`) & 6 Sprite VFX (20 Aset)

**Status Saat Ini:** Beberapa perangkat mobile/browser lama tidak mendukung tekstur WebGL `HALF_FLOAT`/`FLOAT` untuk `.hdr` Radiance sehingga membutuhkan **skybox panorama LDR (`2048×1024` WebP)** sebagai fallback instan. Ditambah **8 target kalibrasi studio/PBR/UV** untuk QA visual 3D (`3D_AND_INTERACTION_TEST_PLAN.md`) dan **6 sprite VFX alpha** untuk efek mikro partikel.

### 67A. 8 Target Kalibrasi Studio 3D & QA Visual (`public/assets/textures/calibration/...`, `1024×1024` PNG)

| # | Nama File Target | Fungsi Kalibrasi QA & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 2683 | `cal-macbeth-24-colorchecker.png` | Bagan referensi 24-petak warna Macbeth standar untuk verifikasi akurasi LUT & tone mapping → Mode QA `KineraViewport.tsx` & `3D_AND_INTERACTION_TEST_PLAN.md` |
| 2684 | `cal-pbr-roughness-metallic-ramp.png` | Matriks kalibrasi 11×2 bola/petak *Roughness (0.0–1.0) × Metallic (0/1)* untuk audit shader PBR → Mode QA `KineraViewport.tsx` & `3D_AND_INTERACTION_TEST_PLAN.md` |
| 2685 | `cal-iso12233-sharpness-chart.png` | Target ketajaman garis konvergen ala ISO 12233 untuk uji anti-aliasing MSAA/FXAA viewport → Mode QA `KineraViewport.tsx` & `3D_AND_INTERACTION_TEST_PLAN.md` |
| 2686 | `cal-normal-map-tangent-grid.png` | Grid hemisfer normal-map referensi untuk validasi orientasi sumbu tangent +X/+Y/+Z → Mode QA `KineraViewport.tsx` & `3D_AND_INTERACTION_TEST_PLAN.md` |
| 2687 | `cal-uv-checker-4color-numbered.png` | Papan catur UV 4-warna bernomor `A1–H8` untuk mendeteksi distorsi/peregangan UV pada mesh GLB → Mode QA `KineraViewport.tsx` & `3D_AND_INTERACTION_TEST_PLAN.md` |
| 2688 | `cal-metric-1m-scale-reference.png` | Pelat skala metrik `1.00 m` bergradasi `10 cm` & `1 cm` untuk validasi dimensi SI 1 unit = 1 m → Mode QA `KineraViewport.tsx` & `3D_AND_INTERACTION_TEST_PLAN.md` |
| 2689 | `cal-srgb-gamma22-step-wedge.png` | Tangga abu-abu 16-tingkat sRGB / Linear untuk verifikasi kalibrasi layar & proyektor → Mode QA `KineraViewport.tsx` & `3D_AND_INTERACTION_TEST_PLAN.md` |
| 2690 | `cal-viewport-16x9-safe-guides.png` | Overlay bingkai *Title Safe (90%)* & *Action Safe (95%)* untuk tangkapan layar & presentasi → Mode QA `KineraViewport.tsx` & `3D_AND_INTERACTION_TEST_PLAN.md` |

### 67B. 6 Skybox Panorama LDR Fallback (`public/assets/textures/skyboxes/...`, `2048×1024` WebP)

| # | Nama File Target | Lingkungan & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 2691 | `skybox-ldr-engineering-lab-dark.webp` | Panorama ekuirektangular LDR fallback *Dark Automotive Lab* dengan softbox linear cyan → `KineraViewport.tsx` (fallback LDR saat WebGL float HDR tak tersedia) |
| 2692 | `skybox-ldr-windtunnel-daylight.webp` | Panorama LDR *Wind Tunnel Daylight 6000K* untuk perangkat tanpa dukungan float `.hdr` → `KineraViewport.tsx` (fallback LDR saat WebGL float HDR tak tersedia) |
| 2693 | `skybox-ldr-ev-night-showcase.webp` | Panorama LDR *EV Night Showcase* gelap kontras tinggi dengan rim biru-emerald → `KineraViewport.tsx` (fallback LDR saat WebGL float HDR tak tersedia) |
| 2694 | `skybox-ldr-blueprint-neutral.webp` | Panorama LDR *Blueprint Neutral* pencahayaan rata tanpa bayangan keras → `KineraViewport.tsx` (fallback LDR saat WebGL float HDR tak tersedia) |
| 2695 | `skybox-ldr-proving-ground-asphalt.webp` | Panorama LDR *Open Asphalt Proving Ground* langit cerah untuk simulasi dinamika jalan → `KineraViewport.tsx` (fallback LDR saat WebGL float HDR tak tersedia) |
| 2696 | `skybox-ldr-alpine-winter-test.webp` | Panorama LDR *Alpine Winter Snow/Ice Track* langit mendung terang untuk uji $\mu=0.15/0.30$ → `KineraViewport.tsx` (fallback LDR saat WebGL float HDR tak tersedia) |

### 67C. 6 Procedural VFX Alpha Sprite Sheets (`public/assets/textures/vfx-sprites/...`, `512×512` PNG Alpha)

| # | Nama File Target | Peran Efek Partikel & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 2697 | `vfx-spark-arc-4frame.png` | Sprite sheet 2×2 kilatan busur busi silinder ICE dengan transparansi alpha aditif → `VehicleAssembly.tsx` & `PowerFlowOverlay.tsx` |
| 2698 | `vfx-exhaust-heat-shimmer.png` | Tekstur distorsi riak panas knalpot tileable untuk saluran pembuangan belakang → `VehicleAssembly.tsx` & `PowerFlowOverlay.tsx` |
| 2699 | `vfx-wet-tire-spray-mist.png` | Partikel kabut semprotan air ban lembut saat simulasi permukaan `Wet Asphalt (μ=0.55)` → `VehicleAssembly.tsx` & `PowerFlowOverlay.tsx` |
| 2700 | `vfx-snow-powder-puff.png` | Partikel debu kristal salju lembut untuk animasi traksi `Packed Snow (μ=0.30)` → `VehicleAssembly.tsx` & `PowerFlowOverlay.tsx` |
| 2701 | `vfx-brake-disc-glow-flare.png` | Pendaran radial lembut oranye-merah untuk cakram rem bersuhu tinggi (>500 °C) → `VehicleAssembly.tsx` & `PowerFlowOverlay.tsx` |
| 2702 | `vfx-electric-arc-discharge.png` | Sprite kilatan energi cyan-biru untuk visualisasi pensaklaran inverter & motor EV → `VehicleAssembly.tsx` & `PowerFlowOverlay.tsx` |

---

## Kategori 68 — 8 Storyboard Video Demo (`1920×1080`), 6 Pelat Gambar Jurnal IEEE/SAE & 6 Media Promosi/Workshop (20 Aset)

**Status Saat Ini:** Untuk peluncuran publik, presentasi konferensi pendidikan teknik, makalah akademis bergaya IEEE/SAE, dan promosi workshop kampus, Kategori 68 menyediakan **20 aset visual komunikasi kelas publikasi**.

### 68A. 8 Launch Demo Video Storyboard Frames (`public/assets/marketing/promo-kit/...`, `1920×1080` SVG)

| # | Nama File Target | Adegan Storyboard Demo & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 2703 | `story-01-hero-cutaway-reveal.svg` | Scene 01 (0:00–0:08): Reveal sinematik bodi eksterior → sasis 3D cutaway & slogan KINERA → Produksi video demo rilis & presentasi produk |
| 2704 | `story-02-7config-architecture-switch.svg` | Scene 02 (0:08–0:16): Transisi cepat 7 konfigurasi ICE-FWD/RWD/AWD/4WD & EV-FWD/RWD/DUAL-AWD → Produksi video demo rilis & presentasi produk |
| 2705 | `story-03-76part-deep-explode.svg` | Scene 03 (0:16–0:26): Deep Explode 76 komponen & 138 sub-parts + raycast inspector 4-tab → Produksi video demo rilis & presentasi produk |
| 2706 | `story-04-live-powertrain-journey.svg` | Scene 04 (0:26–0:36): Animasi aliran energi tersinkronisasi ICE 4-stroke & EV dual-motor regen → Produksi video demo rilis & presentasi produk |
| 2707 | `story-05-split-mu-4wd-simulator.svg` | Scene 05 (0:36–0:46): Demo langsung Rust/WASM RK4: split-μ Open vs LSD vs Locked & 4WD 4L → Produksi video demo rilis & presentasi produk |
| 2708 | `story-06-2dof-friction-circle-abs.svg` | Scene 06 (0:46–0:56): Demo dinamika 2-DOF understeer, lingkaran friksi 4-roda, & rem basah ABS → Produksi video demo rilis & presentasi produk |
| 2709 | `story-07-offline-campus-projector.svg` | Scene 07 (0:56–1:04): Mode proyektor ruang kuliah 100% offline, slide 16:9, & 12 praktikum A4 → Produksi video demo rilis & presentasi produk |
| 2710 | `story-08-open-engineering-cta.svg` | Scene 08 (1:04–1:12): Penutup *Explore the Mechanics. Understand the Motion.* & ringkasan metrik → Produksi video demo rilis & presentasi produk |

### 68B. 6 Pelat Gambar Publikasi Jurnal / Konferensi IEEE & SAE (`public/assets/marketing/promo-kit/...`, `1200×750` Light Publication SVG)

| # | Nama File Target | Gambar Makalah Akademis & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 2711 | `paper-fig1-system-architecture.svg` | Fig. 1 (IEEE/SAE Style): Arsitektur Client-Side React/R3F + Web Worker + Rust/WASM RK4 Offline PWA → Makalah konferensi pendidikan teknik / dokumentasi teknis |
| 2712 | `paper-fig2-matched-baseline-7cfg.svg` | Fig. 2 (IEEE/SAE Style): Grafik komparatif 0–100 km/h & gaya traktif 7 konfigurasi pada *Matched Baseline* → Makalah konferensi pendidikan teknik / dokumentasi teknis |
| 2713 | `paper-fig3-rk4-validation-residuals.svg` | Fig. 3 (IEEE/SAE Style): Plot galat relatif (`< 10⁻⁴`) 24 benchmark validasi analitis `kinera-core` → Makalah konferensi pendidikan teknik / dokumentasi teknis |
| 2714 | `paper-fig4-2dof-understeer-sensitivity.svg` | Fig. 4 (IEEE/SAE Style): Kurva sensitivitas gradien understeer $K_{us}$ terhadap posisi CG `a/L` → Makalah konferensi pendidikan teknik / dokumentasi teknis |
| 2715 | `paper-fig5-split-mu-diff-efficiency.svg` | Fig. 5 (IEEE/SAE Style): Perbandingan efisiensi penyaluran traksi Open vs LSD vs Locked pada split-μ → Makalah konferensi pendidikan teknik / dokumentasi teknis |
| 2716 | `paper-fig6-offline-pwa-latency.svg` | Fig. 6 (IEEE/SAE Style): Profil waktu frame 60 fps (`16.6 ms`) & latensi eksekusi WASM Worker across LOD0/1/2 → Makalah konferensi pendidikan teknik / dokumentasi teknis |

### 68C. 6 Kartu Media Sosial, Komunitas & Workshop Kampus (`public/assets/marketing/promo-kit/...`, SVG)

| # | Nama File Target | Resolusi | Kegunaan & Lokasi Pemasangan |
| :-: | :--- | :---: | :--- |
| 2717 | `social-linkedin-engineering-post.svg` | `1200×630` SVG | Kartu postingan LinkedIn menyorot Rust/WASM RK4 + 76 komponen 3D + strict SI → Promosi rilis, GitHub, & materi sosialisasi kampus |
| 2718 | `social-twitter-thread-header.svg` | `1200×630` SVG | Banner pembuka utas teknis X/Twitter menampilkan cutaway 7 konfigurasi KINERA → Promosi rilis, GitHub, & materi sosialisasi kampus |
| 2719 | `social-youtube-demo-thumbnail.svg` | `1280×720` SVG | Thumbnail video YouTube *Interactive 3D Automotive Powertrain & Dynamics Lab* → Promosi rilis, GitHub, & materi sosialisasi kampus |
| 2720 | `social-github-community-card.svg` | `1200×630` SVG | Kartu komunitas open-source GitHub kontributor, lisensi, & peta kurikulum → Promosi rilis, GitHub, & materi sosialisasi kampus |
| 2721 | `social-university-syllabus-flyer.svg` | `1080×1080` SVG | Poster persegi brosur adopsi silabus mata kuliah Dinamika Kendaraan universitas → Promosi rilis, GitHub, & materi sosialisasi kampus |
| 2722 | `social-engineering-workshop-banner.svg` | `1200×630` SVG | Banner acara seminar / praktikum laboratorium otomotif berbasis KINERA Offline → Promosi rilis, GitHub, & materi sosialisasi kampus |

---

## 14. Matriks Pemasangan Wave 5 Berdasarkan File Kode (File-by-File Placement Map)

| File Kode / Dokumen Target | Nomor Aset Wave 5 | Peran Aset Saat Pemasangan Nanti |
| :--- | :--- | :--- |
| `apps/web/src/scene3d/VehicleAssembly.tsx` & `materials.ts` | `#2157–#2362`, `#2625–#2633`, `#2649`, `#2651–#2652`, `#2697–#2702` | 152 LOD1/LOD2 komponen + 54 LOD1 stage/props, 9 shader GLSL fisika lanjutan, registri LOD/PBR, & 6 sprite VFX |
| `apps/web/src/scene3d/KineraViewport.tsx` & `CameraRig.tsx` | `#2309–#2324`, `#2339–#2362`, `#2634–#2642`, `#2654`, `#2673`, `#2683–#2696` | 9 preset render-pipeline/kamera, 8 target kalibrasi QA, 6 skybox LDR fallback, & earcon fokus 3D |
| `apps/web/src/features/anatomy/VehicleAnatomyPage.tsx` & `ComponentInspectorPanel.tsx` | `#2157–#2308`, `#2363–#2438`, `#2650`, `#2674`, `#2681` | 76 render 3D studio WebP untuk pohon komponen/fallback, LOD1/2 isolasi, & earcon seleksi/section-cut |
| `apps/web/src/shared/EquationDrawer.tsx` | `#2439–#2496` | 29 kartu pembuktian dimensi SI & 29 kartu manipulasi aljabar balik untuk seluruh 29 persamaan kanonik |
| `apps/web/src/features/insights/InsightsPage.tsx` | `#2497–#2570`, `#2621–#2624` | 37 peta prasyarat/capaian belajar, 37 kartu tantangan simulator `simLink`, & 4 sertifikat domain A4 |
| `apps/web/src/features/library/LibraryPage.tsx` | `#2571–#2624`, `#2655`, `#2658` | 30 diagram tema terang (`@media print`), 10 bank soal ujian modul (100 soal) + 10 stimulus, & kamus glosarium ID |
| `apps/web/src/shared/EngineeringChart.tsx` | `#2645`, `#2679–#2680` | Token warna Okabe-Ito JSON & earcon *sonification* kurva/titik puncak grafik |
| `apps/web/src/app/AppShell.tsx` & `useKineraStore.ts` | `#2643–#2648`, `#2653`, `#2656–#2660`, `#2661–#2682` | 6 token desain JSON, kamus UI `EN`/`ID`, manifest induk & precache PWA, 12 mirror MP3 Wave 4, & 10 earcon A11y |
| `README.md`, `docs/10..12/*.md` & Publikasi | `#2683–#2690`, `#2703–#2722` | Target kalibrasi test plan 3D, 8 storyboard demo video, 6 gambar makalah IEEE/SAE, & 6 kartu media/workshop |

---

## 15. Prioritas Produksi Wave 5 & Checklist Validasi

### 15.1 Gelombang Prioritas Eksekusi Wave 5

| Gelombang | Kategori | Jumlah Aset | Dampak Utama pada Produk KINERA |
| :---: | :--- | :---: | :--- |
| **W5-P0** | Kat 57 (`152` Comp LOD1/2), Kat 58 (`54` Stage/Props LOD1), Kat 59 (`76` 3D Studio Renders) | **282** | Menuntaskan 100% LOD mobile/tablet untuk seluruh scene 3D & pratinjau 3D WebP seluruh 76 komponen |
| **W5-P1** | Kat 60 (`58` Dimensi & Aljabar Persamaan), Kat 61 (`74` Prasyarat & Tantangan Insights), Kat 65 (`18` Tokens & Registries) | **150** | Memperdalam pedagogi `EquationDrawer` & `InsightsPage` + otomatisasi manifest wiring kode |
| **W5-P2** | Kat 62 (`30` Print-Light AAA), Kat 64 (`18` Shaders & Pipelines), Kat 67 (`20` Calibration/Skyboxes/VFX) | **68** | Kesiapan cetak kertas hemat tinta, fallback WebGL non-HDR, & shader fisika kelas studio |
| **W5-P3** | Kat 63 (`24` Module Exams & Certificates), Kat 66 (`22` MP3 Parity & A11y Earcons), Kat 68 (`20` Storyboards/Papers/Social) | **66** | Evaluasi 100 soal modul + sertifikat, paritas MP3 100% + WCAG audio, & paket publikasi akademis |

### 15.2 Checklist Validasi Produksi Wave 5 (Bila Diproduksi)

1. **Zero Collision & Additive-Only:** 0 file dari Wave 1–4 (`2.265` file) tertimpa; seluruh **`566` item (`575` file produksi)** Wave 5 berada di folder/nama uniknya masing-masing.
2. **Zero Source Code Edits:** Tidak ada perubahan apa pun pada `apps/web/src/`, `crates/`, `index.html`, maupun `vite.config.ts`.
3. **Validasi 3D GLB (`206` file baru: `152` Comp LOD1/2 + `54` Scene LOD1):** Lolos `GLTFLoader` Three.js tanpa error + cek ketat `LOD2 < LOD1 < LOD0` untuk seluruh 76 komponen & `LOD1 < LOD0` untuk 54 scene prop.
4. **Validasi SVG & CSP Strict (`196` file SVG):** Lolos `xml.etree.ElementTree`, bebas `<script>`, bebas inline handler, bebas URL eksternal.
5. **Validasi WebP/PNG & Shaders (`82` WebP + `14` PNG + `18` GLSL):** Seluruh gambar lulus Pillow `.verify()` dan seluruh shader GLSL memiliki fungsi `void main()` & header presisi valid.
6. **Validasi JSON & Audio (`37` JSON + `10` `.ogg` + `12` `.mp3`):** Seluruh JSON lulus `json.load()` dan seluruh audio lulus `ffprobe` dengan durasi non-zero.

---

*Dokumen Wave 5 ini melengkapi ekosistem katalog aset KINERA menjadi **2.722 aset unik** (`#1`–`#513` Wave 1 + `#514`–`#1028` Wave 2 + `#1029`–`#1597` Wave 3 + `#1598`–`#2156` Wave 4 + `#2157`–`#2722` Wave 5) di **68 kategori** (`2.840` file produksi total). Seluruhnya dirancang siap diproduksi terpisah tanpa menyentuh kode aplikasi.*
