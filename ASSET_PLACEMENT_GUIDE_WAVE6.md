# KINERA — Panduan Inventaris & Pemasangan Aset Gelombang 6 (Wave 6 — Deep Completeness & QA Verification Pack)

> **Status Dokumen:** Audit Analisis Lapisan 6 (`#2723`–`#3619`) — **Hanya Daftar & Petunjuk Pemasangan (Belum Diproduksi / Belum Dipasang ke Kode).**
> **Cakupan Kumulatif 6 Gelombang:**
> - **Wave 1** ([`ASSET_PLACEMENT_GUIDE.md`](ASSET_PLACEMENT_GUIDE.md)): `#1`–`#513` (`513` item / `572` file, Kat 1–14) — *100% Selesai & Tervalidasi*
> - **Wave 2** ([`ASSET_PLACEMENT_GUIDE_WAVE2.md`](ASSET_PLACEMENT_GUIDE_WAVE2.md)): `#514`–`#1028` (`515` item / `525` file, Kat 15–28) — *100% Selesai & Tervalidasi*
> - **Wave 3** ([`ASSET_PLACEMENT_GUIDE_WAVE3.md`](ASSET_PLACEMENT_GUIDE_WAVE3.md)): `#1029`–`#1597` (`569` item / `585` file, Kat 29–42) — *100% Selesai & Tervalidasi*
> - **Wave 4** ([`ASSET_PLACEMENT_GUIDE_WAVE4.md`](ASSET_PLACEMENT_GUIDE_WAVE4.md)): `#1598`–`#2156` (`559` item / `583` file, Kat 43–56) — *100% Selesai & Tervalidasi*
> - **Wave 5** ([`ASSET_PLACEMENT_GUIDE_WAVE5.md`](ASSET_PLACEMENT_GUIDE_WAVE5.md)): `#2157`–`#2722` (`566` item / `575` file, Kat 57–68) — *100% Selesai & Tervalidasi*
> - **Wave 6 (Dokumen Ini):** **`#2723`–`#3619` (`897` item katalog baru / `921` file produksi baru across Kategori 69–82 — 0 duplikat dengan Wave 1–5!)**
> - **Grand Total Proyeksi 6 Gelombang:** **`3.619` item katalog (`82` kategori) / `3.761` file produksi di `apps/web/public/`**.

---

## Daftar Isi
1. [Hasil Analisis Ulang Mendalam (Audit Celah Lapisan 6)](#1-hasil-analisis-ulang-mendalam-audit-celah-lapisan-6)
2. [Struktur Folder Target Tambahan Wave 6](#2-struktur-folder-target-tambahan-wave-6)
3. [Kategori 69 — Paket 3D `LOD1` untuk 149 Sub-Parts, 24 Detail-Kit & 15 Roadmap Models (188 Aset)](#kategori-69--paket-3d-lod1-untuk-149-sub-parts-24-detail-kit--15-roadmap-models-188-aset)
4. [Kategori 70 — 202 Render Studio 3D Shaded Pre-Rendered dari Mesh `.glb` Aktual: Sub-Parts (149), Cutaways (14), Detail-Kit (24) & Roadmap (15) (202 Aset)](#kategori-70--202-render-studio-3d-shaded-pre-rendered-dari-mesh-glb-aktual-sub-parts-149-cutaways-14-detail-kit-24--roadmap-15-202-aset)
5. [Kategori 71 — 76 Kartu Matriks Kehadiran 7-Konfigurasi & Antarmuka Port I/O Komponen (`component-ports/`) (76 Aset)](#kategori-71--76-kartu-matriks-kehadiran-7-konfigurasi--antarmuka-port-io-komponen-component-ports-76-aset)
6. [Kategori 72 — 76 Kartu Diagnosa Mode Kegagalan & Batas Stres Komponen (`component-fmea/`) (76 Aset)](#kategori-72--76-kartu-diagnosa-mode-kegagalan--batas-stres-komponen-component-fmea-76-aset)
7. [Kategori 73 — 21 Kartu Head-to-Head Seluruh Pasangan Konfigurasi `C(7,2)` & 7 Lembar Kurva Performa Tractive-Effort/Gradeability (28 Aset)](#kategori-73--21-kartu-head-to-head-seluruh-pasangan-konfigurasi-c72--7-lembar-kurva-performa-tractive-effortgradeability-28-aset)
8. [Kategori 74 — 37 Mini-Grafik Sensitivitas Parameter (`ParamHelp.tsx`) & 6 Kartu Arsitektur Solver Numerik Tab Simulator (43 Aset)](#kategori-74--37-mini-grafik-sensitivitas-parameter-paramhelptsx--6-kartu-arsitektur-solver-numerik-tab-simulator-43-aset)
9. [Kategori 75 — 40 Visual Kelengkapan 100% Modul Technical Library (`library.ts`) & 8 Peta Cakupan Referensi Kanonik (`references.ts`) (48 Aset)](#kategori-75--40-visual-kelengkapan-100-modul-technical-library-libraryts--8-peta-cakupan-referensi-kanonik-referencests-48-aset)
10. [Kategori 76 — 43 Kartu Bukti Validasi Resmi Rust/WASM (`validation_suite.rs`) & 24 Playbook Pemulihan Kode `WARN_*`/`ERR_*` (67 Aset)](#kategori-76--43-kartu-bukti-validasi-resmi-rustwasm-validation_suiters--24-playbook-pemulihan-kode-warn_err_-67-aset)
11. [Kategori 77 — Ekspansi Lokalisasi Kampus Indonesia (`i18n/id/`): 37 Kartu Wawasan Teknik & 10 Lembar Kerja Praktikum A4 (47 Aset)](#kategori-77--ekspansi-lokalisasi-kampus-indonesia-i18nid-37-kartu-wawasan-teknik--10-lembar-kerja-praktikum-a4-47-aset)
12. [Kategori 78 — 12 Paket Material PBR Otomotif Lanjutan (36 Peta WebP) & 12 Decal/Stensil Teknis Komponen 3D (24 Aset / 48 File)](#kategori-78--12-paket-material-pbr-otomotif-lanjutan-36-peta-webp--12-decalstensil-teknis-komponen-3d-24-aset--48-file)
13. [Kategori 79 — 12 Klip Animasi Kinematika Mekanisme JSON & 20 Dataset Validasi Numerik / Fixture Schema CSV & JSON (32 Aset)](#kategori-79--12-klip-animasi-kinematika-mekanisme-json--20-dataset-validasi-numerik--fixture-schema-csv--json-32-aset)
14. [Kategori 80 — 22 Ekspansi Audio & Paritas 100% Safari/iOS Wave 5–6: 10 Mirror MP3 A11y + 6 Loop Simulasi Kontinu + 6 Mirror MP3 (22 Aset)](#kategori-80--22-ekspansi-audio--paritas-100-safariios-wave-56-10-mirror-mp3-a11y--6-loop-simulasi-kontinu--6-mirror-mp3-22-aset)
15. [Kategori 81 — 24 Diagram Spesifikasi Produk, Engine Simulasi, Pipeline 3D & Operasi DevOps (`docs/00,01,05,08,11`) (24 Aset)](#kategori-81--24-diagram-spesifikasi-produk-engine-simulasi-pipeline-3d--operasi-devops-docs0001050811-24-aset)
16. [Kategori 82 — 8 Template Ekspor Laporan Simulasi A4, 6 Papan Aksesibilitas/Keyboard WCAG & 6 Master Registries JSON v6 (20 Aset)](#kategori-82--8-template-ekspor-laporan-simulasi-a4-6-papan-aksesibilitaskeyboard-wcag--6-master-registries-json-v6-20-aset)
17. [Matriks Pemasangan Wave 6 Berdasarkan File Kode (File-by-File Placement Map)](#17-matriks-pemasangan-wave-6-berdasarkan-file-kode-file-by-file-placement-map)
18. [Prioritas Produksi Wave 6 & Checklist Validasi](#18-prioritas-produksi-wave-6--checklist-validasi)

---

## 1. Hasil Analisis Ulang Mendalam (Audit Celah Lapisan 6)

Audit mendalam terhadap seluruh kode sumber (`apps/web/src/`, `crates/kinera-core/`, `docs/`) dibandingkan dengan 2.840 file eksisting dari Wave 1–5 menemukan **14 celah nyata** yang masih 100% kosong:

1. **Cakupan `LOD1` 3D Belum 100% (188 Model Detail Masih Hanya `LOD0`):** Wave 4–5 melengkapi LOD untuk 180 model induk, tetapi `45` `models/subparts/`, `104` `models/subparts-ext/`, `24` `models/detail-kit/`, dan `15` `roadmap/*.glb` (**188 GLB**) belum memiliki versi `LOD1` Medium untuk perangkat tablet/low-GPU saat *Deep Explode* aktif.
2. **Preview Studio 3D Shaded Belum Ada untuk 202 Mesh Sekunder:** Wave 5 Kat 59 baru me-render `76` komponen utama; `149` sub-part (`internalAnatomy.parts`), `14` hero cutaways, `24` detail-kit hardware, dan `15` model roadmap belum punya thumbnail 3D shaded WebP instan di `ComponentInspectorPanel.tsx` Tab `Internal Anatomy`.
3. **Bidang Data `components.ts` & `knowledge/*.ts` yang Belum Tervisualisasi:** Setiap dari 76 komponen memiliki matriks `vehicleConfigurations[]` (kehadiran di 7 konfigurasi), spesifikasi port `inputs[]`/`outputs[]` berunit SI, serta batas stres/mode kegagalan (*FMEA*) yang belum punya kartu visual terdedikasi.
4. **Perbandingan Pasangan Konfigurasi `ComparisonSimTab.tsx` Belum Lengkap `C(7,2) = 21`:** Wave 2 baru menyediakan 10 gambar perbandingan pilihan; 11 pasangan lainnya belum ada, dan 7 lembar kurva *Tractive Effort vs Road Load vs Gradeability* per kendaraan belum tersedia.
5. **37 Grafik Sensitivitas `ParamHelp.tsx` (`effectIncrease`/`effectDecrease`) & 6 Kartu Arsitektur Solver `SimModelGuidePanel.tsx`:** `simulatorGuides.ts` menyimpan 37 parameter input/output lengkap dengan arah efek naik/turun serta 6 definisi model fisika & metode numerik yang saat ini hanya teks polos.
6. **4 Seksi Inti `library.ts` & 8 Peta Referensi `references.ts` Masih Kosong Visual:** Wave 3 baru memvisualisasi `workedExamples`, `tradeoffs`, & `labs`; seksi `fundamentals`, `mechanismsAndAnatomy`, `engineeringApplications`, `assumptionsAndLimitations` (4×10 = 40 visual) serta peta cakupan 8 buku/standar (`Gillespie, Milliken, Rajamani, Wong, Heywood, Ehsani, ISO 8855, SAE J670`) belum ada.
7. **Seluruh 43 Test Case Resmi Rust/WASM (`validation_suite.rs`) & 24 Kontrak `WARN_*`/`ERR_*` (`contracts.rs`) Belum Punya Kartu Bukti & Playbook Pemulihan:** Kode Rust memiliki tepat `7` `TEST-TOPO`, `5` `TEST-TOPO-NEG`, `12` `TEST-SIM`, `19` `TEST-EDGE`, serta `24` kode warning/error (`10 WARN_*` + `14 ERR_*`) yang sangat berharga sebagai aset dokumentasi & panel diagnostik interaktif.
8. **Lokalisasi Kampus Indonesia (`i18n/id/`):** Wave 4 baru melokalisasi 10 modul + 7 config + 7 panduan; seluruh 37 topik `EngineeringInsights` dan 10 lembar praktikum A4 Bahasa Indonesia belum dibuat.
9. **Paritas MP3 Safari/iOS untuk Audio Wave 5 (`a11y-cues/`) + Loop Simulasi Kontinu:** 10 earcon `.ogg` Wave 5 belum memiliki mirror `.mp3` Safari/iOS; selain itu belum ada loop akustik kontinu tersinkronisasi telemetry (sweeps ICE 1-3-4-2, EV PWM, ABS 12 Hz, slip ban, aero, rem).
10. **PBR Otomotif Lanjutan, Decal Teknis 3D, Animasi Kinematika Presisi, Dataset Golden Benchmark, Diagram Docs Produk/3D/DevOps, Template Ekspor Laporan & Papan Aksesibilitas WCAG:** 5 pilar produktivitas, QA, dokumentasi (`docs/00,01,05,08,11`), dan ekspor kuliah yang menutup ekosistem KINERA secara menyeluruh.

---

## 2. Struktur Folder Target Tambahan Wave 6

```text
apps/web/public/assets/
├── models/lod1/
│   ├── subparts/                  # 45 GLB LOD1 Wave 2 sub-parts (Kat 69A)
│   ├── subparts-ext/              # 104 GLB LOD1 Wave 3 sub-parts (Kat 69B)
│   ├── detail-kit/                # 24 GLB LOD1 hardware detail-kit (Kat 69C)
│   └── roadmap/                   # 15 GLB LOD1 V1.2/V2.0 roadmap models (Kat 69D)
├── renders/
│   ├── subparts-3d/               # 149 WebP 480x300 shaded 3D renders sub-parts (Kat 70A-B)
│   ├── cutaways-3d/               # 14 WebP 640x400 shaded 3D renders hero cutaways (Kat 70C)
│   ├── detail-kit-3d/             # 24 WebP 480x300 shaded 3D renders detail-kit (Kat 70D)
│   └── roadmap-3d/                # 15 WebP 640x400 shaded 3D renders roadmap (Kat 70E)
├── diagrams/
│   ├── component-ports/           # 76 SVG matriks 7-config & port I/O SI (Kat 71)
│   ├── component-fmea/            # 76 SVG diagnosa mode kegagalan & stres (Kat 72)
│   ├── comparisons-matrix/        # 21 SVG matriks head-to-head C(7,2) (Kat 73A)
│   ├── config-perf-sheets/        # 7 SVG kurva tractive effort & gradeability (Kat 73B)
│   ├── param-sensitivity/         # 37 SVG mini-grafik sensitivitas ParamHelp (Kat 74A)
│   ├── sim-model-cards/           # 6 SVG arsitektur model numerik tab simulator (Kat 74B)
│   ├── library-fundamentals/      # 10 SVG peta konsep dasar modul Library (Kat 75A)
│   ├── library-mechanisms/        # 10 SVG diagram mekanisme & anatomi modul (Kat 75B)
│   ├── library-applications/      # 10 SVG studi kasus aplikasi industri modul (Kat 75C)
│   ├── library-assumptions/       # 10 SVG audit asumsi & batas model modul (Kat 75D)
│   ├── reference-maps/            # 8 SVG peta cakupan buku/standar referensi (Kat 75E)
│   ├── qa-validation/             # 43 SVG kartu bukti validation_suite.rs (Kat 76A-C)
│   └── diagnostics-playbooks/     # 24 SVG playbook pemulihan WARN_*/ERR_* (Kat 76D)
├── i18n/id/
│   ├── insights/                  # 37 SVG kartu wawasan teknik Bahasa Indonesia (Kat 77A)
│   └── labs/                      # 10 SVG lembar praktikum A4 Bahasa Indonesia (Kat 77B)
├── textures/
│   ├── pbr-pro/                   # 12 paket PBR lanjutan x 3 peta = 36 WebP (Kat 78A)
│   └── decals-ext/                # 12 PNG 512x512 alpha stiker/pelat teknis 3D (Kat 78B)
├── animations/kinematics-ext/     # 12 JSON kurva animasi kinematika presisi (Kat 79A)
├── datasets/validation-ext/       # 12 CSV + 8 JSON golden benchmarks & schema fixtures (Kat 79B)
├── audio/
│   ├── sim-loops/                 # 6 OGG loop akustik simulasi kontinu (Kat 80B)
│   └── fallback-mp3/
│       ├── a11y-cues/             # 10 MP3 mirror Safari/iOS earcon Wave 5 (Kat 80A)
│       └── sim-loops/             # 6 MP3 mirror Safari/iOS loop simulasi (Kat 80C)
├── docs/product-ops/              # 24 SVG diagram docs/00,01,05,08,11 (Kat 81)
├── ui/
│   ├── reports-ux/                # 8 SVG template ekspor laporan simulasi A4 (Kat 82A)
│   └── a11y-boards/               # 6 SVG papan pintasan keyboard & aksesibilitas (Kat 82B)
└── tokens/                        # +6 JSON master registries & manifest v6 (Kat 82C)
```

---

## Kategori 69 — Paket 3D `LOD1` untuk 149 Sub-Parts, 24 Detail-Kit & 15 Roadmap Models (188 Aset)

**Status Saat Ini:** Wave 4–5 melengkapi LOD untuk 180 model induk, tetapi 188 model GLB detail (`45` `subparts`, `104` `subparts-ext`, `24` `detail-kit`, `15` `roadmap`) baru tersedia dalam resolusi `LOD0`. Kategori 69 menutup cakupan **`LOD1` hingga 100% dari seluruh 368 model 3D KINERA** (`LOD1_tris < LOD0_tris`, pengurangan ~45–65%).

### 69A. 45 Model Sub-Part Inti Wave 2 `LOD1` (`public/assets/models/lod1/subparts/...`, `.glb`)

| # | Nama File Target | Sumber `LOD0` | Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 2723 | `subpart-ch-abs-solenoid-valve.glb` | `models/subparts/subpart-ch-abs-solenoid-valve.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2724 | `subpart-ch-ball-joint-cutaway.glb` | `models/subparts/subpart-ch-ball-joint-cutaway.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2725 | `subpart-ch-brake-rotor-vane-slice.glb` | `models/subparts/subpart-ch-brake-rotor-vane-slice.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2726 | `subpart-ch-caliper-piston-seal.glb` | `models/subparts/subpart-ch-caliper-piston-seal.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2727 | `subpart-ch-damper-shim-piston.glb` | `models/subparts/subpart-ch-damper-shim-piston.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2728 | `subpart-ch-double-row-hub-bearing.glb` | `models/subparts/subpart-ch-double-row-hub-bearing.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2729 | `subpart-ch-eps-rack-pinion-mesh.glb` | `models/subparts/subpart-ch-eps-rack-pinion-mesh.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2730 | `subpart-ch-hydro-bushing.glb` | `models/subparts/subpart-ch-hydro-bushing.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2731 | `subpart-ch-lug-nut-stud-set.glb` | `models/subparts/subpart-ch-lug-nut-stud-set.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2732 | `subpart-ch-master-tandem-pistons.glb` | `models/subparts/subpart-ch-master-tandem-pistons.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2733 | `subpart-ch-tire-carcass-slice.glb` | `models/subparts/subpart-ch-tire-carcass-slice.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2734 | `subpart-dt-bevel-spider-cross.glb` | `models/subparts/subpart-dt-bevel-spider-cross.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2735 | `subpart-dt-clutch-diaphragm-spring.glb` | `models/subparts/subpart-dt-clutch-diaphragm-spring.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2736 | `subpart-dt-clutch-torsion-damper.glb` | `models/subparts/subpart-dt-clutch-torsion-damper.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2737 | `subpart-dt-hyvo-transfer-chain.glb` | `models/subparts/subpart-dt-hyvo-transfer-chain.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2738 | `subpart-dt-locker-dog-collar.glb` | `models/subparts/subpart-dt-locker-dog-collar.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2739 | `subpart-dt-lsd-clutch-pack.glb` | `models/subparts/subpart-dt-lsd-clutch-pack.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2740 | `subpart-dt-planetary-gear-carrier.glb` | `models/subparts/subpart-dt-planetary-gear-carrier.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2741 | `subpart-dt-rzeppa-ball-cage.glb` | `models/subparts/subpart-dt-rzeppa-ball-cage.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2742 | `subpart-dt-shift-fork-rail.glb` | `models/subparts/subpart-dt-shift-fork-rail.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2743 | `subpart-dt-synchromesh-hub-ring.glb` | `models/subparts/subpart-dt-synchromesh-hub-ring.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2744 | `subpart-dt-torque-converter-stator.glb` | `models/subparts/subpart-dt-torque-converter-stator.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2745 | `subpart-dt-ujoint-needle-cross.glb` | `models/subparts/subpart-dt-ujoint-needle-cross.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2746 | `subpart-ev-battery-cold-plate.glb` | `models/subparts/subpart-ev-battery-cold-plate.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2747 | `subpart-ev-dc-link-capacitor.glb` | `models/subparts/subpart-ev-dc-link-capacitor.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2748 | `subpart-ev-hairpin-stator-segment.glb` | `models/subparts/subpart-ev-hairpin-stator-segment.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2749 | `subpart-ev-hv-contactor-relay.glb` | `models/subparts/subpart-ev-hv-contactor-relay.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2750 | `subpart-ev-ipm-v-magnet-rotor.glb` | `models/subparts/subpart-ev-ipm-v-magnet-rotor.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2751 | `subpart-ev-motor-resolver-sensor.glb` | `models/subparts/subpart-ev-motor-resolver-sensor.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2752 | `subpart-ev-prismatic-cell-stack.glb` | `models/subparts/subpart-ev-prismatic-cell-stack.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2753 | `subpart-ev-pyro-fuse-disconnect.glb` | `models/subparts/subpart-ev-pyro-fuse-disconnect.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2754 | `subpart-ev-sic-mosfet-module.glb` | `models/subparts/subpart-ev-sic-mosfet-module.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2755 | `subpart-ev-squirrel-cage-bars.glb` | `models/subparts/subpart-ev-squirrel-cage-bars.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2756 | `subpart-ice-cam-lobe-follower.glb` | `models/subparts/subpart-ice-cam-lobe-follower.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2757 | `subpart-ice-catalytic-monolith.glb` | `models/subparts/subpart-ice-catalytic-monolith.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2758 | `subpart-ice-conrod-bearing-shells.glb` | `models/subparts/subpart-ice-conrod-bearing-shells.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2759 | `subpart-ice-fuel-injector-solenoid.glb` | `models/subparts/subpart-ice-fuel-injector-solenoid.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2760 | `subpart-ice-gerotor-oil-pump.glb` | `models/subparts/subpart-ice-gerotor-oil-pump.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2761 | `subpart-ice-piston-ring-set.glb` | `models/subparts/subpart-ice-piston-ring-set.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2762 | `subpart-ice-poppet-valve-spring.glb` | `models/subparts/subpart-ice-poppet-valve-spring.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2763 | `subpart-ice-spark-plug-cutaway.glb` | `models/subparts/subpart-ice-spark-plug-cutaway.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2764 | `subpart-ice-throttle-butterfly.glb` | `models/subparts/subpart-ice-throttle-butterfly.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2765 | `subpart-ice-timing-chain-tensioner.glb` | `models/subparts/subpart-ice-timing-chain-tensioner.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2766 | `subpart-ice-wax-thermostat.glb` | `models/subparts/subpart-ice-wax-thermostat.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |
| 2767 | `subpart-ice-wrist-pin-circlips.glb` | `models/subparts/subpart-ice-wrist-pin-circlips.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Deep Explode) |

### 69B. 104 Model Sub-Part Ekstensi Wave 3 `LOD1` (`public/assets/models/lod1/subparts-ext/...`, `.glb`)

| # | Nama File Target | Sumber `LOD0` | Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 2768 | `subpart2-ch-abs-modulator-wheel-speed-sensors-and-ecu.glb` | `models/subparts-ext/subpart2-ch-abs-modulator-wheel-speed-sensors-and-ecu.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2769 | `subpart2-ch-anti-roll-bar-central-torsion-section.glb` | `models/subparts-ext/subpart2-ch-anti-roll-bar-central-torsion-section.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2770 | `subpart2-ch-anti-roll-bar-drop-links-and-subframe-bushings.glb` | `models/subparts-ext/subpart2-ch-anti-roll-bar-drop-links-and-subframe-bushings.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2771 | `subpart2-ch-caliper-caliper-bridge-carrier.glb` | `models/subparts-ext/subpart2-ch-caliper-caliper-bridge-carrier.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2772 | `subpart2-ch-coil-spring-active-helical-coils.glb` | `models/subparts-ext/subpart2-ch-coil-spring-active-helical-coils.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2773 | `subpart2-ch-coil-spring-upper-and-lower-spring-seats.glb` | `models/subparts-ext/subpart2-ch-coil-spring-upper-and-lower-spring-seats.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2774 | `subpart2-ch-column-wheel-collapsible-shaft-and-u-joints.glb` | `models/subparts-ext/subpart2-ch-column-wheel-collapsible-shaft-and-u-joints.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2775 | `subpart2-ch-column-wheel-steering-handwheel.glb` | `models/subparts-ext/subpart2-ch-column-wheel-steering-handwheel.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2776 | `subpart2-ch-contact-patch-adhesion-region.glb` | `models/subparts-ext/subpart2-ch-contact-patch-adhesion-region.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2777 | `subpart2-ch-contact-patch-slip-region.glb` | `models/subparts-ext/subpart2-ch-contact-patch-slip-region.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2778 | `subpart2-ch-damper-pressurized-gas-twin-tube-chamber.glb` | `models/subparts-ext/subpart2-ch-damper-pressurized-gas-twin-tube-chamber.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2779 | `subpart2-ch-disc-rotor-cast-iron-friction-faces.glb` | `models/subparts-ext/subpart2-ch-disc-rotor-cast-iron-friction-faces.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2780 | `subpart2-ch-front-control-arm-forged-arm-body.glb` | `models/subparts-ext/subpart2-ch-front-control-arm-forged-arm-body.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2781 | `subpart2-ch-front-control-arm-inner-pivot-bushings.glb` | `models/subparts-ext/subpart2-ch-front-control-arm-inner-pivot-bushings.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2782 | `subpart2-ch-front-fl-and-fr-steered-wheel-corners.glb` | `models/subparts-ext/subpart2-ch-front-fl-and-fr-steered-wheel-corners.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2783 | `subpart2-ch-front-subframe-perimeter-cradle-box.glb` | `models/subparts-ext/subpart2-ch-front-subframe-perimeter-cradle-box.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2784 | `subpart2-ch-front-subframe-steering-rack-and-powertrain-mount.glb` | `models/subparts-ext/subpart2-ch-front-subframe-steering-rack-and-powertrain-mount.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2785 | `subpart2-ch-hub-bearing-splined-drive-flange.glb` | `models/subparts-ext/subpart2-ch-hub-bearing-splined-drive-flange.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2786 | `subpart2-ch-hydraulic-lines-chassis-hardlines.glb` | `models/subparts-ext/subpart2-ch-hydraulic-lines-chassis-hardlines.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2787 | `subpart2-ch-hydraulic-lines-flexible-corner-hoses.glb` | `models/subparts-ext/subpart2-ch-hydraulic-lines-flexible-corner-hoses.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2788 | `subpart2-ch-ladder-frame-body-isolator-mounts.glb` | `models/subparts-ext/subpart2-ch-ladder-frame-body-isolator-mounts.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2789 | `subpart2-ch-ladder-frame-main-longitudinal-frame-rails.glb` | `models/subparts-ext/subpart2-ch-ladder-frame-main-longitudinal-frame-rails.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2790 | `subpart2-ch-ladder-frame-tubular-and-stamped-crossmembers.glb` | `models/subparts-ext/subpart2-ch-ladder-frame-tubular-and-stamped-crossmembers.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2791 | `subpart2-ch-master-cylinder-compensating-ports-and-reservoir.glb` | `models/subparts-ext/subpart2-ch-master-cylinder-compensating-ports-and-reservoir.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2792 | `subpart2-ch-pads-composite-friction-material.glb` | `models/subparts-ext/subpart2-ch-pads-composite-friction-material.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2793 | `subpart2-ch-pads-steel-backing-plate-and-shim.glb` | `models/subparts-ext/subpart2-ch-pads-steel-backing-plate-and-shim.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2794 | `subpart2-ch-pedal-booster-brake-force-booster.glb` | `models/subparts-ext/subpart2-ch-pedal-booster-brake-force-booster.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2795 | `subpart2-ch-pedal-booster-brake-pedal-lever.glb` | `models/subparts-ext/subpart2-ch-pedal-booster-brake-pedal-lever.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2796 | `subpart2-ch-powertrain-mounts-elastomeric-hydraulic-core.glb` | `models/subparts-ext/subpart2-ch-powertrain-mounts-elastomeric-hydraulic-core.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2797 | `subpart2-ch-powertrain-mounts-torque-strut-roll-restrictor.glb` | `models/subparts-ext/subpart2-ch-powertrain-mounts-torque-strut-roll-restrictor.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2798 | `subpart2-ch-rear-control-arm-lower-lateral-and-toe-links.glb` | `models/subparts-ext/subpart2-ch-rear-control-arm-lower-lateral-and-toe-links.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2799 | `subpart2-ch-rear-control-arm-trailing-link.glb` | `models/subparts-ext/subpart2-ch-rear-control-arm-trailing-link.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2800 | `subpart2-ch-rear-rl-and-rr-stabilizing-corners.glb` | `models/subparts-ext/subpart2-ch-rear-rl-and-rr-stabilizing-corners.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2801 | `subpart2-ch-rear-subframe-crossmember-carrier-frame.glb` | `models/subparts-ext/subpart2-ch-rear-subframe-crossmember-carrier-frame.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2802 | `subpart2-ch-rear-subframe-differential-e-axle-bushings.glb` | `models/subparts-ext/subpart2-ch-rear-subframe-differential-e-axle-bushings.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2803 | `subpart2-ch-rim-rim-barrel-and-bead-seats.glb` | `models/subparts-ext/subpart2-ch-rim-rim-barrel-and-bead-seats.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2804 | `subpart2-ch-rim-spoke-web-and-hub-flange.glb` | `models/subparts-ext/subpart2-ch-rim-spoke-web-and-hub-flange.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2805 | `subpart2-ch-tie-rod-inner-axial-ball-joint.glb` | `models/subparts-ext/subpart2-ch-tie-rod-inner-axial-ball-joint.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2806 | `subpart2-ch-tie-rod-outer-tie-rod-end.glb` | `models/subparts-ext/subpart2-ch-tie-rod-outer-tie-rod-end.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2807 | `subpart2-ch-tire-tread-compound-and-grooves.glb` | `models/subparts-ext/subpart2-ch-tire-tread-compound-and-grooves.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2808 | `subpart2-ch-unibody-front-and-rear-longitudinal-rails.glb` | `models/subparts-ext/subpart2-ch-unibody-front-and-rear-longitudinal-rails.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2809 | `subpart2-ch-unibody-rocker-sills-and-central-tunnel-fl.glb` | `models/subparts-ext/subpart2-ch-unibody-rocker-sills-and-central-tunnel-fl.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2810 | `subpart2-ch-unibody-strut-shock-towers-and-bulkhead.glb` | `models/subparts-ext/subpart2-ch-unibody-strut-shock-towers-and-bulkhead.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2811 | `subpart2-dt-axle-shaft-front-left-splined-alloy-steel-shaft.glb` | `models/subparts-ext/subpart2-dt-axle-shaft-front-left-splined-alloy-steel-shaft.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2812 | `subpart2-dt-axle-shaft-front-right-alloy-steel-half-shaft.glb` | `models/subparts-ext/subpart2-dt-axle-shaft-front-right-alloy-steel-half-shaft.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2813 | `subpart2-dt-axle-shaft-rear-left-rear-half-shaft-bar.glb` | `models/subparts-ext/subpart2-dt-axle-shaft-rear-left-rear-half-shaft-bar.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2814 | `subpart2-dt-axle-shaft-rear-right-rear-half-shaft-bar.glb` | `models/subparts-ext/subpart2-dt-axle-shaft-rear-right-rear-half-shaft-bar.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2815 | `subpart2-dt-center-differential-inter-axle-differential-carrier.glb` | `models/subparts-ext/subpart2-dt-center-differential-inter-axle-differential-carrier.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2816 | `subpart2-dt-cv-joint-plunging-tripod-inboard.glb` | `models/subparts-ext/subpart2-dt-cv-joint-plunging-tripod-inboard.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2817 | `subpart2-dt-driveshaft-front-forward-propeller-tube.glb` | `models/subparts-ext/subpart2-dt-driveshaft-front-forward-propeller-tube.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2818 | `subpart2-dt-driveshaft-main-hollow-propeller-tube.glb` | `models/subparts-ext/subpart2-dt-driveshaft-main-hollow-propeller-tube.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2819 | `subpart2-dt-driveshaft-main-splined-slip-yoke.glb` | `models/subparts-ext/subpart2-dt-driveshaft-main-splined-slip-yoke.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2820 | `subpart2-dt-driveshaft-rear-rear-propeller-tube-and-slip-yoke.glb` | `models/subparts-ext/subpart2-dt-driveshaft-rear-rear-propeller-tube-and-slip-yoke.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2821 | `subpart2-dt-front-differential-4-10-1-heavy-duty-ring-and-pinion.glb` | `models/subparts-ext/subpart2-dt-front-differential-4-10-1-heavy-duty-ring-and-pinion.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2822 | `subpart2-dt-front-differential-carrier-and-spider-pinions.glb` | `models/subparts-ext/subpart2-dt-front-differential-carrier-and-spider-pinions.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2823 | `subpart2-dt-front-differential-coaxial-differential-carrier.glb` | `models/subparts-ext/subpart2-dt-front-differential-coaxial-differential-carrier.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2824 | `subpart2-dt-front-differential-matched-3-94-1-ring-and-pinion-spi.glb` | `models/subparts-ext/subpart2-dt-front-differential-matched-3-94-1-ring-and-pinion-spi.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2825 | `subpart2-dt-rear-differential-4-10-1-hypoid-gearset-and-spool-lo.glb` | `models/subparts-ext/subpart2-dt-rear-differential-4-10-1-hypoid-gearset-and-spool-lo.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2826 | `subpart2-dt-rear-differential-coaxial-spider-carrier.glb` | `models/subparts-ext/subpart2-dt-rear-differential-coaxial-spider-carrier.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2827 | `subpart2-dt-rear-differential-hypoid-pinion-and-ring-gear-3-94-1.glb` | `models/subparts-ext/subpart2-dt-rear-differential-hypoid-pinion-and-ring-gear-3-94-1.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2828 | `subpart2-dt-rear-differential-hypoid-ring-and-pinion-3-94-1.glb` | `models/subparts-ext/subpart2-dt-rear-differential-hypoid-ring-and-pinion-3-94-1.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2829 | `subpart2-ev-battery-motor-loop-inverter-and-stator-water-jackets.glb` | `models/subparts-ext/subpart2-ev-battery-motor-loop-inverter-and-stator-water-jackets.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2830 | `subpart2-ev-cell-module-series-parallel-weld-tabs.glb` | `models/subparts-ext/subpart2-ev-cell-module-series-parallel-weld-tabs.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2831 | `subpart2-ev-controller-cell-monitoring-ics-and-shunt-sens.glb` | `models/subparts-ext/subpart2-ev-controller-cell-monitoring-ics-and-shunt-sens.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2832 | `subpart2-ev-controller-contactor-and-isolation-logic.glb` | `models/subparts-ext/subpart2-ev-controller-contactor-and-isolation-logic.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2833 | `subpart2-ev-enclosure-bottom-skid-shield-and-crossbeams.glb` | `models/subparts-ext/subpart2-ev-enclosure-bottom-skid-shield-and-crossbeams.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2834 | `subpart2-ev-enclosure-extruded-side-impact-crush-rails.glb` | `models/subparts-ext/subpart2-ev-enclosure-extruded-side-impact-crush-rails.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2835 | `subpart2-ev-front-3-phase-copper-stator.glb` | `models/subparts-ext/subpart2-ev-front-3-phase-copper-stator.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2836 | `subpart2-ev-front-3-phase-igbt-sic-bridge.glb` | `models/subparts-ext/subpart2-ev-front-3-phase-igbt-sic-bridge.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2837 | `subpart2-ev-front-high-speed-rotor-and-shaft.glb` | `models/subparts-ext/subpart2-ev-front-high-speed-rotor-and-shaft.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2838 | `subpart2-ev-pack-integrated-cold-plate-and-hv-busba.glb` | `models/subparts-ext/subpart2-ev-pack-integrated-cold-plate-and-hv-busba.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2839 | `subpart2-ev-pack-lithium-ion-cell-modules.glb` | `models/subparts-ext/subpart2-ev-pack-lithium-ion-cell-modules.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2840 | `subpart2-ev-pdu-cabling-shielded-orange-hv-bus-cables.glb` | `models/subparts-ext/subpart2-ev-pdu-cabling-shielded-orange-hv-bus-cables.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2841 | `subpart2-ev-rear-phase-current-sensors.glb` | `models/subparts-ext/subpart2-ev-rear-phase-current-sensors.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2842 | `subpart2-ev-rear-stator-windings-and-cooling-jacket.glb` | `models/subparts-ext/subpart2-ev-rear-stator-windings-and-cooling-jacket.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2843 | `subpart2-ev-rear-v-shaped-interior-magnet-rotor.glb` | `models/subparts-ext/subpart2-ev-rear-v-shaped-interior-magnet-rotor.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2844 | `subpart2-ev-reduction-gearbox-front-motor-pinion-and-intermediate-shaf.glb` | `models/subparts-ext/subpart2-ev-reduction-gearbox-front-motor-pinion-and-intermediate-shaf.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2845 | `subpart2-ev-reduction-gearbox-front-output-bull-gear.glb` | `models/subparts-ext/subpart2-ev-reduction-gearbox-front-output-bull-gear.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2846 | `subpart2-ev-reduction-gearbox-rear-high-speed-input-pinion.glb` | `models/subparts-ext/subpart2-ev-reduction-gearbox-rear-high-speed-input-pinion.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2847 | `subpart2-ev-reduction-gearbox-rear-secondary-countershaft-and-differe.glb` | `models/subparts-ext/subpart2-ev-reduction-gearbox-rear-secondary-countershaft-and-differe.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2848 | `subpart2-ice-assembly-gas-exchange-top-end.glb` | `models/subparts-ext/subpart2-ice-assembly-gas-exchange-top-end.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2849 | `subpart2-ice-assembly-reciprocating-core.glb` | `models/subparts-ext/subpart2-ice-assembly-reciprocating-core.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2850 | `subpart2-ice-automatic-conceptual-planetary-gearsets-and-wet-clutche.glb` | `models/subparts-ext/subpart2-ice-automatic-conceptual-planetary-gearsets-and-wet-clutche.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2851 | `subpart2-ice-block-coolant-water-jackets.glb` | `models/subparts-ext/subpart2-ice-block-coolant-water-jackets.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2852 | `subpart2-ice-block-cylinder-bores-4x-86-mm.glb` | `models/subparts-ext/subpart2-ice-block-cylinder-bores-4x-86-mm.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2853 | `subpart2-ice-block-main-bearing-webs-and-bulkheads.glb` | `models/subparts-ext/subpart2-ice-block-main-bearing-webs-and-bulkheads.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2854 | `subpart2-ice-connecting-rod-i-beam-shank-and-split-big-end.glb` | `models/subparts-ext/subpart2-ice-connecting-rod-i-beam-shank-and-split-big-end.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2855 | `subpart2-ice-connecting-rod-small-end-and-wrist-pin-bush.glb` | `models/subparts-ext/subpart2-ice-connecting-rod-small-end-and-wrist-pin-bush.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2856 | `subpart2-ice-crankshaft-counterweights.glb` | `models/subparts-ext/subpart2-ice-crankshaft-counterweights.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2857 | `subpart2-ice-crankshaft-main-journals-and-crankpins.glb` | `models/subparts-ext/subpart2-ice-crankshaft-main-journals-and-crankpins.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2858 | `subpart2-ice-cylinder-head-intake-and-exhaust-ports.glb` | `models/subparts-ext/subpart2-ice-cylinder-head-intake-and-exhaust-ports.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2859 | `subpart2-ice-cylinder-head-pent-roof-combustion-chambers.glb` | `models/subparts-ext/subpart2-ice-cylinder-head-pent-roof-combustion-chambers.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2860 | `subpart2-ice-delivery-system-in-tank-electric-pump-and-pressure.glb` | `models/subparts-ext/subpart2-ice-delivery-system-in-tank-electric-pump-and-pressure.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2861 | `subpart2-ice-disc-pressure-plate-clutch-friction-disc.glb` | `models/subparts-ext/subpart2-ice-disc-pressure-plate-clutch-friction-disc.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2862 | `subpart2-ice-flywheel-inertia-mass-and-friction-surface.glb` | `models/subparts-ext/subpart2-ice-flywheel-inertia-mass-and-friction-surface.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2863 | `subpart2-ice-flywheel-starter-ring-gear.glb` | `models/subparts-ext/subpart2-ice-flywheel-starter-ring-gear.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2864 | `subpart2-ice-gear-set-input-layshaft-and-output-mainshaf.glb` | `models/subparts-ext/subpart2-ice-gear-set-input-layshaft-and-output-mainshaf.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2865 | `subpart2-ice-manifold-plenum-and-tuned-runners.glb` | `models/subparts-ext/subpart2-ice-manifold-plenum-and-tuned-runners.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2866 | `subpart2-ice-manifold-system-4-into-1-exhaust-header.glb` | `models/subparts-ext/subpart2-ice-manifold-system-4-into-1-exhaust-header.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2867 | `subpart2-ice-oil-circuit-oil-sump-and-pickup-strainer.glb` | `models/subparts-ext/subpart2-ice-oil-circuit-oil-sump-and-pickup-strainer.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2868 | `subpart2-ice-radiator-loop-aluminum-crossflow-radiator.glb` | `models/subparts-ext/subpart2-ice-radiator-loop-aluminum-crossflow-radiator.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2869 | `subpart2-ice-transaxle-helical-final-drive-3-94-1.glb` | `models/subparts-ext/subpart2-ice-transaxle-helical-final-drive-3-94-1.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2870 | `subpart2-ice-transaxle-parallel-6-speed-gear-shafts.glb` | `models/subparts-ext/subpart2-ice-transaxle-parallel-6-speed-gear-shafts.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |
| 2871 | `subpart2-ice-valvetrain-overhead-camshafts.glb` | `models/subparts-ext/subpart2-ice-valvetrain-overhead-camshafts.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `ComponentInspectorPanel.tsx` (Internal Anatomy) |

### 69C. 24 Model Hardware Detail-Kit Wave 4 `LOD1` (`public/assets/models/lod1/detail-kit/...`, `.glb`)

| # | Nama File Target | Sumber `LOD0` | Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 2872 | `detail-3phase-busbar-lug.glb` | `models/detail-kit/detail-3phase-busbar-lug.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (InstancedMesh fasteners/sensors) |
| 2873 | `detail-banjo-brake-fitting.glb` | `models/detail-kit/detail-banjo-brake-fitting.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (InstancedMesh fasteners/sensors) |
| 2874 | `detail-battery-tie-rod-bolt.glb` | `models/detail-kit/detail-battery-tie-rod-bolt.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (InstancedMesh fasteners/sensors) |
| 2875 | `detail-braided-hose-clamp.glb` | `models/detail-kit/detail-braided-hose-clamp.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (InstancedMesh fasteners/sensors) |
| 2876 | `detail-castle-nut-cotter-pin.glb` | `models/detail-kit/detail-castle-nut-cotter-pin.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (InstancedMesh fasteners/sensors) |
| 2877 | `detail-coolant-ntc-probe.glb` | `models/detail-kit/detail-coolant-ntc-probe.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (InstancedMesh fasteners/sensors) |
| 2878 | `detail-copper-crush-washer.glb` | `models/detail-kit/detail-copper-crush-washer.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (InstancedMesh fasteners/sensors) |
| 2879 | `detail-exhaust-rubber-hanger.glb` | `models/detail-kit/detail-exhaust-rubber-hanger.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (InstancedMesh fasteners/sensors) |
| 2880 | `detail-fuel-quick-disconnect.glb` | `models/detail-kit/detail-fuel-quick-disconnect.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (InstancedMesh fasteners/sensors) |
| 2881 | `detail-hall-wheel-speed-pickup.glb` | `models/detail-kit/detail-hall-wheel-speed-pickup.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (InstancedMesh fasteners/sensors) |
| 2882 | `detail-helical-gear-blank.glb` | `models/detail-kit/detail-helical-gear-blank.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (InstancedMesh fasteners/sensors) |
| 2883 | `detail-hex-flange-bolt-m10.glb` | `models/detail-kit/detail-hex-flange-bolt-m10.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (InstancedMesh fasteners/sensors) |
| 2884 | `detail-hv-deutsch-connector.glb` | `models/detail-kit/detail-hv-deutsch-connector.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (InstancedMesh fasteners/sensors) |
| 2885 | `detail-internal-snap-circlip.glb` | `models/detail-kit/detail-internal-snap-circlip.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (InstancedMesh fasteners/sensors) |
| 2886 | `detail-knock-piezo-sensor.glb` | `models/detail-kit/detail-knock-piezo-sensor.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (InstancedMesh fasteners/sensors) |
| 2887 | `detail-maf-hotwire-sensor.glb` | `models/detail-kit/detail-maf-hotwire-sensor.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (InstancedMesh fasteners/sensors) |
| 2888 | `detail-needle-roller-cage.glb` | `models/detail-kit/detail-needle-roller-cage.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (InstancedMesh fasteners/sensors) |
| 2889 | `detail-o2-lambda-sensor.glb` | `models/detail-kit/detail-o2-lambda-sensor.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (InstancedMesh fasteners/sensors) |
| 2890 | `detail-oil-pressure-sender.glb` | `models/detail-kit/detail-oil-pressure-sender.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (InstancedMesh fasteners/sensors) |
| 2891 | `detail-serpentine-drive-belt.glb` | `models/detail-kit/detail-serpentine-drive-belt.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (InstancedMesh fasteners/sensors) |
| 2892 | `detail-silicone-radiator-coupler.glb` | `models/detail-kit/detail-silicone-radiator-coupler.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (InstancedMesh fasteners/sensors) |
| 2893 | `detail-tapered-roller-bearing.glb` | `models/detail-kit/detail-tapered-roller-bearing.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (InstancedMesh fasteners/sensors) |
| 2894 | `detail-thermal-gap-pad-sheet.glb` | `models/detail-kit/detail-thermal-gap-pad-sheet.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (InstancedMesh fasteners/sensors) |
| 2895 | `detail-vband-exhaust-clamp.glb` | `models/detail-kit/detail-vband-exhaust-clamp.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (InstancedMesh fasteners/sensors) |

### 69D. 15 Model Roadmap V1.2–V2.0 `LOD1` (`public/assets/models/lod1/roadmap/...`, `.glb`)

| # | Nama File Target | Sumber `LOD0` | Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 2896 | `model-ev-tri-motor-torque-vectoring.glb` | `roadmap/model-ev-tri-motor-torque-vectoring.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (V1.2/V2.0 expansion tier) |
| 2897 | `model-hev-ecvt-power-split.glb` | `roadmap/model-hev-ecvt-power-split.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (V1.2/V2.0 expansion tier) |
| 2898 | `overlay-3d-esc-brake-intervention.glb` | `roadmap/overlay-3d-esc-brake-intervention.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (V1.2/V2.0 expansion tier) |
| 2899 | `v2-model-800v-sic-dual-inverter.glb` | `roadmap/v2-models/v2-model-800v-sic-dual-inverter.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (V1.2/V2.0 expansion tier) |
| 2900 | `v2-model-active-aero-rear-wing.glb` | `roadmap/v2-models/v2-model-active-aero-rear-wing.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (V1.2/V2.0 expansion tier) |
| 2901 | `v2-model-active-air-spring-strut.glb` | `roadmap/v2-models/v2-model-active-air-spring-strut.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (V1.2/V2.0 expansion tier) |
| 2902 | `v2-model-brake-by-wire-emb.glb` | `roadmap/v2-models/v2-model-brake-by-wire-emb.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (V1.2/V2.0 expansion tier) |
| 2903 | `v2-model-dual-clutch-dct-cutaway.glb` | `roadmap/v2-models/v2-model-dual-clutch-dct-cutaway.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (V1.2/V2.0 expansion tier) |
| 2904 | `v2-model-heat-pump-octovalve.glb` | `roadmap/v2-models/v2-model-heat-pump-octovalve.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (V1.2/V2.0 expansion tier) |
| 2905 | `v2-model-hydrogen-fcev-stack.glb` | `roadmap/v2-models/v2-model-hydrogen-fcev-stack.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (V1.2/V2.0 expansion tier) |
| 2906 | `v2-model-in-wheel-hub-motor.glb` | `roadmap/v2-models/v2-model-in-wheel-hub-motor.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (V1.2/V2.0 expansion tier) |
| 2907 | `v2-model-rear-wheel-steering.glb` | `roadmap/v2-models/v2-model-rear-wheel-steering.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (V1.2/V2.0 expansion tier) |
| 2908 | `v2-model-solid-state-cell-pack.glb` | `roadmap/v2-models/v2-model-solid-state-cell-pack.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (V1.2/V2.0 expansion tier) |
| 2909 | `v2-model-torsional-crank-damper.glb` | `roadmap/v2-models/v2-model-torsional-crank-damper.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (V1.2/V2.0 expansion tier) |
| 2910 | `v2-model-vgt-turbocharger-cutaway.glb` | `roadmap/v2-models/v2-model-vgt-turbocharger-cutaway.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (V1.2/V2.0 expansion tier) |

---

## Kategori 70 — 202 Render Studio 3D Shaded Pre-Rendered dari Mesh `.glb` Aktual: Sub-Parts (149), Cutaways (14), Detail-Kit (24) & Roadmap (15) (202 Aset)

**Status Saat Ini:** Wave 5 Kat 59 me-render 76 komponen kanonik. Kategori 70 melengkapi seluruh `202` mesh 3D sekunder menjadi render studio shaded WebP beresolusi tinggi yang diproyeksikan langsung dari geometri `.glb` aktualnya untuk preview instan tanpa beban WebGL.

### 70A. 45 Render Studio 3D Sub-Parts Wave 2 (`public/assets/renders/subparts-3d/...`, `480×300` WebP)

| # | Nama File Target | Sumber Mesh `.glb` | Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 2911 | `render3d-subpart-ch-abs-solenoid-valve.webp` | `models/subparts/subpart-ch-abs-solenoid-valve.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2912 | `render3d-subpart-ch-ball-joint-cutaway.webp` | `models/subparts/subpart-ch-ball-joint-cutaway.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2913 | `render3d-subpart-ch-brake-rotor-vane-slice.webp` | `models/subparts/subpart-ch-brake-rotor-vane-slice.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2914 | `render3d-subpart-ch-caliper-piston-seal.webp` | `models/subparts/subpart-ch-caliper-piston-seal.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2915 | `render3d-subpart-ch-damper-shim-piston.webp` | `models/subparts/subpart-ch-damper-shim-piston.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2916 | `render3d-subpart-ch-double-row-hub-bearing.webp` | `models/subparts/subpart-ch-double-row-hub-bearing.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2917 | `render3d-subpart-ch-eps-rack-pinion-mesh.webp` | `models/subparts/subpart-ch-eps-rack-pinion-mesh.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2918 | `render3d-subpart-ch-hydro-bushing.webp` | `models/subparts/subpart-ch-hydro-bushing.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2919 | `render3d-subpart-ch-lug-nut-stud-set.webp` | `models/subparts/subpart-ch-lug-nut-stud-set.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2920 | `render3d-subpart-ch-master-tandem-pistons.webp` | `models/subparts/subpart-ch-master-tandem-pistons.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2921 | `render3d-subpart-ch-tire-carcass-slice.webp` | `models/subparts/subpart-ch-tire-carcass-slice.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2922 | `render3d-subpart-dt-bevel-spider-cross.webp` | `models/subparts/subpart-dt-bevel-spider-cross.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2923 | `render3d-subpart-dt-clutch-diaphragm-spring.webp` | `models/subparts/subpart-dt-clutch-diaphragm-spring.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2924 | `render3d-subpart-dt-clutch-torsion-damper.webp` | `models/subparts/subpart-dt-clutch-torsion-damper.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2925 | `render3d-subpart-dt-hyvo-transfer-chain.webp` | `models/subparts/subpart-dt-hyvo-transfer-chain.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2926 | `render3d-subpart-dt-locker-dog-collar.webp` | `models/subparts/subpart-dt-locker-dog-collar.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2927 | `render3d-subpart-dt-lsd-clutch-pack.webp` | `models/subparts/subpart-dt-lsd-clutch-pack.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2928 | `render3d-subpart-dt-planetary-gear-carrier.webp` | `models/subparts/subpart-dt-planetary-gear-carrier.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2929 | `render3d-subpart-dt-rzeppa-ball-cage.webp` | `models/subparts/subpart-dt-rzeppa-ball-cage.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2930 | `render3d-subpart-dt-shift-fork-rail.webp` | `models/subparts/subpart-dt-shift-fork-rail.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2931 | `render3d-subpart-dt-synchromesh-hub-ring.webp` | `models/subparts/subpart-dt-synchromesh-hub-ring.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2932 | `render3d-subpart-dt-torque-converter-stator.webp` | `models/subparts/subpart-dt-torque-converter-stator.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2933 | `render3d-subpart-dt-ujoint-needle-cross.webp` | `models/subparts/subpart-dt-ujoint-needle-cross.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2934 | `render3d-subpart-ev-battery-cold-plate.webp` | `models/subparts/subpart-ev-battery-cold-plate.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2935 | `render3d-subpart-ev-dc-link-capacitor.webp` | `models/subparts/subpart-ev-dc-link-capacitor.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2936 | `render3d-subpart-ev-hairpin-stator-segment.webp` | `models/subparts/subpart-ev-hairpin-stator-segment.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2937 | `render3d-subpart-ev-hv-contactor-relay.webp` | `models/subparts/subpart-ev-hv-contactor-relay.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2938 | `render3d-subpart-ev-ipm-v-magnet-rotor.webp` | `models/subparts/subpart-ev-ipm-v-magnet-rotor.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2939 | `render3d-subpart-ev-motor-resolver-sensor.webp` | `models/subparts/subpart-ev-motor-resolver-sensor.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2940 | `render3d-subpart-ev-prismatic-cell-stack.webp` | `models/subparts/subpart-ev-prismatic-cell-stack.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2941 | `render3d-subpart-ev-pyro-fuse-disconnect.webp` | `models/subparts/subpart-ev-pyro-fuse-disconnect.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2942 | `render3d-subpart-ev-sic-mosfet-module.webp` | `models/subparts/subpart-ev-sic-mosfet-module.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2943 | `render3d-subpart-ev-squirrel-cage-bars.webp` | `models/subparts/subpart-ev-squirrel-cage-bars.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2944 | `render3d-subpart-ice-cam-lobe-follower.webp` | `models/subparts/subpart-ice-cam-lobe-follower.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2945 | `render3d-subpart-ice-catalytic-monolith.webp` | `models/subparts/subpart-ice-catalytic-monolith.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2946 | `render3d-subpart-ice-conrod-bearing-shells.webp` | `models/subparts/subpart-ice-conrod-bearing-shells.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2947 | `render3d-subpart-ice-fuel-injector-solenoid.webp` | `models/subparts/subpart-ice-fuel-injector-solenoid.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2948 | `render3d-subpart-ice-gerotor-oil-pump.webp` | `models/subparts/subpart-ice-gerotor-oil-pump.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2949 | `render3d-subpart-ice-piston-ring-set.webp` | `models/subparts/subpart-ice-piston-ring-set.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2950 | `render3d-subpart-ice-poppet-valve-spring.webp` | `models/subparts/subpart-ice-poppet-valve-spring.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2951 | `render3d-subpart-ice-spark-plug-cutaway.webp` | `models/subparts/subpart-ice-spark-plug-cutaway.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2952 | `render3d-subpart-ice-throttle-butterfly.webp` | `models/subparts/subpart-ice-throttle-butterfly.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2953 | `render3d-subpart-ice-timing-chain-tensioner.webp` | `models/subparts/subpart-ice-timing-chain-tensioner.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2954 | `render3d-subpart-ice-wax-thermostat.webp` | `models/subparts/subpart-ice-wax-thermostat.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |
| 2955 | `render3d-subpart-ice-wrist-pin-circlips.webp` | `models/subparts/subpart-ice-wrist-pin-circlips.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & fallback kartu sub-part |

### 70B. 104 Render Studio 3D Sub-Parts Ekstensi Wave 3 (`public/assets/renders/subparts-3d/...`, `480×300` WebP)

| # | Nama File Target | Sumber Mesh `.glb` | Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 2956 | `render3d-subpart2-ch-abs-modulator-wheel-speed-sensors-and-ecu.webp` | `models/subparts-ext/subpart2-ch-abs-modulator-wheel-speed-sensors-and-ecu.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2957 | `render3d-subpart2-ch-anti-roll-bar-central-torsion-section.webp` | `models/subparts-ext/subpart2-ch-anti-roll-bar-central-torsion-section.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2958 | `render3d-subpart2-ch-anti-roll-bar-drop-links-and-subframe-bushings.webp` | `models/subparts-ext/subpart2-ch-anti-roll-bar-drop-links-and-subframe-bushings.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2959 | `render3d-subpart2-ch-caliper-caliper-bridge-carrier.webp` | `models/subparts-ext/subpart2-ch-caliper-caliper-bridge-carrier.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2960 | `render3d-subpart2-ch-coil-spring-active-helical-coils.webp` | `models/subparts-ext/subpart2-ch-coil-spring-active-helical-coils.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2961 | `render3d-subpart2-ch-coil-spring-upper-and-lower-spring-seats.webp` | `models/subparts-ext/subpart2-ch-coil-spring-upper-and-lower-spring-seats.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2962 | `render3d-subpart2-ch-column-wheel-collapsible-shaft-and-u-joints.webp` | `models/subparts-ext/subpart2-ch-column-wheel-collapsible-shaft-and-u-joints.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2963 | `render3d-subpart2-ch-column-wheel-steering-handwheel.webp` | `models/subparts-ext/subpart2-ch-column-wheel-steering-handwheel.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2964 | `render3d-subpart2-ch-contact-patch-adhesion-region.webp` | `models/subparts-ext/subpart2-ch-contact-patch-adhesion-region.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2965 | `render3d-subpart2-ch-contact-patch-slip-region.webp` | `models/subparts-ext/subpart2-ch-contact-patch-slip-region.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2966 | `render3d-subpart2-ch-damper-pressurized-gas-twin-tube-chamber.webp` | `models/subparts-ext/subpart2-ch-damper-pressurized-gas-twin-tube-chamber.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2967 | `render3d-subpart2-ch-disc-rotor-cast-iron-friction-faces.webp` | `models/subparts-ext/subpart2-ch-disc-rotor-cast-iron-friction-faces.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2968 | `render3d-subpart2-ch-front-control-arm-forged-arm-body.webp` | `models/subparts-ext/subpart2-ch-front-control-arm-forged-arm-body.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2969 | `render3d-subpart2-ch-front-control-arm-inner-pivot-bushings.webp` | `models/subparts-ext/subpart2-ch-front-control-arm-inner-pivot-bushings.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2970 | `render3d-subpart2-ch-front-fl-and-fr-steered-wheel-corners.webp` | `models/subparts-ext/subpart2-ch-front-fl-and-fr-steered-wheel-corners.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2971 | `render3d-subpart2-ch-front-subframe-perimeter-cradle-box.webp` | `models/subparts-ext/subpart2-ch-front-subframe-perimeter-cradle-box.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2972 | `render3d-subpart2-ch-front-subframe-steering-rack-and-powertrain-mount.webp` | `models/subparts-ext/subpart2-ch-front-subframe-steering-rack-and-powertrain-mount.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2973 | `render3d-subpart2-ch-hub-bearing-splined-drive-flange.webp` | `models/subparts-ext/subpart2-ch-hub-bearing-splined-drive-flange.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2974 | `render3d-subpart2-ch-hydraulic-lines-chassis-hardlines.webp` | `models/subparts-ext/subpart2-ch-hydraulic-lines-chassis-hardlines.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2975 | `render3d-subpart2-ch-hydraulic-lines-flexible-corner-hoses.webp` | `models/subparts-ext/subpart2-ch-hydraulic-lines-flexible-corner-hoses.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2976 | `render3d-subpart2-ch-ladder-frame-body-isolator-mounts.webp` | `models/subparts-ext/subpart2-ch-ladder-frame-body-isolator-mounts.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2977 | `render3d-subpart2-ch-ladder-frame-main-longitudinal-frame-rails.webp` | `models/subparts-ext/subpart2-ch-ladder-frame-main-longitudinal-frame-rails.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2978 | `render3d-subpart2-ch-ladder-frame-tubular-and-stamped-crossmembers.webp` | `models/subparts-ext/subpart2-ch-ladder-frame-tubular-and-stamped-crossmembers.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2979 | `render3d-subpart2-ch-master-cylinder-compensating-ports-and-reservoir.webp` | `models/subparts-ext/subpart2-ch-master-cylinder-compensating-ports-and-reservoir.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2980 | `render3d-subpart2-ch-pads-composite-friction-material.webp` | `models/subparts-ext/subpart2-ch-pads-composite-friction-material.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2981 | `render3d-subpart2-ch-pads-steel-backing-plate-and-shim.webp` | `models/subparts-ext/subpart2-ch-pads-steel-backing-plate-and-shim.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2982 | `render3d-subpart2-ch-pedal-booster-brake-force-booster.webp` | `models/subparts-ext/subpart2-ch-pedal-booster-brake-force-booster.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2983 | `render3d-subpart2-ch-pedal-booster-brake-pedal-lever.webp` | `models/subparts-ext/subpart2-ch-pedal-booster-brake-pedal-lever.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2984 | `render3d-subpart2-ch-powertrain-mounts-elastomeric-hydraulic-core.webp` | `models/subparts-ext/subpart2-ch-powertrain-mounts-elastomeric-hydraulic-core.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2985 | `render3d-subpart2-ch-powertrain-mounts-torque-strut-roll-restrictor.webp` | `models/subparts-ext/subpart2-ch-powertrain-mounts-torque-strut-roll-restrictor.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2986 | `render3d-subpart2-ch-rear-control-arm-lower-lateral-and-toe-links.webp` | `models/subparts-ext/subpart2-ch-rear-control-arm-lower-lateral-and-toe-links.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2987 | `render3d-subpart2-ch-rear-control-arm-trailing-link.webp` | `models/subparts-ext/subpart2-ch-rear-control-arm-trailing-link.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2988 | `render3d-subpart2-ch-rear-rl-and-rr-stabilizing-corners.webp` | `models/subparts-ext/subpart2-ch-rear-rl-and-rr-stabilizing-corners.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2989 | `render3d-subpart2-ch-rear-subframe-crossmember-carrier-frame.webp` | `models/subparts-ext/subpart2-ch-rear-subframe-crossmember-carrier-frame.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2990 | `render3d-subpart2-ch-rear-subframe-differential-e-axle-bushings.webp` | `models/subparts-ext/subpart2-ch-rear-subframe-differential-e-axle-bushings.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2991 | `render3d-subpart2-ch-rim-rim-barrel-and-bead-seats.webp` | `models/subparts-ext/subpart2-ch-rim-rim-barrel-and-bead-seats.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2992 | `render3d-subpart2-ch-rim-spoke-web-and-hub-flange.webp` | `models/subparts-ext/subpart2-ch-rim-spoke-web-and-hub-flange.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2993 | `render3d-subpart2-ch-tie-rod-inner-axial-ball-joint.webp` | `models/subparts-ext/subpart2-ch-tie-rod-inner-axial-ball-joint.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2994 | `render3d-subpart2-ch-tie-rod-outer-tie-rod-end.webp` | `models/subparts-ext/subpart2-ch-tie-rod-outer-tie-rod-end.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2995 | `render3d-subpart2-ch-tire-tread-compound-and-grooves.webp` | `models/subparts-ext/subpart2-ch-tire-tread-compound-and-grooves.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2996 | `render3d-subpart2-ch-unibody-front-and-rear-longitudinal-rails.webp` | `models/subparts-ext/subpart2-ch-unibody-front-and-rear-longitudinal-rails.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2997 | `render3d-subpart2-ch-unibody-rocker-sills-and-central-tunnel-fl.webp` | `models/subparts-ext/subpart2-ch-unibody-rocker-sills-and-central-tunnel-fl.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2998 | `render3d-subpart2-ch-unibody-strut-shock-towers-and-bulkhead.webp` | `models/subparts-ext/subpart2-ch-unibody-strut-shock-towers-and-bulkhead.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 2999 | `render3d-subpart2-dt-axle-shaft-front-left-splined-alloy-steel-shaft.webp` | `models/subparts-ext/subpart2-dt-axle-shaft-front-left-splined-alloy-steel-shaft.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3000 | `render3d-subpart2-dt-axle-shaft-front-right-alloy-steel-half-shaft.webp` | `models/subparts-ext/subpart2-dt-axle-shaft-front-right-alloy-steel-half-shaft.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3001 | `render3d-subpart2-dt-axle-shaft-rear-left-rear-half-shaft-bar.webp` | `models/subparts-ext/subpart2-dt-axle-shaft-rear-left-rear-half-shaft-bar.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3002 | `render3d-subpart2-dt-axle-shaft-rear-right-rear-half-shaft-bar.webp` | `models/subparts-ext/subpart2-dt-axle-shaft-rear-right-rear-half-shaft-bar.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3003 | `render3d-subpart2-dt-center-differential-inter-axle-differential-carrier.webp` | `models/subparts-ext/subpart2-dt-center-differential-inter-axle-differential-carrier.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3004 | `render3d-subpart2-dt-cv-joint-plunging-tripod-inboard.webp` | `models/subparts-ext/subpart2-dt-cv-joint-plunging-tripod-inboard.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3005 | `render3d-subpart2-dt-driveshaft-front-forward-propeller-tube.webp` | `models/subparts-ext/subpart2-dt-driveshaft-front-forward-propeller-tube.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3006 | `render3d-subpart2-dt-driveshaft-main-hollow-propeller-tube.webp` | `models/subparts-ext/subpart2-dt-driveshaft-main-hollow-propeller-tube.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3007 | `render3d-subpart2-dt-driveshaft-main-splined-slip-yoke.webp` | `models/subparts-ext/subpart2-dt-driveshaft-main-splined-slip-yoke.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3008 | `render3d-subpart2-dt-driveshaft-rear-rear-propeller-tube-and-slip-yoke.webp` | `models/subparts-ext/subpart2-dt-driveshaft-rear-rear-propeller-tube-and-slip-yoke.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3009 | `render3d-subpart2-dt-front-differential-4-10-1-heavy-duty-ring-and-pinion.webp` | `models/subparts-ext/subpart2-dt-front-differential-4-10-1-heavy-duty-ring-and-pinion.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3010 | `render3d-subpart2-dt-front-differential-carrier-and-spider-pinions.webp` | `models/subparts-ext/subpart2-dt-front-differential-carrier-and-spider-pinions.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3011 | `render3d-subpart2-dt-front-differential-coaxial-differential-carrier.webp` | `models/subparts-ext/subpart2-dt-front-differential-coaxial-differential-carrier.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3012 | `render3d-subpart2-dt-front-differential-matched-3-94-1-ring-and-pinion-spi.webp` | `models/subparts-ext/subpart2-dt-front-differential-matched-3-94-1-ring-and-pinion-spi.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3013 | `render3d-subpart2-dt-rear-differential-4-10-1-hypoid-gearset-and-spool-lo.webp` | `models/subparts-ext/subpart2-dt-rear-differential-4-10-1-hypoid-gearset-and-spool-lo.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3014 | `render3d-subpart2-dt-rear-differential-coaxial-spider-carrier.webp` | `models/subparts-ext/subpart2-dt-rear-differential-coaxial-spider-carrier.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3015 | `render3d-subpart2-dt-rear-differential-hypoid-pinion-and-ring-gear-3-94-1.webp` | `models/subparts-ext/subpart2-dt-rear-differential-hypoid-pinion-and-ring-gear-3-94-1.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3016 | `render3d-subpart2-dt-rear-differential-hypoid-ring-and-pinion-3-94-1.webp` | `models/subparts-ext/subpart2-dt-rear-differential-hypoid-ring-and-pinion-3-94-1.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3017 | `render3d-subpart2-ev-battery-motor-loop-inverter-and-stator-water-jackets.webp` | `models/subparts-ext/subpart2-ev-battery-motor-loop-inverter-and-stator-water-jackets.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3018 | `render3d-subpart2-ev-cell-module-series-parallel-weld-tabs.webp` | `models/subparts-ext/subpart2-ev-cell-module-series-parallel-weld-tabs.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3019 | `render3d-subpart2-ev-controller-cell-monitoring-ics-and-shunt-sens.webp` | `models/subparts-ext/subpart2-ev-controller-cell-monitoring-ics-and-shunt-sens.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3020 | `render3d-subpart2-ev-controller-contactor-and-isolation-logic.webp` | `models/subparts-ext/subpart2-ev-controller-contactor-and-isolation-logic.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3021 | `render3d-subpart2-ev-enclosure-bottom-skid-shield-and-crossbeams.webp` | `models/subparts-ext/subpart2-ev-enclosure-bottom-skid-shield-and-crossbeams.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3022 | `render3d-subpart2-ev-enclosure-extruded-side-impact-crush-rails.webp` | `models/subparts-ext/subpart2-ev-enclosure-extruded-side-impact-crush-rails.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3023 | `render3d-subpart2-ev-front-3-phase-copper-stator.webp` | `models/subparts-ext/subpart2-ev-front-3-phase-copper-stator.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3024 | `render3d-subpart2-ev-front-3-phase-igbt-sic-bridge.webp` | `models/subparts-ext/subpart2-ev-front-3-phase-igbt-sic-bridge.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3025 | `render3d-subpart2-ev-front-high-speed-rotor-and-shaft.webp` | `models/subparts-ext/subpart2-ev-front-high-speed-rotor-and-shaft.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3026 | `render3d-subpart2-ev-pack-integrated-cold-plate-and-hv-busba.webp` | `models/subparts-ext/subpart2-ev-pack-integrated-cold-plate-and-hv-busba.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3027 | `render3d-subpart2-ev-pack-lithium-ion-cell-modules.webp` | `models/subparts-ext/subpart2-ev-pack-lithium-ion-cell-modules.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3028 | `render3d-subpart2-ev-pdu-cabling-shielded-orange-hv-bus-cables.webp` | `models/subparts-ext/subpart2-ev-pdu-cabling-shielded-orange-hv-bus-cables.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3029 | `render3d-subpart2-ev-rear-phase-current-sensors.webp` | `models/subparts-ext/subpart2-ev-rear-phase-current-sensors.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3030 | `render3d-subpart2-ev-rear-stator-windings-and-cooling-jacket.webp` | `models/subparts-ext/subpart2-ev-rear-stator-windings-and-cooling-jacket.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3031 | `render3d-subpart2-ev-rear-v-shaped-interior-magnet-rotor.webp` | `models/subparts-ext/subpart2-ev-rear-v-shaped-interior-magnet-rotor.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3032 | `render3d-subpart2-ev-reduction-gearbox-front-motor-pinion-and-intermediate-shaf.webp` | `models/subparts-ext/subpart2-ev-reduction-gearbox-front-motor-pinion-and-intermediate-shaf.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3033 | `render3d-subpart2-ev-reduction-gearbox-front-output-bull-gear.webp` | `models/subparts-ext/subpart2-ev-reduction-gearbox-front-output-bull-gear.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3034 | `render3d-subpart2-ev-reduction-gearbox-rear-high-speed-input-pinion.webp` | `models/subparts-ext/subpart2-ev-reduction-gearbox-rear-high-speed-input-pinion.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3035 | `render3d-subpart2-ev-reduction-gearbox-rear-secondary-countershaft-and-differe.webp` | `models/subparts-ext/subpart2-ev-reduction-gearbox-rear-secondary-countershaft-and-differe.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3036 | `render3d-subpart2-ice-assembly-gas-exchange-top-end.webp` | `models/subparts-ext/subpart2-ice-assembly-gas-exchange-top-end.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3037 | `render3d-subpart2-ice-assembly-reciprocating-core.webp` | `models/subparts-ext/subpart2-ice-assembly-reciprocating-core.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3038 | `render3d-subpart2-ice-automatic-conceptual-planetary-gearsets-and-wet-clutche.webp` | `models/subparts-ext/subpart2-ice-automatic-conceptual-planetary-gearsets-and-wet-clutche.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3039 | `render3d-subpart2-ice-block-coolant-water-jackets.webp` | `models/subparts-ext/subpart2-ice-block-coolant-water-jackets.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3040 | `render3d-subpart2-ice-block-cylinder-bores-4x-86-mm.webp` | `models/subparts-ext/subpart2-ice-block-cylinder-bores-4x-86-mm.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3041 | `render3d-subpart2-ice-block-main-bearing-webs-and-bulkheads.webp` | `models/subparts-ext/subpart2-ice-block-main-bearing-webs-and-bulkheads.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3042 | `render3d-subpart2-ice-connecting-rod-i-beam-shank-and-split-big-end.webp` | `models/subparts-ext/subpart2-ice-connecting-rod-i-beam-shank-and-split-big-end.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3043 | `render3d-subpart2-ice-connecting-rod-small-end-and-wrist-pin-bush.webp` | `models/subparts-ext/subpart2-ice-connecting-rod-small-end-and-wrist-pin-bush.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3044 | `render3d-subpart2-ice-crankshaft-counterweights.webp` | `models/subparts-ext/subpart2-ice-crankshaft-counterweights.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3045 | `render3d-subpart2-ice-crankshaft-main-journals-and-crankpins.webp` | `models/subparts-ext/subpart2-ice-crankshaft-main-journals-and-crankpins.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3046 | `render3d-subpart2-ice-cylinder-head-intake-and-exhaust-ports.webp` | `models/subparts-ext/subpart2-ice-cylinder-head-intake-and-exhaust-ports.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3047 | `render3d-subpart2-ice-cylinder-head-pent-roof-combustion-chambers.webp` | `models/subparts-ext/subpart2-ice-cylinder-head-pent-roof-combustion-chambers.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3048 | `render3d-subpart2-ice-delivery-system-in-tank-electric-pump-and-pressure.webp` | `models/subparts-ext/subpart2-ice-delivery-system-in-tank-electric-pump-and-pressure.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3049 | `render3d-subpart2-ice-disc-pressure-plate-clutch-friction-disc.webp` | `models/subparts-ext/subpart2-ice-disc-pressure-plate-clutch-friction-disc.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3050 | `render3d-subpart2-ice-flywheel-inertia-mass-and-friction-surface.webp` | `models/subparts-ext/subpart2-ice-flywheel-inertia-mass-and-friction-surface.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3051 | `render3d-subpart2-ice-flywheel-starter-ring-gear.webp` | `models/subparts-ext/subpart2-ice-flywheel-starter-ring-gear.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3052 | `render3d-subpart2-ice-gear-set-input-layshaft-and-output-mainshaf.webp` | `models/subparts-ext/subpart2-ice-gear-set-input-layshaft-and-output-mainshaf.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3053 | `render3d-subpart2-ice-manifold-plenum-and-tuned-runners.webp` | `models/subparts-ext/subpart2-ice-manifold-plenum-and-tuned-runners.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3054 | `render3d-subpart2-ice-manifold-system-4-into-1-exhaust-header.webp` | `models/subparts-ext/subpart2-ice-manifold-system-4-into-1-exhaust-header.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3055 | `render3d-subpart2-ice-oil-circuit-oil-sump-and-pickup-strainer.webp` | `models/subparts-ext/subpart2-ice-oil-circuit-oil-sump-and-pickup-strainer.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3056 | `render3d-subpart2-ice-radiator-loop-aluminum-crossflow-radiator.webp` | `models/subparts-ext/subpart2-ice-radiator-loop-aluminum-crossflow-radiator.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3057 | `render3d-subpart2-ice-transaxle-helical-final-drive-3-94-1.webp` | `models/subparts-ext/subpart2-ice-transaxle-helical-final-drive-3-94-1.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3058 | `render3d-subpart2-ice-transaxle-parallel-6-speed-gear-shafts.webp` | `models/subparts-ext/subpart2-ice-transaxle-parallel-6-speed-gear-shafts.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |
| 3059 | `render3d-subpart2-ice-valvetrain-overhead-camshafts.webp` | `models/subparts-ext/subpart2-ice-valvetrain-overhead-camshafts.glb` | `ComponentInspectorPanel.tsx` Tab `Internal Anatomy` & tooltip hover sub-part |

### 70C. 14 Render Studio 3D Hero Close-Up Cutaways (`public/assets/renders/cutaways-3d/...`, `640×400` WebP)

| # | Nama File Target | Sumber Mesh `.glb` | Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 3060 | `render3d-cutaway-automatic-torque-converter-planetary.webp` | `models/cutaways/cutaway-automatic-torque-converter-planetary.glb` | `VehicleAnatomyPage.tsx`, `OverviewPage.tsx` & `LibraryPage.tsx` hero preview |
| 3061 | `render3d-cutaway-brake-caliper-vented-rotor.webp` | `models/cutaways/cutaway-brake-caliper-vented-rotor.glb` | `VehicleAnatomyPage.tsx`, `OverviewPage.tsx` & `LibraryPage.tsx` hero preview |
| 3062 | `render3d-cutaway-diff-locked-spool.webp` | `models/cutaways/cutaway-diff-locked-spool.glb` | `VehicleAnatomyPage.tsx`, `OverviewPage.tsx` & `LibraryPage.tsx` hero preview |
| 3063 | `render3d-cutaway-diff-lsd-clutchpack.webp` | `models/cutaways/cutaway-diff-lsd-clutchpack.glb` | `VehicleAnatomyPage.tsx`, `OverviewPage.tsx` & `LibraryPage.tsx` hero preview |
| 3064 | `render3d-cutaway-diff-open-bevel.webp` | `models/cutaways/cutaway-diff-open-bevel.glb` | `VehicleAnatomyPage.tsx`, `OverviewPage.tsx` & `LibraryPage.tsx` hero preview |
| 3065 | `render3d-cutaway-ev-battery-cell-thermal.webp` | `models/cutaways/cutaway-ev-battery-cell-thermal.glb` | `VehicleAnatomyPage.tsx`, `OverviewPage.tsx` & `LibraryPage.tsx` hero preview |
| 3066 | `render3d-cutaway-ev-induction-squirrel-cage.webp` | `models/cutaways/cutaway-ev-induction-squirrel-cage.glb` | `VehicleAnatomyPage.tsx`, `OverviewPage.tsx` & `LibraryPage.tsx` hero preview |
| 3067 | `render3d-cutaway-ev-inverter-igbt-sic.webp` | `models/cutaways/cutaway-ev-inverter-igbt-sic.glb` | `VehicleAnatomyPage.tsx`, `OverviewPage.tsx` & `LibraryPage.tsx` hero preview |
| 3068 | `render3d-cutaway-ev-pmsm-rotor-stator.webp` | `models/cutaways/cutaway-ev-pmsm-rotor-stator.glb` | `VehicleAnatomyPage.tsx`, `OverviewPage.tsx` & `LibraryPage.tsx` hero preview |
| 3069 | `render3d-cutaway-gearbox-6spd-synchromesh.webp` | `models/cutaways/cutaway-gearbox-6spd-synchromesh.glb` | `VehicleAnatomyPage.tsx`, `OverviewPage.tsx` & `LibraryPage.tsx` hero preview |
| 3070 | `render3d-cutaway-ice-single-cylinder-4stroke.webp` | `models/cutaways/cutaway-ice-single-cylinder-4stroke.glb` | `VehicleAnatomyPage.tsx`, `OverviewPage.tsx` & `LibraryPage.tsx` hero preview |
| 3071 | `render3d-cutaway-rzeppa-cv-joint.webp` | `models/cutaways/cutaway-rzeppa-cv-joint.glb` | `VehicleAnatomyPage.tsx`, `OverviewPage.tsx` & `LibraryPage.tsx` hero preview |
| 3072 | `render3d-cutaway-steering-rack-pinion.webp` | `models/cutaways/cutaway-steering-rack-pinion.glb` | `VehicleAnatomyPage.tsx`, `OverviewPage.tsx` & `LibraryPage.tsx` hero preview |
| 3073 | `render3d-cutaway-transfer-case-2h-4h-4l.webp` | `models/cutaways/cutaway-transfer-case-2h-4h-4l.glb` | `VehicleAnatomyPage.tsx`, `OverviewPage.tsx` & `LibraryPage.tsx` hero preview |

### 70D. 24 Render Studio 3D Hardware Detail-Kit (`public/assets/renders/detail-kit-3d/...`, `480×300` WebP)

| # | Nama File Target | Sumber Mesh `.glb` | Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 3074 | `render3d-detail-3phase-busbar-lug.webp` | `models/detail-kit/detail-3phase-busbar-lug.glb` | `ComponentInspectorPanel.tsx` & katalog BOM hardware mekanis/HV |
| 3075 | `render3d-detail-banjo-brake-fitting.webp` | `models/detail-kit/detail-banjo-brake-fitting.glb` | `ComponentInspectorPanel.tsx` & katalog BOM hardware mekanis/HV |
| 3076 | `render3d-detail-battery-tie-rod-bolt.webp` | `models/detail-kit/detail-battery-tie-rod-bolt.glb` | `ComponentInspectorPanel.tsx` & katalog BOM hardware mekanis/HV |
| 3077 | `render3d-detail-braided-hose-clamp.webp` | `models/detail-kit/detail-braided-hose-clamp.glb` | `ComponentInspectorPanel.tsx` & katalog BOM hardware mekanis/HV |
| 3078 | `render3d-detail-castle-nut-cotter-pin.webp` | `models/detail-kit/detail-castle-nut-cotter-pin.glb` | `ComponentInspectorPanel.tsx` & katalog BOM hardware mekanis/HV |
| 3079 | `render3d-detail-coolant-ntc-probe.webp` | `models/detail-kit/detail-coolant-ntc-probe.glb` | `ComponentInspectorPanel.tsx` & katalog BOM hardware mekanis/HV |
| 3080 | `render3d-detail-copper-crush-washer.webp` | `models/detail-kit/detail-copper-crush-washer.glb` | `ComponentInspectorPanel.tsx` & katalog BOM hardware mekanis/HV |
| 3081 | `render3d-detail-exhaust-rubber-hanger.webp` | `models/detail-kit/detail-exhaust-rubber-hanger.glb` | `ComponentInspectorPanel.tsx` & katalog BOM hardware mekanis/HV |
| 3082 | `render3d-detail-fuel-quick-disconnect.webp` | `models/detail-kit/detail-fuel-quick-disconnect.glb` | `ComponentInspectorPanel.tsx` & katalog BOM hardware mekanis/HV |
| 3083 | `render3d-detail-hall-wheel-speed-pickup.webp` | `models/detail-kit/detail-hall-wheel-speed-pickup.glb` | `ComponentInspectorPanel.tsx` & katalog BOM hardware mekanis/HV |
| 3084 | `render3d-detail-helical-gear-blank.webp` | `models/detail-kit/detail-helical-gear-blank.glb` | `ComponentInspectorPanel.tsx` & katalog BOM hardware mekanis/HV |
| 3085 | `render3d-detail-hex-flange-bolt-m10.webp` | `models/detail-kit/detail-hex-flange-bolt-m10.glb` | `ComponentInspectorPanel.tsx` & katalog BOM hardware mekanis/HV |
| 3086 | `render3d-detail-hv-deutsch-connector.webp` | `models/detail-kit/detail-hv-deutsch-connector.glb` | `ComponentInspectorPanel.tsx` & katalog BOM hardware mekanis/HV |
| 3087 | `render3d-detail-internal-snap-circlip.webp` | `models/detail-kit/detail-internal-snap-circlip.glb` | `ComponentInspectorPanel.tsx` & katalog BOM hardware mekanis/HV |
| 3088 | `render3d-detail-knock-piezo-sensor.webp` | `models/detail-kit/detail-knock-piezo-sensor.glb` | `ComponentInspectorPanel.tsx` & katalog BOM hardware mekanis/HV |
| 3089 | `render3d-detail-maf-hotwire-sensor.webp` | `models/detail-kit/detail-maf-hotwire-sensor.glb` | `ComponentInspectorPanel.tsx` & katalog BOM hardware mekanis/HV |
| 3090 | `render3d-detail-needle-roller-cage.webp` | `models/detail-kit/detail-needle-roller-cage.glb` | `ComponentInspectorPanel.tsx` & katalog BOM hardware mekanis/HV |
| 3091 | `render3d-detail-o2-lambda-sensor.webp` | `models/detail-kit/detail-o2-lambda-sensor.glb` | `ComponentInspectorPanel.tsx` & katalog BOM hardware mekanis/HV |
| 3092 | `render3d-detail-oil-pressure-sender.webp` | `models/detail-kit/detail-oil-pressure-sender.glb` | `ComponentInspectorPanel.tsx` & katalog BOM hardware mekanis/HV |
| 3093 | `render3d-detail-serpentine-drive-belt.webp` | `models/detail-kit/detail-serpentine-drive-belt.glb` | `ComponentInspectorPanel.tsx` & katalog BOM hardware mekanis/HV |
| 3094 | `render3d-detail-silicone-radiator-coupler.webp` | `models/detail-kit/detail-silicone-radiator-coupler.glb` | `ComponentInspectorPanel.tsx` & katalog BOM hardware mekanis/HV |
| 3095 | `render3d-detail-tapered-roller-bearing.webp` | `models/detail-kit/detail-tapered-roller-bearing.glb` | `ComponentInspectorPanel.tsx` & katalog BOM hardware mekanis/HV |
| 3096 | `render3d-detail-thermal-gap-pad-sheet.webp` | `models/detail-kit/detail-thermal-gap-pad-sheet.glb` | `ComponentInspectorPanel.tsx` & katalog BOM hardware mekanis/HV |
| 3097 | `render3d-detail-vband-exhaust-clamp.webp` | `models/detail-kit/detail-vband-exhaust-clamp.glb` | `ComponentInspectorPanel.tsx` & katalog BOM hardware mekanis/HV |

### 70E. 15 Render Studio 3D Roadmap Next-Gen (`public/assets/renders/roadmap-3d/...`, `640×400` WebP)

| # | Nama File Target | Sumber Mesh `.glb` | Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 3098 | `render3d-model-ev-tri-motor-torque-vectoring.webp` | `roadmap/model-ev-tri-motor-torque-vectoring.glb` | `OverviewPage.tsx` (V1.2–V2.0 preview cards) & `IMPLEMENTATION_ROADMAP.md` |
| 3099 | `render3d-model-hev-ecvt-power-split.webp` | `roadmap/model-hev-ecvt-power-split.glb` | `OverviewPage.tsx` (V1.2–V2.0 preview cards) & `IMPLEMENTATION_ROADMAP.md` |
| 3100 | `render3d-overlay-3d-esc-brake-intervention.webp` | `roadmap/overlay-3d-esc-brake-intervention.glb` | `OverviewPage.tsx` (V1.2–V2.0 preview cards) & `IMPLEMENTATION_ROADMAP.md` |
| 3101 | `render3d-v2-model-800v-sic-dual-inverter.webp` | `roadmap/v2-models/v2-model-800v-sic-dual-inverter.glb` | `OverviewPage.tsx` (V1.2–V2.0 preview cards) & `IMPLEMENTATION_ROADMAP.md` |
| 3102 | `render3d-v2-model-active-aero-rear-wing.webp` | `roadmap/v2-models/v2-model-active-aero-rear-wing.glb` | `OverviewPage.tsx` (V1.2–V2.0 preview cards) & `IMPLEMENTATION_ROADMAP.md` |
| 3103 | `render3d-v2-model-active-air-spring-strut.webp` | `roadmap/v2-models/v2-model-active-air-spring-strut.glb` | `OverviewPage.tsx` (V1.2–V2.0 preview cards) & `IMPLEMENTATION_ROADMAP.md` |
| 3104 | `render3d-v2-model-brake-by-wire-emb.webp` | `roadmap/v2-models/v2-model-brake-by-wire-emb.glb` | `OverviewPage.tsx` (V1.2–V2.0 preview cards) & `IMPLEMENTATION_ROADMAP.md` |
| 3105 | `render3d-v2-model-dual-clutch-dct-cutaway.webp` | `roadmap/v2-models/v2-model-dual-clutch-dct-cutaway.glb` | `OverviewPage.tsx` (V1.2–V2.0 preview cards) & `IMPLEMENTATION_ROADMAP.md` |
| 3106 | `render3d-v2-model-heat-pump-octovalve.webp` | `roadmap/v2-models/v2-model-heat-pump-octovalve.glb` | `OverviewPage.tsx` (V1.2–V2.0 preview cards) & `IMPLEMENTATION_ROADMAP.md` |
| 3107 | `render3d-v2-model-hydrogen-fcev-stack.webp` | `roadmap/v2-models/v2-model-hydrogen-fcev-stack.glb` | `OverviewPage.tsx` (V1.2–V2.0 preview cards) & `IMPLEMENTATION_ROADMAP.md` |
| 3108 | `render3d-v2-model-in-wheel-hub-motor.webp` | `roadmap/v2-models/v2-model-in-wheel-hub-motor.glb` | `OverviewPage.tsx` (V1.2–V2.0 preview cards) & `IMPLEMENTATION_ROADMAP.md` |
| 3109 | `render3d-v2-model-rear-wheel-steering.webp` | `roadmap/v2-models/v2-model-rear-wheel-steering.glb` | `OverviewPage.tsx` (V1.2–V2.0 preview cards) & `IMPLEMENTATION_ROADMAP.md` |
| 3110 | `render3d-v2-model-solid-state-cell-pack.webp` | `roadmap/v2-models/v2-model-solid-state-cell-pack.glb` | `OverviewPage.tsx` (V1.2–V2.0 preview cards) & `IMPLEMENTATION_ROADMAP.md` |
| 3111 | `render3d-v2-model-torsional-crank-damper.webp` | `roadmap/v2-models/v2-model-torsional-crank-damper.glb` | `OverviewPage.tsx` (V1.2–V2.0 preview cards) & `IMPLEMENTATION_ROADMAP.md` |
| 3112 | `render3d-v2-model-vgt-turbocharger-cutaway.webp` | `roadmap/v2-models/v2-model-vgt-turbocharger-cutaway.glb` | `OverviewPage.tsx` (V1.2–V2.0 preview cards) & `IMPLEMENTATION_ROADMAP.md` |

---

## Kategori 71 — 76 Kartu Matriks Kehadiran 7-Konfigurasi & Antarmuka Port I/O Komponen (`component-ports/`) (76 Aset)

**Status Saat Ini:** Setiap komponen di `apps/web/src/data/components.ts` membawa daftar `vehicleConfigurations[]` dan spesifikasi antarmuka `inputs[]`/`outputs[]` (besaran fisika + satuan SI). Kategori 71 menyusun 76 kartu matriks visual (`480×160` SVG) untuk `ComponentInspectorPanel.tsx` Tab `Overview` & `Systems & Limits`.

| # | Nama File Target (`public/assets/diagrams/component-ports/...`) | ID Komponen (`components.ts`) | Konten Visual & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 3113 | `ports-vehicle-structure-unibody.svg` | `vehicle.structure.unibody` | Matriks kehadiran 7-config & port I/O SI untuk **Unibody Monocoque Shell** → `ComponentInspectorPanel.tsx` |
| 3114 | `ports-vehicle-structure-ladder-frame.svg` | `vehicle.structure.ladder-frame` | Matriks kehadiran 7-config & port I/O SI untuk **Body-on-Frame Ladder Chassis** → `ComponentInspectorPanel.tsx` |
| 3115 | `ports-vehicle-structure-front-subframe.svg` | `vehicle.structure.front-subframe` | Matriks kehadiran 7-config & port I/O SI untuk **Front Subframe Cradle** → `ComponentInspectorPanel.tsx` |
| 3116 | `ports-vehicle-structure-rear-subframe.svg` | `vehicle.structure.rear-subframe` | Matriks kehadiran 7-config & port I/O SI untuk **Rear Subframe Cradle** → `ComponentInspectorPanel.tsx` |
| 3117 | `ports-vehicle-structure-powertrain-mounts.svg` | `vehicle.structure.powertrain-mounts` | Matriks kehadiran 7-config & port I/O SI untuk **Engine / E-Axle Elastic Mounts** → `ComponentInspectorPanel.tsx` |
| 3118 | `ports-ice-engine-assembly.svg` | `ice.engine.assembly` | Matriks kehadiran 7-config & port I/O SI untuk **2.0L Inline-4 Gasoline Engine** → `ComponentInspectorPanel.tsx` |
| 3119 | `ports-ice-engine-block.svg` | `ice.engine.block` | Matriks kehadiran 7-config & port I/O SI untuk **Engine Cylinder Block** → `ComponentInspectorPanel.tsx` |
| 3120 | `ports-ice-engine-cylinder-head.svg` | `ice.engine.cylinder-head` | Matriks kehadiran 7-config & port I/O SI untuk **DOHC Cylinder Head** → `ComponentInspectorPanel.tsx` |
| 3121 | `ports-ice-engine-piston.svg` | `ice.engine.piston` | Matriks kehadiran 7-config & port I/O SI untuk **Piston Assembly** → `ComponentInspectorPanel.tsx` |
| 3122 | `ports-ice-engine-connecting-rod.svg` | `ice.engine.connecting-rod` | Matriks kehadiran 7-config & port I/O SI untuk **Connecting Rod** → `ComponentInspectorPanel.tsx` |
| 3123 | `ports-ice-engine-crankshaft.svg` | `ice.engine.crankshaft` | Matriks kehadiran 7-config & port I/O SI untuk **Crankshaft** → `ComponentInspectorPanel.tsx` |
| 3124 | `ports-ice-engine-valvetrain.svg` | `ice.engine.valvetrain` | Matriks kehadiran 7-config & port I/O SI untuk **Camshaft & Valvetrain** → `ComponentInspectorPanel.tsx` |
| 3125 | `ports-ice-intake-manifold.svg` | `ice.intake.manifold` | Matriks kehadiran 7-config & port I/O SI untuk **Intake Manifold & Throttle Body** → `ComponentInspectorPanel.tsx` |
| 3126 | `ports-ice-fuel-delivery-system.svg` | `ice.fuel.delivery-system` | Matriks kehadiran 7-config & port I/O SI untuk **Fuel Tank, Pump & Injectors** → `ComponentInspectorPanel.tsx` |
| 3127 | `ports-ice-exhaust-manifold-system.svg` | `ice.exhaust.manifold-system` | Matriks kehadiran 7-config & port I/O SI untuk **Exhaust Manifold & Catalytic Pipe** → `ComponentInspectorPanel.tsx` |
| 3128 | `ports-ice-cooling-radiator-loop.svg` | `ice.cooling.radiator-loop` | Matriks kehadiran 7-config & port I/O SI untuk **Liquid Cooling Radiator & Water Pump** → `ComponentInspectorPanel.tsx` |
| 3129 | `ports-ice-lubrication-oil-circuit.svg` | `ice.lubrication.oil-circuit` | Matriks kehadiran 7-config & port I/O SI untuk **Oil Sump, Pump & Galleries** → `ComponentInspectorPanel.tsx` |
| 3130 | `ports-ev-battery-pack.svg` | `ev.battery.pack` | Matriks kehadiran 7-config & port I/O SI untuk **High-Voltage Traction Battery Pack** → `ComponentInspectorPanel.tsx` |
| 3131 | `ports-ev-battery-enclosure.svg` | `ev.battery.enclosure` | Matriks kehadiran 7-config & port I/O SI untuk **Structural Battery Tray & Shield** → `ComponentInspectorPanel.tsx` |
| 3132 | `ports-ev-battery-cell-module.svg` | `ev.battery.cell-module` | Matriks kehadiran 7-config & port I/O SI untuk **Battery Cell Modules** → `ComponentInspectorPanel.tsx` |
| 3133 | `ports-ev-bms-controller.svg` | `ev.bms.controller` | Matriks kehadiran 7-config & port I/O SI untuk **Battery Management System (BMS)** → `ComponentInspectorPanel.tsx` |
| 3134 | `ports-ev-hv-pdu-cabling.svg` | `ev.hv.pdu-cabling` | Matriks kehadiran 7-config & port I/O SI untuk **HV Junction Box & Bus Cabling** → `ComponentInspectorPanel.tsx` |
| 3135 | `ports-ev-thermal-battery-motor-loop.svg` | `ev.thermal.battery-motor-loop` | Matriks kehadiran 7-config & port I/O SI untuk **EV Liquid Thermal Loop** → `ComponentInspectorPanel.tsx` |
| 3136 | `ports-ev-inverter-front.svg` | `ev.inverter.front` | Matriks kehadiran 7-config & port I/O SI untuk **Front Traction Inverter** → `ComponentInspectorPanel.tsx` |
| 3137 | `ports-ev-inverter-rear.svg` | `ev.inverter.rear` | Matriks kehadiran 7-config & port I/O SI untuk **Rear Traction Inverter** → `ComponentInspectorPanel.tsx` |
| 3138 | `ports-ev-motor-front.svg` | `ev.motor.front` | Matriks kehadiran 7-config & port I/O SI untuk **Front E-Axle Traction Motor** → `ComponentInspectorPanel.tsx` |
| 3139 | `ports-ev-motor-rear.svg` | `ev.motor.rear` | Matriks kehadiran 7-config & port I/O SI untuk **Rear E-Axle Traction Motor** → `ComponentInspectorPanel.tsx` |
| 3140 | `ports-ev-motor-pmsm.svg` | `ev.motor.pmsm` | Matriks kehadiran 7-config & port I/O SI untuk **PMSM Architecture Reference** → `ComponentInspectorPanel.tsx` |
| 3141 | `ports-ev-motor-induction.svg` | `ev.motor.induction` | Matriks kehadiran 7-config & port I/O SI untuk **AC Induction Motor (Concept Variant)** → `ComponentInspectorPanel.tsx` |
| 3142 | `ports-ice-clutch-flywheel.svg` | `ice.clutch.flywheel` | Matriks kehadiran 7-config & port I/O SI untuk **Engine Flywheel** → `ComponentInspectorPanel.tsx` |
| 3143 | `ports-ice-clutch-disc-pressure-plate.svg` | `ice.clutch.disc-pressure-plate` | Matriks kehadiran 7-config & port I/O SI untuk **Friction Clutch Disc & Pressure Plate** → `ComponentInspectorPanel.tsx` |
| 3144 | `ports-ice-transmission-manual-gear-set.svg` | `ice.transmission.manual.gear-set` | Matriks kehadiran 7-config & port I/O SI untuk **6-Speed Manual Gearbox** → `ComponentInspectorPanel.tsx` |
| 3145 | `ports-ice-transmission-transaxle.svg` | `ice.transmission.transaxle` | Matriks kehadiran 7-config & port I/O SI untuk **Integrated Front Transaxle** → `ComponentInspectorPanel.tsx` |
| 3146 | `ports-ice-transmission-automatic-conceptual.svg` | `ice.transmission.automatic-conceptual` | Matriks kehadiran 7-config & port I/O SI untuk **Automatic Transmission (Conceptual)** → `ComponentInspectorPanel.tsx` |
| 3147 | `ports-ev-transmission-reduction-gearbox-front.svg` | `ev.transmission.reduction-gearbox-front` | Matriks kehadiran 7-config & port I/O SI untuk **Front Single-Speed Reduction Gearbox** → `ComponentInspectorPanel.tsx` |
| 3148 | `ports-ev-transmission-reduction-gearbox-rear.svg` | `ev.transmission.reduction-gearbox-rear` | Matriks kehadiran 7-config & port I/O SI untuk **Rear Single-Speed Reduction Gearbox** → `ComponentInspectorPanel.tsx` |
| 3149 | `ports-drivetrain-common-universal-joint.svg` | `drivetrain.common.universal-joint` | Matriks kehadiran 7-config & port I/O SI untuk **Universal Joint (U-Joint)** → `ComponentInspectorPanel.tsx` |
| 3150 | `ports-drivetrain-common-driveshaft-main.svg` | `drivetrain.common.driveshaft-main` | Matriks kehadiran 7-config & port I/O SI untuk **Main Longitudinal Driveshaft** → `ComponentInspectorPanel.tsx` |
| 3151 | `ports-drivetrain-common-driveshaft-front.svg` | `drivetrain.common.driveshaft-front` | Matriks kehadiran 7-config & port I/O SI untuk **Front Propeller Shaft** → `ComponentInspectorPanel.tsx` |
| 3152 | `ports-drivetrain-common-driveshaft-rear.svg` | `drivetrain.common.driveshaft-rear` | Matriks kehadiran 7-config & port I/O SI untuk **Rear Propeller Shaft** → `ComponentInspectorPanel.tsx` |
| 3153 | `ports-drivetrain-fwd-front-differential.svg` | `drivetrain.fwd.front-differential` | Matriks kehadiran 7-config & port I/O SI untuk **ICE FWD Front Differential** → `ComponentInspectorPanel.tsx` |
| 3154 | `ports-drivetrain-rwd-rear-differential.svg` | `drivetrain.rwd.rear-differential` | Matriks kehadiran 7-config & port I/O SI untuk **ICE RWD Rear Differential** → `ComponentInspectorPanel.tsx` |
| 3155 | `ports-drivetrain-awd-center-differential.svg` | `drivetrain.awd.center-differential` | Matriks kehadiran 7-config & port I/O SI untuk **AWD Center Differential** → `ComponentInspectorPanel.tsx` |
| 3156 | `ports-drivetrain-awd-front-differential.svg` | `drivetrain.awd.front-differential` | Matriks kehadiran 7-config & port I/O SI untuk **AWD Front Differential** → `ComponentInspectorPanel.tsx` |
| 3157 | `ports-drivetrain-awd-rear-differential.svg` | `drivetrain.awd.rear-differential` | Matriks kehadiran 7-config & port I/O SI untuk **AWD Rear Differential** → `ComponentInspectorPanel.tsx` |
| 3158 | `ports-drivetrain-4wd-transfer-case.svg` | `drivetrain.4wd.transfer-case` | Matriks kehadiran 7-config & port I/O SI untuk **4WD Transfer Case (2H / 4H / 4L)** → `ComponentInspectorPanel.tsx` |
| 3159 | `ports-drivetrain-4wd-front-differential.svg` | `drivetrain.4wd.front-differential` | Matriks kehadiran 7-config & port I/O SI untuk **4WD Front Differential** → `ComponentInspectorPanel.tsx` |
| 3160 | `ports-drivetrain-4wd-rear-differential.svg` | `drivetrain.4wd.rear-differential` | Matriks kehadiran 7-config & port I/O SI untuk **4WD Rear Differential** → `ComponentInspectorPanel.tsx` |
| 3161 | `ports-drivetrain-ev-front-differential.svg` | `drivetrain.ev.front-differential` | Matriks kehadiran 7-config & port I/O SI untuk **EV Front Differential** → `ComponentInspectorPanel.tsx` |
| 3162 | `ports-drivetrain-ev-rear-differential.svg` | `drivetrain.ev.rear-differential` | Matriks kehadiran 7-config & port I/O SI untuk **EV Rear Differential** → `ComponentInspectorPanel.tsx` |
| 3163 | `ports-drivetrain-common-cv-joint.svg` | `drivetrain.common.cv-joint` | Matriks kehadiran 7-config & port I/O SI untuk **Constant-Velocity (CV) Joint** → `ComponentInspectorPanel.tsx` |
| 3164 | `ports-drivetrain-common-axle-shaft-front-left.svg` | `drivetrain.common.axle-shaft-front-left` | Matriks kehadiran 7-config & port I/O SI untuk **Front-Left Half-Shaft** → `ComponentInspectorPanel.tsx` |
| 3165 | `ports-drivetrain-common-axle-shaft-front-right.svg` | `drivetrain.common.axle-shaft-front-right` | Matriks kehadiran 7-config & port I/O SI untuk **Front-Right Half-Shaft** → `ComponentInspectorPanel.tsx` |
| 3166 | `ports-drivetrain-common-axle-shaft-rear-left.svg` | `drivetrain.common.axle-shaft-rear-left` | Matriks kehadiran 7-config & port I/O SI untuk **Rear-Left Axle Shaft** → `ComponentInspectorPanel.tsx` |
| 3167 | `ports-drivetrain-common-axle-shaft-rear-right.svg` | `drivetrain.common.axle-shaft-rear-right` | Matriks kehadiran 7-config & port I/O SI untuk **Rear-Right Axle Shaft** → `ComponentInspectorPanel.tsx` |
| 3168 | `ports-vehicle-suspension-front-control-arm.svg` | `vehicle.suspension.front-control-arm` | Matriks kehadiran 7-config & port I/O SI untuk **Front Control Arms** → `ComponentInspectorPanel.tsx` |
| 3169 | `ports-vehicle-suspension-rear-control-arm.svg` | `vehicle.suspension.rear-control-arm` | Matriks kehadiran 7-config & port I/O SI untuk **Rear Multi-Link Arms** → `ComponentInspectorPanel.tsx` |
| 3170 | `ports-vehicle-suspension-coil-spring.svg` | `vehicle.suspension.coil-spring` | Matriks kehadiran 7-config & port I/O SI untuk **Helical Coil Springs** → `ComponentInspectorPanel.tsx` |
| 3171 | `ports-vehicle-suspension-damper.svg` | `vehicle.suspension.damper` | Matriks kehadiran 7-config & port I/O SI untuk **Hydraulic Telescopic Dampers** → `ComponentInspectorPanel.tsx` |
| 3172 | `ports-vehicle-suspension-anti-roll-bar.svg` | `vehicle.suspension.anti-roll-bar` | Matriks kehadiran 7-config & port I/O SI untuk **Anti-Roll Stabilizer Bar** → `ComponentInspectorPanel.tsx` |
| 3173 | `ports-vehicle-steering-column-wheel.svg` | `vehicle.steering.column-wheel` | Matriks kehadiran 7-config & port I/O SI untuk **Steering Column & Wheel** → `ComponentInspectorPanel.tsx` |
| 3174 | `ports-vehicle-steering-rack-pinion.svg` | `vehicle.steering.rack-pinion` | Matriks kehadiran 7-config & port I/O SI untuk **Rack-and-Pinion Steering Gear** → `ComponentInspectorPanel.tsx` |
| 3175 | `ports-vehicle-steering-tie-rod.svg` | `vehicle.steering.tie-rod` | Matriks kehadiran 7-config & port I/O SI untuk **Steering Tie Rods** → `ComponentInspectorPanel.tsx` |
| 3176 | `ports-vehicle-braking-pedal-booster.svg` | `vehicle.braking.pedal-booster` | Matriks kehadiran 7-config & port I/O SI untuk **Brake Pedal & Booster** → `ComponentInspectorPanel.tsx` |
| 3177 | `ports-vehicle-braking-master-cylinder.svg` | `vehicle.braking.master-cylinder` | Matriks kehadiran 7-config & port I/O SI untuk **Tandem Brake Master Cylinder** → `ComponentInspectorPanel.tsx` |
| 3178 | `ports-vehicle-braking-abs-modulator.svg` | `vehicle.braking.abs-modulator` | Matriks kehadiran 7-config & port I/O SI untuk **ABS Hydraulic Modulator** → `ComponentInspectorPanel.tsx` |
| 3179 | `ports-vehicle-braking-hydraulic-lines.svg` | `vehicle.braking.hydraulic-lines` | Matriks kehadiran 7-config & port I/O SI untuk **Brake Hydraulic Circuit & Lines** → `ComponentInspectorPanel.tsx` |
| 3180 | `ports-vehicle-braking-caliper.svg` | `vehicle.braking.caliper` | Matriks kehadiran 7-config & port I/O SI untuk **Hydraulic Brake Caliper** → `ComponentInspectorPanel.tsx` |
| 3181 | `ports-vehicle-braking-pads.svg` | `vehicle.braking.pads` | Matriks kehadiran 7-config & port I/O SI untuk **Friction Brake Pads** → `ComponentInspectorPanel.tsx` |
| 3182 | `ports-vehicle-braking-disc-rotor.svg` | `vehicle.braking.disc-rotor` | Matriks kehadiran 7-config & port I/O SI untuk **Vented Cast-Iron Disc Rotors** → `ComponentInspectorPanel.tsx` |
| 3183 | `ports-vehicle-wheel-rim.svg` | `vehicle.wheel.rim` | Matriks kehadiran 7-config & port I/O SI untuk **Alloy Wheel Rim** → `ComponentInspectorPanel.tsx` |
| 3184 | `ports-vehicle-wheel-hub-bearing.svg` | `vehicle.wheel.hub-bearing` | Matriks kehadiran 7-config & port I/O SI untuk **Wheel Hub & Bearing Unit** → `ComponentInspectorPanel.tsx` |
| 3185 | `ports-vehicle-wheel-tire.svg` | `vehicle.wheel.tire` | Matriks kehadiran 7-config & port I/O SI untuk **Pneumatic Radial Tire** → `ComponentInspectorPanel.tsx` |
| 3186 | `ports-vehicle-wheel-contact-patch.svg` | `vehicle.wheel.contact-patch` | Matriks kehadiran 7-config & port I/O SI untuk **Tire-Road Contact Patch** → `ComponentInspectorPanel.tsx` |
| 3187 | `ports-vehicle-axle-front.svg` | `vehicle.axle.front` | Matriks kehadiran 7-config & port I/O SI untuk **Front Axle Assembly** → `ComponentInspectorPanel.tsx` |
| 3188 | `ports-vehicle-axle-rear.svg` | `vehicle.axle.rear` | Matriks kehadiran 7-config & port I/O SI untuk **Rear Axle Assembly** → `ComponentInspectorPanel.tsx` |

---

## Kategori 72 — 76 Kartu Diagnosa Mode Kegagalan & Batas Stres Komponen (`component-fmea/`) (76 Aset)

**Status Saat Ini:** Melengkapi Tab `Systems & Limits` di `ComponentInspectorPanel.tsx` dan studi rekayasa di `InsightsPage.tsx` dengan analisis FMEA ringkas (*Failure Mode → Physical Cause → Telemetry Symptom → Engineering Safeguard*) untuk seluruh 76 komponen kanonik (`480×160` SVG).

| # | Nama File Target (`public/assets/diagrams/component-fmea/...`) | ID Komponen (`components.ts`) | Konten Visual & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 3189 | `fmea-vehicle-structure-unibody.svg` | `vehicle.structure.unibody` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Unibody Monocoque Shell** → `ComponentInspectorPanel.tsx` |
| 3190 | `fmea-vehicle-structure-ladder-frame.svg` | `vehicle.structure.ladder-frame` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Body-on-Frame Ladder Chassis** → `ComponentInspectorPanel.tsx` |
| 3191 | `fmea-vehicle-structure-front-subframe.svg` | `vehicle.structure.front-subframe` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Front Subframe Cradle** → `ComponentInspectorPanel.tsx` |
| 3192 | `fmea-vehicle-structure-rear-subframe.svg` | `vehicle.structure.rear-subframe` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Rear Subframe Cradle** → `ComponentInspectorPanel.tsx` |
| 3193 | `fmea-vehicle-structure-powertrain-mounts.svg` | `vehicle.structure.powertrain-mounts` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Engine / E-Axle Elastic Mounts** → `ComponentInspectorPanel.tsx` |
| 3194 | `fmea-ice-engine-assembly.svg` | `ice.engine.assembly` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **2.0L Inline-4 Gasoline Engine** → `ComponentInspectorPanel.tsx` |
| 3195 | `fmea-ice-engine-block.svg` | `ice.engine.block` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Engine Cylinder Block** → `ComponentInspectorPanel.tsx` |
| 3196 | `fmea-ice-engine-cylinder-head.svg` | `ice.engine.cylinder-head` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **DOHC Cylinder Head** → `ComponentInspectorPanel.tsx` |
| 3197 | `fmea-ice-engine-piston.svg` | `ice.engine.piston` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Piston Assembly** → `ComponentInspectorPanel.tsx` |
| 3198 | `fmea-ice-engine-connecting-rod.svg` | `ice.engine.connecting-rod` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Connecting Rod** → `ComponentInspectorPanel.tsx` |
| 3199 | `fmea-ice-engine-crankshaft.svg` | `ice.engine.crankshaft` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Crankshaft** → `ComponentInspectorPanel.tsx` |
| 3200 | `fmea-ice-engine-valvetrain.svg` | `ice.engine.valvetrain` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Camshaft & Valvetrain** → `ComponentInspectorPanel.tsx` |
| 3201 | `fmea-ice-intake-manifold.svg` | `ice.intake.manifold` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Intake Manifold & Throttle Body** → `ComponentInspectorPanel.tsx` |
| 3202 | `fmea-ice-fuel-delivery-system.svg` | `ice.fuel.delivery-system` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Fuel Tank, Pump & Injectors** → `ComponentInspectorPanel.tsx` |
| 3203 | `fmea-ice-exhaust-manifold-system.svg` | `ice.exhaust.manifold-system` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Exhaust Manifold & Catalytic Pipe** → `ComponentInspectorPanel.tsx` |
| 3204 | `fmea-ice-cooling-radiator-loop.svg` | `ice.cooling.radiator-loop` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Liquid Cooling Radiator & Water Pump** → `ComponentInspectorPanel.tsx` |
| 3205 | `fmea-ice-lubrication-oil-circuit.svg` | `ice.lubrication.oil-circuit` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Oil Sump, Pump & Galleries** → `ComponentInspectorPanel.tsx` |
| 3206 | `fmea-ev-battery-pack.svg` | `ev.battery.pack` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **High-Voltage Traction Battery Pack** → `ComponentInspectorPanel.tsx` |
| 3207 | `fmea-ev-battery-enclosure.svg` | `ev.battery.enclosure` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Structural Battery Tray & Shield** → `ComponentInspectorPanel.tsx` |
| 3208 | `fmea-ev-battery-cell-module.svg` | `ev.battery.cell-module` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Battery Cell Modules** → `ComponentInspectorPanel.tsx` |
| 3209 | `fmea-ev-bms-controller.svg` | `ev.bms.controller` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Battery Management System (BMS)** → `ComponentInspectorPanel.tsx` |
| 3210 | `fmea-ev-hv-pdu-cabling.svg` | `ev.hv.pdu-cabling` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **HV Junction Box & Bus Cabling** → `ComponentInspectorPanel.tsx` |
| 3211 | `fmea-ev-thermal-battery-motor-loop.svg` | `ev.thermal.battery-motor-loop` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **EV Liquid Thermal Loop** → `ComponentInspectorPanel.tsx` |
| 3212 | `fmea-ev-inverter-front.svg` | `ev.inverter.front` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Front Traction Inverter** → `ComponentInspectorPanel.tsx` |
| 3213 | `fmea-ev-inverter-rear.svg` | `ev.inverter.rear` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Rear Traction Inverter** → `ComponentInspectorPanel.tsx` |
| 3214 | `fmea-ev-motor-front.svg` | `ev.motor.front` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Front E-Axle Traction Motor** → `ComponentInspectorPanel.tsx` |
| 3215 | `fmea-ev-motor-rear.svg` | `ev.motor.rear` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Rear E-Axle Traction Motor** → `ComponentInspectorPanel.tsx` |
| 3216 | `fmea-ev-motor-pmsm.svg` | `ev.motor.pmsm` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **PMSM Architecture Reference** → `ComponentInspectorPanel.tsx` |
| 3217 | `fmea-ev-motor-induction.svg` | `ev.motor.induction` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **AC Induction Motor (Concept Variant)** → `ComponentInspectorPanel.tsx` |
| 3218 | `fmea-ice-clutch-flywheel.svg` | `ice.clutch.flywheel` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Engine Flywheel** → `ComponentInspectorPanel.tsx` |
| 3219 | `fmea-ice-clutch-disc-pressure-plate.svg` | `ice.clutch.disc-pressure-plate` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Friction Clutch Disc & Pressure Plate** → `ComponentInspectorPanel.tsx` |
| 3220 | `fmea-ice-transmission-manual-gear-set.svg` | `ice.transmission.manual.gear-set` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **6-Speed Manual Gearbox** → `ComponentInspectorPanel.tsx` |
| 3221 | `fmea-ice-transmission-transaxle.svg` | `ice.transmission.transaxle` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Integrated Front Transaxle** → `ComponentInspectorPanel.tsx` |
| 3222 | `fmea-ice-transmission-automatic-conceptual.svg` | `ice.transmission.automatic-conceptual` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Automatic Transmission (Conceptual)** → `ComponentInspectorPanel.tsx` |
| 3223 | `fmea-ev-transmission-reduction-gearbox-front.svg` | `ev.transmission.reduction-gearbox-front` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Front Single-Speed Reduction Gearbox** → `ComponentInspectorPanel.tsx` |
| 3224 | `fmea-ev-transmission-reduction-gearbox-rear.svg` | `ev.transmission.reduction-gearbox-rear` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Rear Single-Speed Reduction Gearbox** → `ComponentInspectorPanel.tsx` |
| 3225 | `fmea-drivetrain-common-universal-joint.svg` | `drivetrain.common.universal-joint` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Universal Joint (U-Joint)** → `ComponentInspectorPanel.tsx` |
| 3226 | `fmea-drivetrain-common-driveshaft-main.svg` | `drivetrain.common.driveshaft-main` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Main Longitudinal Driveshaft** → `ComponentInspectorPanel.tsx` |
| 3227 | `fmea-drivetrain-common-driveshaft-front.svg` | `drivetrain.common.driveshaft-front` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Front Propeller Shaft** → `ComponentInspectorPanel.tsx` |
| 3228 | `fmea-drivetrain-common-driveshaft-rear.svg` | `drivetrain.common.driveshaft-rear` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Rear Propeller Shaft** → `ComponentInspectorPanel.tsx` |
| 3229 | `fmea-drivetrain-fwd-front-differential.svg` | `drivetrain.fwd.front-differential` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **ICE FWD Front Differential** → `ComponentInspectorPanel.tsx` |
| 3230 | `fmea-drivetrain-rwd-rear-differential.svg` | `drivetrain.rwd.rear-differential` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **ICE RWD Rear Differential** → `ComponentInspectorPanel.tsx` |
| 3231 | `fmea-drivetrain-awd-center-differential.svg` | `drivetrain.awd.center-differential` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **AWD Center Differential** → `ComponentInspectorPanel.tsx` |
| 3232 | `fmea-drivetrain-awd-front-differential.svg` | `drivetrain.awd.front-differential` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **AWD Front Differential** → `ComponentInspectorPanel.tsx` |
| 3233 | `fmea-drivetrain-awd-rear-differential.svg` | `drivetrain.awd.rear-differential` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **AWD Rear Differential** → `ComponentInspectorPanel.tsx` |
| 3234 | `fmea-drivetrain-4wd-transfer-case.svg` | `drivetrain.4wd.transfer-case` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **4WD Transfer Case (2H / 4H / 4L)** → `ComponentInspectorPanel.tsx` |
| 3235 | `fmea-drivetrain-4wd-front-differential.svg` | `drivetrain.4wd.front-differential` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **4WD Front Differential** → `ComponentInspectorPanel.tsx` |
| 3236 | `fmea-drivetrain-4wd-rear-differential.svg` | `drivetrain.4wd.rear-differential` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **4WD Rear Differential** → `ComponentInspectorPanel.tsx` |
| 3237 | `fmea-drivetrain-ev-front-differential.svg` | `drivetrain.ev.front-differential` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **EV Front Differential** → `ComponentInspectorPanel.tsx` |
| 3238 | `fmea-drivetrain-ev-rear-differential.svg` | `drivetrain.ev.rear-differential` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **EV Rear Differential** → `ComponentInspectorPanel.tsx` |
| 3239 | `fmea-drivetrain-common-cv-joint.svg` | `drivetrain.common.cv-joint` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Constant-Velocity (CV) Joint** → `ComponentInspectorPanel.tsx` |
| 3240 | `fmea-drivetrain-common-axle-shaft-front-left.svg` | `drivetrain.common.axle-shaft-front-left` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Front-Left Half-Shaft** → `ComponentInspectorPanel.tsx` |
| 3241 | `fmea-drivetrain-common-axle-shaft-front-right.svg` | `drivetrain.common.axle-shaft-front-right` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Front-Right Half-Shaft** → `ComponentInspectorPanel.tsx` |
| 3242 | `fmea-drivetrain-common-axle-shaft-rear-left.svg` | `drivetrain.common.axle-shaft-rear-left` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Rear-Left Axle Shaft** → `ComponentInspectorPanel.tsx` |
| 3243 | `fmea-drivetrain-common-axle-shaft-rear-right.svg` | `drivetrain.common.axle-shaft-rear-right` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Rear-Right Axle Shaft** → `ComponentInspectorPanel.tsx` |
| 3244 | `fmea-vehicle-suspension-front-control-arm.svg` | `vehicle.suspension.front-control-arm` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Front Control Arms** → `ComponentInspectorPanel.tsx` |
| 3245 | `fmea-vehicle-suspension-rear-control-arm.svg` | `vehicle.suspension.rear-control-arm` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Rear Multi-Link Arms** → `ComponentInspectorPanel.tsx` |
| 3246 | `fmea-vehicle-suspension-coil-spring.svg` | `vehicle.suspension.coil-spring` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Helical Coil Springs** → `ComponentInspectorPanel.tsx` |
| 3247 | `fmea-vehicle-suspension-damper.svg` | `vehicle.suspension.damper` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Hydraulic Telescopic Dampers** → `ComponentInspectorPanel.tsx` |
| 3248 | `fmea-vehicle-suspension-anti-roll-bar.svg` | `vehicle.suspension.anti-roll-bar` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Anti-Roll Stabilizer Bar** → `ComponentInspectorPanel.tsx` |
| 3249 | `fmea-vehicle-steering-column-wheel.svg` | `vehicle.steering.column-wheel` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Steering Column & Wheel** → `ComponentInspectorPanel.tsx` |
| 3250 | `fmea-vehicle-steering-rack-pinion.svg` | `vehicle.steering.rack-pinion` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Rack-and-Pinion Steering Gear** → `ComponentInspectorPanel.tsx` |
| 3251 | `fmea-vehicle-steering-tie-rod.svg` | `vehicle.steering.tie-rod` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Steering Tie Rods** → `ComponentInspectorPanel.tsx` |
| 3252 | `fmea-vehicle-braking-pedal-booster.svg` | `vehicle.braking.pedal-booster` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Brake Pedal & Booster** → `ComponentInspectorPanel.tsx` |
| 3253 | `fmea-vehicle-braking-master-cylinder.svg` | `vehicle.braking.master-cylinder` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Tandem Brake Master Cylinder** → `ComponentInspectorPanel.tsx` |
| 3254 | `fmea-vehicle-braking-abs-modulator.svg` | `vehicle.braking.abs-modulator` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **ABS Hydraulic Modulator** → `ComponentInspectorPanel.tsx` |
| 3255 | `fmea-vehicle-braking-hydraulic-lines.svg` | `vehicle.braking.hydraulic-lines` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Brake Hydraulic Circuit & Lines** → `ComponentInspectorPanel.tsx` |
| 3256 | `fmea-vehicle-braking-caliper.svg` | `vehicle.braking.caliper` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Hydraulic Brake Caliper** → `ComponentInspectorPanel.tsx` |
| 3257 | `fmea-vehicle-braking-pads.svg` | `vehicle.braking.pads` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Friction Brake Pads** → `ComponentInspectorPanel.tsx` |
| 3258 | `fmea-vehicle-braking-disc-rotor.svg` | `vehicle.braking.disc-rotor` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Vented Cast-Iron Disc Rotors** → `ComponentInspectorPanel.tsx` |
| 3259 | `fmea-vehicle-wheel-rim.svg` | `vehicle.wheel.rim` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Alloy Wheel Rim** → `ComponentInspectorPanel.tsx` |
| 3260 | `fmea-vehicle-wheel-hub-bearing.svg` | `vehicle.wheel.hub-bearing` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Wheel Hub & Bearing Unit** → `ComponentInspectorPanel.tsx` |
| 3261 | `fmea-vehicle-wheel-tire.svg` | `vehicle.wheel.tire` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Pneumatic Radial Tire** → `ComponentInspectorPanel.tsx` |
| 3262 | `fmea-vehicle-wheel-contact-patch.svg` | `vehicle.wheel.contact-patch` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Tire-Road Contact Patch** → `ComponentInspectorPanel.tsx` |
| 3263 | `fmea-vehicle-axle-front.svg` | `vehicle.axle.front` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Front Axle Assembly** → `ComponentInspectorPanel.tsx` |
| 3264 | `fmea-vehicle-axle-rear.svg` | `vehicle.axle.rear` | Strip FMEA (mode kegagalan, penyebab fisik, gejala & pengaman) untuk **Rear Axle Assembly** → `ComponentInspectorPanel.tsx` |

---

## Kategori 73 — 21 Kartu Head-to-Head Seluruh Pasangan Konfigurasi `C(7,2)` & 7 Lembar Kurva Performa Tractive-Effort/Gradeability (28 Aset)

**Status Saat Ini:** `ComparisonSimTab.tsx` memungkinkan perbandingan setiap pasangan dari 7 konfigurasi (`7×6/2 = 21` kombinasi unik). Kategori 73 melengkapi seluruh 21 pasangan head-to-head + 7 lembar kurva gaya dorong traktif vs hambatan jalan & tanjakan.

### 73A. 21 Kartu Head-to-Head Seluruh Pasangan Konfigurasi `C(7,2)` (`public/assets/diagrams/comparisons-matrix/...`, `640×320` SVG)

| # | Nama File Target | Pasangan Konfigurasi (`configs.ts`) | Metrik Perbandingan & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 3265 | `cmp-pair-ice-fwd-vs-ice-rwd.svg` | `ICE-FWD` vs `ICE-RWD` | ΔMassa, ΔCG %F/%R, Δ`Cd·A`, ΔYaw Inertia, balance cornering stiffness & topologi driven axle → `ComparisonSimTab.tsx` |
| 3266 | `cmp-pair-ice-fwd-vs-ice-awd.svg` | `ICE-FWD` vs `ICE-AWD` | ΔMassa, ΔCG %F/%R, Δ`Cd·A`, ΔYaw Inertia, balance cornering stiffness & topologi driven axle → `ComparisonSimTab.tsx` |
| 3267 | `cmp-pair-ice-fwd-vs-ice-4wd.svg` | `ICE-FWD` vs `ICE-4WD` | ΔMassa, ΔCG %F/%R, Δ`Cd·A`, ΔYaw Inertia, balance cornering stiffness & topologi driven axle → `ComparisonSimTab.tsx` |
| 3268 | `cmp-pair-ice-fwd-vs-ev-fwd.svg` | `ICE-FWD` vs `EV-FWD` | ΔMassa, ΔCG %F/%R, Δ`Cd·A`, ΔYaw Inertia, balance cornering stiffness & topologi driven axle → `ComparisonSimTab.tsx` |
| 3269 | `cmp-pair-ice-fwd-vs-ev-rwd.svg` | `ICE-FWD` vs `EV-RWD` | ΔMassa, ΔCG %F/%R, Δ`Cd·A`, ΔYaw Inertia, balance cornering stiffness & topologi driven axle → `ComparisonSimTab.tsx` |
| 3270 | `cmp-pair-ice-fwd-vs-ev-dual-awd.svg` | `ICE-FWD` vs `EV-Dual-AWD` | ΔMassa, ΔCG %F/%R, Δ`Cd·A`, ΔYaw Inertia, balance cornering stiffness & topologi driven axle → `ComparisonSimTab.tsx` |
| 3271 | `cmp-pair-ice-rwd-vs-ice-awd.svg` | `ICE-RWD` vs `ICE-AWD` | ΔMassa, ΔCG %F/%R, Δ`Cd·A`, ΔYaw Inertia, balance cornering stiffness & topologi driven axle → `ComparisonSimTab.tsx` |
| 3272 | `cmp-pair-ice-rwd-vs-ice-4wd.svg` | `ICE-RWD` vs `ICE-4WD` | ΔMassa, ΔCG %F/%R, Δ`Cd·A`, ΔYaw Inertia, balance cornering stiffness & topologi driven axle → `ComparisonSimTab.tsx` |
| 3273 | `cmp-pair-ice-rwd-vs-ev-fwd.svg` | `ICE-RWD` vs `EV-FWD` | ΔMassa, ΔCG %F/%R, Δ`Cd·A`, ΔYaw Inertia, balance cornering stiffness & topologi driven axle → `ComparisonSimTab.tsx` |
| 3274 | `cmp-pair-ice-rwd-vs-ev-rwd.svg` | `ICE-RWD` vs `EV-RWD` | ΔMassa, ΔCG %F/%R, Δ`Cd·A`, ΔYaw Inertia, balance cornering stiffness & topologi driven axle → `ComparisonSimTab.tsx` |
| 3275 | `cmp-pair-ice-rwd-vs-ev-dual-awd.svg` | `ICE-RWD` vs `EV-Dual-AWD` | ΔMassa, ΔCG %F/%R, Δ`Cd·A`, ΔYaw Inertia, balance cornering stiffness & topologi driven axle → `ComparisonSimTab.tsx` |
| 3276 | `cmp-pair-ice-awd-vs-ice-4wd.svg` | `ICE-AWD` vs `ICE-4WD` | ΔMassa, ΔCG %F/%R, Δ`Cd·A`, ΔYaw Inertia, balance cornering stiffness & topologi driven axle → `ComparisonSimTab.tsx` |
| 3277 | `cmp-pair-ice-awd-vs-ev-fwd.svg` | `ICE-AWD` vs `EV-FWD` | ΔMassa, ΔCG %F/%R, Δ`Cd·A`, ΔYaw Inertia, balance cornering stiffness & topologi driven axle → `ComparisonSimTab.tsx` |
| 3278 | `cmp-pair-ice-awd-vs-ev-rwd.svg` | `ICE-AWD` vs `EV-RWD` | ΔMassa, ΔCG %F/%R, Δ`Cd·A`, ΔYaw Inertia, balance cornering stiffness & topologi driven axle → `ComparisonSimTab.tsx` |
| 3279 | `cmp-pair-ice-awd-vs-ev-dual-awd.svg` | `ICE-AWD` vs `EV-Dual-AWD` | ΔMassa, ΔCG %F/%R, Δ`Cd·A`, ΔYaw Inertia, balance cornering stiffness & topologi driven axle → `ComparisonSimTab.tsx` |
| 3280 | `cmp-pair-ice-4wd-vs-ev-fwd.svg` | `ICE-4WD` vs `EV-FWD` | ΔMassa, ΔCG %F/%R, Δ`Cd·A`, ΔYaw Inertia, balance cornering stiffness & topologi driven axle → `ComparisonSimTab.tsx` |
| 3281 | `cmp-pair-ice-4wd-vs-ev-rwd.svg` | `ICE-4WD` vs `EV-RWD` | ΔMassa, ΔCG %F/%R, Δ`Cd·A`, ΔYaw Inertia, balance cornering stiffness & topologi driven axle → `ComparisonSimTab.tsx` |
| 3282 | `cmp-pair-ice-4wd-vs-ev-dual-awd.svg` | `ICE-4WD` vs `EV-Dual-AWD` | ΔMassa, ΔCG %F/%R, Δ`Cd·A`, ΔYaw Inertia, balance cornering stiffness & topologi driven axle → `ComparisonSimTab.tsx` |
| 3283 | `cmp-pair-ev-fwd-vs-ev-rwd.svg` | `EV-FWD` vs `EV-RWD` | ΔMassa, ΔCG %F/%R, Δ`Cd·A`, ΔYaw Inertia, balance cornering stiffness & topologi driven axle → `ComparisonSimTab.tsx` |
| 3284 | `cmp-pair-ev-fwd-vs-ev-dual-awd.svg` | `EV-FWD` vs `EV-Dual-AWD` | ΔMassa, ΔCG %F/%R, Δ`Cd·A`, ΔYaw Inertia, balance cornering stiffness & topologi driven axle → `ComparisonSimTab.tsx` |
| 3285 | `cmp-pair-ev-rwd-vs-ev-dual-awd.svg` | `EV-RWD` vs `EV-Dual-AWD` | ΔMassa, ΔCG %F/%R, Δ`Cd·A`, ΔYaw Inertia, balance cornering stiffness & topologi driven axle → `ComparisonSimTab.tsx` |

### 73B. 7 Lembar Kurva Performa Tractive-Effort, Road Load & Gradeability (`public/assets/diagrams/config-perf-sheets/...`, `720×420` SVG)

| # | Nama File Target | Konfigurasi (`configs.ts`) | Konten Kurva SI & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 3286 | `perf-sheet-ice-fwd.svg` | `vehicle.config.ice-fwd` (ICE-FWD) | Kurva `F_tractive(v)` tiap gigi/motor vs `F_aero + F_roll` + kontur tanjakan `0%/10%/20%/30%` → `OverviewPage.tsx` & `PowertrainSimTab.tsx` |
| 3287 | `perf-sheet-ice-rwd.svg` | `vehicle.config.ice-rwd` (ICE-RWD) | Kurva `F_tractive(v)` tiap gigi/motor vs `F_aero + F_roll` + kontur tanjakan `0%/10%/20%/30%` → `OverviewPage.tsx` & `PowertrainSimTab.tsx` |
| 3288 | `perf-sheet-ice-awd.svg` | `vehicle.config.ice-awd` (ICE-AWD) | Kurva `F_tractive(v)` tiap gigi/motor vs `F_aero + F_roll` + kontur tanjakan `0%/10%/20%/30%` → `OverviewPage.tsx` & `PowertrainSimTab.tsx` |
| 3289 | `perf-sheet-ice-4wd.svg` | `vehicle.config.ice-4wd` (ICE-4WD) | Kurva `F_tractive(v)` tiap gigi/motor vs `F_aero + F_roll` + kontur tanjakan `0%/10%/20%/30%` → `OverviewPage.tsx` & `PowertrainSimTab.tsx` |
| 3290 | `perf-sheet-ev-fwd.svg` | `vehicle.config.ev-fwd` (EV-FWD) | Kurva `F_tractive(v)` tiap gigi/motor vs `F_aero + F_roll` + kontur tanjakan `0%/10%/20%/30%` → `OverviewPage.tsx` & `PowertrainSimTab.tsx` |
| 3291 | `perf-sheet-ev-rwd.svg` | `vehicle.config.ev-rwd` (EV-RWD) | Kurva `F_tractive(v)` tiap gigi/motor vs `F_aero + F_roll` + kontur tanjakan `0%/10%/20%/30%` → `OverviewPage.tsx` & `PowertrainSimTab.tsx` |
| 3292 | `perf-sheet-ev-dual-awd.svg` | `vehicle.config.ev-dual-awd` (EV-Dual-AWD) | Kurva `F_tractive(v)` tiap gigi/motor vs `F_aero + F_roll` + kontur tanjakan `0%/10%/20%/30%` → `OverviewPage.tsx` & `PowertrainSimTab.tsx` |

---

## Kategori 74 — 37 Mini-Grafik Sensitivitas Parameter (`ParamHelp.tsx`) & 6 Kartu Arsitektur Solver Numerik Tab Simulator (43 Aset)

**Status Saat Ini:** `apps/web/src/data/simulatorGuides.ts` menyimpan `37` definisi parameter input/output (`effectIncrease`, `effectDecrease`, `unit`, `symbol`) serta `6` panduan model fisika tab simulator (`SimModelGuidePanel.tsx`). Kategori 74 memvisualisasikan seluruhnya.

### 74A. 37 Mini-Grafik Tren Sensitivitas Parameter (`public/assets/diagrams/param-sensitivity/...`, `380×150` SVG)

| # | Nama File Target | ID Parameter (`simulatorGuides.ts`) | Konten Visual & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 3293 | `sens-rpm.svg` | `rpm` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Prime Mover Speed** → `ParamHelp.tsx` popover |
| 3294 | `sens-throttle.svg` | `throttle` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Throttle Demand** → `ParamHelp.tsx` popover |
| 3295 | `sens-gear.svg` | `gear` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Transmission Gear Selection** → `ParamHelp.tsx` popover |
| 3296 | `sens-soc.svg` | `soc` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Battery State of Charge** → `ParamHelp.tsx` popover |
| 3297 | `sens-diff-mode.svg` | `diff_mode` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Differential Mode** → `ParamHelp.tsx` popover |
| 3298 | `sens-split-mu.svg` | `split_mu` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Left / Right Surface Friction** → `ParamHelp.tsx` popover |
| 3299 | `sens-eff-override.svg` | `eff_override` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Aggregate Efficiency Override** → `ParamHelp.tsx` popover |
| 3300 | `sens-omega.svg` | `omega` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Angular Speed** → `ParamHelp.tsx` popover |
| 3301 | `sens-pm-torque.svg` | `pm_torque` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Prime Mover Torque** → `ParamHelp.tsx` popover |
| 3302 | `sens-shaft-power.svg` | `shaft_power` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Shaft Power** → `ParamHelp.tsx` popover |
| 3303 | `sens-tractive-force.svg` | `tractive_force` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Total Tractive Force** → `ParamHelp.tsx` popover |
| 3304 | `sens-stage-losses.svg` | `stage_losses` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Stage Losses** → `ParamHelp.tsx` popover |
| 3305 | `sens-overall-eff.svg` | `overall_eff` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Overall Efficiency** → `ParamHelp.tsx` popover |
| 3306 | `sens-mass.svg` | `mass` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Vehicle Mass** → `ParamHelp.tsx` popover |
| 3307 | `sens-v0.svg` | `v0` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Initial Speed** → `ParamHelp.tsx` popover |
| 3308 | `sens-grade.svg` | `grade` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Road Grade** → `ParamHelp.tsx` popover |
| 3309 | `sens-cd.svg` | `cd` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Drag Coefficient** → `ParamHelp.tsx` popover |
| 3310 | `sens-final-speed.svg` | `final_speed` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Final Speed** → `ParamHelp.tsx` popover |
| 3311 | `sens-peak-accel.svg` | `peak_accel` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Peak Acceleration** → `ParamHelp.tsx` popover |
| 3312 | `sens-steer.svg` | `steer` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Road-Wheel Steer Angle** → `ParamHelp.tsx` popover |
| 3313 | `sens-cg-front.svg` | `cg_front` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **CG Distance to Front Axle** → `ParamHelp.tsx` popover |
| 3314 | `sens-kus.svg` | `kus` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Understeer Gradient** → `ParamHelp.tsx` popover |
| 3315 | `sens-yaw-rate.svg` | `yaw_rate` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Yaw Rate** → `ParamHelp.tsx` popover |
| 3316 | `sens-slip-angles.svg` | `slip_angles` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Front / Rear Slip Angles** → `ParamHelp.tsx` popover |
| 3317 | `sens-brake-demand.svg` | `brake_demand` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Brake Demand** → `ParamHelp.tsx` popover |
| 3318 | `sens-brake-bias.svg` | `brake_bias` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Front Brake Bias** → `ParamHelp.tsx` popover |
| 3319 | `sens-abs-toggle.svg` | `abs_toggle` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Conceptual ABS** → `ParamHelp.tsx` popover |
| 3320 | `sens-stopping-dist.svg` | `stopping_dist` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Stopping Distance** → `ParamHelp.tsx` popover |
| 3321 | `sens-wheel-loads.svg` | `wheel_loads` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **4-Wheel Normal Loads** → `ParamHelp.tsx` popover |
| 3322 | `sens-mu-traction.svg` | `mu_traction` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Tire-Road Friction** → `ParamHelp.tsx` popover |
| 3323 | `sens-steer-traction.svg` | `steer_traction` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Road-Wheel Steer** → `ParamHelp.tsx` popover |
| 3324 | `sens-util.svg` | `util` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Friction Circle Utilization** → `ParamHelp.tsx` popover |
| 3325 | `sens-zero-to-100.svg` | `zero_to_100` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **0–100 km/h Time** → `ParamHelp.tsx` popover |
| 3326 | `sens-matched-baseline.svg` | `matched_baseline` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Matched Baseline Lock** → `ParamHelp.tsx` popover |
| 3327 | `sens-comp-mu.svg` | `comp_mu` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Comparison Surface μ** → `ParamHelp.tsx` popover |
| 3328 | `sens-cruise-wh-km.svg` | `cruise_wh_km` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Cruise Consumption** → `ParamHelp.tsx` popover |
| 3329 | `sens-power-to-weight.svg` | `power_to_weight` | Kurva sensitivitas naik (`↑`) vs turun (`↓`) untuk **Power-to-Weight Ratio** → `ParamHelp.tsx` popover |

### 74B. 6 Kartu Arsitektur Model Fisika & Solver Numerik Tab Simulator (`public/assets/diagrams/sim-model-cards/...`, `680×320` SVG)

| # | Nama File Target | Tab / Sub-Tab (`simulatorGuides.ts`) | Model Fisika & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 3330 | `sim-model-powertrain.svg` | `powertrain` | Aljabar deterministik Rust/WASM `evaluate_powertrain_state`, kurva torsi ICE/EV, efisiensi multi-stage & split-μ diferensial → `SimModelGuidePanel.tsx` |
| 3331 | `sim-model-dynamics-longitudinal.svg` | `dynamics-longitudinal` | Integrasi ODE RK4 longitudinal (`dv/dt = (F_t - F_drag - F_rr - F_grade)/m`) & transfer beban dinamis aksial → `SimModelGuidePanel.tsx` |
| 3332 | `sim-model-dynamics-lateral.svg` | `dynamics-lateral` | Model sepeda linier 2-DOF (ISO 8855), gradien understeer `K_us`, sudut slip α_f/α_r, yaw rate & kecepatan kritis → `SimModelGuidePanel.tsx` |
| 3333 | `sim-model-dynamics-braking.svg` | `dynamics-braking` | Dinamika pengereman garis lurus, distribusi bias rem F/R, batas kunci roda `μ·F_z`, & modulasi ABS konseptual → `SimModelGuidePanel.tsx` |
| 3334 | `sim-model-dynamics-traction.svg` | `dynamics-traction` | Lingkaran gesekan gabungan Kamm (`√(Fx² + Fy²) ≤ μ·Fz`), rasio utilisasi ban & waktu 0–100 km/h → `SimModelGuidePanel.tsx` |
| 3335 | `sim-model-comparison.svg` | `comparison` | Komparator multi-konfigurasi *Matched Baseline* (1.400 kg terkendali) — rasio daya/massa, konsumsi Wh/km & traksi split-μ → `SimModelGuidePanel.tsx` |

---

## Kategori 75 — 40 Visual Kelengkapan 100% Modul Technical Library (`library.ts`) & 8 Peta Cakupan Referensi Kanonik (`references.ts`) (48 Aset)

**Status Saat Ini:** Wave 3 Kat 32 baru memvisualisasi `workedExamples`, `tradeoffs`, & `labs` dari 10 modul Library. Kategori 75 melengkapi 4 seksi tersisa (`fundamentals`, `mechanismsAndAnatomy`, `engineeringApplications`, `assumptionsAndLimitations`) hingga 100% + peta cakupan 8 buku/standar referensi kanonik.

### 75A. 10 Kartu Peta Konsep Dasar Modul (`fundamentals`) (`public/assets/diagrams/library-fundamentals/...`, `560×240` SVG)

| # | Nama File Target | Modul (`library.ts`) | Konten Visual & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 3336 | `lib-fund-m01-automotive-fundamentals.svg` | Mod 01 — Automotive Engineering Fundamentals | Peta konsep fundamental & relasi besaran SI untuk **Automotive Engineering Fundamentals** → `LibraryPage.tsx` |
| 3337 | `lib-fund-m02-internal-combustion-engine.svg` | Mod 02 — Internal Combustion Engines | Peta konsep fundamental & relasi besaran SI untuk **Internal Combustion Engines** → `LibraryPage.tsx` |
| 3338 | `lib-fund-m03-transmission-systems.svg` | Mod 03 — Transmission and Gear Systems | Peta konsep fundamental & relasi besaran SI untuk **Transmission and Gear Systems** → `LibraryPage.tsx` |
| 3339 | `lib-fund-m04-drivetrain-differential.svg` | Mod 04 — Drivetrain and Differential Systems | Peta konsep fundamental & relasi besaran SI untuk **Drivetrain and Differential Systems** → `LibraryPage.tsx` |
| 3340 | `lib-fund-m05-vehicle-architecture.svg` | Mod 05 — Vehicle Architecture and Layout | Peta konsep fundamental & relasi besaran SI untuk **Vehicle Architecture and Layout** → `LibraryPage.tsx` |
| 3341 | `lib-fund-m06-ev-powertrain.svg` | Mod 06 — Electric Vehicle Powertrain | Peta konsep fundamental & relasi besaran SI untuk **Electric Vehicle Powertrain** → `LibraryPage.tsx` |
| 3342 | `lib-fund-m07-ev-motors-electronics.svg` | Mod 07 — Electric Motors and Power Electronics | Peta konsep fundamental & relasi besaran SI untuk **Electric Motors and Power Electronics** → `LibraryPage.tsx` |
| 3343 | `lib-fund-m08-vehicle-dynamics.svg` | Mod 08 — Vehicle Dynamics Fundamentals | Peta konsep fundamental & relasi besaran SI untuk **Vehicle Dynamics Fundamentals** → `LibraryPage.tsx` |
| 3344 | `lib-fund-m09-tire-traction.svg` | Mod 09 — Tire Mechanics and Traction | Peta konsep fundamental & relasi besaran SI untuk **Tire Mechanics and Traction** → `LibraryPage.tsx` |
| 3345 | `lib-fund-m10-braking-stability.svg` | Mod 10 — Braking Systems and Vehicle Stability | Peta konsep fundamental & relasi besaran SI untuk **Braking Systems and Vehicle Stability** → `LibraryPage.tsx` |

### 75B. 10 Diagram Mekanisme & Anatomi Modul (`mechanismsAndAnatomy`) (`public/assets/diagrams/library-mechanisms/...`, `560×240` SVG)

| # | Nama File Target | Modul (`library.ts`) | Konten Visual & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 3346 | `lib-mech-m01-automotive-fundamentals.svg` | Mod 01 — Automotive Engineering Fundamentals | Diagram blok potongan mekanisme & keterkaitan komponen 3D untuk **Automotive Engineering Fundamentals** → `LibraryPage.tsx` |
| 3347 | `lib-mech-m02-internal-combustion-engine.svg` | Mod 02 — Internal Combustion Engines | Diagram blok potongan mekanisme & keterkaitan komponen 3D untuk **Internal Combustion Engines** → `LibraryPage.tsx` |
| 3348 | `lib-mech-m03-transmission-systems.svg` | Mod 03 — Transmission and Gear Systems | Diagram blok potongan mekanisme & keterkaitan komponen 3D untuk **Transmission and Gear Systems** → `LibraryPage.tsx` |
| 3349 | `lib-mech-m04-drivetrain-differential.svg` | Mod 04 — Drivetrain and Differential Systems | Diagram blok potongan mekanisme & keterkaitan komponen 3D untuk **Drivetrain and Differential Systems** → `LibraryPage.tsx` |
| 3350 | `lib-mech-m05-vehicle-architecture.svg` | Mod 05 — Vehicle Architecture and Layout | Diagram blok potongan mekanisme & keterkaitan komponen 3D untuk **Vehicle Architecture and Layout** → `LibraryPage.tsx` |
| 3351 | `lib-mech-m06-ev-powertrain.svg` | Mod 06 — Electric Vehicle Powertrain | Diagram blok potongan mekanisme & keterkaitan komponen 3D untuk **Electric Vehicle Powertrain** → `LibraryPage.tsx` |
| 3352 | `lib-mech-m07-ev-motors-electronics.svg` | Mod 07 — Electric Motors and Power Electronics | Diagram blok potongan mekanisme & keterkaitan komponen 3D untuk **Electric Motors and Power Electronics** → `LibraryPage.tsx` |
| 3353 | `lib-mech-m08-vehicle-dynamics.svg` | Mod 08 — Vehicle Dynamics Fundamentals | Diagram blok potongan mekanisme & keterkaitan komponen 3D untuk **Vehicle Dynamics Fundamentals** → `LibraryPage.tsx` |
| 3354 | `lib-mech-m09-tire-traction.svg` | Mod 09 — Tire Mechanics and Traction | Diagram blok potongan mekanisme & keterkaitan komponen 3D untuk **Tire Mechanics and Traction** → `LibraryPage.tsx` |
| 3355 | `lib-mech-m10-braking-stability.svg` | Mod 10 — Braking Systems and Vehicle Stability | Diagram blok potongan mekanisme & keterkaitan komponen 3D untuk **Braking Systems and Vehicle Stability** → `LibraryPage.tsx` |

### 75C. 10 Kartu Studi Kasus Aplikasi Industri (`engineeringApplications`) (`public/assets/diagrams/library-applications/...`, `560×240` SVG)

| # | Nama File Target | Modul (`library.ts`) | Konten Visual & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 3356 | `lib-app-m01-automotive-fundamentals.svg` | Mod 01 — Automotive Engineering Fundamentals | Studi kasus aplikasi otomotif dunia nyata & rentang parameter desain untuk **Automotive Engineering Fundamentals** → `LibraryPage.tsx` |
| 3357 | `lib-app-m02-internal-combustion-engine.svg` | Mod 02 — Internal Combustion Engines | Studi kasus aplikasi otomotif dunia nyata & rentang parameter desain untuk **Internal Combustion Engines** → `LibraryPage.tsx` |
| 3358 | `lib-app-m03-transmission-systems.svg` | Mod 03 — Transmission and Gear Systems | Studi kasus aplikasi otomotif dunia nyata & rentang parameter desain untuk **Transmission and Gear Systems** → `LibraryPage.tsx` |
| 3359 | `lib-app-m04-drivetrain-differential.svg` | Mod 04 — Drivetrain and Differential Systems | Studi kasus aplikasi otomotif dunia nyata & rentang parameter desain untuk **Drivetrain and Differential Systems** → `LibraryPage.tsx` |
| 3360 | `lib-app-m05-vehicle-architecture.svg` | Mod 05 — Vehicle Architecture and Layout | Studi kasus aplikasi otomotif dunia nyata & rentang parameter desain untuk **Vehicle Architecture and Layout** → `LibraryPage.tsx` |
| 3361 | `lib-app-m06-ev-powertrain.svg` | Mod 06 — Electric Vehicle Powertrain | Studi kasus aplikasi otomotif dunia nyata & rentang parameter desain untuk **Electric Vehicle Powertrain** → `LibraryPage.tsx` |
| 3362 | `lib-app-m07-ev-motors-electronics.svg` | Mod 07 — Electric Motors and Power Electronics | Studi kasus aplikasi otomotif dunia nyata & rentang parameter desain untuk **Electric Motors and Power Electronics** → `LibraryPage.tsx` |
| 3363 | `lib-app-m08-vehicle-dynamics.svg` | Mod 08 — Vehicle Dynamics Fundamentals | Studi kasus aplikasi otomotif dunia nyata & rentang parameter desain untuk **Vehicle Dynamics Fundamentals** → `LibraryPage.tsx` |
| 3364 | `lib-app-m09-tire-traction.svg` | Mod 09 — Tire Mechanics and Traction | Studi kasus aplikasi otomotif dunia nyata & rentang parameter desain untuk **Tire Mechanics and Traction** → `LibraryPage.tsx` |
| 3365 | `lib-app-m10-braking-stability.svg` | Mod 10 — Braking Systems and Vehicle Stability | Studi kasus aplikasi otomotif dunia nyata & rentang parameter desain untuk **Braking Systems and Vehicle Stability** → `LibraryPage.tsx` |

### 75D. 10 Kartu Audit Asumsi & Batas Model (`assumptionsAndLimitations`) (`public/assets/diagrams/library-assumptions/...`, `560×240` SVG)

| # | Nama File Target | Modul (`library.ts`) | Konten Visual & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 3366 | `lib-assump-m01-automotive-fundamentals.svg` | Mod 01 — Automotive Engineering Fundamentals | Matriks asumsi ideal V1 vs fenomena fisik lanjutan V2+ untuk **Automotive Engineering Fundamentals** → `LibraryPage.tsx` |
| 3367 | `lib-assump-m02-internal-combustion-engine.svg` | Mod 02 — Internal Combustion Engines | Matriks asumsi ideal V1 vs fenomena fisik lanjutan V2+ untuk **Internal Combustion Engines** → `LibraryPage.tsx` |
| 3368 | `lib-assump-m03-transmission-systems.svg` | Mod 03 — Transmission and Gear Systems | Matriks asumsi ideal V1 vs fenomena fisik lanjutan V2+ untuk **Transmission and Gear Systems** → `LibraryPage.tsx` |
| 3369 | `lib-assump-m04-drivetrain-differential.svg` | Mod 04 — Drivetrain and Differential Systems | Matriks asumsi ideal V1 vs fenomena fisik lanjutan V2+ untuk **Drivetrain and Differential Systems** → `LibraryPage.tsx` |
| 3370 | `lib-assump-m05-vehicle-architecture.svg` | Mod 05 — Vehicle Architecture and Layout | Matriks asumsi ideal V1 vs fenomena fisik lanjutan V2+ untuk **Vehicle Architecture and Layout** → `LibraryPage.tsx` |
| 3371 | `lib-assump-m06-ev-powertrain.svg` | Mod 06 — Electric Vehicle Powertrain | Matriks asumsi ideal V1 vs fenomena fisik lanjutan V2+ untuk **Electric Vehicle Powertrain** → `LibraryPage.tsx` |
| 3372 | `lib-assump-m07-ev-motors-electronics.svg` | Mod 07 — Electric Motors and Power Electronics | Matriks asumsi ideal V1 vs fenomena fisik lanjutan V2+ untuk **Electric Motors and Power Electronics** → `LibraryPage.tsx` |
| 3373 | `lib-assump-m08-vehicle-dynamics.svg` | Mod 08 — Vehicle Dynamics Fundamentals | Matriks asumsi ideal V1 vs fenomena fisik lanjutan V2+ untuk **Vehicle Dynamics Fundamentals** → `LibraryPage.tsx` |
| 3374 | `lib-assump-m09-tire-traction.svg` | Mod 09 — Tire Mechanics and Traction | Matriks asumsi ideal V1 vs fenomena fisik lanjutan V2+ untuk **Tire Mechanics and Traction** → `LibraryPage.tsx` |
| 3375 | `lib-assump-m10-braking-stability.svg` | Mod 10 — Braking Systems and Vehicle Stability | Matriks asumsi ideal V1 vs fenomena fisik lanjutan V2+ untuk **Braking Systems and Vehicle Stability** → `LibraryPage.tsx` |

### 75E. 8 Kartu Peta Cakupan Buku & Standar Referensi Kanonik (`public/assets/diagrams/reference-maps/...`, `560×240` SVG)

| # | Nama File Target | ID Referensi (`references.ts`) | Cakupan Persamaan & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 3376 | `ref-map-gillespie-2021.svg` | `ref.book.gillespie-2021` | Gillespie (2021) *Fundamentals of Vehicle Dynamics* — Traksi longitudinal, transfer beban, bias rem & understeer K_us → `LibraryPage.tsx` & `EquationDrawer.tsx` |
| 3377 | `ref-map-milliken-1995.svg` | `ref.book.milliken-1995` | Milliken & Milliken (1995) *Race Car Vehicle Dynamics* — Lingkaran gesekan Kamm, sudut slip ban & stabilitas yaw 2-DOF → `LibraryPage.tsx` & `EquationDrawer.tsx` |
| 3378 | `ref-map-rajamani-2012.svg` | `ref.book.rajamani-2012` | Rajamani (2012) *Vehicle Dynamics and Control* — Persamaan state-space 2-DOF sepeda, kecepatan kritis & kontrol ABS → `LibraryPage.tsx` & `EquationDrawer.tsx` |
| 3379 | `ref-map-wong-2022.svg` | `ref.book.wong-2022` | Wong (2022) *Theory of Ground Vehicles* — Hambatan gelinding C_rr, aerodinamika, gradeability & kurva traksi 4WD → `LibraryPage.tsx` & `EquationDrawer.tsx` |
| 3380 | `ref-map-heywood-2018.svg` | `ref.book.heywood-2018` | Heywood (2018) *Internal Combustion Engine Fundamentals* — Siklus Otto 4-langkah, volume langkah V_d, BMEP & efisiensi termal → `LibraryPage.tsx` & `EquationDrawer.tsx` |
| 3381 | `ref-map-ehsani-2018.svg` | `ref.book.ehsani-2018` | Ehsani et al. (2018) *Modern Electric, Hybrid Electric & Fuel Cell Vehicles* — PMSM field-weakening, inverter SiC, SOC & regen → `LibraryPage.tsx` & `EquationDrawer.tsx` |
| 3382 | `ref-map-iso-8855.svg` | `ref.standard.iso-8855` | ISO 8855:2011 *Road Vehicles — Vehicle Dynamics Vocabulary* — Konvensi sumbu kanan (+X maju, +Y kiri, +Z atas, +r yaw CCW) → `LibraryPage.tsx` & `EquationDrawer.tsx` |
| 3383 | `ref-map-sae-j670.svg` | `ref.standard.sae-j670` | SAE J670 *Vehicle Dynamics Terminology* — Perbandingan konvensi sumbu SAE vs ISO 8855, sudut slip & koefisien gesek ban → `LibraryPage.tsx` & `EquationDrawer.tsx` |

---

## Kategori 76 — 43 Kartu Bukti Validasi Resmi Rust/WASM (`validation_suite.rs`) & 24 Playbook Pemulihan Kode `WARN_*`/`ERR_*` (67 Aset)

**Status Saat Ini:** `crates/kinera-core/tests/validation_suite.rs`, `TOPOLOGY_VALIDATION_TESTS.md`, dan `SIMULATION_TEST_CASES.md` mendefinisikan tepat **43 test case verifikasi resmi** serta **24 kode kontrak diagnostik** (`10 WARN_*` + `14 ERR_*`) di `crates/kinera-core/src/contracts.rs`. Kategori 76 memvisualisasi seluruh bukti QA & panduan pemulihan error.

### 76A. 12 Kartu Bukti Validasi Topologi (`public/assets/diagrams/qa-validation/...`, `560×220` SVG)

| # | Nama File Target | ID Test Case (`TOPOLOGY_VALIDATION_TESTS.md`) | Jalur / Penolakan yang Diverifikasi |
| :-: | :--- | :--- | :--- |
| 3384 | `qa-test-topo-001-ice-fwd.svg` | `TEST-TOPO-001` | ICE-FWD: Transverse ICE → Clutch → Transaxle → Front Diff → FL/FR Wheels (valid) → `TOPOLOGY_VALIDATION_TESTS.md` & `validator.test.ts` |
| 3385 | `qa-test-topo-002-ice-rwd.svg` | `TEST-TOPO-002` | ICE-RWD: Longitudinal ICE → Clutch → Gearbox → Driveshaft → Rear Diff → RL/RR Wheels (valid) → `TOPOLOGY_VALIDATION_TESTS.md` & `validator.test.ts` |
| 3386 | `qa-test-topo-003-ice-awd.svg` | `TEST-TOPO-003` | ICE-AWD: ICE → Gearbox → Center Diff/PTU → Front + Rear Axles simultan (valid) → `TOPOLOGY_VALIDATION_TESTS.md` & `validator.test.ts` |
| 3387 | `qa-test-topo-004-ice-4wd.svg` | `TEST-TOPO-004` | ICE-4WD: ICE → Gearbox → Transfer Case (2H/4H/4L) → Dual Solid Axles (valid) → `TOPOLOGY_VALIDATION_TESTS.md` & `validator.test.ts` |
| 3388 | `qa-test-topo-005-ev-fwd.svg` | `TEST-TOPO-005` | EV-FWD: HV Battery → DC Bus → Front Inverter → Front PMSM → Reduction → Front Diff (valid) → `TOPOLOGY_VALIDATION_TESTS.md` & `validator.test.ts` |
| 3389 | `qa-test-topo-006-ev-rwd.svg` | `TEST-TOPO-006` | EV-RWD: HV Battery → DC Bus → Rear Inverter → Rear PMSM → Reduction → Rear Diff (valid) → `TOPOLOGY_VALIDATION_TESTS.md` & `validator.test.ts` |
| 3390 | `qa-test-topo-007-ev-dual-awd.svg` | `TEST-TOPO-007` | EV-Dual-AWD: HV Battery → Dual Independent Front & Rear Inverters/Motors (valid) → `TOPOLOGY_VALIDATION_TESTS.md` & `validator.test.ts` |
| 3391 | `qa-test-topo-neg-001-disconnected.svg` | `TEST-TOPO-NEG-001` | Negatif: Hapus `rear-driveshaft` ICE-RWD → tolak `ERR_TOPO_DISCONNECTED_PATH` → `TOPOLOGY_VALIDATION_TESTS.md` & `validator.test.ts` |
| 3392 | `qa-test-topo-neg-002-cycle.svg` | `TEST-TOPO-NEG-002` | Negatif: Injeksi self-loop/duplikat edge pada `front-diff` → deteksi siklus graf → `TOPOLOGY_VALIDATION_TESTS.md` & `validator.test.ts` |
| 3393 | `qa-test-topo-neg-003-awd-4l.svg` | `TEST-TOPO-NEG-003` | Negatif: Perintah `4L` pada `ICE-AWD` tanpa transfer case → tolak `ERR_TOPO_UNSUPPORTED_CONFIG` → `TOPOLOGY_VALIDATION_TESTS.md` & `validator.test.ts` |
| 3394 | `qa-test-topo-neg-004-ev-gear3.svg` | `TEST-TOPO-NEG-004` | Negatif: Perintah `gear = 3` pada `EV-FWD` single-speed → tolak `ERR_SIM_INVALID_GEAR` → `TOPOLOGY_VALIDATION_TESTS.md` & `validator.test.ts` |
| 3395 | `qa-test-topo-neg-005-unknown-cfg.svg` | `TEST-TOPO-NEG-005` | Negatif: Konfigurasi tak dikenal `hydrogen-8x8` → tolak `ERR_TOPO_UNSUPPORTED_CONFIG` → `TOPOLOGY_VALIDATION_TESTS.md` & `validator.test.ts` |

### 76B. 12 Kartu Bukti Skenario Inti Simulator (`public/assets/diagrams/qa-validation/...`, `560×220` SVG)

| # | Nama File Target | ID Test Case (`SIMULATION_TEST_CASES.md`) | Skenario Fisika & Toleransi Verifikasi |
| :-: | :--- | :--- | :--- |
| 3396 | `qa-test-sim-001-ice-fwd-cruise.svg` | `TEST-SIM-001` | ICE-FWD Steady Cruise: RPM=3000, G=1.0, F=4.05, η=0.917, verifikasi T_wheel & F_tractive → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3397 | `qa-test-sim-002-ice-rwd-launch.svg` | `TEST-SIM-002` | ICE-RWD Launch vs Weight Transfer: transfer beban rearward ΔFz menaikkan traksi poros belakang → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3398 | `qa-test-sim-003-ice-awd-split-mu.svg` | `TEST-SIM-003` | ICE-AWD Split-μ (0.15/0.85): perbandingan Open Diff vs LSD (TBR 2.5) pada permukaan asimetris → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3399 | `qa-test-sim-004-ice-4wd-4h-4l.svg` | `TEST-SIM-004` | ICE-4WD Transisi 4H (1.0) → 4L (2.64): penggandaan torsi roda 2.64× & pengurangan kecepatan 1/2.64 → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3400 | `qa-test-sim-005-ev-fwd-field-weakening.svg` | `TEST-SIM-005` | EV-FWD Field Weakening: transisi torsi konstan 310 N·m → daya konstan 150 kW (0..14.000 RPM) → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3401 | `qa-test-sim-006-ev-dual-awd-split.svg` | `TEST-SIM-006` | EV-Dual-AWD Torque Split: distribusi proporsional 35:65 vs 50:50 antara motor depan 100 kW & belakang 200 kW → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3402 | `qa-test-sim-007-ev-rwd-regen.svg` | `TEST-SIM-007` | EV-RWD Regenerative Braking: v0=25 m/s, blending rem friksi + kenaikan SOC terkalibrasi efisiensi → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3403 | `qa-test-sim-008-longitudinal-wot.svg` | `TEST-SIM-008` | Longitudinal Acceleration Sweep: RK4 WOT 0→30 s pada jalan datar (Cd=0.28, A=2.2, C_rr=0.011) → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3404 | `qa-test-sim-009-lateral-2dof-bicycle.svg` | `TEST-SIM-009` | 2-DOF Bicycle Steady-State Cornering: vx=20 m/s, δ=0.025 rad, K_us > 0 understeer stabil → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3405 | `qa-test-sim-010-braking-abs-bias.svg` | `TEST-SIM-010` | Straight-Line Braking & Bias: v0=27.78 m/s (100 km/h), pembatasan ABS μ·Fz & cek jarak henti analitik → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3406 | `qa-test-sim-011-friction-circle-clamp.svg` | `TEST-SIM-011` | Combined Friction Circle Clamp: menikung ay=7.0 m/s² + gas penuh → pemotongan vektor Fx oleh lingkaran Kamm → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3407 | `qa-test-sim-012-matched-baseline.svg` | `TEST-SIM-012` | Controlled Config Comparison: ICE-FWD vs ICE-RWD vs EV-Dual-AWD pada Matched Baseline 1.400 kg → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |

### 76C. 19 Kartu Bukti Uji Ketahanan Edge-Case (`public/assets/diagrams/qa-validation/...`, `560×220` SVG)

| # | Nama File Target | ID Test Case (`SIMULATION_TEST_CASES.md`) | Kondisi Batas & Jaminan Anti-NaN / Kontrak |
| :-: | :--- | :--- | :--- |
| 3408 | `qa-test-edge-001-zero-rpm.svg` | `TEST-EDGE-001` | Zero RPM (`rpm=0`): ω=0, P=0, RPM_wheel=0; nol NaN/Inf → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3409 | `qa-test-edge-002-zero-torque.svg` | `TEST-EDGE-002` | Zero Torque (`throttle=0`/Neutral): P_prop=0, F_tractive ≤ 0 coast aman → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3410 | `qa-test-edge-003-zero-speed-steer.svg` | `TEST-EDGE-003` | Zero Vehicle Speed + Steer (`vx=0, δ=0.1`): batas kinematik vy=0, r=0, hindari 1/vx → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3411 | `qa-test-edge-004-zero-tractive.svg` | `TEST-EDGE-004` | Zero Tractive Force (`gear=N` atau `μ=0`): ax murni dari hambatan/gradien/rem → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3412 | `qa-test-edge-005-over-redline.svg` | `TEST-EDGE-005` | Over Redline RPM (`rpm > rpm_max`): ICE fuel-cut 0 N·m; EV clamp + `WARN_RPM_CLAMPED` → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3413 | `qa-test-edge-006-invalid-gear.svg` | `TEST-EDGE-006` | Invalid Gear (`gear=7` pada 6-speed / shift pada EV): tolak `ERR_SIM_INVALID_GEAR` → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3414 | `qa-test-edge-007-extreme-ratios.svg` | `TEST-EDGE-007` | Extreme Gear Ratios (`G=-2` maju / `G=65` / `F=0`): tolak `ERR_SIM_INVALID_RATIO` → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3415 | `qa-test-edge-008-invalid-efficiency.svg` | `TEST-EDGE-008` | Zero/Invalid Efficiency (`η=0` / `1.05` / `0.02`): tolak `ERR_SIM_INVALID_EFFICIENCY` → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3416 | `qa-test-edge-009-battery-depleted.svg` | `TEST-EDGE-009` | Battery Depletion (`soc ≤ 0.02`): potong daya 0 W + `WARN_BATTERY_DEPLETED` → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3417 | `qa-test-edge-010-invalid-voltage.svg` | `TEST-EDGE-010` | Invalid Pack Voltage (`V ≤ 0` / `1500 V` / `NaN`): tolak `ERR_SIM_INVALID_VOLTAGE` → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3418 | `qa-test-edge-011-invalid-mass.svg` | `TEST-EDGE-011` | Invalid Vehicle Mass (`m=0` / `50 kg` / `80 t` / `Inf`): tolak `ERR_SIM_INVALID_MASS` → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3419 | `qa-test-edge-012-downhill-grade.svg` | `TEST-EDGE-012` | Negative Road Gradient (`grade=-10%`): F_grade < 0 membantu percepatan turunan → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3420 | `qa-test-edge-013-steep-45pct-grade.svg` | `TEST-EDGE-013` | Extreme Road Resistance (`grade=+45%`): `gradeable=false`, ax negatif stabil → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3421 | `qa-test-edge-014-zero-mu-ice.svg` | `TEST-EDGE-014` | Low/Zero Tire Friction (`μ=0` / `0.05`): batasi `μ·Fz`, nol NaN + `WARN_TRACTION_SATURATED` → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3422 | `qa-test-edge-015-zero-normal-load.svg` | `TEST-EDGE-015` | Zero Inner Normal Load (`ay` ekstrem): clamp `Fz_inner=0`, konservasi ΣFz + `WARN_WHEEL_LIFT` → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3423 | `qa-test-edge-016-invalid-steering.svg` | `TEST-EDGE-016` | Invalid Steering Angle (`δ=1.2 rad > 45°` / `NaN`): tolak `ERR_SIM_INVALID_STEERING` → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3424 | `qa-test-edge-017-extreme-dt.svg` | `TEST-EDGE-017` | Extreme Time Step (`dt=0.0001` / `0.2` / `NaN`): tolak `ERR_SIM_INVALID_TIMESTEP` → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3425 | `qa-test-edge-018-disconnected-drivetrain.svg` | `TEST-EDGE-018` | Disconnected Drivetrain Graph: pra-cek topologi tolak `ERR_TOPO_DISCONNECTED_PATH` → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |
| 3426 | `qa-test-edge-019-unsupported-topology.svg` | `TEST-EDGE-019` | Unsupported Topology (`EV` + `4L` transfer case): tolak `ERR_TOPO_UNSUPPORTED_CONFIG` → `SIMULATION_TEST_CASES.md` & `validation_suite.rs` |

### 76D. 24 Kartu Diagnostik & Playbook Pemulihan Kode Kontrak Rust (`public/assets/diagrams/diagnostics-playbooks/...`, `480×160` SVG)

| # | Nama File Target | Kode Kontrak (`contracts.rs`) | Pemicu & Panduan Pemulihan di UI |
| :-: | :--- | :--- | :--- |
| 3427 | `playbook-warn-4wd-windup-risk.svg` | `WARN_4WD_WINDUP_RISK` | Mode 4H/4L terkunci pada aspal kering (μ > 0.6) saat belok → beralih ke `2H` di permukaan bertraksi tinggi → `SimulatorPage.tsx`, `ErrorBoundary.tsx` & `ERROR_CONTRACTS.md` |
| 3428 | `playbook-warn-battery-depleted.svg` | `WARN_BATTERY_DEPLETED` | SOC mencapai batas proteksi BMS ≤ 2% → kurangi throttle atau aktifkan simulasi regeneratif/isi SOC awal → `SimulatorPage.tsx`, `ErrorBoundary.tsx` & `ERROR_CONTRACTS.md` |
| 3429 | `playbook-warn-critical-speed-approached.svg` | `WARN_CRITICAL_SPEED_APPROACHED` | Kendaraan oversteer (`K_us < 0`) mendekati `v_crit` → geser CG ke depan atau turunkan kecepatan `vx` → `SimulatorPage.tsx`, `ErrorBoundary.tsx` & `ERROR_CONTRACTS.md` |
| 3430 | `playbook-warn-linear-bicycle-exceeded.svg` | `WARN_LINEAR_BICYCLE_EXCEEDED` | Akselerasi lateral `|ay| > 4 m/s²` atau sudut slip > 5° → pembacaan keluar rezim linier 2-DOF (butuh V2 non-linier) → `SimulatorPage.tsx`, `ErrorBoundary.tsx` & `ERROR_CONTRACTS.md` |
| 3431 | `playbook-warn-perf-timeout.svg` | `WARN_PERF_TIMEOUT` | Durasi integrasi mendekati batas frame budget → kurangi horizon waktu atau gunakan timestep default `dt=0.01 s` → `SimulatorPage.tsx`, `ErrorBoundary.tsx` & `ERROR_CONTRACTS.md` |
| 3432 | `playbook-warn-rpm-clamped.svg` | `WARN_RPM_CLAMPED` | Input RPM melampaui redline ICE (6.800 RPM) / EV (14.000 RPM) → solver memotong bahan bakar / menjepit RPM otomatis → `SimulatorPage.tsx`, `ErrorBoundary.tsx` & `ERROR_CONTRACTS.md` |
| 3433 | `playbook-warn-traction-saturated.svg` | `WARN_TRACTION_SATURATED` | Gaya dorong/rem melampaui batas lingkaran gesekan `μ·Fz` → naikkan μ permukaan, kurangi throttle, atau aktifkan AWD → `SimulatorPage.tsx`, `ErrorBoundary.tsx` & `ERROR_CONTRACTS.md` |
| 3434 | `playbook-warn-wheel-lift.svg` | `WARN_WHEEL_LIFT` | Transfer beban lateral membuat beban normal roda dalam `Fz ≤ 0` → turunkan tinggi CG `h_cg` atau perlebar track `t` → `SimulatorPage.tsx`, `ErrorBoundary.tsx` & `ERROR_CONTRACTS.md` |
| 3435 | `playbook-warn-wheel-lock-front.svg` | `WARN_WHEEL_LOCK_FRONT` | Permintaan torsi rem depan melebihi `μ·Fz_f` dengan ABS OFF → aktifkan ABS atau geser brake bias ke belakang → `SimulatorPage.tsx`, `ErrorBoundary.tsx` & `ERROR_CONTRACTS.md` |
| 3436 | `playbook-warn-wheel-lock-rear.svg` | `WARN_WHEEL_LOCK_REAR` | Permintaan torsi rem belakang melebihi `μ·Fz_r` (risiko spin-out!) → aktifkan ABS atau naikkan brake bias ke depan → `SimulatorPage.tsx`, `ErrorBoundary.tsx` & `ERROR_CONTRACTS.md` |
| 3437 | `playbook-err-schema-parse.svg` | `ERR_SCHEMA_PARSE` | Payload JSON input gagal di-parse oleh Serde WASM → periksa format JSON terhadap `docs/schemas/simulation-input.schema.json` → `SimulatorPage.tsx`, `ErrorBoundary.tsx` & `ERROR_CONTRACTS.md` |
| 3438 | `playbook-err-schema-version-mismatch.svg` | `ERR_SCHEMA_VERSION_MISMATCH` | Field `schemaVersion` file `.kinera.json` tidak cocok dengan `1.0.0` → perbarui versi skema preset → `SimulatorPage.tsx`, `ErrorBoundary.tsx` & `ERROR_CONTRACTS.md` |
| 3439 | `playbook-err-serialization.svg` | `ERR_SERIALIZATION` | Output struktur Rust gagal diserialisasi ke JS/WASM bridge → periksa adanya nilai non-finite internal → `SimulatorPage.tsx`, `ErrorBoundary.tsx` & `ERROR_CONTRACTS.md` |
| 3440 | `playbook-err-sim-invalid-efficiency.svg` | `ERR_SIM_INVALID_EFFICIENCY` | Override efisiensi η di luar `[0.06, 1.00]` → kembalikan slider efisiensi ke rentang fisik valid → `SimulatorPage.tsx`, `ErrorBoundary.tsx` & `ERROR_CONTRACTS.md` |
| 3441 | `playbook-err-sim-invalid-environment.svg` | `ERR_SIM_INVALID_ENVIRONMENT` | Densitas udara ρ, gravitasi g, atau μ bernilai negatif/NaN → reset parameter lingkungan standar ISO → `SimulatorPage.tsx`, `ErrorBoundary.tsx` & `ERROR_CONTRACTS.md` |
| 3442 | `playbook-err-sim-invalid-gear.svg` | `ERR_SIM_INVALID_GEAR` | Indeks gigi di luar jangkauan transmisi (mis. gigi 3 pada EV single-speed) → pilih `1` atau `N`/`R` → `SimulatorPage.tsx`, `ErrorBoundary.tsx` & `ERROR_CONTRACTS.md` |
| 3443 | `playbook-err-sim-invalid-input.svg` | `ERR_SIM_INVALID_INPUT` | Parameter input numerik mengandung `NaN`/`Infinity` → reset preset skenario ke nilai baseline → `SimulatorPage.tsx`, `ErrorBoundary.tsx` & `ERROR_CONTRACTS.md` |
| 3444 | `playbook-err-sim-invalid-mass.svg` | `ERR_SIM_INVALID_MASS` | Massa kendaraan `m` di luar rentang `[300, 10000] kg` → masukkan massa penumpang/SUV standar → `SimulatorPage.tsx`, `ErrorBoundary.tsx` & `ERROR_CONTRACTS.md` |
| 3445 | `playbook-err-sim-invalid-ratio.svg` | `ERR_SIM_INVALID_RATIO` | Rasio gigi atau final drive ≤ 0 atau ekstrem (> 30) → gunakan rasio transmisi fisik standar → `SimulatorPage.tsx`, `ErrorBoundary.tsx` & `ERROR_CONTRACTS.md` |
| 3446 | `playbook-err-sim-invalid-steering.svg` | `ERR_SIM_INVALID_STEERING` | Sudut kemudi roda `|δ| > 0.785 rad (45°)` → batasi sudut belok dalam jangkauan mekanis rack-and-pinion → `SimulatorPage.tsx`, `ErrorBoundary.tsx` & `ERROR_CONTRACTS.md` |
| 3447 | `playbook-err-sim-invalid-timestep.svg` | `ERR_SIM_INVALID_TIMESTEP` | Timestep RK4 `dt` di luar `[0.001, 0.05] s` → atur kembali ke `0.01 s` untuk kestabilan ODE → `SimulatorPage.tsx`, `ErrorBoundary.tsx` & `ERROR_CONTRACTS.md` |
| 3448 | `playbook-err-sim-invalid-voltage.svg` | `ERR_SIM_INVALID_VOLTAGE` | Tegangan nominal baterai EV di luar `[48, 1200] V` → gunakan arsitektur standar 400 V / 800 V → `SimulatorPage.tsx`, `ErrorBoundary.tsx` & `ERROR_CONTRACTS.md` |
| 3449 | `playbook-err-topo-disconnected-path.svg` | `ERR_TOPO_DISCONNECTED_PATH` | Graf drivetrain memiliki poros/komponen terputus menuju roda penggerak → pulihkan jalur topologi kanonik → `SimulatorPage.tsx`, `ErrorBoundary.tsx` & `ERROR_CONTRACTS.md` |
| 3450 | `playbook-err-topo-unsupported-config.svg` | `ERR_TOPO_UNSUPPORTED_CONFIG` | Kombinasi konfigurasi & mode tidak sah (mis. `4L` pada `ICE-AWD`/`EV`) → pilih mode sesuai topologi kendaraan → `SimulatorPage.tsx`, `ErrorBoundary.tsx` & `ERROR_CONTRACTS.md` |

---

## Kategori 77 — Ekspansi Lokalisasi Kampus Indonesia (`i18n/id/`): 37 Kartu Wawasan Teknik & 10 Lembar Kerja Praktikum A4 (47 Aset)

**Status Saat Ini:** Wave 4 Kat 51 baru melokalisasi 10 ringkasan modul + 7 profil config + 7 panduan simulator. Kategori 77 menghadirkan versi Bahasa Indonesia baku teknik SI untuk seluruh **37 Engineering Insights** serta **10 lembar kerja praktikum A4 cetak** bagi kampus teknik mesin & elektro di Indonesia.

### 77A. 37 Kartu Ringkasan Wawasan Teknik Bahasa Indonesia (`public/assets/i18n/id/insights/...`, `480×190` SVG)

| # | Nama File Target | ID Topik (`insights.ts`) | Konten Lokalisasi ID & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 3451 | `id-insight-powertrain-torque-rotational-motion.svg` | `insight.powertrain.torque-rotational-motion` | Ringkasan konsep SI Bahasa Indonesia untuk **Torque and Rotational Motion** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3452 | `id-insight-powertrain-mechanical-power.svg` | `insight.powertrain.mechanical-power` | Ringkasan konsep SI Bahasa Indonesia untuk **Mechanical Power (P = T · ω)** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3453 | `id-insight-powertrain-engine-displacement.svg` | `insight.powertrain.engine-displacement` | Ringkasan konsep SI Bahasa Indonesia untuk **Engine Displacement & Geometry** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3454 | `id-insight-powertrain-compression-ratio.svg` | `insight.powertrain.compression-ratio` | Ringkasan konsep SI Bahasa Indonesia untuk **Compression Ratio & Cycle Context** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3455 | `id-insight-powertrain-four-stroke-cycle.svg` | `insight.powertrain.four-stroke-cycle` | Ringkasan konsep SI Bahasa Indonesia untuk **Four-Stroke Combustion Cycle** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3456 | `id-insight-powertrain-torque-power-curves.svg` | `insight.powertrain.torque-power-curves` | Ringkasan konsep SI Bahasa Indonesia untuk **Engine Torque and Power Curves** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3457 | `id-insight-powertrain-gear-ratios.svg` | `insight.powertrain.gear-ratios` | Ringkasan konsep SI Bahasa Indonesia untuk **Gear Ratios & Speed-Torque Trade-Off** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3458 | `id-insight-powertrain-manual-transmission.svg` | `insight.powertrain.manual-transmission` | Ringkasan konsep SI Bahasa Indonesia untuk **Manual Transmission Operation** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3459 | `id-insight-powertrain-differential-operation.svg` | `insight.powertrain.differential-operation` | Ringkasan konsep SI Bahasa Indonesia untuk **Differential Operation (Open, LSD, Locked)** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3460 | `id-insight-powertrain-drivetrain-efficiency.svg` | `insight.powertrain.drivetrain-efficiency` | Ringkasan konsep SI Bahasa Indonesia untuk **Drivetrain Efficiency & Stage Losses** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3461 | `id-insight-architecture-fwd.svg` | `insight.architecture.fwd` | Ringkasan konsep SI Bahasa Indonesia untuk **Front-Wheel Drive (FWD)** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3462 | `id-insight-architecture-rwd.svg` | `insight.architecture.rwd` | Ringkasan konsep SI Bahasa Indonesia untuk **Rear-Wheel Drive (RWD)** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3463 | `id-insight-architecture-awd.svg` | `insight.architecture.awd` | Ringkasan konsep SI Bahasa Indonesia untuk **All-Wheel Drive (AWD) & Variants** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3464 | `id-insight-architecture-4wd.svg` | `insight.architecture.4wd` | Ringkasan konsep SI Bahasa Indonesia untuk **Four-Wheel Drive (4WD) & Transfer Cases** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3465 | `id-insight-architecture-transaxle.svg` | `insight.architecture.transaxle` | Ringkasan konsep SI Bahasa Indonesia untuk **Transaxle Packaging Architecture** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3466 | `id-insight-architecture-chassis-subframes.svg` | `insight.architecture.chassis-subframes` | Ringkasan konsep SI Bahasa Indonesia untuk **Chassis, Unibody, Ladder Frame & Subframes** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3467 | `id-insight-architecture-suspension.svg` | `insight.architecture.suspension` | Ringkasan konsep SI Bahasa Indonesia untuk **Suspension Fundamentals & Anatomy** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3468 | `id-insight-architecture-steering.svg` | `insight.architecture.steering` | Ringkasan konsep SI Bahasa Indonesia untuk **Steering Geometry & Rack-Pinion** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3469 | `id-insight-architecture-braking.svg` | `insight.architecture.braking` | Ringkasan konsep SI Bahasa Indonesia untuk **Hydraulic & Blended Braking Architecture** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3470 | `id-insight-dynamics-longitudinal.svg` | `insight.dynamics.longitudinal` | Ringkasan konsep SI Bahasa Indonesia untuk **Longitudinal Dynamics & Net Force** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3471 | `id-insight-dynamics-aero-drag.svg` | `insight.dynamics.aero-drag` | Ringkasan konsep SI Bahasa Indonesia untuk **Aerodynamic Drag (v² Force & v³ Power)** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3472 | `id-insight-dynamics-rolling-resistance.svg` | `insight.dynamics.rolling-resistance` | Ringkasan konsep SI Bahasa Indonesia untuk **Rolling Resistance & Grade Force** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3473 | `id-insight-dynamics-tire-friction.svg` | `insight.dynamics.tire-friction` | Ringkasan konsep SI Bahasa Indonesia untuk **Tire-Road Friction Limits (μ · F_z)** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3474 | `id-insight-dynamics-weight-transfer.svg` | `insight.dynamics.weight-transfer` | Ringkasan konsep SI Bahasa Indonesia untuk **Longitudinal & Lateral Weight Transfer** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3475 | `id-insight-dynamics-lateral-bicycle.svg` | `insight.dynamics.lateral-bicycle` | Ringkasan konsep SI Bahasa Indonesia untuk **Lateral Dynamics & Linear Bicycle Model** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3476 | `id-insight-dynamics-yaw-response.svg` | `insight.dynamics.yaw-response` | Ringkasan konsep SI Bahasa Indonesia untuk **Yaw Rate, Sideslip & Transient Response** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3477 | `id-insight-dynamics-understeer-oversteer.svg` | `insight.dynamics.understeer-oversteer` | Ringkasan konsep SI Bahasa Indonesia untuk **Understeer, Oversteer & Critical Speed** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3478 | `id-insight-dynamics-braking.svg` | `insight.dynamics.braking` | Ringkasan konsep SI Bahasa Indonesia untuk **Braking Dynamics & Stopping Distance** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3479 | `id-insight-dynamics-combined-tire-forces.svg` | `insight.dynamics.combined-tire-forces` | Ringkasan konsep SI Bahasa Indonesia untuk **Combined Tire Forces & Friction Circle** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3480 | `id-insight-ev-battery-architecture.svg` | `insight.ev.battery-architecture` | Ringkasan konsep SI Bahasa Indonesia untuk **EV Battery Pack & Energy Capacity** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3481 | `id-insight-ev-bms.svg` | `insight.ev.bms` | Ringkasan konsep SI Bahasa Indonesia untuk **Battery Management System (BMS)** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3482 | `id-insight-ev-inverter.svg` | `insight.ev.inverter` | Ringkasan konsep SI Bahasa Indonesia untuk **Traction Inverter (DC <-> 3-Phase AC)** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3483 | `id-insight-ev-pmsm.svg` | `insight.ev.pmsm` | Ringkasan konsep SI Bahasa Indonesia untuk **Permanent Magnet Synchronous Motor (PMSM)** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3484 | `id-insight-ev-induction-motor.svg` | `insight.ev.induction-motor` | Ringkasan konsep SI Bahasa Indonesia untuk **AC Induction Motor Principles** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3485 | `id-insight-ev-reduction-gearbox.svg` | `insight.ev.reduction-gearbox` | Ringkasan konsep SI Bahasa Indonesia untuk **Single-Speed EV Reduction Gearbox** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3486 | `id-insight-ev-regenerative-braking.svg` | `insight.ev.regenerative-braking` | Ringkasan konsep SI Bahasa Indonesia untuk **Regenerative Braking & Blending** → `InsightsPage.tsx` (Locale `id-ID`) |
| 3487 | `id-insight-ev-energy-efficiency.svg` | `insight.ev.energy-efficiency` | Ringkasan konsep SI Bahasa Indonesia untuk **EV Energy Efficiency & Dual-Motor Strategy** → `InsightsPage.tsx` (Locale `id-ID`) |

### 77B. 10 Lembar Kerja Praktikum Mahasiswa A4 Bahasa Indonesia (`public/assets/i18n/id/labs/...`, `794×1123` A4 SVG)

| # | Nama File Target | Modul (`library.ts`) | Peran Cetak Lab Kampus Indonesia |
| :-: | :--- | :--- | :--- |
| 3488 | `id-lab-a4-m01-automotive-fundamentals.svg` | Mod 01 — Automotive Engineering Fundamentals | Lembar praktikum mahasiswa A4 (tujuan, prosedur simulator, tabel data SI & pertanyaan analisis) → `LibraryPage.tsx` (Locale `id-ID`) |
| 3489 | `id-lab-a4-m02-internal-combustion-engine.svg` | Mod 02 — Internal Combustion Engines | Lembar praktikum mahasiswa A4 (tujuan, prosedur simulator, tabel data SI & pertanyaan analisis) → `LibraryPage.tsx` (Locale `id-ID`) |
| 3490 | `id-lab-a4-m03-transmission-systems.svg` | Mod 03 — Transmission and Gear Systems | Lembar praktikum mahasiswa A4 (tujuan, prosedur simulator, tabel data SI & pertanyaan analisis) → `LibraryPage.tsx` (Locale `id-ID`) |
| 3491 | `id-lab-a4-m04-drivetrain-differential.svg` | Mod 04 — Drivetrain and Differential Systems | Lembar praktikum mahasiswa A4 (tujuan, prosedur simulator, tabel data SI & pertanyaan analisis) → `LibraryPage.tsx` (Locale `id-ID`) |
| 3492 | `id-lab-a4-m05-vehicle-architecture.svg` | Mod 05 — Vehicle Architecture and Layout | Lembar praktikum mahasiswa A4 (tujuan, prosedur simulator, tabel data SI & pertanyaan analisis) → `LibraryPage.tsx` (Locale `id-ID`) |
| 3493 | `id-lab-a4-m06-ev-powertrain.svg` | Mod 06 — Electric Vehicle Powertrain | Lembar praktikum mahasiswa A4 (tujuan, prosedur simulator, tabel data SI & pertanyaan analisis) → `LibraryPage.tsx` (Locale `id-ID`) |
| 3494 | `id-lab-a4-m07-ev-motors-electronics.svg` | Mod 07 — Electric Motors and Power Electronics | Lembar praktikum mahasiswa A4 (tujuan, prosedur simulator, tabel data SI & pertanyaan analisis) → `LibraryPage.tsx` (Locale `id-ID`) |
| 3495 | `id-lab-a4-m08-vehicle-dynamics.svg` | Mod 08 — Vehicle Dynamics Fundamentals | Lembar praktikum mahasiswa A4 (tujuan, prosedur simulator, tabel data SI & pertanyaan analisis) → `LibraryPage.tsx` (Locale `id-ID`) |
| 3496 | `id-lab-a4-m09-tire-traction.svg` | Mod 09 — Tire Mechanics and Traction | Lembar praktikum mahasiswa A4 (tujuan, prosedur simulator, tabel data SI & pertanyaan analisis) → `LibraryPage.tsx` (Locale `id-ID`) |
| 3497 | `id-lab-a4-m10-braking-stability.svg` | Mod 10 — Braking Systems and Vehicle Stability | Lembar praktikum mahasiswa A4 (tujuan, prosedur simulator, tabel data SI & pertanyaan analisis) → `LibraryPage.tsx` (Locale `id-ID`) |

---

## Kategori 78 — 12 Paket Material PBR Otomotif Lanjutan (36 Peta WebP) & 12 Decal/Stensil Teknis Komponen 3D (24 Aset / 48 File)

**Status Saat Ini:** Melengkapi 42 paket material PBR Wave 1/3/4 menjadi **54 paket material PBR otomotif lengkap** untuk komponen performa tinggi & EV, ditambah 12 stiker/pelat teknis PNG transparan (`512×512`) untuk realisme visual close-up 3D.

### 78A. 12 Paket Material PBR Otomotif Lanjutan (`public/assets/textures/pbr-pro/...`, `albedo` + `normal` + `orm` = 36 File WebP)

| # | Folder Paket Target | Material Fisik & Target Komponen 3D (`materials.ts`) |
| :-: | :--- | :--- |
| 3498 | `carbon-ceramic-brake-rotor/` | Rotor rem karbon-keramik serat acak (CCB) dengan tekstur pori silika-karbida → `braking.rotor.*` |
| 3499 | `copper-hairpin-stator-winding/` | Belitan stator tembaga *hairpin* persegi berlapis enamel oranye-merah → `ev.motor.*` cutaway |
| 3500 | `magnesium-alloy-housing/` | Casting paduan magnesium abu-abu perak mikro-butiran ringan → rumah transmisi & transfer case |
| 3501 | `alcantara-cabin-trim/` | Tekstil suede mikro Alcantara antrasit untuk interior kabin & lingkar kemudi cutaway |
| 3502 | `titanium-heat-tinted-exhaust/` | Pipa knalpot titanium dengan gradien anil panas biru-ungu-emas → `ice.exhaust.*` |
| 3503 | `kevlar-clutch-friction-lining/` | Kampas kopling anyaman serat aramid/Kevlar berpola alur pendingin → `ice.clutch.*` |
| 3504 | `silicone-thermal-gap-pad/` | Bantalan celah termal silikon biru muda di antara sel baterai & cold-plate → `ev.battery.*` |
| 3505 | `anodized-cobalt-billet/` | Aluminium CNC billet anodized biru kobalt untuk kaliper/strut top-mount → `suspension.*` |
| 3506 | `forged-titanium-conrod/` | Batang torak tempa titanium *shot-peened* bertekstur satin padat → `subpart-ice-connecting-rod` |
| 3507 | `ceramic-insulator-sparkplug/` | Keramik alumina putih mengilap berusuk isolator tegangan tinggi → `subpart-ice-spark-plug` |
| 3508 | `stainless-braided-brake-line/` | Anyaman baja tahan karat (*steel-braided*) selang hidrolik rem → `detail-banjo-brake-fitting` |
| 3509 | `elastomer-engine-mount-bushing/` | Karet elastomer vulkanisir hitam berpori halus untuk dudukan mesin & bushing suspensi |

### 78B. 12 Decal & Stensil Teknis Komponen 3D (`public/assets/textures/decals-ext/...`, `512×512` PNG Alpha)

| # | Nama File Target | Isi Stensil / Pelat Teknis & Lokasi Pemasangan 3D |
| :-: | :--- | :--- |
| 3510 | `decal-hv-400v-iec60417.png` | Label peringatan tegangan tinggi 400V DC standar IEC 60417-6042 untuk housing inverter & pack baterai EV → `VehicleAssembly.tsx` & `materials.ts` |
| 3511 | `decal-sae-torque-spec-plate.png` | Pelat spesifikasi torsi pengencangan baut (N·m) untuk kepala silinder & lug roda → `VehicleAssembly.tsx` & `materials.ts` |
| 3512 | `decal-chassis-vin-data-plate.png` | Pelat data identifikasi sasis KINERA (GVWR, GAWR F/R, wheelbase, kode konfigurasi) → `VehicleAssembly.tsx` & `materials.ts` |
| 3513 | `decal-dot4-brake-cap-stencil.png` | Stensil tutup reservoir minyak rem `DOT 4 · MAX/MIN` pada master cylinder → `VehicleAssembly.tsx` & `materials.ts` |
| 3514 | `decal-tire-sidewall-225-45r17.png` | Cetakan sidewall ban radial `KINERA 225/45R17 94W · ROTATION →` untuk tekstur roda → `VehicleAssembly.tsx` & `materials.ts` |
| 3515 | `decal-4wd-shift-gate-2h4h4l.png` | Pelat pola tuas transfer case `2H — 4H — N — 4L` untuk `ICE-4WD` → `VehicleAssembly.tsx` & `materials.ts` |
| 3516 | `decal-battery-thermal-caution.png` | Label peringatan manajemen termal & titik pemutus darurat *Service Disconnect* pack HV → `VehicleAssembly.tsx` & `materials.ts` |
| 3517 | `decal-firing-order-1342-stamp.png` | Cap logam `FIRING ORDER 1-3-4-2 · DOHC 16V` pada penutup katup mesin I4 → `VehicleAssembly.tsx` & `materials.ts` |
| 3518 | `decal-iso8855-floor-triad.png` | Stensil lantai studio koordinat resmi `ISO 8855 (+X FWD, +Y LEFT, +Z UP)` → `VehicleAssembly.tsx` & `materials.ts` |
| 3519 | `decal-dyno-safety-hazard-stripe.png` | Pita garis bahaya kuning-hitam batas aman zona drum chassis dynamometer → `VehicleAssembly.tsx` & `materials.ts` |
| 3520 | `decal-alignment-camber-toe-scale.png` | Skala busur ukur derajat camber (`-4°..+4°`) & toe untuk meja spooring suspensi → `VehicleAssembly.tsx` & `materials.ts` |
| 3521 | `decal-sic-inverter-rating-plate.png` | Pelat rating modul daya `SiC MOSFET · 400V DC · 200 kW PEAK · η=96%` pada inverter EV → `VehicleAssembly.tsx` & `materials.ts` |

---

## Kategori 79 — 12 Klip Animasi Kinematika Mekanisme JSON & 20 Dataset Validasi Numerik / Fixture Schema CSV & JSON (32 Aset)

**Status Saat Ini:** Melengkapi Wave 1 Kat 8 (`19` animasi) dan Wave 3 Kat 37 (`28` dataset) dengan 12 tabel kurva kinematika mekanisme eksak untuk `VehicleAssembly.tsx` + 20 dataset benchmark validasi numerik & sample fixture JSON yang memverifikasi seluruh 5 skema di `docs/schemas/`.

### 79A. 12 Klip Animasi Kinematika Mekanisme Presisi (`public/assets/animations/kinematics-ext/...`, JSON)

| # | Nama File Target | Kurva Kinematika SI & Target Animasi 3D (`VehicleAssembly.tsx`) |
| :-: | :--- | :--- |
| 3522 | `kin-macpherson-jounce-rebound.json` | Kurva perpindahan vertikal roda (-80..+80 mm) vs perubahan sudut camber & track MacPherson strut |
| 3523 | `kin-double-wishbone-camber-gain.json` | Kurva camber-gain negatif progresif suspensi double-wishbone saat kompresi belok |
| 3524 | `kin-ackermann-steer-geometry.json` | Sudut roda dalam δ_in vs roda luar δ_out terhadap input rack steering (L=2.70 m, t=1.56 m) |
| 3525 | `kin-cv-tripod-articulation.json` | Artikulasi sudut joint CV tripod & Rzeppa (0°..42°) menjaga rasio kecepatan sudut konstan 1:1 |
| 3526 | `kin-diff-open-lsd-locked-split.json` | Profil kecepatan sudut ω_FL vs ω_FR saat split-μ pada mode Open, LSD (TBR 2.5), & Locked |
| 3527 | `kin-4wd-transfer-fork-detent.json` | Urutan translasi garpu pemindah sleeve `2H → 4H → N → 4L` (rasio 1.0 → 2.64) pada transfer case |
| 3528 | `kin-helical-gear-tooth-mesh.json` | Fase rotasi sinkron pasangan roda gigi heliks (rasio 3.54:1) & vektor gaya aksial/tangensial |
| 3529 | `kin-otto-4stroke-cam-valve-lift.json` | Profil bukaan katup masuk/buang (0..720° engkol) & urutan penyalaan 4-silinder `1-3-4-2` |
| 3530 | `kin-ev-field-weakening-rolloff.json` | Transisi halus kurva torsi vs kecepatan sudut motor PMSM dari zona torsi konstan ke field-weakening |
| 3531 | `kin-ev-regen-torque-inversion.json` | Pembalikan arah pulsa aliran energi (emerald) dari roda → motor generator → inverter → baterai |
| 3532 | `kin-abs-12hz-pressure-sawtooth.json` | Siklus modulasi tekanan hidrolik ABS 12 Hz (build–hold–dump) mempertahankan rasio slip ban ~15% |
| 3533 | `kin-longitudinal-pitch-dive-squat.json` | Sudut pitch bodi kendaraan (squat saat akselerasi +0.6g, dive saat pengereman -0.9g) |

### 79B. 20 Dataset Validasi Numerik & Golden JSON Schema Fixtures (`public/assets/datasets/validation-ext/...`, 12 CSV + 8 JSON)

| # | Nama File Target | Isi Dataset / Fixture & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 3534 | `sweep-perf-ice-fwd.csv` | Sweep kurva traksi, daya, hambatan aero/rolling & percepatan 0–55 m/s untuk `ICE-FWD` → `validation_suite.rs` |
| 3535 | `sweep-perf-ice-rwd.csv` | Sweep kurva traksi, daya, transfer beban & percepatan 0–55 m/s untuk `ICE-RWD` → `validation_suite.rs` |
| 3536 | `sweep-perf-ice-awd.csv` | Sweep kurva traksi & distribusi torsi poros 0–55 m/s untuk `ICE-AWD` → `validation_suite.rs` |
| 3537 | `sweep-perf-ice-4wd.csv` | Sweep kurva traksi & gradeability 2H/4H/4L 0–45 m/s untuk `ICE-4WD` → `validation_suite.rs` |
| 3538 | `sweep-perf-ev-fwd.csv` | Sweep kurva torsi/daya PMSM, arus DC & konsumsi Wh/km 0–50 m/s untuk `EV-FWD` → `validation_suite.rs` |
| 3539 | `sweep-perf-ev-rwd.csv` | Sweep kurva traksi RWD & pemulihan energi regen 0–55 m/s untuk `EV-RWD` → `validation_suite.rs` |
| 3540 | `sweep-perf-ev-dual-awd.csv` | Sweep kurva dual-motor 300 kW & split torsi 35:65 0–60 m/s untuk `EV-Dual-AWD` → `validation_suite.rs` |
| 3541 | `ref-pacejka-mu-slip-4surfaces.csv` | Kurva referensi Pacejka Magic Formula μ(κ) untuk Aspal Kering, Basah, Salju Padat, & Es (κ = 0..1.0) |
| 3542 | `ref-2dof-understeer-speed-sweep.csv` | Sweep yaw rate gain `r/δ`, sudut slip β & akselerasi lateral vs kecepatan `5–50 m/s` (Understeer/Neutral/Oversteer) |
| 3543 | `ref-ev-400v-ocv-soc-rint.csv` | Tabel OCV (V), hambatan dalam R_int (Ω) & batas daya C-rate pack 400V Lithium-NMC vs SOC `0%–100%` |
| 3544 | `ref-brake-rotor-thermal-fade.csv` | Kurva kenaikan suhu rotor rem (°C) & penurunan koefisien friksi kampas μ pada pengereman berulang |
| 3545 | `ref-pmsm-efficiency-grid-2d.csv` | Grid 2D tervalidasi efisiensi motor PMSM `η(RPM, T)` (`0..14.000 RPM × 0..320 N·m`, rentang `[0.78, 0.96]`) |
| 3546 | `fixture-schema-component.json` | Payload JSON valid teruji terhadap `docs/schemas/component.schema.json` → `validator.test.ts` |
| 3547 | `fixture-schema-vehicle-config.json` | Payload JSON valid teruji terhadap `docs/schemas/vehicle-configuration.schema.json` → `validator.test.ts` |
| 3548 | `fixture-schema-sim-input.json` | Payload JSON valid teruji terhadap `docs/schemas/simulation-input.schema.json` → `SimulationClient.ts` |
| 3549 | `fixture-schema-sim-output.json` | Payload JSON valid teruji terhadap `docs/schemas/simulation-output.schema.json` → `SimulationClient.ts` |
| 3550 | `fixture-schema-animation-seq.json` | Payload JSON valid teruji terhadap `docs/schemas/animation-sequence.schema.json` → `animations.ts` |
| 3551 | `golden-bench-topo-12cases.json` | Ekspektasi hasil deterministik seluruh 12 kasus `TEST-TOPO-001..007` + `NEG-001..005` |
| 3552 | `golden-bench-sim-12cases.json` | Ekspektasi angka SI & toleransi seluruh 12 kasus `TEST-SIM-001..012` (`validation_suite.rs`) |
| 3553 | `golden-bench-edge-19cases.json` | Ekspektasi kode `WARN_*`/`ERR_*` seluruh 19 kasus `TEST-EDGE-001..019` (`validation_suite.rs`) |

---

## Kategori 80 — 22 Ekspansi Audio & Paritas 100% Safari/iOS Wave 5–6: 10 Mirror MP3 A11y + 6 Loop Simulasi Kontinu + 6 Mirror MP3 (22 Aset)

**Status Saat Ini:** 10 file earcon `.ogg` Wave 5 (`a11y-cues/`) belum memiliki mirror `.mp3` Safari/iOS. Kategori 80 menutup paritas MP3 tersebut hingga 100% sekaligus menambah 6 loop akustik simulasi kontinu tersinkronisasi telemetri + 6 mirror MP3-nya (*tetap muted by default*).

### 80A. 10 Mirror MP3 Safari/iOS Earcon Aksesibilitas Wave 5 (`public/assets/audio/fallback-mp3/a11y-cues/...`, 128 kbps MP3)

| # | Nama File Target | Sumber Opus Wave 5 | Peran Kompatibilitas |
| :-: | :--- | :--- | :--- |
| 3554 | `a11y-chart-sonify-peak.mp3` | `audio/a11y-cues/a11y-chart-sonify-peak.ogg` | Mirror Safari/iOS — paritas MP3 100% seluruh earcon aksesibilitas |
| 3555 | `a11y-chart-sonify-rise.mp3` | `audio/a11y-cues/a11y-chart-sonify-rise.ogg` | Mirror Safari/iOS — paritas MP3 100% seluruh earcon aksesibilitas |
| 3556 | `a11y-component-picked.mp3` | `audio/a11y-cues/a11y-component-picked.ogg` | Mirror Safari/iOS — paritas MP3 100% seluruh earcon aksesibilitas |
| 3557 | `a11y-focus-3d-viewport.mp3` | `audio/a11y-cues/a11y-focus-3d-viewport.ogg` | Mirror Safari/iOS — paritas MP3 100% seluruh earcon aksesibilitas |
| 3558 | `a11y-section-plane-lock.mp3` | `audio/a11y-cues/a11y-section-plane-lock.ogg` | Mirror Safari/iOS — paritas MP3 100% seluruh earcon aksesibilitas |
| 3559 | `a11y-sim-converged-ok.mp3` | `audio/a11y-cues/a11y-sim-converged-ok.ogg` | Mirror Safari/iOS — paritas MP3 100% seluruh earcon aksesibilitas |
| 3560 | `a11y-unit-mode-toggle.mp3` | `audio/a11y-cues/a11y-unit-mode-toggle.ogg` | Mirror Safari/iOS — paritas MP3 100% seluruh earcon aksesibilitas |
| 3561 | `a11y-warn-tier1-info.mp3` | `audio/a11y-cues/a11y-warn-tier1-info.ogg` | Mirror Safari/iOS — paritas MP3 100% seluruh earcon aksesibilitas |
| 3562 | `a11y-warn-tier2-caution.mp3` | `audio/a11y-cues/a11y-warn-tier2-caution.ogg` | Mirror Safari/iOS — paritas MP3 100% seluruh earcon aksesibilitas |
| 3563 | `a11y-warn-tier3-critical.mp3` | `audio/a11y-cues/a11y-warn-tier3-critical.ogg` | Mirror Safari/iOS — paritas MP3 100% seluruh earcon aksesibilitas |

### 80B. 6 Loop Akustik Simulasi Kontinu (`public/assets/audio/sim-loops/...`, 48 kHz `.ogg` Opus)

| # | Nama File Target | Pemicu Telemetri Simulator (`PowertrainSimTab.tsx` / `DynamicsSimTab.tsx`) |
| :-: | :--- | :--- |
| 3564 | `loop-ice-i4-firing-sweep.ogg` | Sapuan harmonik urutan penyalaan ICE I4 `1-3-4-2` (800→6.500 RPM) tersinkronisasi slider RPM (muted by default) |
| 3565 | `loop-ev-pmsm-inverter-pwm.ogg` | Desing halus frekuensi switching inverter SiC + harmonik stator motor PMSM (0→14.000 RPM) (muted by default) |
| 3566 | `loop-abs-12hz-hydraulic-pulse.ogg` | Pulsa katup solenoid hidrolik ABS 12 Hz aktif saat pengereman melewati batas `μ·Fz` (muted by default) |
| 3567 | `loop-tire-lateral-slip-squeal.ogg` | Ramp suara derit karet ban saat utilisasi lingkaran gesekan melampaui 85% (muted by default) |
| 3568 | `loop-windtunnel-aero-rush.ogg` | Aliran angin aerodinamika proporsional terhadap `0.5·ρ·Cd·A·v²` pada kecepatan tinggi (muted by default) |
| 3569 | `loop-vented-brake-decel-bed.ogg` | Gesekan cakram rem berventilasi halus selama simulasi pengereman berat (muted by default) |

### 80C. 6 Mirror MP3 Safari/iOS Loop Simulasi Kontinu (`public/assets/audio/fallback-mp3/sim-loops/...`, 128 kbps MP3)

| # | Nama File Target | Sumber Opus Wave 6 | Peran Kompatibilitas |
| :-: | :--- | :--- | :--- |
| 3570 | `loop-ice-i4-firing-sweep.mp3` | `audio/sim-loops/loop-ice-i4-firing-sweep.ogg` | Mirror Safari/iOS langsung — paritas MP3 100% seluruh 6 gelombang |
| 3571 | `loop-ev-pmsm-inverter-pwm.mp3` | `audio/sim-loops/loop-ev-pmsm-inverter-pwm.ogg` | Mirror Safari/iOS langsung — paritas MP3 100% seluruh 6 gelombang |
| 3572 | `loop-abs-12hz-hydraulic-pulse.mp3` | `audio/sim-loops/loop-abs-12hz-hydraulic-pulse.ogg` | Mirror Safari/iOS langsung — paritas MP3 100% seluruh 6 gelombang |
| 3573 | `loop-tire-lateral-slip-squeal.mp3` | `audio/sim-loops/loop-tire-lateral-slip-squeal.ogg` | Mirror Safari/iOS langsung — paritas MP3 100% seluruh 6 gelombang |
| 3574 | `loop-windtunnel-aero-rush.mp3` | `audio/sim-loops/loop-windtunnel-aero-rush.ogg` | Mirror Safari/iOS langsung — paritas MP3 100% seluruh 6 gelombang |
| 3575 | `loop-vented-brake-decel-bed.mp3` | `audio/sim-loops/loop-vented-brake-decel-bed.ogg` | Mirror Safari/iOS langsung — paritas MP3 100% seluruh 6 gelombang |

---

## Kategori 81 — 24 Diagram Spesifikasi Produk, Engine Simulasi, Pipeline 3D & Operasi DevOps (`docs/00,01,05,08,11`) (24 Aset)

**Status Saat Ini:** Wave 2 & 4 memvisualisasi `docs/02,03,04,06,07,10,12` (36 diagram). Kategori 81 melengkapi 5 direktori dokumentasi inti yang tersisa (`00-project-foundation`, `01-product-specification`, `05-simulation-engine`, `08-3d-and-visualization`, `11-delivery-and-operations`) dengan 24 diagram arsitektur `960×540` SVG.

| # | Nama File Target (`public/assets/docs/product-ops/...`) | Dokumen Sumber (`docs/...`) | Konten Diagram Arsitektur |
| :-: | :--- | :--- | :--- |
| 3576 | `doc-00-product-vision-pillars.svg` | `docs/00-project-foundation/PRODUCT_VISION.md` | 4 Pilar Visi Produk KINERA: 3D Anatomi, Alur Energi, Fisika Rust/WASM, & Edukasi Offline |
| 3577 | `doc-00-product-scope-v1-v2.svg` | `docs/00-project-foundation/PRODUCT_SCOPE.md` | Matriks Batas Cakupan V1 (7 Config, Linier 2-DOF) vs V1.1 vs V2+ (Non-linier Pacejka/HEV) |
| 3578 | `doc-01-functional-req-map.svg` | `docs/01-product-specification/FUNCTIONAL_REQUIREMENTS.md` | Peta Ketertelusuran Kebutuhan Fungsional (`KIN-FR-*`) ke 6 Halaman & 3 Tab Simulator |
| 3579 | `doc-01-nfr-budgets-dashboard.svg` | `docs/01-product-specification/NON_FUNCTIONAL_REQUIREMENTS.md` | Target Budget NFR: 60 fps WebGL, <16 ms WASM step, WCAG 2.1 AA, & 100% Offline PWA |
| 3580 | `doc-01-acceptance-criteria-tree.svg` | `docs/01-product-specification/ACCEPTANCE_CRITERIA.md` | Pohon Verifikasi `AC-001`..`AC-020` terhadap unit test, integration test & validasi numerik |
| 3581 | `doc-01-app-information-arch.svg` | `docs/01-product-specification/APPLICATION_STRUCTURE.md` | Arsitektur Informasi & Navigasi 6 Rute Utama + State Sinkronisasi Global `useKineraStore` |
| 3582 | `doc-05-sim-lifecycle-fsm.svg` | `docs/05-simulation-engine/SIMULATION_STATE_AND_LIFECYCLE.md` | Mesin Status Siklus Hidup Simulasi: Idle → Validating → Worker RK4 → Converged / Fault |
| 3583 | `doc-05-rk4-numerical-stability.svg` | `docs/05-simulation-engine/NUMERICAL_METHODS_AND_STABILITY.md` | Analisis Kesalahan Lokal/Global RK4 (`O(dt⁴)`) & Domain Stabilitas Timestep `[0.001, 0.05] s` |
| 3584 | `doc-05-powertrain-solver-flow.svg` | `docs/05-simulation-engine/POWERTRAIN_SIMULATION_SPECIFICATION.md` | Aliran Data Solver Powertrain Deterministik: ICE Map / EV PMSM Quadratic V_term → Diff Split-μ |
| 3585 | `doc-05-dynamics-solver-dataflow.svg` | `docs/05-simulation-engine/VEHICLE_DYNAMICS_SIMULATION_SPECIFICATION.md` | Aliran Data 4 Sub-Tab Dinamika: Longitudinal, Lateral 2-DOF, Pengereman ABS, & Traksi Kamm |
| 3586 | `doc-05-comparison-baseline-arch.svg` | `docs/05-simulation-engine/CONFIGURATION_COMPARISON_SPECIFICATION.md` | Arsitektur Komparasi Terkendali *Matched Baseline* (1.400 kg) vs Spesifikasi Asli Pabrikan |
| 3587 | `doc-05-error-contract-pipeline.svg` | `docs/05-simulation-engine/SIMULATION_ERROR_HANDLING.md` | Pipeline Penanganan 14 `ERR_*` (Hard Reject) vs 10 `WARN_*` (Soft Clamp + Diagnostic Banner) |
| 3588 | `doc-08-3d-performance-budget.svg` | `docs/08-3d-and-visualization/3D_PERFORMANCE_BUDGET.md` | Anggaran Segitiga, Draw-Call & VRAM WebGL untuk Tier High (`LOD0`), Medium (`LOD1`) & Low (`LOD2`) |
| 3589 | `doc-08-assembly-scenegraph.svg` | `docs/08-3d-and-visualization/ASSEMBLY_HIERARCHY.md` | Hierarki Scenegraph Three.js `VehicleAssembly` (7 System Layers, 76 Komponen, 138 Sub-Parts) |
| 3590 | `doc-08-explode-section-cut.svg` | `docs/08-3d-and-visualization/EXPLODED_VIEW_AND_SECTION_CUT.md` | Alur Vektor Ledakan Aksial + Bidang Potong Clipping Plane X/Y/Z & Stencil Cap Rendering |
| 3591 | `doc-08-camera-viewport-rig.svg` | `docs/08-3d-and-visualization/CAMERA_AND_VIEWPORT_SPECIFICATION.md` | Geometri 7 Preset Kamera `CameraRig.tsx`, Batas Polar Orbit, & Transisi Cubic-Bezier |
| 3592 | `doc-08-component-interaction-fsm.svg` | `docs/08-3d-and-visualization/COMPONENT_INTERACTION_SPECIFICATION.md` | Mesin Status Interaksi Komponen 3D: Idle → Hover Outline → Selected Isolate → Inspector Focus |
| 3593 | `doc-08-visual-identity-hierarchy.svg` | `docs/08-3d-and-visualization/VISUAL_IDENTITY.md` | Sistem Identitas Visual Dark Lab: Hierarki Warna Semantik Domain (Cyan/Amber/Emerald/Rose) |
| 3594 | `doc-11-rust-wasm-build-pipeline.svg` | `docs/11-delivery-and-operations/BUILD_AND_RELEASE_PROCESS.md` | Pipeline Build Reproducible: `cargo test` → `wasm-pack` → `vitest` → `vite build` → Artifact Verify |
| 3595 | `doc-11-static-edge-deployment.svg` | `docs/11-delivery-and-operations/DEPLOYMENT_ARCHITECTURE.md` | Topologi Deployment Statis Zero-Backend (CDN Edge + Local Campus LAN Server + PWA Cache) |
| 3596 | `doc-11-offline-sw-cache-tiers.svg` | `docs/06-software-architecture/OFFLINE_FIRST_ARCHITECTURE.md` | Strategi Cache Service Worker 3-Tier (Tier-0 Critical, Tier-1 Lazy On-Demand, Tier-2 Optional) |
| 3597 | `doc-11-security-csp-boundary.svg` | `docs/11-delivery-and-operations/SECURITY_CONSIDERATIONS.md` | Batas Keamanan CSP Ketat: Zero-Telemetry, Zero External Script, Sandboxed WASM & Static SVG |
| 3598 | `doc-11-env-feature-matrix.svg` | `docs/11-delivery-and-operations/ENVIRONMENT_CONFIGURATION.md` | Matriks Konfigurasi Lingkungan (Dev / Test / Campus Offline / Production) & Feature Flags |
| 3599 | `doc-11-v1-v2-expansion-arch.svg` | `docs/11-delivery-and-operations/MAINTENANCE_AND_FUTURE_EXPANSION.md` | Arsitektur Ekspansi Modular V1 → V1.2 (HEV/Tri-Motor) → V2.0 (Pacejka Non-Linier & 4-Wheel Pitch/Roll) |

---

## Kategori 82 — 8 Template Ekspor Laporan Simulasi A4, 6 Papan Aksesibilitas/Keyboard WCAG & 6 Master Registries JSON v6 (20 Aset)

**Status Saat Ini:** Menutup pengalaman pengguna akhir (ekspor laporan PDF/cetak hasil eksperimen, panduan aksesibilitas keyboard/WCAG interaktif) dan memutakhirkan seluruh indeks master registri aset JSON hingga Wave 6 (`v6.0.0`).

### 82A. 8 Template Kartu Ekspor Laporan Simulasi & Praktikum (`public/assets/ui/reports-ux/...`, A4 SVG)

| # | Nama File Target | Jenis Laporan Ekspor & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 3600 | `report-a4-powertrain-summary.svg` | Template laporan cetak A4 ringkasan torsi, daya, efisiensi multi-stage & split-μ → `PowertrainSimTab.tsx` |
| 3601 | `report-a4-longitudinal-run.svg` | Template laporan cetak A4 akselerasi 0–100 km/h, kurva v(t) & transfer beban → `DynamicsSimTab.tsx` |
| 3602 | `report-a4-lateral-handling.svg` | Template laporan cetak A4 stabilitas 2-DOF, gradien understeer K_us & sudut slip → `DynamicsSimTab.tsx` |
| 3603 | `report-a4-braking-abs-audit.svg` | Template laporan cetak A4 jarak henti, brake bias F/R & evaluasi ABS ON/OFF → `DynamicsSimTab.tsx` |
| 3604 | `report-a4-traction-circle-audit.svg` | Template laporan cetak A4 utilisasi lingkaran gesekan Kamm & margin keselamatan ban → `DynamicsSimTab.tsx` |
| 3605 | `report-a4-head-to-head-comparison.svg` | Template laporan cetak A4 perbandingan 2–3 konfigurasi (*Matched Baseline*) → `ComparisonSimTab.tsx` |
| 3606 | `report-a4-component-spec-export.svg` | Template lembar spesifikasi cetak A4 komponen tunggal (anatomi, port I/O, FMEA) → `ComponentInspectorPanel.tsx` |
| 3607 | `report-a4-campus-lab-cover.svg` | Halaman sampul standar pengumpulan laporan praktikum universitas (Nama/NIM/Dosen/Config/Hash) → `LibraryPage.tsx` |

### 82B. 6 Papan Panduan Navigasi Keyboard & Aksesibilitas WCAG (`public/assets/ui/a11y-boards/...`, `720×400` SVG)

| # | Nama File Target | Topik Aksesibilitas & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 3608 | `a11y-board-keyboard-shortcuts.svg` | Peta lengkap pintasan keyboard (`1–7` preset kamera, `E` explode, `X/Y/Z` section cut, `Space` play, `R` reset) → `AppShell.tsx` |
| 3609 | `a11y-board-aria-screenreader-flow.svg` | Diagram urutan fokus `Tab` & pengumuman `aria-live` untuk pembaca layar pada viewport & simulator → `AppShell.tsx` |
| 3610 | `a11y-board-reduced-motion-modes.svg` | Perbandingan visual mode animasi normal vs `prefers-reduced-motion: reduce` (transisi instan & diagram statis) → `AppShell.tsx` |
| 3611 | `a11y-board-contrast-audit-aaa.svg` | Kartu bukti rasio kontras WCAG AA/AAA untuk palet Dark Lab (≥7:1 teks utama) & Light Print → `DESIGN_SYSTEM.md` |
| 3612 | `a11y-board-okabe-ito-legend.svg` | Papan legenda 8-kanal Okabe-Ito aman buta warna (Deuteranopia/Protanopia/Tritanopia) + pola garis putus → `EngineeringChart.tsx` |
| 3613 | `a11y-board-touch-trackpad-guide.svg` | Kartu panduan gestur sentuh tablet & trackpad (1-jari orbit, 2-jari pan/pinch-zoom, ketuk-ganda fokus) → `KineraViewport.tsx` |

### 82C. 6 Master Registries & Verification Manifests JSON v6 (`public/assets/tokens/...`, JSON)

| # | Nama File Target | Isi Registri Live & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 3614 | `registry-subparts-lod1-188.json` | Indeks live seluruh 188 model `LOD1` baru (45 subparts + 104 subparts-ext + 24 detail-kit + 15 roadmap) → `VehicleAssembly.tsx` |
| 3615 | `registry-renders-all-363.json` | Indeks live seluruh 363 render studio 3D WebP (76 komponen + 149 subparts + 14 cutaways + 24 detail-kit + 15 roadmap + 85 W1–W4) |
| 3616 | `registry-pbr-materials-54.json` | Indeks terpadu seluruh 54 paket material PBR (`22` W1 + `8` W3 + `12` W4 + `12` W6 `pbr-pro`) → `materials.ts` |
| 3617 | `registry-qa-testcases-43.json` | Indeks 43 test case verifikasi (`TOPO/SIM/EDGE`) + 24 playbook kontrak `WARN_*`/`ERR_*` → `SimulatorPage.tsx` & QA |
| 3618 | `registry-i18n-id-pack-71.json` | Indeks paket lengkap 71 aset visual Bahasa Indonesia (`24` W4 + `37` insights ID + `10` labs A4 ID) → `useKineraStore.ts` |
| 3619 | `asset-master-manifest-v6.json` | Manifest induk v6.0.0 merangkum seluruh 6 gelombang (`82` kategori, `3.619` item katalog, `3.761` file produksi) |

---

## 17. Matriks Pemasangan Wave 6 Berdasarkan File Kode (File-by-File Placement Map)

| File Kode Target | Aset Wave 6 yang Dipasang di File Ini |
| :--- | :--- |
| `apps/web/src/scene3d/VehicleAssembly.tsx` | Kat 69 (`188` `LOD1` GLB subparts/detail-kit/roadmap), Kat 78B (`12` decals 3D), Kat 79A (`12` animasi kinematika JSON), Kat 82C (`registry-subparts-lod1-188.json`) |
| `apps/web/src/scene3d/materials.ts` | Kat 78A (`12` paket PBR `pbr-pro/` = `36` WebP), Kat 78B (`12` decals teknis), Kat 82C (`registry-pbr-materials-54.json`) |
| `apps/web/src/scene3d/KineraViewport.tsx` | Kat 82B (`a11y-board-touch-trackpad-guide.svg`) & pemuatan `LOD1` adaptif berdasarkan FPS/DPR |
| `apps/web/src/features/anatomy/ComponentInspectorPanel.tsx` | Kat 70A–B (`149` render 3D subparts), Kat 70D (`24` render detail-kit), Kat 71 (`76` `component-ports/`), Kat 72 (`76` `component-fmea/`), Kat 82A (`report-a4-component-spec-export.svg`) |
| `apps/web/src/features/anatomy/VehicleAnatomyPage.tsx` | Kat 70C (`14` render 3D hero cutaways), Kat 69 (`LOD1` Deep Explode) |
| `apps/web/src/features/overview/OverviewPage.tsx` | Kat 70C (`14` cutaways), Kat 70E (`15` roadmap 3D renders), Kat 73B (`7` `config-perf-sheets/`) |
| `apps/web/src/features/simulator/ComparisonSimTab.tsx` | Kat 73A (`21` matriks head-to-head `C(7,2)`), Kat 82A (`report-a4-head-to-head-comparison.svg`) |
| `apps/web/src/features/simulator/PowertrainSimTab.tsx` | Kat 73B (`7` `config-perf-sheets/`), Kat 80B–C (`loop-ice-i4`, `loop-ev-pmsm`), Kat 82A (`report-a4-powertrain-summary.svg`) |
| `apps/web/src/features/simulator/DynamicsSimTab.tsx` | Kat 80B–C (`loop-abs`, `loop-tire-squeal`, `loop-aero`, `loop-brake`), Kat 82A (`4` laporan A4 dinamika) |
| `apps/web/src/features/simulator/SimModelGuidePanel.tsx` | Kat 74B (`6` kartu arsitektur solver numerik `sim-model-cards/`) |
| `apps/web/src/shared/ParamHelp.tsx` | Kat 74A (`37` mini-grafik sensitivitas `param-sensitivity/`) |
| `apps/web/src/features/simulator/SimulatorPage.tsx` & `ErrorBoundary.tsx` | Kat 76D (`24` playbook pemulihan `WARN_*`/`ERR_*`), Kat 82C (`registry-qa-testcases-43.json`) |
| `apps/web/src/features/library/LibraryPage.tsx` | Kat 75A–D (`40` visual kelengkapan 4 seksi modul), Kat 75E (`8` `reference-maps/`), Kat 77B (`10` lab A4 ID), Kat 82A (`report-a4-campus-lab-cover.svg`) |
| `apps/web/src/features/insights/InsightsPage.tsx` | Kat 72 (`76` kartu FMEA komponen terkait), Kat 77A (`37` kartu insights Bahasa Indonesia) |
| `apps/web/src/shared/EngineeringChart.tsx` | Kat 82B (`a11y-board-okabe-ito-legend.svg`) |
| `apps/web/src/app/AppShell.tsx` & `useKineraStore.ts` | Kat 80A (`10` MP3 mirror earcon A11y), Kat 82B (`keyboard`, `aria`, `reduced-motion`), Kat 82C (`registry-i18n-id-pack-71.json`, `asset-master-manifest-v6.json`) |
| `crates/kinera-core/tests/validation_suite.rs` & `apps/web/src/registries/validator.test.ts` | Kat 76A–C (`43` kartu bukti validasi QA), Kat 79B (`20` dataset referensi & golden JSON schema fixtures) |
| `docs/00, 01, 05, 08, 11` | Kat 81 (`24` diagram arsitektur produk, solver simulasi, 3D pipeline, & operasi DevOps) |

---

## 18. Prioritas Produksi Wave 6 & Checklist Validasi

### 18.1 Gelombang Eksekusi Produksi Wave 6 (8 Tahap L1–L8)
1. **Tahap L1 (Kat 69 — `188` GLB):** Decimation `LOD1` otomatis untuk `45` subparts, `104` subparts-ext, `24` detail-kit, & `15` roadmap dengan verifikasi ketat `LOD1_tris < LOD0_tris`.
2. **Tahap L2 (Kat 70 — `202` WebP):** Render studio 3D shaded langsung dari mesh `.glb` aktual seluruh 149 subparts, 14 cutaways, 24 detail-kit, & 15 roadmap.
3. **Tahap L3 (Kat 71 & 72 — `152` SVG):** Kartu matriks 7-konfigurasi & port I/O SI (`76`) + kartu FMEA/mode kegagalan (`76`) untuk seluruh 76 komponen kanonik.
4. **Tahap L4 (Kat 73 & 74 — `71` SVG):** `21` perbandingan pasangan `C(7,2)` + `7` lembar performa tractive-effort + `37` mini-grafik sensitivitas `ParamHelp` + `6` kartu model numerik tab simulator.
5. **Tahap L5 (Kat 75 & 76 — `115` SVG):** `40` visual kelengkapan modul Library + `8` peta buku referensi + `43` kartu bukti validasi `validation_suite.rs` + `24` playbook pemulihan `WARN_*`/`ERR_*`.
6. **Tahap L6 (Kat 77 & 81 — `71` SVG):** `37` kartu Insights Bahasa Indonesia + `10` lembar praktikum A4 Bahasa Indonesia + `24` diagram dokumentasi `docs/00,01,05,08,11`.
7. **Tahap L7 (Kat 78, 79, 80 & 82 — `122` File):** `12` paket PBR pro (`36` WebP) + `12` decals PNG + `12` animasi kinematika JSON + `20` dataset/fixture CSV/JSON + `22` audio OGG/MP3 + `14` UI report/a11y SVG + `6` master registries JSON v6 (live-scanned setelah seluruh file selesai).
8. **Tahap L8 (Gerbang Validasi Penuh 6 Gelombang):** Validasi Python + Three.js `GLTFLoader` (`862/862` GLB), monotonisitas LOD (`368/368` model!), XML+CSP (`1.908` SVG), Pillow (`670` WebP/PNG), `ffprobe` (`158` audio, 100% paritas MP3 Safari/iOS!), JSON/CSV/GLSL/HDR/LUT — target **`0` error** di seluruh **`3.761` file**!

### 18.2 Checklist Validasi Produksi Wave 6 (Bila Diproduksi)
- [ ] Seluruh `897` item katalog (`#2723`–`#3619`, `921` file produksi baru) hadir & non-kosong di `apps/web/public/assets/`.
- [ ] Seluruh `188` GLB `LOD1` baru lulus `GLTFLoader` Three.js (`862/862` GLB total, `0` error) dan memenuhi `LOD1_tris < LOD0_tris` (`368/368` model!).
- [ ] Seluruh `202` render 3D WebP Kat 70 lolos Pillow `.verify()` dan lulus uji varians piksel non-blank.
- [ ] Seluruh `487` SVG baru lolos `xml.etree.ElementTree` & CSP ketat (nol `<script>`, nol `on*=`, nol URL eksternal).
- [ ] Seluruh `36` peta PBR WebP & `12` decal PNG alpha lolos Pillow; `12` animasi JSON + `8` fixture JSON + `6` registri JSON valid `json.load`; `12` CSV valid minimal 2 baris.
- [ ] Seluruh `22` file audio (`6` OGG + `16` MP3) lulus `ffprobe` (`duration > 0`) dengan paritas MP3 Safari/iOS 100% lintas 6 gelombang.
- [ ] Nol modifikasi pada file kode aplikasi (`apps/web/src/`, `crates/`, `index.html`, `vite.config.ts`) dan nol penimpaan atas 2.840 file Wave 1–5.

