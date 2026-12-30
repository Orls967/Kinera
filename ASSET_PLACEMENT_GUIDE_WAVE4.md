# KINERA — Katalog Master Aset Gelombang 4 & Panduan Lokasi Pemasangan (Deep Layer-4 Asset Placement Guide · Wave 4)

**Proyek:** KINERA — *Automotive Powertrain & Vehicle Dynamics Explorer*  
**Slogan:** *Explore the Mechanics. Understand the Motion.*  
**Hubungan dengan Gelombang 1, 2 & 3:** Dokumen ini adalah **kelanjutan non-duplikat lapisan ke-4** dari:
- [`ASSET_PLACEMENT_GUIDE.md`](ASSET_PLACEMENT_GUIDE.md) — **Wave 1** (`#1`–`#513`, Kategori 1–14, `572` file produksi selesai & tervalidasi)
- [`ASSET_PLACEMENT_GUIDE_WAVE2.md`](ASSET_PLACEMENT_GUIDE_WAVE2.md) — **Wave 2** (`#514`–`#1028`, Kategori 15–28, `525` file produksi selesai & tervalidasi)
- [`ASSET_PLACEMENT_GUIDE_WAVE3.md`](ASSET_PLACEMENT_GUIDE_WAVE3.md) — **Wave 3** (`#1029`–`#1597`, Kategori 29–42, `585` file produksi selesai & tervalidasi)

**Catatan Batasan Kerja:** Fokus penuh pada analisis, pemetaan, dan inventarisasi aset tambahan — **tidak ada modifikasi atau pemasangan ke kode aplikasi** (`apps/web/src/`, `crates/`, `index.html`, `vite.config.ts`) dan **tidak ada satu pun dari 1.682 file Wave 1–3 yang ditimpa**.  
**Total Inventaris Tambahan Wave 4:** **559 item aset spesifik bernomor (`#1598`–`#2156`, 583 file produksi)** di **14 kategori baru (Kategori 43–56)** → membawa total ekosistem katalog aset KINERA menjadi **2.156 item aset unik** (2.265 file produksi, 0 duplikat & 0 tabrakan nama file).

---

## Daftar Isi

1. [1. Hasil Analisis Ulang Mendalam (Audit Celah Lapisan 4)](#1-hasil-analisis-ulang-mendalam-audit-celah-lapisan-4)
2. [2. Struktur Folder Target Tambahan Wave 4 (`apps/web/public/assets/...`)](#2-struktur-folder-target-tambahan-wave-4)
3. [Kategori 43 — Paket 3D Mobile/Battery-Saver `LOD1` (Medium) & `LOD2` (Low) untuk 50 Rakitan, Shell & Cutaway (100 Aset: `#1598`–`#1697`)](#kategori-43--paket-3d-mobilebattery-saver-lod1-medium--lod2-low-untuk-50-rakitan-shell--cutaway-100-aset)
4. [Kategori 44 — 76 Strip Mekanisme Cara Kerja Komponen (`workingPrincipleSteps` Tab `Principle`) (76 Aset: `#1698`–`#1773`)](#kategori-44--76-strip-mekanisme-cara-kerja-komponen-workingprinciplesteps-tab-principle-76-aset)
5. [Kategori 45 — 76 Kartu Audit Batas Pemodelan Komponen (`limitations` V1 vs V2+ Tab `Systems & Limits`) (76 Aset: `#1774`–`#1849`)](#kategori-45--76-kartu-audit-batas-pemodelan-komponen-limitations-v1-vs-v2-tab-systems--limits-76-aset)
6. [Kategori 46 — 37 Kartu Aplikasi Rekayasa (`practicalApplication`) & 37 Kartu Validitas Model (`assumptionsAndLimitations`) Insights (74 Aset: `#1850`–`#1923`)](#kategori-46--37-kartu-aplikasi-rekayasa-practicalapplication--37-kartu-validitas-model-assumptionsandlimitations-insights-74-aset)
7. [Kategori 47 — 22 Render Spotlight 3D Tahap Powertrain Journey (`animations.ts`) & 10 Diagram Powerflow Topologi Beranimasi Pure-CSS (32 Aset: `#1924`–`#1955`)](#kategori-47--22-render-spotlight-3d-tahap-powertrain-journey-animationsts--10-diagram-powerflow-topologi-beranimasi-pure-css-32-aset)
8. [Kategori 48 — 7 Blueprint 3-Tampak CAD Berdimensi (`1600×900`), 7 Infografis Distribusi Massa & 7 Diagram Sankey Energi/Termal (21 Aset: `#1956`–`#1976`)](#kategori-48--7-blueprint-3-tampak-cad-berdimensi-1600900-7-infografis-distribusi-massa--7-diagram-sankey-energitermal-21-aset)
9. [Kategori 49 — 24 Detail Hardware 3D Presisi: Pengikat, Sensor, Konektor HV & Selang Otomotif (`detail-kit/`) (24 Aset: `#1977`–`#2000`)](#kategori-49--24-detail-hardware-3d-presisi-pengikat-sensor-konektor-hv--selang-otomotif-detail-kit-24-aset)
10. [Kategori 50 — 24 Overlay Rezim & Selubung Referensi Grafik Telemetri (`EngineeringChart.tsx`) (24 Aset: `#2001`–`#2024`)](#kategori-50--24-overlay-rezim--selubung-referensi-grafik-telemetri-engineeringcharttsx-24-aset)
11. [Kategori 51 — 24 Paket Edukasi & Referensi Cepat Bahasa Indonesia (`i18n/id/`: 10 Modul + 7 Config + 7 Panduan Simulator/SI) (24 Aset: `#2025`–`#2048`)](#kategori-51--24-paket-edukasi--referensi-cepat-bahasa-indonesia-i18nid-10-modul--7-config--7-panduan-simulatorsi-24-aset)
12. [Kategori 52 — 24 Diagram Spesifikasi Teknik Lanjutan: Arsitektur Sasis, ODE Fisika, Kontrak Data & Tata Kelola (`docs/02,03,04,07,10,12`) (24 Aset: `#2049`–`#2072`)](#kategori-52--24-diagram-spesifikasi-teknik-lanjutan-arsitektur-sasis-ode-fisika-kontrak-data--tata-kelola-docs020304071012-24-aset)
13. [Kategori 53 — 12 Paket Material PBR Teknik Lanjutan (36 Peta WebP) & 8 Pola Arsiran Potongan ISO 128 CAD (PNG) (20 Aset: `#2073`–`#2092`)](#kategori-53--12-paket-material-pbr-teknik-lanjutan-36-peta-webp--8-pola-arsiran-potongan-iso-128-cad-png-20-aset)
14. [Kategori 54 — 20 Akustik Lanjutan: 10 Foley Mekanis Interaktif, 8 Mirror MP3 Foley Wave 3 & 2 Ambience Ruang Lab (20 Aset: `#2093`–`#2112`)](#kategori-54--20-akustik-lanjutan-10-foley-mekanis-interaktif-8-mirror-mp3-foley-wave-3--2-ambience-ruang-lab-20-aset)
15. [Kategori 55 — 12 Preset Skenario Edge-Case & Fisika Ekstrem (`.kinera.json`) + 12 Kartu Preview Visual (24 Aset: `#2113`–`#2136`)](#kategori-55--12-preset-skenario-edge-case--fisika-ekstrem-kinerajson--12-kartu-preview-visual-24-aset)
16. [Kategori 56 — 10 Poster Dinding Laboratorium A3 (`1123×1587`) & 10 Lembar Potong Kartu Flashcard 4-Up A4 (20 Aset: `#2137`–`#2156`)](#kategori-56--10-poster-dinding-laboratorium-a3-11231587--10-lembar-potong-kartu-flashcard-4-up-a4-20-aset)
17. [16. Matriks Pemasangan Wave 4 Berdasarkan File Kode (File-by-File Placement Map)](#16-matriks-pemasangan-wave-4-berdasarkan-file-kode-file-by-file-placement-map)
18. [17. Prioritas Produksi Wave 4 & Checklist Validasi](#17-prioritas-produksi-wave-4--checklist-validasi)

---

## 1. Hasil Analisis Ulang Mendalam (Audit Celah Lapisan 4)

Setelah audit forensik lapisan ke-4 terhadap spesifikasi anggaran performa 3D (`3D_PERFORMANCE_BUDGET.md`), seluruh tab inspektor komponen (`ComponentInspectorPanel.tsx#L137,L369`), field pengayaan 37 insight (`insightDetailsA.ts` & `insightDetailsB.ts`), seluruh 16+6 tahap `animations.ts`, grafik `EngineeringChart.tsx`, dokumen teknik yang belum memiliki diagram (`docs/02`, `03`, `04`, `07`, `10`, `12`), serta kebutuhan lokalisasi Bahasa Indonesia & paritas audio Safari/iOS penuh, ditemukan **14 celah aset konkret bernilai tinggi** yang **belum tercakup di Wave 1–3 (`#1`–`#1597`)**:

| Celah Visual / 3D / Audio / Edukasi Lapisan 4 | Bukti Langsung di Codebase & Docs | Jumlah Aset Baru |
| :--- | :--- | :---: |
| **Tier Performa 3D `LOD1` (Medium) & `LOD2` (Low) Belum Tersedia** | `3D_PERFORMANCE_BUDGET.md` (`KIN-3D-025`) mewajibkan 3 tingkat detail (`High/Med/Low`) agar 60 fps terjaga di tablet/mobile; Wave 1 baru memproduksi `LOD0` | **100** (`#1598`–`#1697`) |
| **Tab `Principle` (`workingPrincipleSteps`) 76 Komponen Masih Teks Polos** | `ComponentInspectorPanel.tsx#L137-L139` merender urutan 4 langkah kerja mekanis setiap komponen tanpa strip alur visual khusus | **76** (`#1698`–`#1773`) |
| **Tab `Systems & Limits` (`limitations`) 76 Komponen Belum Punya Kartu Batas Model** | `ComponentInspectorPanel.tsx#L369-L376` menampilkan batasan asumsi solver V1 setiap komponen tanpa visual kontras *V1 Included vs V2+ Excluded* | **76** (`#1774`–`#1849`) |
| **Blok `practicalApplication` & `assumptionsAndLimitations` 37 Insights Polos** | `insightDetailsA.ts` & `insightDetailsB.ts` memuat 2 seksi kunci (sizing praktis & batas validitas) untuk semua 37 topik yang belum bergambar di Wave 1–2 | **74** (`#1850`–`#1923`) |
| **16 Tahap + 6 Tahap Regen `animations.ts` Belum Punya 3D Spotlight Render & Powerflow CSS** | `PowertrainJourneyPage.tsx` & `animations.ts` memiliki 16 stage aktif + 6 stage regen; perlu 22 render spotlight 3D & 10 diagram powerflow beranimasi per topologi | **32** (`#1924`–`#1955`) |
| **Blueprint 3-Tampak Berdimensi, Breakdown Massa & Diagram Sankey Energi 7 Config** | `configs.ts` menyimpan dimensi `L/t/a/b/h`, massa subsistem, & efisiensi rantai daya; belum ada pelat CAD 3-view `1600×900` & Sankey rugi-rugi ICE vs EV | **21** (`#1956`–`#1976`) |
| **Kit Detail Hardware 3D (Baut, Sensor, Konektor HV, Klem & Selang)** | `VehicleAssembly.tsx` saat zoom makro cutaway membutuhkan 24 mesh detail pengikat, sensor NTC/O2/MAF/Hall, konektor HV Deutsch, & banjo rem | **24** (`#1977`–`#2000`) |
| **Overlay Rezim & Batas Grafik di `EngineeringChart.tsx` Belum Ada Template Visual** | `EngineeringChart.tsx` (246 baris) memplot kurva mentah; 24 overlay zona fisik (WOT, field weakening, α=6°, friction circle 85/100%) memperjelas pembacaan | **24** (`#2001`–`#2024`) |
| **Aset Edukasi Terlokalisasi Bahasa Indonesia (`i18n/id/`)** | Pengguna kampus Indonesia (`Dr. Hendra`, `Alya`, `Rafi`, `Dito`) & roadmap `i18n` memerlukan 24 kartu modul, spesifikasi 7 config, & panduan simulator berbahasa Indonesia | **24** (`#2025`–`#2048`) |
| **Diagram Spesifikasi `docs/02, 03, 04, 07, 10, 12` Masih Berupa Teks/ASCII** | Wave 2 Cat 28A baru mengisi `docs/05, 06, 08, 11`; tersisa 24 diagram arsitektur sasis, ODE dinamika, kontrak schema `contracts.rs`, QA & governance | **24** (`#2049`–`#2072`) |
| **12 Material PBR Khusus Tambahan & 8 Pola Arsiran Potongan ISO 128 CAD** | Melengkapi 30 paket PBR Wave 1+3 dengan titanium rod, alcantara, braided hose, magnesium, sintered clutch, lantai dyno + 8 tile pola hatch ISO 128 | **20** (`#2073`–`#2092`) |
| **Paritas MP3 100% untuk Foley Wave 3 + 10 Foley Mekanis Baru + 2 Ambience Lab** | 8 file `audio/foley/*.ogg` Wave 3 belum punya mirror `.mp3` Safari/iOS; plus 10 suara mekanis interaktif & 2 suasana ruang lab opsional | **20** (`#2093`–`#2112`) |
| **12 Preset Skenario Edge-Case Ekstrem (`.kinera.json`) + 12 Kartu Preview** | Melengkapi 20 skenario Wave 2 dengan 12 skenario batas kritis (`redline fuel cut`, `SOC=0% sag`, `4L 30% grade`, `wheel lift`, `critical oversteer`, `trail braking`) | **24** (`#2113`–`#2136`) |
| **10 Poster Dinding Laboratorium A3 & 10 Lembar Potong Flashcard 4-Up A4** | Materi cetak ruang kelas/bengkel kampus: *Periodic Table of 76 Components* hingga 10 set kartu belajar cetak potong per modul Library | **20** (`#2137`–`#2156`) |

---

## 2. Struktur Folder Target Tambahan Wave 4

Seluruh folder baru ditempatkan bersih di bawah `apps/web/public/assets/` tanpa menimpa satu pun dari **1.682 file** hasil Wave 1–3:

```text
apps/web/public/assets/
├── models/
│   ├── lod1/{assemblies,shells,cutaways}/  # Kat 43A: 50 Medium-tier (~45% tris) mobile/tablet GLBs
│   ├── lod2/{assemblies,shells,cutaways}/  # Kat 43B: 50 Low-tier (~18% tris) battery-saver GLBs
│   └── detail-kit/                         # Kat 49: 24 precision fasteners, sensors, HV plugs & hoses
├── renders/
│   └── journey-stages/                     # Kat 47A: 22 3D spotlight renders (16 stages + 6 EV regen)
├── diagrams/
│   ├── component-principles/               # Kat 44: 76 workingPrincipleSteps 4-stage mechanism strips
│   ├── component-limits/                   # Kat 45: 76 V1-vs-V2+ modeling limitation audit cards
│   ├── insights-practical/                 # Kat 46A: 37 engineering design practical application cards
│   ├── insights-limits/                    # Kat 46B: 37 model validity & assumptions envelope cards
│   ├── powerflow-animated/                 # Kat 47B: 10 pure-CSS animated per-config powerflow SVGs
│   ├── blueprints-3view/                   # Kat 48A: 7 dimensioned 3-view CAD engineering blueprints
│   ├── mass-packaging/                     # Kat 48B: 7 subsystem mass & CG packaging breakdowns
│   ├── energy-sankey/                      # Kat 48C: 7 ICE/EV thermal & drivetrain loss Sankey charts
│   └── chart-overlays/                     # Kat 50: 24 EngineeringChart.tsx regime & envelope overlays
├── i18n/id/                                # Kat 51: 24 localized Bahasa Indonesia learning & spec cards
├── docs/
│   ├── engineering/                        # Kat 52A-B: 12 chassis, powertrain & dynamics ODE diagrams
│   └── contracts-qa/                       # Kat 52C-D: 12 data contract, QA & governance diagrams
├── textures/
│   ├── pbr-ext/                            # Kat 53A: 12 extra engineering PBR packs (36 WebP maps)
│   └── patterns-iso128/                    # Kat 53B: 8 ISO 128 CAD cross-section hatch pattern tiles
├── audio/
│   ├── foley-ext/                          # Kat 54A: 10 mechanical cutaway interaction foley (.ogg)
│   ├── ambience/                           # Kat 54C: 2 optional subtle studio/dyno ambience beds (.ogg)
│   └── fallback-mp3/foley/                 # Kat 54B: 8 Safari/iOS MP3 mirrors for Wave 3 foley
├── scenarios-ext/                          # Kat 55: 12 edge-case .kinera.json + 12 preview SVGs
└── education/
    ├── posters-a3/                         # Kat 56A: 10 printable A3 engineering lab wall posters
    └── flashcards-a4/                      # Kat 56B: 10 printable A4 4-up cut-out flashcard sheets
```

---

## Kategori 43 — Paket 3D Mobile/Battery-Saver `LOD1` (Medium) & `LOD2` (Low) untuk 50 Rakitan, Shell & Cutaway (100 Aset)

**Status Saat Ini:** `docs/08-3d-and-visualization/3D_PERFORMANCE_BUDGET.md` (`KIN-3D-025`) mensyaratkan 3 tier performa (`High / LOD0`, `Medium / LOD1`, `Low / LOD2`) untuk menjaga target 60 fps di tablet & perangkat hemat daya. Wave 1 telah membangun 50 paket `LOD0` (`30` assemblies + `6` body shells + `14` hero cutaways). Kategori 43 menyediakan kembaran teroptimasi **`LOD1` (~45% poligon)** dan **`LOD2` (~18% poligon)** untuk seluruh 50 model tersebut.

### 43A. 50 Model 3D `LOD1` — Medium / Tablet Tier (`public/assets/models/lod1/...`, `.glb` ~45% Tris)

| # | Nama File Target | Sumber `LOD0` Wave 1 | Tier & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 1598 | `assemblies/chassis-ladder-4wd.high.glb` | `models/assemblies/chassis-ladder-4wd.high.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1599 | `assemblies/chassis-ladder-4wd.low.glb` | `models/assemblies/chassis-ladder-4wd.low.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1600 | `assemblies/chassis-ladder-4wd.med.glb` | `models/assemblies/chassis-ladder-4wd.med.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1601 | `assemblies/ev-battery-pack.high.glb` | `models/assemblies/ev-battery-pack.high.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1602 | `assemblies/ev-battery-pack.low.glb` | `models/assemblies/ev-battery-pack.low.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1603 | `assemblies/ev-battery-pack.med.glb` | `models/assemblies/ev-battery-pack.med.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1604 | `assemblies/ev-e-axle-front.high.glb` | `models/assemblies/ev-e-axle-front.high.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1605 | `assemblies/ev-e-axle-front.low.glb` | `models/assemblies/ev-e-axle-front.low.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1606 | `assemblies/ev-e-axle-front.med.glb` | `models/assemblies/ev-e-axle-front.med.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1607 | `assemblies/ev-e-axle-rear.high.glb` | `models/assemblies/ev-e-axle-rear.high.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1608 | `assemblies/ev-e-axle-rear.low.glb` | `models/assemblies/ev-e-axle-rear.low.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1609 | `assemblies/ev-e-axle-rear.med.glb` | `models/assemblies/ev-e-axle-rear.med.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1610 | `assemblies/ice-drivetrain-4wd.high.glb` | `models/assemblies/ice-drivetrain-4wd.high.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1611 | `assemblies/ice-drivetrain-4wd.low.glb` | `models/assemblies/ice-drivetrain-4wd.low.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1612 | `assemblies/ice-drivetrain-4wd.med.glb` | `models/assemblies/ice-drivetrain-4wd.med.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1613 | `assemblies/ice-drivetrain-awd.high.glb` | `models/assemblies/ice-drivetrain-awd.high.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1614 | `assemblies/ice-drivetrain-awd.low.glb` | `models/assemblies/ice-drivetrain-awd.low.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1615 | `assemblies/ice-drivetrain-awd.med.glb` | `models/assemblies/ice-drivetrain-awd.med.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1616 | `assemblies/ice-drivetrain-fwd.high.glb` | `models/assemblies/ice-drivetrain-fwd.high.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1617 | `assemblies/ice-drivetrain-fwd.low.glb` | `models/assemblies/ice-drivetrain-fwd.low.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1618 | `assemblies/ice-drivetrain-fwd.med.glb` | `models/assemblies/ice-drivetrain-fwd.med.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1619 | `assemblies/ice-drivetrain-rwd.high.glb` | `models/assemblies/ice-drivetrain-rwd.high.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1620 | `assemblies/ice-drivetrain-rwd.low.glb` | `models/assemblies/ice-drivetrain-rwd.low.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1621 | `assemblies/ice-drivetrain-rwd.med.glb` | `models/assemblies/ice-drivetrain-rwd.med.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1622 | `assemblies/ice-inline4-cutaway.high.glb` | `models/assemblies/ice-inline4-cutaway.high.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1623 | `assemblies/ice-inline4-cutaway.low.glb` | `models/assemblies/ice-inline4-cutaway.low.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1624 | `assemblies/ice-inline4-cutaway.med.glb` | `models/assemblies/ice-inline4-cutaway.med.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1625 | `assemblies/shared-chassis-wheels.high.glb` | `models/assemblies/shared-chassis-wheels.high.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1626 | `assemblies/shared-chassis-wheels.low.glb` | `models/assemblies/shared-chassis-wheels.low.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1627 | `assemblies/shared-chassis-wheels.med.glb` | `models/assemblies/shared-chassis-wheels.med.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Tablet/Laptop) |
| 1628 | `shells/body-passenger.high.glb` | `models/shells/body-passenger.high.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (body shell ringan) |
| 1629 | `shells/body-passenger.low.glb` | `models/shells/body-passenger.low.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (body shell ringan) |
| 1630 | `shells/body-passenger.med.glb` | `models/shells/body-passenger.med.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (body shell ringan) |
| 1631 | `shells/body-utility-4wd.high.glb` | `models/shells/body-utility-4wd.high.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (body shell ringan) |
| 1632 | `shells/body-utility-4wd.low.glb` | `models/shells/body-utility-4wd.low.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (body shell ringan) |
| 1633 | `shells/body-utility-4wd.med.glb` | `models/shells/body-utility-4wd.med.glb` | `LOD1 Medium` → `VehicleAssembly.tsx` (body shell ringan) |
| 1634 | `cutaways/cutaway-automatic-torque-converter-planetary.glb` | `models/cutaways/cutaway-automatic-torque-converter-planetary.glb` | `LOD1 Medium` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |
| 1635 | `cutaways/cutaway-brake-caliper-vented-rotor.glb` | `models/cutaways/cutaway-brake-caliper-vented-rotor.glb` | `LOD1 Medium` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |
| 1636 | `cutaways/cutaway-diff-locked-spool.glb` | `models/cutaways/cutaway-diff-locked-spool.glb` | `LOD1 Medium` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |
| 1637 | `cutaways/cutaway-diff-lsd-clutchpack.glb` | `models/cutaways/cutaway-diff-lsd-clutchpack.glb` | `LOD1 Medium` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |
| 1638 | `cutaways/cutaway-diff-open-bevel.glb` | `models/cutaways/cutaway-diff-open-bevel.glb` | `LOD1 Medium` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |
| 1639 | `cutaways/cutaway-ev-battery-cell-thermal.glb` | `models/cutaways/cutaway-ev-battery-cell-thermal.glb` | `LOD1 Medium` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |
| 1640 | `cutaways/cutaway-ev-induction-squirrel-cage.glb` | `models/cutaways/cutaway-ev-induction-squirrel-cage.glb` | `LOD1 Medium` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |
| 1641 | `cutaways/cutaway-ev-inverter-igbt-sic.glb` | `models/cutaways/cutaway-ev-inverter-igbt-sic.glb` | `LOD1 Medium` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |
| 1642 | `cutaways/cutaway-ev-pmsm-rotor-stator.glb` | `models/cutaways/cutaway-ev-pmsm-rotor-stator.glb` | `LOD1 Medium` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |
| 1643 | `cutaways/cutaway-gearbox-6spd-synchromesh.glb` | `models/cutaways/cutaway-gearbox-6spd-synchromesh.glb` | `LOD1 Medium` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |
| 1644 | `cutaways/cutaway-ice-single-cylinder-4stroke.glb` | `models/cutaways/cutaway-ice-single-cylinder-4stroke.glb` | `LOD1 Medium` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |
| 1645 | `cutaways/cutaway-rzeppa-cv-joint.glb` | `models/cutaways/cutaway-rzeppa-cv-joint.glb` | `LOD1 Medium` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |
| 1646 | `cutaways/cutaway-steering-rack-pinion.glb` | `models/cutaways/cutaway-steering-rack-pinion.glb` | `LOD1 Medium` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |
| 1647 | `cutaways/cutaway-transfer-case-2h-4h-4l.glb` | `models/cutaways/cutaway-transfer-case-2h-4h-4l.glb` | `LOD1 Medium` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |

### 43B. 50 Model 3D `LOD2` — Low / Mobile Battery-Saver Tier (`public/assets/models/lod2/...`, `.glb` ~18% Tris)

| # | Nama File Target | Sumber `LOD0` Wave 1 | Tier & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 1648 | `assemblies/chassis-ladder-4wd.high.glb` | `models/assemblies/chassis-ladder-4wd.high.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1649 | `assemblies/chassis-ladder-4wd.low.glb` | `models/assemblies/chassis-ladder-4wd.low.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1650 | `assemblies/chassis-ladder-4wd.med.glb` | `models/assemblies/chassis-ladder-4wd.med.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1651 | `assemblies/ev-battery-pack.high.glb` | `models/assemblies/ev-battery-pack.high.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1652 | `assemblies/ev-battery-pack.low.glb` | `models/assemblies/ev-battery-pack.low.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1653 | `assemblies/ev-battery-pack.med.glb` | `models/assemblies/ev-battery-pack.med.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1654 | `assemblies/ev-e-axle-front.high.glb` | `models/assemblies/ev-e-axle-front.high.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1655 | `assemblies/ev-e-axle-front.low.glb` | `models/assemblies/ev-e-axle-front.low.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1656 | `assemblies/ev-e-axle-front.med.glb` | `models/assemblies/ev-e-axle-front.med.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1657 | `assemblies/ev-e-axle-rear.high.glb` | `models/assemblies/ev-e-axle-rear.high.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1658 | `assemblies/ev-e-axle-rear.low.glb` | `models/assemblies/ev-e-axle-rear.low.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1659 | `assemblies/ev-e-axle-rear.med.glb` | `models/assemblies/ev-e-axle-rear.med.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1660 | `assemblies/ice-drivetrain-4wd.high.glb` | `models/assemblies/ice-drivetrain-4wd.high.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1661 | `assemblies/ice-drivetrain-4wd.low.glb` | `models/assemblies/ice-drivetrain-4wd.low.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1662 | `assemblies/ice-drivetrain-4wd.med.glb` | `models/assemblies/ice-drivetrain-4wd.med.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1663 | `assemblies/ice-drivetrain-awd.high.glb` | `models/assemblies/ice-drivetrain-awd.high.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1664 | `assemblies/ice-drivetrain-awd.low.glb` | `models/assemblies/ice-drivetrain-awd.low.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1665 | `assemblies/ice-drivetrain-awd.med.glb` | `models/assemblies/ice-drivetrain-awd.med.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1666 | `assemblies/ice-drivetrain-fwd.high.glb` | `models/assemblies/ice-drivetrain-fwd.high.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1667 | `assemblies/ice-drivetrain-fwd.low.glb` | `models/assemblies/ice-drivetrain-fwd.low.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1668 | `assemblies/ice-drivetrain-fwd.med.glb` | `models/assemblies/ice-drivetrain-fwd.med.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1669 | `assemblies/ice-drivetrain-rwd.high.glb` | `models/assemblies/ice-drivetrain-rwd.high.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1670 | `assemblies/ice-drivetrain-rwd.low.glb` | `models/assemblies/ice-drivetrain-rwd.low.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1671 | `assemblies/ice-drivetrain-rwd.med.glb` | `models/assemblies/ice-drivetrain-rwd.med.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1672 | `assemblies/ice-inline4-cutaway.high.glb` | `models/assemblies/ice-inline4-cutaway.high.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1673 | `assemblies/ice-inline4-cutaway.low.glb` | `models/assemblies/ice-inline4-cutaway.low.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1674 | `assemblies/ice-inline4-cutaway.med.glb` | `models/assemblies/ice-inline4-cutaway.med.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1675 | `assemblies/shared-chassis-wheels.high.glb` | `models/assemblies/shared-chassis-wheels.high.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1676 | `assemblies/shared-chassis-wheels.low.glb` | `models/assemblies/shared-chassis-wheels.low.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1677 | `assemblies/shared-chassis-wheels.med.glb` | `models/assemblies/shared-chassis-wheels.med.glb` | `LOD2 Low` → `VehicleAssembly.tsx` & `KineraViewport.tsx` (tier Mobile / Low-GPU) |
| 1678 | `shells/body-passenger.high.glb` | `models/shells/body-passenger.high.glb` | `LOD2 Low` → `VehicleAssembly.tsx` (body shell ultra-ringan) |
| 1679 | `shells/body-passenger.low.glb` | `models/shells/body-passenger.low.glb` | `LOD2 Low` → `VehicleAssembly.tsx` (body shell ultra-ringan) |
| 1680 | `shells/body-passenger.med.glb` | `models/shells/body-passenger.med.glb` | `LOD2 Low` → `VehicleAssembly.tsx` (body shell ultra-ringan) |
| 1681 | `shells/body-utility-4wd.high.glb` | `models/shells/body-utility-4wd.high.glb` | `LOD2 Low` → `VehicleAssembly.tsx` (body shell ultra-ringan) |
| 1682 | `shells/body-utility-4wd.low.glb` | `models/shells/body-utility-4wd.low.glb` | `LOD2 Low` → `VehicleAssembly.tsx` (body shell ultra-ringan) |
| 1683 | `shells/body-utility-4wd.med.glb` | `models/shells/body-utility-4wd.med.glb` | `LOD2 Low` → `VehicleAssembly.tsx` (body shell ultra-ringan) |
| 1684 | `cutaways/cutaway-automatic-torque-converter-planetary.glb` | `models/cutaways/cutaway-automatic-torque-converter-planetary.glb` | `LOD2 Low` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |
| 1685 | `cutaways/cutaway-brake-caliper-vented-rotor.glb` | `models/cutaways/cutaway-brake-caliper-vented-rotor.glb` | `LOD2 Low` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |
| 1686 | `cutaways/cutaway-diff-locked-spool.glb` | `models/cutaways/cutaway-diff-locked-spool.glb` | `LOD2 Low` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |
| 1687 | `cutaways/cutaway-diff-lsd-clutchpack.glb` | `models/cutaways/cutaway-diff-lsd-clutchpack.glb` | `LOD2 Low` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |
| 1688 | `cutaways/cutaway-diff-open-bevel.glb` | `models/cutaways/cutaway-diff-open-bevel.glb` | `LOD2 Low` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |
| 1689 | `cutaways/cutaway-ev-battery-cell-thermal.glb` | `models/cutaways/cutaway-ev-battery-cell-thermal.glb` | `LOD2 Low` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |
| 1690 | `cutaways/cutaway-ev-induction-squirrel-cage.glb` | `models/cutaways/cutaway-ev-induction-squirrel-cage.glb` | `LOD2 Low` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |
| 1691 | `cutaways/cutaway-ev-inverter-igbt-sic.glb` | `models/cutaways/cutaway-ev-inverter-igbt-sic.glb` | `LOD2 Low` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |
| 1692 | `cutaways/cutaway-ev-pmsm-rotor-stator.glb` | `models/cutaways/cutaway-ev-pmsm-rotor-stator.glb` | `LOD2 Low` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |
| 1693 | `cutaways/cutaway-gearbox-6spd-synchromesh.glb` | `models/cutaways/cutaway-gearbox-6spd-synchromesh.glb` | `LOD2 Low` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |
| 1694 | `cutaways/cutaway-ice-single-cylinder-4stroke.glb` | `models/cutaways/cutaway-ice-single-cylinder-4stroke.glb` | `LOD2 Low` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |
| 1695 | `cutaways/cutaway-rzeppa-cv-joint.glb` | `models/cutaways/cutaway-rzeppa-cv-joint.glb` | `LOD2 Low` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |
| 1696 | `cutaways/cutaway-steering-rack-pinion.glb` | `models/cutaways/cutaway-steering-rack-pinion.glb` | `LOD2 Low` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |
| 1697 | `cutaways/cutaway-transfer-case-2h-4h-4l.glb` | `models/cutaways/cutaway-transfer-case-2h-4h-4l.glb` | `LOD2 Low` → `PowertrainJourneyPage.tsx` & `VehicleAnatomyPage.tsx` |

---

## Kategori 44 — 76 Strip Mekanisme Cara Kerja Komponen (`workingPrincipleSteps` Tab `Principle`) (76 Aset)

**Status Saat Ini:** Tab pertama `ComponentInspectorPanel.tsx#L137-L139` (`Principle`) merender urutan langkah kerja fisik (`workingPrincipleSteps`) untuk seluruh 76 komponen kanonik murni sebagai daftar poin teks. Ke-76 strip visual `480×150` SVG ini memvisualisasikan urutan 4-tahap sebab-akibat mekanis/elektrikal setiap komponen secara konsisten.

| # | Nama File Target (`public/assets/diagrams/component-principles/...`) | Canonical ID | Komponen & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 1698 | `principle-vehicle-structure-unibody.svg` | `vehicle.structure.unibody` | Strip 4-langkah mekanisme kerja **Unibody Monocoque Shell** (`Chassis Structure`) → `ComponentInspectorPanel.tsx#L137` |
| 1699 | `principle-vehicle-structure-ladder-frame.svg` | `vehicle.structure.ladder-frame` | Strip 4-langkah mekanisme kerja **Body-on-Frame Ladder Chassis** (`Chassis Structure`) → `ComponentInspectorPanel.tsx#L137` |
| 1700 | `principle-vehicle-structure-front-subframe.svg` | `vehicle.structure.front-subframe` | Strip 4-langkah mekanisme kerja **Front Subframe Cradle** (`Chassis Structure`) → `ComponentInspectorPanel.tsx#L137` |
| 1701 | `principle-vehicle-structure-rear-subframe.svg` | `vehicle.structure.rear-subframe` | Strip 4-langkah mekanisme kerja **Rear Subframe Cradle** (`Chassis Structure`) → `ComponentInspectorPanel.tsx#L137` |
| 1702 | `principle-vehicle-structure-powertrain-mounts.svg` | `vehicle.structure.powertrain-mounts` | Strip 4-langkah mekanisme kerja **Engine / E-Axle Elastic Mounts** (`Chassis Structure`) → `ComponentInspectorPanel.tsx#L137` |
| 1703 | `principle-ice-engine-assembly.svg` | `ice.engine.assembly` | Strip 4-langkah mekanisme kerja **2.0L Inline-4 Gasoline Engine** (`ICE Powerplant`) → `ComponentInspectorPanel.tsx#L137` |
| 1704 | `principle-ice-engine-block.svg` | `ice.engine.block` | Strip 4-langkah mekanisme kerja **Engine Cylinder Block** (`ICE Powerplant`) → `ComponentInspectorPanel.tsx#L137` |
| 1705 | `principle-ice-engine-cylinder-head.svg` | `ice.engine.cylinder-head` | Strip 4-langkah mekanisme kerja **DOHC Cylinder Head** (`ICE Powerplant`) → `ComponentInspectorPanel.tsx#L137` |
| 1706 | `principle-ice-engine-piston.svg` | `ice.engine.piston` | Strip 4-langkah mekanisme kerja **Piston Assembly** (`ICE Powerplant`) → `ComponentInspectorPanel.tsx#L137` |
| 1707 | `principle-ice-engine-connecting-rod.svg` | `ice.engine.connecting-rod` | Strip 4-langkah mekanisme kerja **Connecting Rod** (`ICE Powerplant`) → `ComponentInspectorPanel.tsx#L137` |
| 1708 | `principle-ice-engine-crankshaft.svg` | `ice.engine.crankshaft` | Strip 4-langkah mekanisme kerja **Crankshaft** (`ICE Powerplant`) → `ComponentInspectorPanel.tsx#L137` |
| 1709 | `principle-ice-engine-valvetrain.svg` | `ice.engine.valvetrain` | Strip 4-langkah mekanisme kerja **Camshaft & Valvetrain** (`ICE Powerplant`) → `ComponentInspectorPanel.tsx#L137` |
| 1710 | `principle-ice-intake-manifold.svg` | `ice.intake.manifold` | Strip 4-langkah mekanisme kerja **Intake Manifold & Throttle Body** (`ICE Fuel & Air`) → `ComponentInspectorPanel.tsx#L137` |
| 1711 | `principle-ice-fuel-delivery-system.svg` | `ice.fuel.delivery-system` | Strip 4-langkah mekanisme kerja **Fuel Tank, Pump & Injectors** (`ICE Fuel & Air`) → `ComponentInspectorPanel.tsx#L137` |
| 1712 | `principle-ice-exhaust-manifold-system.svg` | `ice.exhaust.manifold-system` | Strip 4-langkah mekanisme kerja **Exhaust Manifold & Catalytic Pipe** (`ICE Fuel & Air`) → `ComponentInspectorPanel.tsx#L137` |
| 1713 | `principle-ice-cooling-radiator-loop.svg` | `ice.cooling.radiator-loop` | Strip 4-langkah mekanisme kerja **Liquid Cooling Radiator & Water Pump** (`ICE Thermal`) → `ComponentInspectorPanel.tsx#L137` |
| 1714 | `principle-ice-lubrication-oil-circuit.svg` | `ice.lubrication.oil-circuit` | Strip 4-langkah mekanisme kerja **Oil Sump, Pump & Galleries** (`ICE Thermal`) → `ComponentInspectorPanel.tsx#L137` |
| 1715 | `principle-ev-battery-pack.svg` | `ev.battery.pack` | Strip 4-langkah mekanisme kerja **High-Voltage Traction Battery Pack** (`EV Energy Storage`) → `ComponentInspectorPanel.tsx#L137` |
| 1716 | `principle-ev-battery-enclosure.svg` | `ev.battery.enclosure` | Strip 4-langkah mekanisme kerja **Structural Battery Tray & Shield** (`EV Energy Storage`) → `ComponentInspectorPanel.tsx#L137` |
| 1717 | `principle-ev-battery-cell-module.svg` | `ev.battery.cell-module` | Strip 4-langkah mekanisme kerja **Battery Cell Modules** (`EV Energy Storage`) → `ComponentInspectorPanel.tsx#L137` |
| 1718 | `principle-ev-bms-controller.svg` | `ev.bms.controller` | Strip 4-langkah mekanisme kerja **Battery Management System (BMS)** (`EV Control`) → `ComponentInspectorPanel.tsx#L137` |
| 1719 | `principle-ev-hv-pdu-cabling.svg` | `ev.hv.pdu-cabling` | Strip 4-langkah mekanisme kerja **HV Junction Box & Bus Cabling** (`EV Power Electronics`) → `ComponentInspectorPanel.tsx#L137` |
| 1720 | `principle-ev-thermal-battery-motor-loop.svg` | `ev.thermal.battery-motor-loop` | Strip 4-langkah mekanisme kerja **EV Liquid Thermal Loop** (`EV Thermal`) → `ComponentInspectorPanel.tsx#L137` |
| 1721 | `principle-ev-inverter-front.svg` | `ev.inverter.front` | Strip 4-langkah mekanisme kerja **Front Traction Inverter** (`EV Power Electronics`) → `ComponentInspectorPanel.tsx#L137` |
| 1722 | `principle-ev-inverter-rear.svg` | `ev.inverter.rear` | Strip 4-langkah mekanisme kerja **Rear Traction Inverter** (`EV Power Electronics`) → `ComponentInspectorPanel.tsx#L137` |
| 1723 | `principle-ev-motor-front.svg` | `ev.motor.front` | Strip 4-langkah mekanisme kerja **Front E-Axle Traction Motor** (`EV Electric Drive`) → `ComponentInspectorPanel.tsx#L137` |
| 1724 | `principle-ev-motor-rear.svg` | `ev.motor.rear` | Strip 4-langkah mekanisme kerja **Rear E-Axle Traction Motor** (`EV Electric Drive`) → `ComponentInspectorPanel.tsx#L137` |
| 1725 | `principle-ev-motor-pmsm.svg` | `ev.motor.pmsm` | Strip 4-langkah mekanisme kerja **PMSM Architecture Reference** (`EV Electric Drive`) → `ComponentInspectorPanel.tsx#L137` |
| 1726 | `principle-ev-motor-induction.svg` | `ev.motor.induction` | Strip 4-langkah mekanisme kerja **AC Induction Motor (Concept Variant)** (`EV Electric Drive`) → `ComponentInspectorPanel.tsx#L137` |
| 1727 | `principle-ice-clutch-flywheel.svg` | `ice.clutch.flywheel` | Strip 4-langkah mekanisme kerja **Engine Flywheel** (`Transmission & Clutch`) → `ComponentInspectorPanel.tsx#L137` |
| 1728 | `principle-ice-clutch-disc-pressure-plate.svg` | `ice.clutch.disc-pressure-plate` | Strip 4-langkah mekanisme kerja **Friction Clutch Disc & Pressure Plate** (`Transmission & Clutch`) → `ComponentInspectorPanel.tsx#L137` |
| 1729 | `principle-ice-transmission-manual-gear-set.svg` | `ice.transmission.manual.gear-set` | Strip 4-langkah mekanisme kerja **6-Speed Manual Gearbox** (`Transmission & Clutch`) → `ComponentInspectorPanel.tsx#L137` |
| 1730 | `principle-ice-transmission-transaxle.svg` | `ice.transmission.transaxle` | Strip 4-langkah mekanisme kerja **Integrated Front Transaxle** (`Transmission & Clutch`) → `ComponentInspectorPanel.tsx#L137` |
| 1731 | `principle-ice-transmission-automatic-conceptual.svg` | `ice.transmission.automatic-conceptual` | Strip 4-langkah mekanisme kerja **Automatic Transmission (Conceptual)** (`Transmission & Clutch`) → `ComponentInspectorPanel.tsx#L137` |
| 1732 | `principle-ev-transmission-reduction-gearbox-front.svg` | `ev.transmission.reduction-gearbox-front` | Strip 4-langkah mekanisme kerja **Front Single-Speed Reduction Gearbox** (`Transmission & Clutch`) → `ComponentInspectorPanel.tsx#L137` |
| 1733 | `principle-ev-transmission-reduction-gearbox-rear.svg` | `ev.transmission.reduction-gearbox-rear` | Strip 4-langkah mekanisme kerja **Rear Single-Speed Reduction Gearbox** (`Transmission & Clutch`) → `ComponentInspectorPanel.tsx#L137` |
| 1734 | `principle-drivetrain-common-universal-joint.svg` | `drivetrain.common.universal-joint` | Strip 4-langkah mekanisme kerja **Universal Joint (U-Joint)** (`Drivetrain Shafts`) → `ComponentInspectorPanel.tsx#L137` |
| 1735 | `principle-drivetrain-common-driveshaft-main.svg` | `drivetrain.common.driveshaft-main` | Strip 4-langkah mekanisme kerja **Main Longitudinal Driveshaft** (`Drivetrain Shafts`) → `ComponentInspectorPanel.tsx#L137` |
| 1736 | `principle-drivetrain-common-driveshaft-front.svg` | `drivetrain.common.driveshaft-front` | Strip 4-langkah mekanisme kerja **Front Propeller Shaft** (`Drivetrain Shafts`) → `ComponentInspectorPanel.tsx#L137` |
| 1737 | `principle-drivetrain-common-driveshaft-rear.svg` | `drivetrain.common.driveshaft-rear` | Strip 4-langkah mekanisme kerja **Rear Propeller Shaft** (`Drivetrain Shafts`) → `ComponentInspectorPanel.tsx#L137` |
| 1738 | `principle-drivetrain-fwd-front-differential.svg` | `drivetrain.fwd.front-differential` | Strip 4-langkah mekanisme kerja **ICE FWD Front Differential** (`Differentials`) → `ComponentInspectorPanel.tsx#L137` |
| 1739 | `principle-drivetrain-rwd-rear-differential.svg` | `drivetrain.rwd.rear-differential` | Strip 4-langkah mekanisme kerja **ICE RWD Rear Differential** (`Differentials`) → `ComponentInspectorPanel.tsx#L137` |
| 1740 | `principle-drivetrain-awd-center-differential.svg` | `drivetrain.awd.center-differential` | Strip 4-langkah mekanisme kerja **AWD Center Differential** (`Differentials`) → `ComponentInspectorPanel.tsx#L137` |
| 1741 | `principle-drivetrain-awd-front-differential.svg` | `drivetrain.awd.front-differential` | Strip 4-langkah mekanisme kerja **AWD Front Differential** (`Differentials`) → `ComponentInspectorPanel.tsx#L137` |
| 1742 | `principle-drivetrain-awd-rear-differential.svg` | `drivetrain.awd.rear-differential` | Strip 4-langkah mekanisme kerja **AWD Rear Differential** (`Differentials`) → `ComponentInspectorPanel.tsx#L137` |
| 1743 | `principle-drivetrain-4wd-transfer-case.svg` | `drivetrain.4wd.transfer-case` | Strip 4-langkah mekanisme kerja **4WD Transfer Case (2H / 4H / 4L)** (`Differentials`) → `ComponentInspectorPanel.tsx#L137` |
| 1744 | `principle-drivetrain-4wd-front-differential.svg` | `drivetrain.4wd.front-differential` | Strip 4-langkah mekanisme kerja **4WD Front Differential** (`Differentials`) → `ComponentInspectorPanel.tsx#L137` |
| 1745 | `principle-drivetrain-4wd-rear-differential.svg` | `drivetrain.4wd.rear-differential` | Strip 4-langkah mekanisme kerja **4WD Rear Differential** (`Differentials`) → `ComponentInspectorPanel.tsx#L137` |
| 1746 | `principle-drivetrain-ev-front-differential.svg` | `drivetrain.ev.front-differential` | Strip 4-langkah mekanisme kerja **EV Front Differential** (`Differentials`) → `ComponentInspectorPanel.tsx#L137` |
| 1747 | `principle-drivetrain-ev-rear-differential.svg` | `drivetrain.ev.rear-differential` | Strip 4-langkah mekanisme kerja **EV Rear Differential** (`Differentials`) → `ComponentInspectorPanel.tsx#L137` |
| 1748 | `principle-drivetrain-common-cv-joint.svg` | `drivetrain.common.cv-joint` | Strip 4-langkah mekanisme kerja **Constant-Velocity (CV) Joint** (`Drivetrain Shafts`) → `ComponentInspectorPanel.tsx#L137` |
| 1749 | `principle-drivetrain-common-axle-shaft-front-left.svg` | `drivetrain.common.axle-shaft-front-left` | Strip 4-langkah mekanisme kerja **Front-Left Half-Shaft** (`Drivetrain Shafts`) → `ComponentInspectorPanel.tsx#L137` |
| 1750 | `principle-drivetrain-common-axle-shaft-front-right.svg` | `drivetrain.common.axle-shaft-front-right` | Strip 4-langkah mekanisme kerja **Front-Right Half-Shaft** (`Drivetrain Shafts`) → `ComponentInspectorPanel.tsx#L137` |
| 1751 | `principle-drivetrain-common-axle-shaft-rear-left.svg` | `drivetrain.common.axle-shaft-rear-left` | Strip 4-langkah mekanisme kerja **Rear-Left Axle Shaft** (`Drivetrain Shafts`) → `ComponentInspectorPanel.tsx#L137` |
| 1752 | `principle-drivetrain-common-axle-shaft-rear-right.svg` | `drivetrain.common.axle-shaft-rear-right` | Strip 4-langkah mekanisme kerja **Rear-Right Axle Shaft** (`Drivetrain Shafts`) → `ComponentInspectorPanel.tsx#L137` |
| 1753 | `principle-vehicle-suspension-front-control-arm.svg` | `vehicle.suspension.front-control-arm` | Strip 4-langkah mekanisme kerja **Front Control Arms** (`Suspension`) → `ComponentInspectorPanel.tsx#L137` |
| 1754 | `principle-vehicle-suspension-rear-control-arm.svg` | `vehicle.suspension.rear-control-arm` | Strip 4-langkah mekanisme kerja **Rear Multi-Link Arms** (`Suspension`) → `ComponentInspectorPanel.tsx#L137` |
| 1755 | `principle-vehicle-suspension-coil-spring.svg` | `vehicle.suspension.coil-spring` | Strip 4-langkah mekanisme kerja **Helical Coil Springs** (`Suspension`) → `ComponentInspectorPanel.tsx#L137` |
| 1756 | `principle-vehicle-suspension-damper.svg` | `vehicle.suspension.damper` | Strip 4-langkah mekanisme kerja **Hydraulic Telescopic Dampers** (`Suspension`) → `ComponentInspectorPanel.tsx#L137` |
| 1757 | `principle-vehicle-suspension-anti-roll-bar.svg` | `vehicle.suspension.anti-roll-bar` | Strip 4-langkah mekanisme kerja **Anti-Roll Stabilizer Bar** (`Suspension`) → `ComponentInspectorPanel.tsx#L137` |
| 1758 | `principle-vehicle-steering-column-wheel.svg` | `vehicle.steering.column-wheel` | Strip 4-langkah mekanisme kerja **Steering Column & Wheel** (`Steering`) → `ComponentInspectorPanel.tsx#L137` |
| 1759 | `principle-vehicle-steering-rack-pinion.svg` | `vehicle.steering.rack-pinion` | Strip 4-langkah mekanisme kerja **Rack-and-Pinion Steering Gear** (`Steering`) → `ComponentInspectorPanel.tsx#L137` |
| 1760 | `principle-vehicle-steering-tie-rod.svg` | `vehicle.steering.tie-rod` | Strip 4-langkah mekanisme kerja **Steering Tie Rods** (`Steering`) → `ComponentInspectorPanel.tsx#L137` |
| 1761 | `principle-vehicle-braking-pedal-booster.svg` | `vehicle.braking.pedal-booster` | Strip 4-langkah mekanisme kerja **Brake Pedal & Booster** (`Braking System`) → `ComponentInspectorPanel.tsx#L137` |
| 1762 | `principle-vehicle-braking-master-cylinder.svg` | `vehicle.braking.master-cylinder` | Strip 4-langkah mekanisme kerja **Tandem Brake Master Cylinder** (`Braking System`) → `ComponentInspectorPanel.tsx#L137` |
| 1763 | `principle-vehicle-braking-abs-modulator.svg` | `vehicle.braking.abs-modulator` | Strip 4-langkah mekanisme kerja **ABS Hydraulic Modulator** (`Braking System`) → `ComponentInspectorPanel.tsx#L137` |
| 1764 | `principle-vehicle-braking-hydraulic-lines.svg` | `vehicle.braking.hydraulic-lines` | Strip 4-langkah mekanisme kerja **Brake Hydraulic Circuit & Lines** (`Braking System`) → `ComponentInspectorPanel.tsx#L137` |
| 1765 | `principle-vehicle-braking-caliper.svg` | `vehicle.braking.caliper` | Strip 4-langkah mekanisme kerja **Hydraulic Brake Caliper** (`Braking System`) → `ComponentInspectorPanel.tsx#L137` |
| 1766 | `principle-vehicle-braking-pads.svg` | `vehicle.braking.pads` | Strip 4-langkah mekanisme kerja **Friction Brake Pads** (`Braking System`) → `ComponentInspectorPanel.tsx#L137` |
| 1767 | `principle-vehicle-braking-disc-rotor.svg` | `vehicle.braking.disc-rotor` | Strip 4-langkah mekanisme kerja **Vented Cast-Iron Disc Rotors** (`Braking System`) → `ComponentInspectorPanel.tsx#L137` |
| 1768 | `principle-vehicle-wheel-rim.svg` | `vehicle.wheel.rim` | Strip 4-langkah mekanisme kerja **Alloy Wheel Rim** (`Wheels & Tires`) → `ComponentInspectorPanel.tsx#L137` |
| 1769 | `principle-vehicle-wheel-hub-bearing.svg` | `vehicle.wheel.hub-bearing` | Strip 4-langkah mekanisme kerja **Wheel Hub & Bearing Unit** (`Wheels & Tires`) → `ComponentInspectorPanel.tsx#L137` |
| 1770 | `principle-vehicle-wheel-tire.svg` | `vehicle.wheel.tire` | Strip 4-langkah mekanisme kerja **Pneumatic Radial Tire** (`Wheels & Tires`) → `ComponentInspectorPanel.tsx#L137` |
| 1771 | `principle-vehicle-wheel-contact-patch.svg` | `vehicle.wheel.contact-patch` | Strip 4-langkah mekanisme kerja **Tire-Road Contact Patch** (`Wheels & Tires`) → `ComponentInspectorPanel.tsx#L137` |
| 1772 | `principle-vehicle-axle-front.svg` | `vehicle.axle.front` | Strip 4-langkah mekanisme kerja **Front Axle Assembly** (`Vehicle Axles`) → `ComponentInspectorPanel.tsx#L137` |
| 1773 | `principle-vehicle-axle-rear.svg` | `vehicle.axle.rear` | Strip 4-langkah mekanisme kerja **Rear Axle Assembly** (`Vehicle Axles`) → `ComponentInspectorPanel.tsx#L137` |

---

## Kategori 45 — 76 Kartu Audit Batas Pemodelan Komponen (`limitations` V1 vs V2+ Tab `Systems & Limits`) (76 Aset)

**Status Saat Ini:** Tab ke-4 `ComponentInspectorPanel.tsx#L369-L376` (`Systems & Limits`) menampilkan batasan asumsi fisika (`limitations`) setiap komponen sebagai daftar teks biasa. Ke-76 kartu audit batas `440×140` SVG ini memisahkan secara visual apa yang **Dimodelkan Eksak di Solver V1** vs **Diabaikan / Dicadangkan untuk V2+** agar kejujuran ilmiah KINERA terbaca dalam 2 detik.

| # | Nama File Target (`public/assets/diagrams/component-limits/...`) | Canonical ID | Audit Batas Pemodelan & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 1774 | `limit-vehicle-structure-unibody.svg` | `vehicle.structure.unibody` | Kartu cakupan V1 vs batas lanjutan V2+ **Unibody Monocoque Shell** (`Chassis Structure`) → `ComponentInspectorPanel.tsx#L369` |
| 1775 | `limit-vehicle-structure-ladder-frame.svg` | `vehicle.structure.ladder-frame` | Kartu cakupan V1 vs batas lanjutan V2+ **Body-on-Frame Ladder Chassis** (`Chassis Structure`) → `ComponentInspectorPanel.tsx#L369` |
| 1776 | `limit-vehicle-structure-front-subframe.svg` | `vehicle.structure.front-subframe` | Kartu cakupan V1 vs batas lanjutan V2+ **Front Subframe Cradle** (`Chassis Structure`) → `ComponentInspectorPanel.tsx#L369` |
| 1777 | `limit-vehicle-structure-rear-subframe.svg` | `vehicle.structure.rear-subframe` | Kartu cakupan V1 vs batas lanjutan V2+ **Rear Subframe Cradle** (`Chassis Structure`) → `ComponentInspectorPanel.tsx#L369` |
| 1778 | `limit-vehicle-structure-powertrain-mounts.svg` | `vehicle.structure.powertrain-mounts` | Kartu cakupan V1 vs batas lanjutan V2+ **Engine / E-Axle Elastic Mounts** (`Chassis Structure`) → `ComponentInspectorPanel.tsx#L369` |
| 1779 | `limit-ice-engine-assembly.svg` | `ice.engine.assembly` | Kartu cakupan V1 vs batas lanjutan V2+ **2.0L Inline-4 Gasoline Engine** (`ICE Powerplant`) → `ComponentInspectorPanel.tsx#L369` |
| 1780 | `limit-ice-engine-block.svg` | `ice.engine.block` | Kartu cakupan V1 vs batas lanjutan V2+ **Engine Cylinder Block** (`ICE Powerplant`) → `ComponentInspectorPanel.tsx#L369` |
| 1781 | `limit-ice-engine-cylinder-head.svg` | `ice.engine.cylinder-head` | Kartu cakupan V1 vs batas lanjutan V2+ **DOHC Cylinder Head** (`ICE Powerplant`) → `ComponentInspectorPanel.tsx#L369` |
| 1782 | `limit-ice-engine-piston.svg` | `ice.engine.piston` | Kartu cakupan V1 vs batas lanjutan V2+ **Piston Assembly** (`ICE Powerplant`) → `ComponentInspectorPanel.tsx#L369` |
| 1783 | `limit-ice-engine-connecting-rod.svg` | `ice.engine.connecting-rod` | Kartu cakupan V1 vs batas lanjutan V2+ **Connecting Rod** (`ICE Powerplant`) → `ComponentInspectorPanel.tsx#L369` |
| 1784 | `limit-ice-engine-crankshaft.svg` | `ice.engine.crankshaft` | Kartu cakupan V1 vs batas lanjutan V2+ **Crankshaft** (`ICE Powerplant`) → `ComponentInspectorPanel.tsx#L369` |
| 1785 | `limit-ice-engine-valvetrain.svg` | `ice.engine.valvetrain` | Kartu cakupan V1 vs batas lanjutan V2+ **Camshaft & Valvetrain** (`ICE Powerplant`) → `ComponentInspectorPanel.tsx#L369` |
| 1786 | `limit-ice-intake-manifold.svg` | `ice.intake.manifold` | Kartu cakupan V1 vs batas lanjutan V2+ **Intake Manifold & Throttle Body** (`ICE Fuel & Air`) → `ComponentInspectorPanel.tsx#L369` |
| 1787 | `limit-ice-fuel-delivery-system.svg` | `ice.fuel.delivery-system` | Kartu cakupan V1 vs batas lanjutan V2+ **Fuel Tank, Pump & Injectors** (`ICE Fuel & Air`) → `ComponentInspectorPanel.tsx#L369` |
| 1788 | `limit-ice-exhaust-manifold-system.svg` | `ice.exhaust.manifold-system` | Kartu cakupan V1 vs batas lanjutan V2+ **Exhaust Manifold & Catalytic Pipe** (`ICE Fuel & Air`) → `ComponentInspectorPanel.tsx#L369` |
| 1789 | `limit-ice-cooling-radiator-loop.svg` | `ice.cooling.radiator-loop` | Kartu cakupan V1 vs batas lanjutan V2+ **Liquid Cooling Radiator & Water Pump** (`ICE Thermal`) → `ComponentInspectorPanel.tsx#L369` |
| 1790 | `limit-ice-lubrication-oil-circuit.svg` | `ice.lubrication.oil-circuit` | Kartu cakupan V1 vs batas lanjutan V2+ **Oil Sump, Pump & Galleries** (`ICE Thermal`) → `ComponentInspectorPanel.tsx#L369` |
| 1791 | `limit-ev-battery-pack.svg` | `ev.battery.pack` | Kartu cakupan V1 vs batas lanjutan V2+ **High-Voltage Traction Battery Pack** (`EV Energy Storage`) → `ComponentInspectorPanel.tsx#L369` |
| 1792 | `limit-ev-battery-enclosure.svg` | `ev.battery.enclosure` | Kartu cakupan V1 vs batas lanjutan V2+ **Structural Battery Tray & Shield** (`EV Energy Storage`) → `ComponentInspectorPanel.tsx#L369` |
| 1793 | `limit-ev-battery-cell-module.svg` | `ev.battery.cell-module` | Kartu cakupan V1 vs batas lanjutan V2+ **Battery Cell Modules** (`EV Energy Storage`) → `ComponentInspectorPanel.tsx#L369` |
| 1794 | `limit-ev-bms-controller.svg` | `ev.bms.controller` | Kartu cakupan V1 vs batas lanjutan V2+ **Battery Management System (BMS)** (`EV Control`) → `ComponentInspectorPanel.tsx#L369` |
| 1795 | `limit-ev-hv-pdu-cabling.svg` | `ev.hv.pdu-cabling` | Kartu cakupan V1 vs batas lanjutan V2+ **HV Junction Box & Bus Cabling** (`EV Power Electronics`) → `ComponentInspectorPanel.tsx#L369` |
| 1796 | `limit-ev-thermal-battery-motor-loop.svg` | `ev.thermal.battery-motor-loop` | Kartu cakupan V1 vs batas lanjutan V2+ **EV Liquid Thermal Loop** (`EV Thermal`) → `ComponentInspectorPanel.tsx#L369` |
| 1797 | `limit-ev-inverter-front.svg` | `ev.inverter.front` | Kartu cakupan V1 vs batas lanjutan V2+ **Front Traction Inverter** (`EV Power Electronics`) → `ComponentInspectorPanel.tsx#L369` |
| 1798 | `limit-ev-inverter-rear.svg` | `ev.inverter.rear` | Kartu cakupan V1 vs batas lanjutan V2+ **Rear Traction Inverter** (`EV Power Electronics`) → `ComponentInspectorPanel.tsx#L369` |
| 1799 | `limit-ev-motor-front.svg` | `ev.motor.front` | Kartu cakupan V1 vs batas lanjutan V2+ **Front E-Axle Traction Motor** (`EV Electric Drive`) → `ComponentInspectorPanel.tsx#L369` |
| 1800 | `limit-ev-motor-rear.svg` | `ev.motor.rear` | Kartu cakupan V1 vs batas lanjutan V2+ **Rear E-Axle Traction Motor** (`EV Electric Drive`) → `ComponentInspectorPanel.tsx#L369` |
| 1801 | `limit-ev-motor-pmsm.svg` | `ev.motor.pmsm` | Kartu cakupan V1 vs batas lanjutan V2+ **PMSM Architecture Reference** (`EV Electric Drive`) → `ComponentInspectorPanel.tsx#L369` |
| 1802 | `limit-ev-motor-induction.svg` | `ev.motor.induction` | Kartu cakupan V1 vs batas lanjutan V2+ **AC Induction Motor (Concept Variant)** (`EV Electric Drive`) → `ComponentInspectorPanel.tsx#L369` |
| 1803 | `limit-ice-clutch-flywheel.svg` | `ice.clutch.flywheel` | Kartu cakupan V1 vs batas lanjutan V2+ **Engine Flywheel** (`Transmission & Clutch`) → `ComponentInspectorPanel.tsx#L369` |
| 1804 | `limit-ice-clutch-disc-pressure-plate.svg` | `ice.clutch.disc-pressure-plate` | Kartu cakupan V1 vs batas lanjutan V2+ **Friction Clutch Disc & Pressure Plate** (`Transmission & Clutch`) → `ComponentInspectorPanel.tsx#L369` |
| 1805 | `limit-ice-transmission-manual-gear-set.svg` | `ice.transmission.manual.gear-set` | Kartu cakupan V1 vs batas lanjutan V2+ **6-Speed Manual Gearbox** (`Transmission & Clutch`) → `ComponentInspectorPanel.tsx#L369` |
| 1806 | `limit-ice-transmission-transaxle.svg` | `ice.transmission.transaxle` | Kartu cakupan V1 vs batas lanjutan V2+ **Integrated Front Transaxle** (`Transmission & Clutch`) → `ComponentInspectorPanel.tsx#L369` |
| 1807 | `limit-ice-transmission-automatic-conceptual.svg` | `ice.transmission.automatic-conceptual` | Kartu cakupan V1 vs batas lanjutan V2+ **Automatic Transmission (Conceptual)** (`Transmission & Clutch`) → `ComponentInspectorPanel.tsx#L369` |
| 1808 | `limit-ev-transmission-reduction-gearbox-front.svg` | `ev.transmission.reduction-gearbox-front` | Kartu cakupan V1 vs batas lanjutan V2+ **Front Single-Speed Reduction Gearbox** (`Transmission & Clutch`) → `ComponentInspectorPanel.tsx#L369` |
| 1809 | `limit-ev-transmission-reduction-gearbox-rear.svg` | `ev.transmission.reduction-gearbox-rear` | Kartu cakupan V1 vs batas lanjutan V2+ **Rear Single-Speed Reduction Gearbox** (`Transmission & Clutch`) → `ComponentInspectorPanel.tsx#L369` |
| 1810 | `limit-drivetrain-common-universal-joint.svg` | `drivetrain.common.universal-joint` | Kartu cakupan V1 vs batas lanjutan V2+ **Universal Joint (U-Joint)** (`Drivetrain Shafts`) → `ComponentInspectorPanel.tsx#L369` |
| 1811 | `limit-drivetrain-common-driveshaft-main.svg` | `drivetrain.common.driveshaft-main` | Kartu cakupan V1 vs batas lanjutan V2+ **Main Longitudinal Driveshaft** (`Drivetrain Shafts`) → `ComponentInspectorPanel.tsx#L369` |
| 1812 | `limit-drivetrain-common-driveshaft-front.svg` | `drivetrain.common.driveshaft-front` | Kartu cakupan V1 vs batas lanjutan V2+ **Front Propeller Shaft** (`Drivetrain Shafts`) → `ComponentInspectorPanel.tsx#L369` |
| 1813 | `limit-drivetrain-common-driveshaft-rear.svg` | `drivetrain.common.driveshaft-rear` | Kartu cakupan V1 vs batas lanjutan V2+ **Rear Propeller Shaft** (`Drivetrain Shafts`) → `ComponentInspectorPanel.tsx#L369` |
| 1814 | `limit-drivetrain-fwd-front-differential.svg` | `drivetrain.fwd.front-differential` | Kartu cakupan V1 vs batas lanjutan V2+ **ICE FWD Front Differential** (`Differentials`) → `ComponentInspectorPanel.tsx#L369` |
| 1815 | `limit-drivetrain-rwd-rear-differential.svg` | `drivetrain.rwd.rear-differential` | Kartu cakupan V1 vs batas lanjutan V2+ **ICE RWD Rear Differential** (`Differentials`) → `ComponentInspectorPanel.tsx#L369` |
| 1816 | `limit-drivetrain-awd-center-differential.svg` | `drivetrain.awd.center-differential` | Kartu cakupan V1 vs batas lanjutan V2+ **AWD Center Differential** (`Differentials`) → `ComponentInspectorPanel.tsx#L369` |
| 1817 | `limit-drivetrain-awd-front-differential.svg` | `drivetrain.awd.front-differential` | Kartu cakupan V1 vs batas lanjutan V2+ **AWD Front Differential** (`Differentials`) → `ComponentInspectorPanel.tsx#L369` |
| 1818 | `limit-drivetrain-awd-rear-differential.svg` | `drivetrain.awd.rear-differential` | Kartu cakupan V1 vs batas lanjutan V2+ **AWD Rear Differential** (`Differentials`) → `ComponentInspectorPanel.tsx#L369` |
| 1819 | `limit-drivetrain-4wd-transfer-case.svg` | `drivetrain.4wd.transfer-case` | Kartu cakupan V1 vs batas lanjutan V2+ **4WD Transfer Case (2H / 4H / 4L)** (`Differentials`) → `ComponentInspectorPanel.tsx#L369` |
| 1820 | `limit-drivetrain-4wd-front-differential.svg` | `drivetrain.4wd.front-differential` | Kartu cakupan V1 vs batas lanjutan V2+ **4WD Front Differential** (`Differentials`) → `ComponentInspectorPanel.tsx#L369` |
| 1821 | `limit-drivetrain-4wd-rear-differential.svg` | `drivetrain.4wd.rear-differential` | Kartu cakupan V1 vs batas lanjutan V2+ **4WD Rear Differential** (`Differentials`) → `ComponentInspectorPanel.tsx#L369` |
| 1822 | `limit-drivetrain-ev-front-differential.svg` | `drivetrain.ev.front-differential` | Kartu cakupan V1 vs batas lanjutan V2+ **EV Front Differential** (`Differentials`) → `ComponentInspectorPanel.tsx#L369` |
| 1823 | `limit-drivetrain-ev-rear-differential.svg` | `drivetrain.ev.rear-differential` | Kartu cakupan V1 vs batas lanjutan V2+ **EV Rear Differential** (`Differentials`) → `ComponentInspectorPanel.tsx#L369` |
| 1824 | `limit-drivetrain-common-cv-joint.svg` | `drivetrain.common.cv-joint` | Kartu cakupan V1 vs batas lanjutan V2+ **Constant-Velocity (CV) Joint** (`Drivetrain Shafts`) → `ComponentInspectorPanel.tsx#L369` |
| 1825 | `limit-drivetrain-common-axle-shaft-front-left.svg` | `drivetrain.common.axle-shaft-front-left` | Kartu cakupan V1 vs batas lanjutan V2+ **Front-Left Half-Shaft** (`Drivetrain Shafts`) → `ComponentInspectorPanel.tsx#L369` |
| 1826 | `limit-drivetrain-common-axle-shaft-front-right.svg` | `drivetrain.common.axle-shaft-front-right` | Kartu cakupan V1 vs batas lanjutan V2+ **Front-Right Half-Shaft** (`Drivetrain Shafts`) → `ComponentInspectorPanel.tsx#L369` |
| 1827 | `limit-drivetrain-common-axle-shaft-rear-left.svg` | `drivetrain.common.axle-shaft-rear-left` | Kartu cakupan V1 vs batas lanjutan V2+ **Rear-Left Axle Shaft** (`Drivetrain Shafts`) → `ComponentInspectorPanel.tsx#L369` |
| 1828 | `limit-drivetrain-common-axle-shaft-rear-right.svg` | `drivetrain.common.axle-shaft-rear-right` | Kartu cakupan V1 vs batas lanjutan V2+ **Rear-Right Axle Shaft** (`Drivetrain Shafts`) → `ComponentInspectorPanel.tsx#L369` |
| 1829 | `limit-vehicle-suspension-front-control-arm.svg` | `vehicle.suspension.front-control-arm` | Kartu cakupan V1 vs batas lanjutan V2+ **Front Control Arms** (`Suspension`) → `ComponentInspectorPanel.tsx#L369` |
| 1830 | `limit-vehicle-suspension-rear-control-arm.svg` | `vehicle.suspension.rear-control-arm` | Kartu cakupan V1 vs batas lanjutan V2+ **Rear Multi-Link Arms** (`Suspension`) → `ComponentInspectorPanel.tsx#L369` |
| 1831 | `limit-vehicle-suspension-coil-spring.svg` | `vehicle.suspension.coil-spring` | Kartu cakupan V1 vs batas lanjutan V2+ **Helical Coil Springs** (`Suspension`) → `ComponentInspectorPanel.tsx#L369` |
| 1832 | `limit-vehicle-suspension-damper.svg` | `vehicle.suspension.damper` | Kartu cakupan V1 vs batas lanjutan V2+ **Hydraulic Telescopic Dampers** (`Suspension`) → `ComponentInspectorPanel.tsx#L369` |
| 1833 | `limit-vehicle-suspension-anti-roll-bar.svg` | `vehicle.suspension.anti-roll-bar` | Kartu cakupan V1 vs batas lanjutan V2+ **Anti-Roll Stabilizer Bar** (`Suspension`) → `ComponentInspectorPanel.tsx#L369` |
| 1834 | `limit-vehicle-steering-column-wheel.svg` | `vehicle.steering.column-wheel` | Kartu cakupan V1 vs batas lanjutan V2+ **Steering Column & Wheel** (`Steering`) → `ComponentInspectorPanel.tsx#L369` |
| 1835 | `limit-vehicle-steering-rack-pinion.svg` | `vehicle.steering.rack-pinion` | Kartu cakupan V1 vs batas lanjutan V2+ **Rack-and-Pinion Steering Gear** (`Steering`) → `ComponentInspectorPanel.tsx#L369` |
| 1836 | `limit-vehicle-steering-tie-rod.svg` | `vehicle.steering.tie-rod` | Kartu cakupan V1 vs batas lanjutan V2+ **Steering Tie Rods** (`Steering`) → `ComponentInspectorPanel.tsx#L369` |
| 1837 | `limit-vehicle-braking-pedal-booster.svg` | `vehicle.braking.pedal-booster` | Kartu cakupan V1 vs batas lanjutan V2+ **Brake Pedal & Booster** (`Braking System`) → `ComponentInspectorPanel.tsx#L369` |
| 1838 | `limit-vehicle-braking-master-cylinder.svg` | `vehicle.braking.master-cylinder` | Kartu cakupan V1 vs batas lanjutan V2+ **Tandem Brake Master Cylinder** (`Braking System`) → `ComponentInspectorPanel.tsx#L369` |
| 1839 | `limit-vehicle-braking-abs-modulator.svg` | `vehicle.braking.abs-modulator` | Kartu cakupan V1 vs batas lanjutan V2+ **ABS Hydraulic Modulator** (`Braking System`) → `ComponentInspectorPanel.tsx#L369` |
| 1840 | `limit-vehicle-braking-hydraulic-lines.svg` | `vehicle.braking.hydraulic-lines` | Kartu cakupan V1 vs batas lanjutan V2+ **Brake Hydraulic Circuit & Lines** (`Braking System`) → `ComponentInspectorPanel.tsx#L369` |
| 1841 | `limit-vehicle-braking-caliper.svg` | `vehicle.braking.caliper` | Kartu cakupan V1 vs batas lanjutan V2+ **Hydraulic Brake Caliper** (`Braking System`) → `ComponentInspectorPanel.tsx#L369` |
| 1842 | `limit-vehicle-braking-pads.svg` | `vehicle.braking.pads` | Kartu cakupan V1 vs batas lanjutan V2+ **Friction Brake Pads** (`Braking System`) → `ComponentInspectorPanel.tsx#L369` |
| 1843 | `limit-vehicle-braking-disc-rotor.svg` | `vehicle.braking.disc-rotor` | Kartu cakupan V1 vs batas lanjutan V2+ **Vented Cast-Iron Disc Rotors** (`Braking System`) → `ComponentInspectorPanel.tsx#L369` |
| 1844 | `limit-vehicle-wheel-rim.svg` | `vehicle.wheel.rim` | Kartu cakupan V1 vs batas lanjutan V2+ **Alloy Wheel Rim** (`Wheels & Tires`) → `ComponentInspectorPanel.tsx#L369` |
| 1845 | `limit-vehicle-wheel-hub-bearing.svg` | `vehicle.wheel.hub-bearing` | Kartu cakupan V1 vs batas lanjutan V2+ **Wheel Hub & Bearing Unit** (`Wheels & Tires`) → `ComponentInspectorPanel.tsx#L369` |
| 1846 | `limit-vehicle-wheel-tire.svg` | `vehicle.wheel.tire` | Kartu cakupan V1 vs batas lanjutan V2+ **Pneumatic Radial Tire** (`Wheels & Tires`) → `ComponentInspectorPanel.tsx#L369` |
| 1847 | `limit-vehicle-wheel-contact-patch.svg` | `vehicle.wheel.contact-patch` | Kartu cakupan V1 vs batas lanjutan V2+ **Tire-Road Contact Patch** (`Wheels & Tires`) → `ComponentInspectorPanel.tsx#L369` |
| 1848 | `limit-vehicle-axle-front.svg` | `vehicle.axle.front` | Kartu cakupan V1 vs batas lanjutan V2+ **Front Axle Assembly** (`Vehicle Axles`) → `ComponentInspectorPanel.tsx#L369` |
| 1849 | `limit-vehicle-axle-rear.svg` | `vehicle.axle.rear` | Kartu cakupan V1 vs batas lanjutan V2+ **Rear Axle Assembly** (`Vehicle Axles`) → `ComponentInspectorPanel.tsx#L369` |

---

## Kategori 46 — 37 Kartu Aplikasi Rekayasa (`practicalApplication`) & 37 Kartu Validitas Model (`assumptionsAndLimitations`) Insights (74 Aset)

**Status Saat Ini:** `apps/web/src/data/insightDetailsA.ts` & `insightDetailsB.ts` menyediakan dua blok pedagogis penting di setiap halaman detail `InsightsPage.tsx` yang belum memiliki ilustrasi (Wave 1 mencakup diagram konsep utama; Wave 2 mencakup *worked steps / myth vs physics*): **37 kartu `practicalApplication`** (kaidah desain otomotif nyata) dan **37 kartu `assumptionsAndLimitations`** (amplop validitas fisika).

### 46A. 37 Kartu Aplikasi Rekayasa Praktis (`public/assets/diagrams/insights-practical/...`, `480×180` SVG)

| # | Nama File Target | Insight ID (`insights.ts`) | Judul Topik & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 1850 | `prac-powertrain-torque-rotational-motion.svg` | `insight.powertrain.torque-rotational-motion` | Kartu desain praktis: **Torque and Rotational Motion** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1851 | `prac-powertrain-mechanical-power.svg` | `insight.powertrain.mechanical-power` | Kartu desain praktis: **Mechanical Power (P = T · ω)** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1852 | `prac-powertrain-engine-displacement.svg` | `insight.powertrain.engine-displacement` | Kartu desain praktis: **Engine Displacement & Geometry** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1853 | `prac-powertrain-compression-ratio.svg` | `insight.powertrain.compression-ratio` | Kartu desain praktis: **Compression Ratio & Cycle Context** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1854 | `prac-powertrain-four-stroke-cycle.svg` | `insight.powertrain.four-stroke-cycle` | Kartu desain praktis: **Four-Stroke Combustion Cycle** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1855 | `prac-powertrain-torque-power-curves.svg` | `insight.powertrain.torque-power-curves` | Kartu desain praktis: **Engine Torque and Power Curves** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1856 | `prac-powertrain-gear-ratios.svg` | `insight.powertrain.gear-ratios` | Kartu desain praktis: **Gear Ratios & Speed-Torque Trade-Off** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1857 | `prac-powertrain-manual-transmission.svg` | `insight.powertrain.manual-transmission` | Kartu desain praktis: **Manual Transmission Operation** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1858 | `prac-powertrain-differential-operation.svg` | `insight.powertrain.differential-operation` | Kartu desain praktis: **Differential Operation (Open, LSD, Locked)** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1859 | `prac-powertrain-drivetrain-efficiency.svg` | `insight.powertrain.drivetrain-efficiency` | Kartu desain praktis: **Drivetrain Efficiency & Stage Losses** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1860 | `prac-architecture-fwd.svg` | `insight.architecture.fwd` | Kartu desain praktis: **Front-Wheel Drive (FWD)** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1861 | `prac-architecture-rwd.svg` | `insight.architecture.rwd` | Kartu desain praktis: **Rear-Wheel Drive (RWD)** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1862 | `prac-architecture-awd.svg` | `insight.architecture.awd` | Kartu desain praktis: **All-Wheel Drive (AWD) & Variants** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1863 | `prac-architecture-4wd.svg` | `insight.architecture.4wd` | Kartu desain praktis: **Four-Wheel Drive (4WD) & Transfer Cases** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1864 | `prac-architecture-transaxle.svg` | `insight.architecture.transaxle` | Kartu desain praktis: **Transaxle Packaging Architecture** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1865 | `prac-architecture-chassis-subframes.svg` | `insight.architecture.chassis-subframes` | Kartu desain praktis: **Chassis, Unibody, Ladder Frame & Subframes** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1866 | `prac-architecture-suspension.svg` | `insight.architecture.suspension` | Kartu desain praktis: **Suspension Fundamentals & Anatomy** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1867 | `prac-architecture-steering.svg` | `insight.architecture.steering` | Kartu desain praktis: **Steering Geometry & Rack-Pinion** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1868 | `prac-architecture-braking.svg` | `insight.architecture.braking` | Kartu desain praktis: **Hydraulic & Blended Braking Architecture** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1869 | `prac-dynamics-longitudinal.svg` | `insight.dynamics.longitudinal` | Kartu desain praktis: **Longitudinal Dynamics & Net Force** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1870 | `prac-dynamics-aero-drag.svg` | `insight.dynamics.aero-drag` | Kartu desain praktis: **Aerodynamic Drag (v² Force & v³ Power)** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1871 | `prac-dynamics-rolling-resistance.svg` | `insight.dynamics.rolling-resistance` | Kartu desain praktis: **Rolling Resistance & Grade Force** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1872 | `prac-dynamics-tire-friction.svg` | `insight.dynamics.tire-friction` | Kartu desain praktis: **Tire-Road Friction Limits (μ · F_z)** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1873 | `prac-dynamics-weight-transfer.svg` | `insight.dynamics.weight-transfer` | Kartu desain praktis: **Longitudinal & Lateral Weight Transfer** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1874 | `prac-dynamics-lateral-bicycle.svg` | `insight.dynamics.lateral-bicycle` | Kartu desain praktis: **Lateral Dynamics & Linear Bicycle Model** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1875 | `prac-dynamics-yaw-response.svg` | `insight.dynamics.yaw-response` | Kartu desain praktis: **Yaw Rate, Sideslip & Transient Response** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1876 | `prac-dynamics-understeer-oversteer.svg` | `insight.dynamics.understeer-oversteer` | Kartu desain praktis: **Understeer, Oversteer & Critical Speed** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1877 | `prac-dynamics-braking.svg` | `insight.dynamics.braking` | Kartu desain praktis: **Braking Dynamics & Stopping Distance** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1878 | `prac-dynamics-combined-tire-forces.svg` | `insight.dynamics.combined-tire-forces` | Kartu desain praktis: **Combined Tire Forces & Friction Circle** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1879 | `prac-ev-battery-architecture.svg` | `insight.ev.battery-architecture` | Kartu desain praktis: **EV Battery Pack & Energy Capacity** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1880 | `prac-ev-bms.svg` | `insight.ev.bms` | Kartu desain praktis: **Battery Management System (BMS)** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1881 | `prac-ev-inverter.svg` | `insight.ev.inverter` | Kartu desain praktis: **Traction Inverter (DC <-> 3-Phase AC)** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1882 | `prac-ev-pmsm.svg` | `insight.ev.pmsm` | Kartu desain praktis: **Permanent Magnet Synchronous Motor (PMSM)** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1883 | `prac-ev-induction-motor.svg` | `insight.ev.induction-motor` | Kartu desain praktis: **AC Induction Motor Principles** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1884 | `prac-ev-reduction-gearbox.svg` | `insight.ev.reduction-gearbox` | Kartu desain praktis: **Single-Speed EV Reduction Gearbox** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1885 | `prac-ev-regenerative-braking.svg` | `insight.ev.regenerative-braking` | Kartu desain praktis: **Regenerative Braking & Blending** → `InsightsPage.tsx` (seksi *Practical Application*) |
| 1886 | `prac-ev-energy-efficiency.svg` | `insight.ev.energy-efficiency` | Kartu desain praktis: **EV Energy Efficiency & Dual-Motor Strategy** → `InsightsPage.tsx` (seksi *Practical Application*) |

### 46B. 37 Kartu Amplop Validitas & Asumsi Model (`public/assets/diagrams/insights-limits/...`, `480×160` SVG)

| # | Nama File Target | Insight ID (`insights.ts`) | Batas Validitas & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 1887 | `valid-powertrain-torque-rotational-motion.svg` | `insight.powertrain.torque-rotational-motion` | Amplop validitas & asumsi model: **Torque and Rotational Motion** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1888 | `valid-powertrain-mechanical-power.svg` | `insight.powertrain.mechanical-power` | Amplop validitas & asumsi model: **Mechanical Power (P = T · ω)** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1889 | `valid-powertrain-engine-displacement.svg` | `insight.powertrain.engine-displacement` | Amplop validitas & asumsi model: **Engine Displacement & Geometry** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1890 | `valid-powertrain-compression-ratio.svg` | `insight.powertrain.compression-ratio` | Amplop validitas & asumsi model: **Compression Ratio & Cycle Context** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1891 | `valid-powertrain-four-stroke-cycle.svg` | `insight.powertrain.four-stroke-cycle` | Amplop validitas & asumsi model: **Four-Stroke Combustion Cycle** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1892 | `valid-powertrain-torque-power-curves.svg` | `insight.powertrain.torque-power-curves` | Amplop validitas & asumsi model: **Engine Torque and Power Curves** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1893 | `valid-powertrain-gear-ratios.svg` | `insight.powertrain.gear-ratios` | Amplop validitas & asumsi model: **Gear Ratios & Speed-Torque Trade-Off** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1894 | `valid-powertrain-manual-transmission.svg` | `insight.powertrain.manual-transmission` | Amplop validitas & asumsi model: **Manual Transmission Operation** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1895 | `valid-powertrain-differential-operation.svg` | `insight.powertrain.differential-operation` | Amplop validitas & asumsi model: **Differential Operation (Open, LSD, Locked)** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1896 | `valid-powertrain-drivetrain-efficiency.svg` | `insight.powertrain.drivetrain-efficiency` | Amplop validitas & asumsi model: **Drivetrain Efficiency & Stage Losses** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1897 | `valid-architecture-fwd.svg` | `insight.architecture.fwd` | Amplop validitas & asumsi model: **Front-Wheel Drive (FWD)** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1898 | `valid-architecture-rwd.svg` | `insight.architecture.rwd` | Amplop validitas & asumsi model: **Rear-Wheel Drive (RWD)** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1899 | `valid-architecture-awd.svg` | `insight.architecture.awd` | Amplop validitas & asumsi model: **All-Wheel Drive (AWD) & Variants** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1900 | `valid-architecture-4wd.svg` | `insight.architecture.4wd` | Amplop validitas & asumsi model: **Four-Wheel Drive (4WD) & Transfer Cases** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1901 | `valid-architecture-transaxle.svg` | `insight.architecture.transaxle` | Amplop validitas & asumsi model: **Transaxle Packaging Architecture** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1902 | `valid-architecture-chassis-subframes.svg` | `insight.architecture.chassis-subframes` | Amplop validitas & asumsi model: **Chassis, Unibody, Ladder Frame & Subframes** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1903 | `valid-architecture-suspension.svg` | `insight.architecture.suspension` | Amplop validitas & asumsi model: **Suspension Fundamentals & Anatomy** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1904 | `valid-architecture-steering.svg` | `insight.architecture.steering` | Amplop validitas & asumsi model: **Steering Geometry & Rack-Pinion** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1905 | `valid-architecture-braking.svg` | `insight.architecture.braking` | Amplop validitas & asumsi model: **Hydraulic & Blended Braking Architecture** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1906 | `valid-dynamics-longitudinal.svg` | `insight.dynamics.longitudinal` | Amplop validitas & asumsi model: **Longitudinal Dynamics & Net Force** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1907 | `valid-dynamics-aero-drag.svg` | `insight.dynamics.aero-drag` | Amplop validitas & asumsi model: **Aerodynamic Drag (v² Force & v³ Power)** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1908 | `valid-dynamics-rolling-resistance.svg` | `insight.dynamics.rolling-resistance` | Amplop validitas & asumsi model: **Rolling Resistance & Grade Force** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1909 | `valid-dynamics-tire-friction.svg` | `insight.dynamics.tire-friction` | Amplop validitas & asumsi model: **Tire-Road Friction Limits (μ · F_z)** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1910 | `valid-dynamics-weight-transfer.svg` | `insight.dynamics.weight-transfer` | Amplop validitas & asumsi model: **Longitudinal & Lateral Weight Transfer** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1911 | `valid-dynamics-lateral-bicycle.svg` | `insight.dynamics.lateral-bicycle` | Amplop validitas & asumsi model: **Lateral Dynamics & Linear Bicycle Model** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1912 | `valid-dynamics-yaw-response.svg` | `insight.dynamics.yaw-response` | Amplop validitas & asumsi model: **Yaw Rate, Sideslip & Transient Response** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1913 | `valid-dynamics-understeer-oversteer.svg` | `insight.dynamics.understeer-oversteer` | Amplop validitas & asumsi model: **Understeer, Oversteer & Critical Speed** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1914 | `valid-dynamics-braking.svg` | `insight.dynamics.braking` | Amplop validitas & asumsi model: **Braking Dynamics & Stopping Distance** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1915 | `valid-dynamics-combined-tire-forces.svg` | `insight.dynamics.combined-tire-forces` | Amplop validitas & asumsi model: **Combined Tire Forces & Friction Circle** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1916 | `valid-ev-battery-architecture.svg` | `insight.ev.battery-architecture` | Amplop validitas & asumsi model: **EV Battery Pack & Energy Capacity** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1917 | `valid-ev-bms.svg` | `insight.ev.bms` | Amplop validitas & asumsi model: **Battery Management System (BMS)** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1918 | `valid-ev-inverter.svg` | `insight.ev.inverter` | Amplop validitas & asumsi model: **Traction Inverter (DC <-> 3-Phase AC)** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1919 | `valid-ev-pmsm.svg` | `insight.ev.pmsm` | Amplop validitas & asumsi model: **Permanent Magnet Synchronous Motor (PMSM)** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1920 | `valid-ev-induction-motor.svg` | `insight.ev.induction-motor` | Amplop validitas & asumsi model: **AC Induction Motor Principles** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1921 | `valid-ev-reduction-gearbox.svg` | `insight.ev.reduction-gearbox` | Amplop validitas & asumsi model: **Single-Speed EV Reduction Gearbox** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1922 | `valid-ev-regenerative-braking.svg` | `insight.ev.regenerative-braking` | Amplop validitas & asumsi model: **Regenerative Braking & Blending** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |
| 1923 | `valid-ev-energy-efficiency.svg` | `insight.ev.energy-efficiency` | Amplop validitas & asumsi model: **EV Energy Efficiency & Dual-Motor Strategy** → `InsightsPage.tsx` (seksi *Assumptions & Limitations*) |

---

## Kategori 47 — 22 Render Spotlight 3D Tahap Powertrain Journey (`animations.ts`) & 10 Diagram Powerflow Topologi Beranimasi Pure-CSS (32 Aset)

**Status Saat Ini:** `apps/web/src/data/animations.ts` mendefinisikan tepat **16 tahap perjalanan energi aktif** (`6` EV + `10` ICE) serta **6 tahap balik pengereman regeneratif EV**. Wave 1 hanya menyediakan 14 strip skematis 2D datar (`#419`–`#432`). Kategori 47 menyediakan **22 render 3D spotlight WebP (`1280×720`)** yang menyorot tahap aktif secara bercahaya pada sasis 3D + **10 diagram aliran daya top-down beranimasi Pure-CSS** (CSP-safe, zero-JS) untuk semua konfigurasi dan mode transfer case/regen.

### 47A. 22 Render Spotlight 3D Tahap Powertrain Journey (`public/assets/renders/journey-stages/...`, `1280×720` WebP)

| # | Nama File Target | Stage ID (`animations.ts`) | Fokus Visual 3D & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 1924 | `stage-ev-01-battery-bms.webp` | `ev-battery-bms` | EV Drive Stage 1: 400V Battery Floorpack & BMS Discharging Spotlight → `PowertrainJourneyPage.tsx` (zero-WebGL / stage card preview) |
| 1925 | `stage-ev-02-inverter.webp` | `ev-inverter` | EV Drive Stage 2: DC-to-3Φ SiC Power Inverter Spotlight → `PowertrainJourneyPage.tsx` (zero-WebGL / stage card preview) |
| 1926 | `stage-ev-03-motor.webp` | `ev-motor` | EV Drive Stage 3: PMSM / ACIM Traction Motor Spotlight → `PowertrainJourneyPage.tsx` (zero-WebGL / stage card preview) |
| 1927 | `stage-ev-04-reduction.webp` | `ev-reduction` | EV Drive Stage 4: Single-Speed 9.0:1 Helical Reduction Gearbox Spotlight → `PowertrainJourneyPage.tsx` (zero-WebGL / stage card preview) |
| 1928 | `stage-ev-05-differential.webp` | `ev-differential` | EV Drive Stage 5: Coaxial EV Differential Carrier Spotlight → `PowertrainJourneyPage.tsx` (zero-WebGL / stage card preview) |
| 1929 | `stage-ev-06-wheels.webp` | `ev-wheels` | EV Drive Stage 6: Half-Shafts & Driven Tire Contact Patch Spotlight → `PowertrainJourneyPage.tsx` (zero-WebGL / stage card preview) |
| 1930 | `stage-ev-regen-01-wheels.webp` | `ev-regen-wheels` | EV Regen Reverse Stage 1: Kinetic Deceleration Force at Tire Contact Patch → `PowertrainJourneyPage.tsx` (zero-WebGL / stage card preview) |
| 1931 | `stage-ev-regen-02-differential.webp` | `ev-regen-diff` | EV Regen Reverse Stage 2: Back-Driven Coaxial Differential Torque → `PowertrainJourneyPage.tsx` (zero-WebGL / stage card preview) |
| 1932 | `stage-ev-regen-03-reduction.webp` | `ev-regen-red` | EV Regen Reverse Stage 3: Speed-Increasing Reverse Gear Mesh → `PowertrainJourneyPage.tsx` (zero-WebGL / stage card preview) |
| 1933 | `stage-ev-regen-04-motor-gen.webp` | `ev-regen-motor` | EV Regen Reverse Stage 4: Traction Motor Operating as 3Φ Generator → `PowertrainJourneyPage.tsx` (zero-WebGL / stage card preview) |
| 1934 | `stage-ev-regen-05-inverter-rect.webp` | `ev-regen-inv` | EV Regen Reverse Stage 5: Active Bidirectional Inverter Rectification → `PowertrainJourneyPage.tsx` (zero-WebGL / stage card preview) |
| 1935 | `stage-ev-regen-06-battery-charge.webp` | `ev-regen-batt` | EV Regen Reverse Stage 6: HV DC Bus Recharging Battery Modules → `PowertrainJourneyPage.tsx` (zero-WebGL / stage card preview) |
| 1936 | `stage-ice-01-intake-fuel.webp` | `ice-intake-fuel` | ICE Stage 1: Intake Air Plenum, Throttle & Fuel Injector Delivery Spotlight → `PowertrainJourneyPage.tsx` (zero-WebGL / stage card preview) |
| 1937 | `stage-ice-02-four-stroke.webp` | `ice-four-stroke` | ICE Stage 2: 4-Stroke Combustion Chambers & Reciprocating Pistons Spotlight → `PowertrainJourneyPage.tsx` (zero-WebGL / stage card preview) |
| 1938 | `stage-ice-03-crankshaft.webp` | `ice-crankshaft` | ICE Stage 3: Inline-4 Crankshaft & Flywheel Inertia Smoothing Spotlight → `PowertrainJourneyPage.tsx` (zero-WebGL / stage card preview) |
| 1939 | `stage-ice-04-clutch.webp` | `ice-clutch` | ICE Stage 4: Diaphragm Clutch Disc & Pressure Plate Coupling Spotlight → `PowertrainJourneyPage.tsx` (zero-WebGL / stage card preview) |
| 1940 | `stage-ice-05-gearbox.webp` | `ice-gearbox` | ICE Stage 5: 6-Speed Manual Transaxle / Longitudinal Gearbox Spotlight → `PowertrainJourneyPage.tsx` (zero-WebGL / stage card preview) |
| 1941 | `stage-ice-06-rwd-driveshaft.webp` | `ice-rwd-driveshaft` | ICE Stage 6: Longitudinal Propeller Driveshaft & U-Joints Spotlight → `PowertrainJourneyPage.tsx` (zero-WebGL / stage card preview) |
| 1942 | `stage-ice-07-awd-center-diff.webp` | `ice-awd-center-diff` | ICE Stage 7: Full-Time AWD Center Differential 40:60 Split Spotlight → `PowertrainJourneyPage.tsx` (zero-WebGL / stage card preview) |
| 1943 | `stage-ice-08-4wd-transfer-case.webp` | `ice-4wd-transfer-case` | ICE Stage 8: Part-Time 4WD Transfer Case (2H / 4H / 4L) Spotlight → `PowertrainJourneyPage.tsx` (zero-WebGL / stage card preview) |
| 1944 | `stage-ice-09-differentials.webp` | `ice-differentials` | ICE Stage 9: Axle Hypoid Ring-and-Pinion & Spider Differential Spotlight → `PowertrainJourneyPage.tsx` (zero-WebGL / stage card preview) |
| 1945 | `stage-ice-10-axles-wheels.webp` | `ice-axles-wheels` | ICE Stage 10: Half-Shafts, CV Joints & Tractive Tire Contact Spotlight → `PowertrainJourneyPage.tsx` (zero-WebGL / stage card preview) |

### 47B. 10 Diagram Powerflow Topologi Beranimasi Pure-CSS (`public/assets/diagrams/powerflow-animated/...`, `640×320` CSS-SVG)

| # | Nama File Target | Topologi / Mode | Animasi Aliran Daya & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 1946 | `pf-anim-ice-fwd.svg` | ICE-FWD Transverse Front Drive | Aliran torsi berdenyut mesin melintang → transaxle 6MT → roda depan → `PowertrainJourneyPage.tsx` & `OverviewPage.tsx` |
| 1947 | `pf-anim-ice-rwd.svg` | ICE-RWD Longitudinal Rear Drive | Aliran torsi mesin membujur → 6MT → driveshaft → diferensial belakang → `PowertrainJourneyPage.tsx` & `OverviewPage.tsx` |
| 1948 | `pf-anim-ice-awd.svg` | ICE-AWD Full-Time 40:60 Center Diff | Aliran terbagi 40% poros depan & 60% poros belakang melewati center differential → `PowertrainJourneyPage.tsx` & `OverviewPage.tsx` |
| 1949 | `pf-anim-ice-4wd-2h.svg` | ICE-4WD Mode 2H (Rear Highway) | Transfer case terbuka pada 2H: 100% daya mengalir ke gardan belakang, depan idle → `PowertrainJourneyPage.tsx` & `OverviewPage.tsx` |
| 1950 | `pf-anim-ice-4wd-4h.svg` | ICE-4WD Mode 4H (50:50 Locked High) | Rantai Hy-Vo mengunci poros depan & belakang 50:50 pada rasio 1:1 → `PowertrainJourneyPage.tsx` & `OverviewPage.tsx` |
| 1951 | `pf-anim-ice-4wd-4l.svg` | ICE-4WD Mode 4L (2.48:1 Low-Range Crawl) | Gigi planetary 2.48:1 menggandakan panah torsi tebal amber ke keempat roda → `PowertrainJourneyPage.tsx` & `OverviewPage.tsx` |
| 1952 | `pf-anim-ev-fwd.svg` | EV-FWD Skateboard Front E-Axle | Baterai floorpack 400V → inverter depan → motor PMSM 150 kW → roda depan → `PowertrainJourneyPage.tsx` & `OverviewPage.tsx` |
| 1953 | `pf-anim-ev-rwd.svg` | EV-RWD Skateboard Rear E-Axle | Baterai floorpack 400V → inverter belakang → motor PMSM 150 kW → roda belakang → `PowertrainJourneyPage.tsx` & `OverviewPage.tsx` |
| 1954 | `pf-anim-ev-dual-awd.svg` | EV-DUAL-AWD Independent Dual E-Axles | Aliran daya paralel independen ke e-axle depan (110 kW) & belakang (150 kW) → `PowertrainJourneyPage.tsx` & `OverviewPage.tsx` |
| 1955 | `pf-anim-ev-regen-dual.svg` | EV-DUAL-AWD Dual-Axle Regenerative Flow | Aliran balik hijau-emerald dari 4 roda → dual motor generator → pengisian baterai → `PowertrainJourneyPage.tsx` & `OverviewPage.tsx` |

---

## Kategori 48 — 7 Blueprint 3-Tampak CAD Berdimensi (`1600×900`), 7 Infografis Distribusi Massa & 7 Diagram Sankey Energi/Termal (21 Aset)

**Status Saat Ini:** Wave 1 Kategori 11A (`#331`–`#337`) hanya membuat blueprint satu pandangan sederhana (`top-down`). Untuk analisis teknik sejati pada `OverviewPage.tsx`, `ComparisonSimTab.tsx`, dan cetak teknik, Kategori 48 menghadirkan **pelat gambar teknik 3-tampak ortografik lengkap (Side + Top + Front)**, **pecahan massa & CG subsistem**, serta **diagram Sankey aliran & kehilangan energi** untuk seluruh 7 konfigurasi.

### 48A. 7 Blueprint 3-Tampak CAD Berdimensi (`public/assets/diagrams/blueprints-3view/...`, `1600×900` SVG)

| # | Nama File Target | Konfigurasi | Isi Gambar Teknik 3-Tampak & Pemasangan |
| :-: | :--- | :---: | :--- |
| 1956 | `bp3v-ice-fwd.svg` | `ICE-FWD` | Proyeksi Ortografik Side + Top + Front lengkap dimensi SI ($L, t, a, b, h, r_{\text{eff}}$) → `OverviewPage.tsx` & `LibraryPage.tsx` |
| 1957 | `bp3v-ice-rwd.svg` | `ICE-RWD` | Proyeksi Ortografik Side + Top + Front lengkap dimensi SI ($L, t, a, b, h, r_{\text{eff}}$) → `OverviewPage.tsx` & `LibraryPage.tsx` |
| 1958 | `bp3v-ice-awd.svg` | `ICE-AWD` | Proyeksi Ortografik Side + Top + Front lengkap dimensi SI ($L, t, a, b, h, r_{\text{eff}}$) → `OverviewPage.tsx` & `LibraryPage.tsx` |
| 1959 | `bp3v-ice-4wd.svg` | `ICE-4WD` | Proyeksi Ortografik Side + Top + Front lengkap dimensi SI ($L, t, a, b, h, r_{\text{eff}}$) → `OverviewPage.tsx` & `LibraryPage.tsx` |
| 1960 | `bp3v-ev-fwd.svg` | `EV-FWD` | Proyeksi Ortografik Side + Top + Front lengkap dimensi SI ($L, t, a, b, h, r_{\text{eff}}$) → `OverviewPage.tsx` & `LibraryPage.tsx` |
| 1961 | `bp3v-ev-rwd.svg` | `EV-RWD` | Proyeksi Ortografik Side + Top + Front lengkap dimensi SI ($L, t, a, b, h, r_{\text{eff}}$) → `OverviewPage.tsx` & `LibraryPage.tsx` |
| 1962 | `bp3v-ev-dual-awd.svg` | `EV-DUAL-AWD` | Proyeksi Ortografik Side + Top + Front lengkap dimensi SI ($L, t, a, b, h, r_{\text{eff}}$) → `OverviewPage.tsx` & `LibraryPage.tsx` |

### 48B. 7 Infografis Distribusi Massa & Packaging Subsistem (`public/assets/diagrams/mass-packaging/...`, `720×340` SVG)

| # | Nama File Target | Konfigurasi | Breakdown Massa & Lokasi Pemasangan |
| :-: | :--- | :---: | :--- |
| 1963 | `mass-ice-fwd.svg` | `ICE-FWD` | Pecahan bobot sasis, prime mover/baterai, drivetrain, & distribusi statis `1,400 kg (60F/40R)` → `ComparisonSimTab.tsx` & `OverviewPage.tsx` |
| 1964 | `mass-ice-rwd.svg` | `ICE-RWD` | Pecahan bobot sasis, prime mover/baterai, drivetrain, & distribusi statis `1,450 kg (52F/48R)` → `ComparisonSimTab.tsx` & `OverviewPage.tsx` |
| 1965 | `mass-ice-awd.svg` | `ICE-AWD` | Pecahan bobot sasis, prime mover/baterai, drivetrain, & distribusi statis `1,540 kg (54F/46R)` → `ComparisonSimTab.tsx` & `OverviewPage.tsx` |
| 1966 | `mass-ice-4wd.svg` | `ICE-4WD` | Pecahan bobot sasis, prime mover/baterai, drivetrain, & distribusi statis `1,880 kg (53F/47R)` → `ComparisonSimTab.tsx` & `OverviewPage.tsx` |
| 1967 | `mass-ev-fwd.svg` | `EV-FWD` | Pecahan bobot sasis, prime mover/baterai, drivetrain, & distribusi statis `1,660 kg (52F/48R)` → `ComparisonSimTab.tsx` & `OverviewPage.tsx` |
| 1968 | `mass-ev-rwd.svg` | `EV-RWD` | Pecahan bobot sasis, prime mover/baterai, drivetrain, & distribusi statis `1,680 kg (49F/51R)` → `ComparisonSimTab.tsx` & `OverviewPage.tsx` |
| 1969 | `mass-ev-dual-awd.svg` | `EV-DUAL-AWD` | Pecahan bobot sasis, prime mover/baterai, drivetrain, & distribusi statis `1,860 kg (50F/50R)` → `ComparisonSimTab.tsx` & `OverviewPage.tsx` |

### 48C. 7 Diagram Sankey Efisiensi & Rugi-Rugi Energi/Termal (`public/assets/diagrams/energy-sankey/...`, `760×340` SVG)

| # | Nama File Target | Konfigurasi | Aliran Efisiensi & Lokasi Pemasangan |
| :-: | :--- | :---: | :--- |
| 1970 | `sankey-ice-fwd.svg` | `ICE-FWD` | Diagram Sankey aliran energi: `32% Wheel · 35% Exhaust · 28% Coolant · 5% Drivetrain` → `PowertrainSimTab.tsx` & `ComparisonSimTab.tsx` |
| 1971 | `sankey-ice-rwd.svg` | `ICE-RWD` | Diagram Sankey aliran energi: `31% Wheel · 35% Exhaust · 28% Coolant · 6% Drivetrain` → `PowertrainSimTab.tsx` & `ComparisonSimTab.tsx` |
| 1972 | `sankey-ice-awd.svg` | `ICE-AWD` | Diagram Sankey aliran energi: `29.5% Wheel · 35% Exhaust · 28% Coolant · 7.5% Drivetrain` → `PowertrainSimTab.tsx` & `ComparisonSimTab.tsx` |
| 1973 | `sankey-ice-4wd.svg` | `ICE-4WD` | Diagram Sankey aliran energi: `28.5% Wheel · 35% Exhaust · 28% Coolant · 8.5% Drivetrain` → `PowertrainSimTab.tsx` & `ComparisonSimTab.tsx` |
| 1974 | `sankey-ev-fwd.svg` | `EV-FWD` | Diagram Sankey aliran energi: `85% Wheel · 4% Battery I²R · 4% Inverter · 4% Motor · 3% Gear` → `PowertrainSimTab.tsx` & `ComparisonSimTab.tsx` |
| 1975 | `sankey-ev-rwd.svg` | `EV-RWD` | Diagram Sankey aliran energi: `86% Wheel · 4% Battery I²R · 3.5% Inverter · 3.5% Motor · 3% Gear` → `PowertrainSimTab.tsx` & `ComparisonSimTab.tsx` |
| 1976 | `sankey-ev-dual-awd.svg` | `EV-DUAL-AWD` | Diagram Sankey aliran energi: `84% Wheel · 4.5% Battery I²R · 4% Dual Inv · 4.5% Dual Motor · 3% Gear` → `PowertrainSimTab.tsx` & `ComparisonSimTab.tsx` |

---

## Kategori 49 — 24 Detail Hardware 3D Presisi: Pengikat, Sensor, Konektor HV & Selang Otomotif (`detail-kit/`) (24 Aset)

**Status Saat Ini:** Saat kamera zoom makro pada `VehicleAssembly.tsx` dan cutaway sub-komponen, elemen pengikat, sensor elektronik, konektor HV oranye, dan klem selang belum tersedia sebagai aset instanced terpisah. Ke-24 model GLB ultra-ringan (`400–1.500` tris) ini memperkaya realisme mekanis level laboratorium CAD.

| # | Nama File Target (`public/assets/models/detail-kit/...`) | Spesifikasi | Deskripsi Detail 3D & Lokasi Pemasangan |
| :-: | :--- | :---: | :--- |
| 1977 | `detail-hex-flange-bolt-m10.glb` | `.glb` (~0.8k tris) | Baut flensa heksagonal M10 baja kelas 10.9 dengan ulir & washer terintegrasi → `VehicleAssembly.tsx` (instanced macro detail) |
| 1978 | `detail-castle-nut-cotter-pin.glb` | `.glb` (~0.8k tris) | Mur kastel (*slotted castle nut*) pengunci hub poros roda + pasak belah (*cotter pin*) → `VehicleAssembly.tsx` (instanced macro detail) |
| 1979 | `detail-banjo-brake-fitting.glb` | `.glb` (~0.8k tris) | Sambungan hidrolik *banjo bolt* kaliper rem + dua ring tembaga (*crush washers*) → `VehicleAssembly.tsx` (instanced macro detail) |
| 1980 | `detail-braided-hose-clamp.glb` | `.glb` (~0.8k tris) | Klem braket selang rem anyaman baja fleksibel dengan grommet karet → `VehicleAssembly.tsx` (instanced macro detail) |
| 1981 | `detail-hv-deutsch-connector.glb` | `.glb` (~0.8k tris) | Konektor kedap air HV 400V oranye 2-pin berkunci tuas (*HVIL interlock*) → `VehicleAssembly.tsx` (instanced macro detail) |
| 1982 | `detail-3phase-busbar-lug.glb` | `.glb` (~0.8k tris) | Terminal busbar tembaga 3-fasa UVW berlapis timah + baut isolasi keramik → `VehicleAssembly.tsx` (instanced macro detail) |
| 1983 | `detail-o2-lambda-sensor.glb` | `.glb` (~0.8k tris) | Sensor oksigen knalpot *wideband lambda* berlubang pelindung stainless + kabel → `VehicleAssembly.tsx` (instanced macro detail) |
| 1984 | `detail-knock-piezo-sensor.glb` | `.glb` (~0.8k tris) | Sensor detonasi piezoelektrik berlubang baut tengah untuk dinding blok mesin I4 → `VehicleAssembly.tsx` (instanced macro detail) |
| 1985 | `detail-coolant-ntc-probe.glb` | `.glb` (~0.8k tris) | Probe termistor NTC suhu pendingin berdrat kuningan + rumah konektor 2-pin → `VehicleAssembly.tsx` (instanced macro detail) |
| 1986 | `detail-oil-pressure-sender.glb` | `.glb` (~0.8k tris) | Transduser tekanan oli mesin berdiafragma baja tahan karat + ulir NPT → `VehicleAssembly.tsx` (instanced macro detail) |
| 1987 | `detail-maf-hotwire-sensor.glb` | `.glb` (~0.8k tris) | Kartrid sensor aliran udara massa (*MAF hot-wire*) untuk saluran intake manifold → `VehicleAssembly.tsx` (instanced macro detail) |
| 1988 | `detail-hall-wheel-speed-pickup.glb` | `.glb` (~0.8k tris) | Sensor kecepatan roda aktif *Hall-effect* ujung magnetik untuk knuckle/hub ABS → `VehicleAssembly.tsx` (instanced macro detail) |
| 1989 | `detail-exhaust-rubber-hanger.glb` | `.glb` (~0.8k tris) | Gantungan isolasi knalpot elastomer 2-lubang + batang gantungan stainless → `VehicleAssembly.tsx` (instanced macro detail) |
| 1990 | `detail-silicone-radiator-coupler.glb` | `.glb` (~0.8k tris) | Sambungan selang silikon radiator biru berlapis 4-ply + dua *worm-gear clamps* → `VehicleAssembly.tsx` (instanced macro detail) |
| 1991 | `detail-copper-crush-washer.glb` | `.glb` (~0.8k tris) | Ring penyegel tembaga lunak (*annealed crush gasket*) untuk baut pembuangan oli → `VehicleAssembly.tsx` (instanced macro detail) |
| 1992 | `detail-internal-snap-circlip.glb` | `.glb` (~0.8k tris) | Cincin pengunci penahan bantalan (*Seeger snap ring*) bermata lubang tang → `VehicleAssembly.tsx` (instanced macro detail) |
| 1993 | `detail-tapered-roller-bearing.glb` | `.glb` (~0.8k tris) | Bantalan rol kerucut (*tapered roller cone & cage*) untuk pinion & carrier diferensial → `VehicleAssembly.tsx` (instanced macro detail) |
| 1994 | `detail-needle-roller-cage.glb` | `.glb` (~0.8k tris) | Sangkar bantalan jarum presisi untuk poros transmisi & trunnion U-joint → `VehicleAssembly.tsx` (instanced macro detail) |
| 1995 | `detail-helical-gear-blank.glb` | `.glb` (~0.8k tris) | Roda gigi heliks serbaguna berlubang pasak untuk kit visual rasio girboks → `VehicleAssembly.tsx` (instanced macro detail) |
| 1996 | `detail-serpentine-drive-belt.glb` | `.glb` (~0.8k tris) | Sabuk penggerak poli-V beralur mikro penghubung puli crankshaft & pompa air → `VehicleAssembly.tsx` (instanced macro detail) |
| 1997 | `detail-vband-exhaust-clamp.glb` | `.glb` (~0.8k tris) | Klem flensa *V-Band* baja tahan karat dengan mur pengunci untuk sambungan knalpot → `VehicleAssembly.tsx` (instanced macro detail) |
| 1998 | `detail-fuel-quick-disconnect.glb` | `.glb` (~0.8k tris) | Konektor *quick-disconnect* saluran bahan bakar bertekanan dengan klip pengaman → `VehicleAssembly.tsx` (instanced macro detail) |
| 1999 | `detail-battery-tie-rod-bolt.glb` | `.glb` (~0.8k tris) | Batang tarik kompresi modul baterai EV berinsulasi polimer + pelat ujung → `VehicleAssembly.tsx` (instanced macro detail) |
| 2000 | `detail-thermal-gap-pad-sheet.glb` | `.glb` (~0.8k tris) | Lembar *thermal interface gap-pad* silikon konduktif biru antara sel baterai & cold-plate → `VehicleAssembly.tsx` (instanced macro detail) |

---

## Kategori 50 — 24 Overlay Rezim & Selubung Referensi Grafik Telemetri (`EngineeringChart.tsx`) (24 Aset)

**Status Saat Ini:** `apps/web/src/shared/EngineeringChart.tsx` merender kurva simulasi secara bersih, namun belum memiliki overlay zona batas fisika beranotasi (*regime bands*) untuk membantu mahasiswa mengenali titik kritis langsung di atas grafik. Ke-24 overlay transparan `640×320` SVG ini dipasangkan pada tab Powertrain, Dynamics, & Comparison.

| # | Nama File Target (`public/assets/diagrams/chart-overlays/...`) | Tab Target | Isi Overlay Rezim Grafik (`640×320` SVG) |
| :-: | :--- | :---: | :--- |
| 2001 | `chart-ov-01-ice-wot-vs-part-throttle.svg` | `PowertrainSimTab` | Zona arsiran selubung Torsi WOT vs kurva part-throttle & daerah engine braking negatif → `EngineeringChart.tsx` |
| 2002 | `chart-ov-02-ice-shift-intersection.svg` | `PowertrainSimTab` | Garis vertikal titik potong gaya traktif optimal gigi 1→2→3→4→5→6 → `EngineeringChart.tsx` |
| 2003 | `chart-ov-03-ice-redline-fuelcut-zone.svg` | `PowertrainSimTab` | Zona merah pembatas putaran *fuel cut* di atas `6.800 RPM` → `EngineeringChart.tsx` |
| 2004 | `chart-ov-04-pmsm-base-speed-divider.svg` | `PowertrainSimTab` | Garis pembagi zona *Constant Torque* vs *Constant Power Field Weakening* pada `ω_base` → `EngineeringChart.tsx` |
| 2005 | `chart-ov-05-pmsm-high-eff-island.svg` | `PowertrainSimTab` | Kontur pulau efisiensi puncak motor PMSM `η ≥ 92%` & `η ≥ 95%` → `EngineeringChart.tsx` |
| 2006 | `chart-ov-06-battery-voltage-safe-band.svg` | `PowertrainSimTab` | Pita tegangan terminal aman 400V (`320–420 V`) vs zona peringatan sag berat → `EngineeringChart.tsx` |
| 2007 | `chart-ov-07-battery-c-rate-thermal.svg` | `PowertrainSimTab` | Batas kurva arus kontinu `2C` vs puncak singkat `4C` & pertumbuhan rugi $I^2 R$ → `EngineeringChart.tsx` |
| 2008 | `chart-ov-08-split-mu-diff-ceiling.svg` | `PowertrainSimTab` | Garis plafon gaya traktif Open Diff vs LSD (`TBR=2.5`) vs Locked pada split-μ → `EngineeringChart.tsx` |
| 2009 | `chart-ov-09-aero-vs-rolling-crossover.svg` | `DynamicsSimTab` | Penanda titik silang kecepatan (~`75 km/h`) saat $F_{\text{aero}}$ melampaui $F_{\text{roll}}$ → `EngineeringChart.tsx` |
| 2010 | `chart-ov-10-power-wall-v3-asymptote.svg` | `DynamicsSimTab` | Kurva kebutuhan daya kubik $P \propto v^3$ berpotongan dengan daya roda maksimum → `EngineeringChart.tsx` |
| 2011 | `chart-ov-11-grade-stall-envelope.svg` | `DynamicsSimTab` | Batas kemiringan tanjakan maksimum (*gradeability*) per gigi ICE vs EV → `EngineeringChart.tsx` |
| 2012 | `chart-ov-12-weight-transfer-wheel-lift.svg` | `DynamicsSimTab` | Zona kritis akselerasi/deselerasi tempat beban gandar jatuh ke `Fz ≤ 0` (`WARN_WHEEL_LIFT`) → `EngineeringChart.tsx` |
| 2013 | `chart-ov-13-traction-limit-fwd-vs-rwd.svg` | `DynamicsSimTab` | Batas amplop traksi akselerasi ban depan (FWD) vs ban belakang (RWD) saat *squat* → `EngineeringChart.tsx` |
| 2014 | `chart-ov-14-bicycle-linear-alpha-6deg.svg` | `DynamicsSimTab` | Pita validitas linear sudut slip ban (`|α| ≤ 6°`) vs batas saturasi non-linear → `EngineeringChart.tsx` |
| 2015 | `chart-ov-15-understeer-neutral-oversteer.svg` | `DynamicsSimTab` | Kipas 3 rezim sudut kemudi $\delta(a_y)$: Understeer ($K_{us}>0$), Neutral, Oversteer ($K_{us}<0$) → `EngineeringChart.tsx` |
| 2016 | `chart-ov-16-yaw-gain-critical-speed.svg` | `DynamicsSimTab` | Kurva rasio yaw gain $r/\delta$ vs kecepatan menunjukkan asimtot $v_{\text{crit}}$ oversteer → `EngineeringChart.tsx` |
| 2017 | `chart-ov-17-friction-circle-85-100-rings.svg` | `DynamicsSimTab` | Cincin konsentris pemanfaatan grip 50%, 85% (peringatan), & 100% $\mu F_z$ → `EngineeringChart.tsx` |
| 2018 | `chart-ov-18-corner-exit-traction-budget.svg` | `DynamicsSimTab` | Busur kuadran traksi keluar tikungan memvisualisasikan trade-off $F_x$ vs $F_y$ → `EngineeringChart.tsx` |
| 2019 | `chart-ov-19-abs-vs-lockup-decel-band.svg` | `DynamicsSimTab` | Pita perbandingan kurva deselerasi $v(t)$ ABS optimal vs roda terkunci meluncur → `EngineeringChart.tsx` |
| 2020 | `chart-ov-20-brake-bias-ideal-parabola.svg` | `DynamicsSimTab` | Kurva parabola distribusi rem ideal (I-curve) vs garis bias tetap depan/belakang → `EngineeringChart.tsx` |
| 2021 | `chart-ov-21-ev-regen-blending-window.svg` | `DynamicsSimTab` | Area tumpang tindih torsi pengereman regeneratif elektrik vs hidrolik friksi → `EngineeringChart.tsx` |
| 2022 | `chart-ov-22-rk4-step-convergence-band.svg` | `DynamicsSimTab` | Pita toleransi kesalahan numerik RK4 (`dt = 0.01 s`, error $< 10^{-4}$) → `EngineeringChart.tsx` |
| 2023 | `chart-ov-23-matched-vs-native-delta.svg` | `ComparisonSimTab` | Overlay sorotan selisih performa antara mode *Native Curb Mass* vs *Matched 1.400 kg* → `EngineeringChart.tsx` |
| 2024 | `chart-ov-24-7config-efficiency-frontier.svg` | `ComparisonSimTab` | Kurva *Pareto frontier* akselerasi 0–100 km/h vs konsumsi energi (Wh/km) 7 konfigurasi → `EngineeringChart.tsx` |

---

## Kategori 51 — 24 Paket Edukasi & Referensi Cepat Bahasa Indonesia (`i18n/id/`: 10 Modul + 7 Config + 7 Panduan Simulator/SI) (24 Aset)

**Status Saat Ini:** Seluruh UI dan materi saat ini berbahasa Inggris. Untuk mendukung adopsi langsung di ruang kuliah Teknik Mesin universitas Indonesia (`Dr. Hendra`, `Alya`, `Rafi`, `Dito`) serta persiapan lokalisasi V1.2+, Kategori 51 menyediakan **24 kartu ringkasan & panduan visual berbahasa Indonesia baku teknik**.

### 51A. 10 Kartu Ringkasan Modul Pustaka Teknik — Bahasa Indonesia (`public/assets/i18n/id/...`, `560×220` SVG)

| # | Nama File Target | Isi Kartu Bahasa Indonesia & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 2025 | `id-mod-01-dasar-rekayasa-otomotif.svg` | Ringkasan Modul 01: Satuan SI Ketat, Sumbu ISO 8855, Torsi & Daya Mekanis → `LibraryPage.tsx` (mode bahasa `ID` / paket dosen Indonesia) |
| 2026 | `id-mod-02-mesin-pembakaran-dalam.svg` | Ringkasan Modul 02: Mesin 2.0L I4, Siklus 4-Langkah, Urutan Pengapian 1-3-4-2 & WOT → `LibraryPage.tsx` (mode bahasa `ID` / paket dosen Indonesia) |
| 2027 | `id-mod-03-sistem-transmisi-gigi.svg` | Ringkasan Modul 03: Transmisi Manual 6MT vs Reduksi Tunggal EV & Gaya Traktif Roda → `LibraryPage.tsx` (mode bahasa `ID` / paket dosen Indonesia) |
| 2028 | `id-mod-04-drivetrain-diferensial.svg` | Ringkasan Modul 04: Diferensial Open, LSD (TBR 2,5), Locked & Transfer Case 4WD → `LibraryPage.tsx` (mode bahasa `ID` / paket dosen Indonesia) |
| 2029 | `id-mod-05-arsitektur-tata-letak.svg` | Ringkasan Modul 05: Perbandingan 7 Topologi Kendaraan, Posisi CG & Matched Baseline → `LibraryPage.tsx` (mode bahasa `ID` / paket dosen Indonesia) |
| 2030 | `id-mod-06-powertrain-kendaraan-listrik.svg` | Ringkasan Modul 06: Baterai 400V Model Thevenin, Sag Tegangan, BMS & Regeneratif → `LibraryPage.tsx` (mode bahasa `ID` / paket dosen Indonesia) |
| 2031 | `id-mod-07-motor-listrik-elektronika-daya.svg` | Ringkasan Modul 07: Inverter 3-Fasa SiC, Kendali FOC, PMSM vs ACIM & Field Weakening → `LibraryPage.tsx` (mode bahasa `ID` / paket dosen Indonesia) |
| 2032 | `id-mod-08-dinamika-kendaraan-dasar.svg` | Ringkasan Modul 08: Dinamika Longitudinal, Model Sepeda 2-DOF & Gradien Understeer → `LibraryPage.tsx` (mode bahasa `ID` / paket dosen Indonesia) |
| 2033 | `id-mod-09-mekanika-ban-traksi.svg` | Ringkasan Modul 09: Lingkaran Friksi Ban, Beban Normal Fz & Saturasi Grip Gabungan → `LibraryPage.tsx` (mode bahasa `ID` / paket dosen Indonesia) |
| 2034 | `id-mod-10-sistem-rem-stabilitas.svg` | Ringkasan Modul 10: Distribusi Rem, Transfer Beban Pitch, Bauran Regen & ABS Konseptual → `LibraryPage.tsx` (mode bahasa `ID` / paket dosen Indonesia) |

### 51B. 7 Kartu Spesifikasi 7 Konfigurasi — Bahasa Indonesia (`public/assets/i18n/id/...`, `480×240` SVG)

| # | Nama File Target | Konfigurasi | Isi Kartu & Lokasi Pemasangan |
| :-: | :--- | :---: | :--- |
| 2035 | `id-cfg-ice-fwd.svg` | `ICE-FWD` | Kartu spesifikasi & karakteristik traksi `ICE-FWD` (`1,400 kg (60F/40R)`) berbahasa Indonesia → `OverviewPage.tsx` |
| 2036 | `id-cfg-ice-rwd.svg` | `ICE-RWD` | Kartu spesifikasi & karakteristik traksi `ICE-RWD` (`1,450 kg (52F/48R)`) berbahasa Indonesia → `OverviewPage.tsx` |
| 2037 | `id-cfg-ice-awd.svg` | `ICE-AWD` | Kartu spesifikasi & karakteristik traksi `ICE-AWD` (`1,540 kg (54F/46R)`) berbahasa Indonesia → `OverviewPage.tsx` |
| 2038 | `id-cfg-ice-4wd.svg` | `ICE-4WD` | Kartu spesifikasi & karakteristik traksi `ICE-4WD` (`1,880 kg (53F/47R)`) berbahasa Indonesia → `OverviewPage.tsx` |
| 2039 | `id-cfg-ev-fwd.svg` | `EV-FWD` | Kartu spesifikasi & karakteristik traksi `EV-FWD` (`1,660 kg (52F/48R)`) berbahasa Indonesia → `OverviewPage.tsx` |
| 2040 | `id-cfg-ev-rwd.svg` | `EV-RWD` | Kartu spesifikasi & karakteristik traksi `EV-RWD` (`1,680 kg (49F/51R)`) berbahasa Indonesia → `OverviewPage.tsx` |
| 2041 | `id-cfg-ev-dual-awd.svg` | `EV-DUAL-AWD` | Kartu spesifikasi & karakteristik traksi `EV-DUAL-AWD` (`1,860 kg (50F/50R)`) berbahasa Indonesia → `OverviewPage.tsx` |

### 51C. 7 Kartu Panduan Cepat Simulator & SI — Bahasa Indonesia (`public/assets/i18n/id/...`, `520×220` SVG)

| # | Nama File Target | Topik Panduan Bahasa Indonesia & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 2042 | `id-guide-sim-powertrain.svg` | Panduan Cepat Bahasa Indonesia: Tab Powertrain (Sweep RPM, Gigi, Split-μ & Baterai EV) → `SimModelGuidePanel.tsx` & `AppShell.tsx` (mode bantuan `ID`) |
| 2043 | `id-guide-sim-longitudinal.svg` | Panduan Cepat Bahasa Indonesia: Simulasi Longitudinal, Tanjakan & Kecepatan Puncak → `SimModelGuidePanel.tsx` & `AppShell.tsx` (mode bantuan `ID`) |
| 2044 | `id-guide-sim-lateral.svg` | Panduan Cepat Bahasa Indonesia: Model Sepeda 2-DOF, Understeer & Pergeseran CG → `SimModelGuidePanel.tsx` & `AppShell.tsx` (mode bantuan `ID`) |
| 2045 | `id-guide-sim-braking.svg` | Panduan Cepat Bahasa Indonesia: Pengereman Darurat, Bias Rem, Pitch & ABS → `SimModelGuidePanel.tsx` & `AppShell.tsx` (mode bantuan `ID`) |
| 2046 | `id-guide-sim-traction.svg` | Panduan Cepat Bahasa Indonesia: Lingkaran Friksi 4-Roda & Akselerasi Keluar Tikungan → `SimModelGuidePanel.tsx` & `AppShell.tsx` (mode bantuan `ID`) |
| 2047 | `id-guide-sim-comparison.svg` | Panduan Cepat Bahasa Indonesia: Perbandingan 7 Konfigurasi & Toggle Matched Baseline → `SimModelGuidePanel.tsx` & `AppShell.tsx` (mode bantuan `ID`) |
| 2048 | `id-guide-iso8855-si.svg` | Kartu Referensi Bahasa Indonesia: Konvensi Sumbu ISO 8855 & Konversi Satuan SI → `SimModelGuidePanel.tsx` & `AppShell.tsx` (mode bantuan `ID`) |

---

## Kategori 52 — 24 Diagram Spesifikasi Teknik Lanjutan: Arsitektur Sasis, ODE Fisika, Kontrak Data & Tata Kelola (`docs/02,03,04,07,10,12`) (24 Aset)

**Status Saat Ini:** Wave 2 Kategori 28A (`#985`–`#996`) baru membuat 12 diagram arsitektur software untuk `docs/05, 06, 08, 11`. Enam direktori dokumentasi teknik lainnya (`docs/02`, `03`, `04`, `07`, `10`, `12`) masih 100% berupa teks/ASCII. Kategori 52 melengkapi seluruh dokumentasi rekayasa dengan 24 diagram vektor `1200×640` SVG.

### 52A. 12 Diagram Arsitektur Sasis, Powertrain & ODE Dinamika (`public/assets/docs/engineering/...`, `1200×640` SVG)

| # | Nama File Target | Direktori Dokumen | Isi Diagram Teknis |
| :-: | :--- | :--- | :--- |
| 2049 | `doc-02-unibody-load-paths.svg` | `docs/02-vehicle-architecture/` | Jalur beban tabrakan & kekakuan puntir struktur Unibody Monocoque |
| 2050 | `doc-02-ladder-frame-articulation.svg` | `docs/02-vehicle-architecture/` | Arsitektur rangka *Ladder Frame* ICE-4WD, *body mounts* & artikulasi gardan |
| 2051 | `doc-02-braking-dual-diagonal-circuit.svg` | `docs/02-vehicle-architecture/` | Skema sirkuit rem hidrolik ganda diagonal, master silinder tandem & modulator ABS |
| 2052 | `doc-02-suspension-macpherson-multilink.svg` | `docs/02-vehicle-architecture/` | Perbandingan kinematika suspensi depan MacPherson/Double-Wishbone vs belakang Multi-Link |
| 2053 | `doc-02-steering-rack-ratio-geometry.svg` | `docs/02-vehicle-architecture/` | Geometri kolom kemudi, pinion-rack, rasio kemudi `15:1` & sudut tie-rod |
| 2054 | `doc-02-ev-skateboard-crash-zones.svg` | `docs/02-vehicle-architecture/` | Zona proteksi tabrakan samping & bawah paket baterai EV *skateboard* |
| 2055 | `doc-03-drivetrain-cascaded-efficiency.svg` | `docs/03-powertrain-engineering/` | Diagram efisiensi bertingkat rantai daya 7 konfigurasi ($\eta_{	ext{trans}} \cdot \eta_{	ext{diff}} \cdot \eta_{	ext{axle}}$) |
| 2056 | `doc-04-longitudinal-ode-fbd.svg` | `docs/04-vehicle-dynamics/` | Diagram benda bebas (FBD) persamaan diferensial longitudinal penuh di jalan menanjak |
| 2057 | `doc-04-bicycle-2dof-statespace.svg` | `docs/04-vehicle-dynamics/` | Matriks ruang keadaan (*state-space*) Model Sepeda 2-DOF $[\dot{v}_y, \dot{r}]^T = A[v_y, r]^T + B\delta$ |
| 2058 | `doc-04-coupled-pitch-roll-transfer.svg` | `docs/04-vehicle-dynamics/` | Diagram kopel transfer beban 4-sudut gabungan *longitudinal pitch* & *lateral roll* |
| 2059 | `doc-04-tire-adhesion-slip-mechanics.svg` | `docs/04-vehicle-dynamics/` | Mekanika *brush model* zona adhesi vs zona slip mikro di dalam *contact patch* ban |
| 2060 | `doc-04-regen-friction-blending-map.svg` | `docs/04-vehicle-dynamics/` | Peta strategi pembagian torsi pengereman regeneratif elektrik vs hidrolik friksi |

### 52B. 12 Diagram Kontrak Data, QA & Tata Kelola Proyek (`public/assets/docs/contracts-qa/...`, `1200×640` SVG)

| # | Nama File Target | Direktori Dokumen | Isi Diagram Teknis |
| :-: | :--- | :--- | :--- |
| 2061 | `doc-07-sim-input-contract-tree.svg` | `docs/07-data-and-contracts/` | Pohon struktur kontrak `SimulationInput` (`contracts.rs`: driver, env, overrides, solver) |
| 2062 | `doc-07-sim-output-timeseries-schema.svg` | `docs/07-data-and-contracts/` | Skema `SimulationOutput`: `PowertrainSnapshot`, `TimeSeriesFrame[]`, warnings, metadata |
| 2063 | `doc-07-vehicle-config-schema-map.svg` | `docs/07-data-and-contracts/` | Peta relasi `VehicleConfiguration`, `VehicleSpecification`, `PowertrainSpec`, & `TopologySpec` |
| 2064 | `doc-07-component-schema-ontology.svg` | `docs/07-data-and-contracts/` | Ontologi skema `ComponentKnowledge` menghubungkan 76 komponen ke 138 sub-parts & 29 eq |
| 2065 | `doc-07-data-versioning-migration.svg` | `docs/07-data-and-contracts/` | Alur kompatibilitas versi skema preset `.kinera.json` (`schemaVersion: 1.0 → 2.0`) |
| 2066 | `doc-07-error-validation-pipeline.svg` | `docs/07-data-and-contracts/` | Alur validasi sanitasi input sebelum eksekusi WASM (finite check, bounds, topology) |
| 2067 | `doc-10-requirements-traceability-map.svg` | `docs/10-quality-assurance/` | Peta keterlacakan persyaratan (`KIN-FR-*`, `KIN-3D-*`, `KIN-NFR-*`) ke kasus uji otomatis |
| 2068 | `doc-10-3d-visual-regression-gate.svg` | `docs/10-quality-assurance/` | Gerbang uji regresi 3D: GLTFLoader integrity, bounding box SI, triangle budget, & CSP |
| 2069 | `doc-10-performance-budget-allocation.svg` | `docs/10-quality-assurance/` | Alokasi anggaran ukuran bundel PWA, memori GPU tekstur, & frame time `16.6 ms` (60 fps) |
| 2070 | `doc-12-risk-register-severity-matrix.svg` | `docs/12-project-governance/` | Matriks probabilitas vs dampak risiko teknis (`RISK_REGISTER.md`) & rencana mitigasi |
| 2071 | `doc-12-offline-pwa-lifecycle-fsm.svg` | `docs/12-project-governance/` | Mesin keadaan (*finite state machine*) siklus hidup Service Worker & pembaruan offline |
| 2072 | `doc-12-semver-release-governance.svg` | `docs/12-project-governance/` | Alur tata kelola rilis SemVer V1.0 → V1.1 → V1.2 → V2.0 & audit dokumentasi |

---

## Kategori 53 — 12 Paket Material PBR Teknik Lanjutan (36 Peta WebP) & 8 Pola Arsiran Potongan ISO 128 CAD (PNG) (20 Aset)

**Status Saat Ini:** Wave 1 (22 PBR) dan Wave 3 (8 PBR) telah menyediakan 30 material dasar. Kategori 53 menambah **12 paket material PBR khusus** (masing-masing 3 peta `albedo/normal/orm.webp` `1024×1024` → `36` file) untuk komponen makro/detail kit/dyno studio + **8 ubin pola arsiran standar gambar teknik ISO 128 (`512×512` PNG)** untuk shader section-cut dan blueprint.

### 53A. 12 Paket Material PBR Teknik Lanjutan (`public/assets/textures/pbr-ext/<pack>/{albedo,normal,orm}.webp`, `1024×1024` — 36 Maps)

| # | Folder Paket Material Target | Kanal Peta | Aplikasi Material & Lokasi Pemasangan |
| :-: | :--- | :---: | :--- |
| 2073 | `pbr-ext/forged-titanium-rod/` | `albedo`, `normal`, `orm` (WebP) | Batang titanium tempa satin kelabu-hangat untuk connecting rod performa & poros ringan → `materials.ts` & `detail-kit/` |
| 2074 | `pbr-ext/alcantara-steering-grip/` | `albedo`, `normal`, `orm` (WebP) | Tekstur mikro-suede Alcantara gelap berpori halus untuk lingkar kemudi → `materials.ts` & `detail-kit/` |
| 2075 | `pbr-ext/stainless-braided-hose/` | `albedo`, `normal`, `orm` (WebP) | Anyaman kawat baja tahan karat diagonal ketat untuk selang rem fleksibel bertekanan tinggi → `materials.ts` & `detail-kit/` |
| 2076 | `pbr-ext/zinc-plated-fastener/` | `albedo`, `normal`, `orm` (WebP) | Lapisan pelapisan seng-krom perak kekuningan untuk baut, mur, & klem pengikat → `materials.ts` & `detail-kit/` |
| 2077 | `pbr-ext/silicone-coolant-hose-blue/` | `albedo`, `normal`, `orm` (WebP) | Selang radiator silikon biru tua semi-kilap berpenanda serat penguat → `materials.ts` & `detail-kit/` |
| 2078 | `pbr-ext/fiberglass-heat-wrap/` | `albedo`, `normal`, `orm` (WebP) | Anyaman pita insulasi panas *fiberglass* cokelat muda untuk pelindung header knalpot → `materials.ts` & `detail-kit/` |
| 2079 | `pbr-ext/cast-magnesium-housing/` | `albedo`, `normal`, `orm` (WebP) | Coran magnesium ringan berbutir halus kelabu terang untuk rumah girboks/transfer case → `materials.ts` & `detail-kit/` |
| 2080 | `pbr-ext/sintered-copper-clutch/` | `albedo`, `normal`, `orm` (WebP) | Material friksi kampas kopling tembaga sinter berbintik metalik untuk torsi tinggi → `materials.ts` & `detail-kit/` |
| 2081 | `pbr-ext/epdm-weatherseal-rubber/` | `albedo`, `normal`, `orm` (WebP) | Karet EPDM hitam pekat matte untuk boot debu, seal pintu, & peredam dudukan mesin → `materials.ts` & `detail-kit/` |
| 2082 | `pbr-ext/nickel-busbar-plated/` | `albedo`, `normal`, `orm` (WebP) | Busbar listrik berlapis nikel-timah satin terang untuk interkoneksi sel baterai EV → `materials.ts` & `detail-kit/` |
| 2083 | `pbr-ext/concrete-dyno-floor/` | `albedo`, `normal`, `orm` (WebP) | Lantai beton epoksi laboratorium dinamometer berpori halus dengan kilau satin → `materials.ts` & `detail-kit/` |
| 2084 | `pbr-ext/painted-safety-yellow-stripe/` | `albedo`, `normal`, `orm` (WebP) | Garis lantai peringatan keselamatan industri kuning-hitam untuk area uji dyno → `materials.ts` & `detail-kit/` |

### 53B. 8 Ubin Pola Arsiran Standar Gambar Teknik ISO 128 (`public/assets/textures/patterns-iso128/...`, `512×512` PNG)

| # | Nama File Target | Resolusi | Peran CAD Section-Cut & Lokasi Pemasangan |
| :-: | :--- | :---: | :--- |
| 2085 | `iso128-hatch-steel-45.png` | `512×512` PNG | Arsiran tunggal miring 45° standar ISO 128 untuk potongan penampang baja/besi cor → `shader-section-cut-hatch.frag` & `VehicleAnatomyPage.tsx` |
| 2086 | `iso128-hatch-aluminum-double.png` | `512×512` PNG | Arsiran garis ganda rapat 45° untuk potongan paduan aluminium & magnesium → `shader-section-cut-hatch.frag` & `VehicleAnatomyPage.tsx` |
| 2087 | `iso128-hatch-copper-cross.png` | `512×512` PNG | Arsiran silang 45°/135° untuk belitan tembaga, kuningan, & perunggu → `shader-section-cut-hatch.frag` & `VehicleAnatomyPage.tsx` |
| 2088 | `iso128-hatch-rubber-stipple.png` | `512×512` PNG | Pola titik acak terdistribusi untuk potongan karet ban, bushing, & elastomer → `shader-section-cut-hatch.frag` & `VehicleAnatomyPage.tsx` |
| 2089 | `iso128-hatch-fluid-waves.png` | `512×512` PNG | Pola garis gelombang horizontal putus-putus untuk ruang oli, bahan bakar, & cairan pendingin → `shader-section-cut-hatch.frag` & `VehicleAnatomyPage.tsx` |
| 2090 | `iso128-hatch-insulation-zigzag.png` | `512×512` PNG | Pola zig-zag isolator keramik/polimer untuk komponen tegangan tinggi HV → `shader-section-cut-hatch.frag` & `VehicleAnatomyPage.tsx` |
| 2091 | `iso128-pattern-blueprint-microgrid.png` | `512×512` PNG | Ubin kisi halus milimeter cetak biru teknik untuk latar belakang mode ortografik → `shader-section-cut-hatch.frag` & `VehicleAnatomyPage.tsx` |
| 2092 | `iso128-pattern-carbon-microdot.png` | `512×512` PNG | Pola mikro-matriks komposit karbon untuk potongan penampang panel ringan V2.0 → `shader-section-cut-hatch.frag` & `VehicleAnatomyPage.tsx` |

---

## Kategori 54 — 20 Akustik Lanjutan: 10 Foley Mekanis Interaktif, 8 Mirror MP3 Foley Wave 3 & 2 Ambience Ruang Lab (20 Aset)

**Status Saat Ini:** 8 audio foley komponen Wave 3 (`audio/foley/*.ogg`) belum memiliki mirror `.mp3` Safari/iOS. Kategori 54 menutup celah paritas MP3 tersebut hingga **100% seluruh audio lintas Wave 1–3 mendukung Safari/iOS**, ditambah 10 foley interaksi mekanis cutaway baru dan 2 suasana ruang lab super-halus (tetap **muted by default**).

### 54A. 10 Foley Interaksi Mekanis Cutaway Baru (`public/assets/audio/foley-ext/...`, `.ogg` Opus 48 kHz)

| # | Nama File Target | Pemicu Akustik & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 2093 | `foley-gear-mesh-whir.ogg` | Dengung presisi tautan roda gigi heliks saat memeriksa transmisi/reduksi EV → `ComponentInspectorPanel.tsx` & `PowertrainJourneyPage.tsx` |
| 2094 | `foley-clutch-pedal-spring.ogg` | Suara pegas mekanis lembut kopling saat demo *engage/release* → `ComponentInspectorPanel.tsx` & `PowertrainJourneyPage.tsx` |
| 2095 | `foley-caliper-piston-clamp.ogg` | Bunyi jepitan hidrolik lembut piston kaliper menekan kampas rem → `ComponentInspectorPanel.tsx` & `PowertrainJourneyPage.tsx` |
| 2096 | `foley-differential-spider-turn.ogg` | Putaran halus roda gigi bevel spider diferensial saat demo split-μ → `ComponentInspectorPanel.tsx` & `PowertrainJourneyPage.tsx` |
| 2097 | `foley-suspension-spring-creak.ogg` | Kompresi pegas heliks & aliran oli damper terkendali saat demo *weight transfer* → `ComponentInspectorPanel.tsx` & `PowertrainJourneyPage.tsx` |
| 2098 | `foley-tire-rubber-scrub.ogg` | Gesekan karet ban lembut mendekati batas 90% lingkaran friksi → `ComponentInspectorPanel.tsx` & `PowertrainJourneyPage.tsx` |
| 2099 | `foley-hv-contactor-clunk.ogg` | Bunyi klik tegas khas kontaktor HV 400V menutup saat sistem EV aktif (*Ready*) → `ComponentInspectorPanel.tsx` & `PowertrainJourneyPage.tsx` |
| 2100 | `foley-piston-ring-slide.ogg` | Gerakan luncur terlumasi halus piston pada animasi gerak lambat 4-langkah → `ComponentInspectorPanel.tsx` & `PowertrainJourneyPage.tsx` |
| 2101 | `foley-turbo-spool-whistle.ogg` | Desis halus putaran turbin VGT turbocharger untuk cutaway V1.2 → `ComponentInspectorPanel.tsx` & `PowertrainJourneyPage.tsx` |
| 2102 | `foley-air-spring-release.ogg` | Desis katup udara pendek presisi untuk strut suspensi udara adaptif V2.0 → `ComponentInspectorPanel.tsx` & `PowertrainJourneyPage.tsx` |

### 54B. 8 Universal Safari/iOS MP3 Mirrors untuk Foley Wave 3 (`public/assets/audio/fallback-mp3/foley/...`, 128 kbps MP3)

| # | Nama File Target | Sumber Opus Wave 3 | Peran Kompatibilitas |
| :-: | :--- | :--- | :--- |
| 2103 | `foley-brake-vacuum-booster-hiss.mp3` | `audio/foley/foley-brake-vacuum-booster-hiss.ogg` | Fallback universal Safari/iOS melengkapi paritas MP3 100% |
| 2104 | `foley-cooling-fan-radiator-hum.mp3` | `audio/foley/foley-cooling-fan-radiator-hum.ogg` | Fallback universal Safari/iOS melengkapi paritas MP3 100% |
| 2105 | `foley-eps-steering-servo-whir.mp3` | `audio/foley/foley-eps-steering-servo-whir.ogg` | Fallback universal Safari/iOS melengkapi paritas MP3 100% |
| 2106 | `foley-ev-avas-pedestrian-tone.mp3` | `audio/foley/foley-ev-avas-pedestrian-tone.ogg` | Fallback universal Safari/iOS melengkapi paritas MP3 100% |
| 2107 | `foley-ev-coolant-pump-whir.mp3` | `audio/foley/foley-ev-coolant-pump-whir.ogg` | Fallback universal Safari/iOS melengkapi paritas MP3 100% |
| 2108 | `foley-fuel-injector-solenoid.mp3` | `audio/foley/foley-fuel-injector-solenoid.ogg` | Fallback universal Safari/iOS melengkapi paritas MP3 100% |
| 2109 | `foley-inverter-pwm-carrier-soft.mp3` | `audio/foley/foley-inverter-pwm-carrier-soft.ogg` | Fallback universal Safari/iOS melengkapi paritas MP3 100% |
| 2110 | `foley-valvetrain-cam-tick.mp3` | `audio/foley/foley-valvetrain-cam-tick.ogg` | Fallback universal Safari/iOS melengkapi paritas MP3 100% |

### 54C. 2 Optional Studio & Dyno Ambience Beds (`public/assets/audio/ambience/...`, `.ogg` Opus 48 kHz)

| # | Nama File Target | Deskripsi Suasana & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 2111 | `ambience-engineering-lab-roomtone.ogg` | Suasana ruangan laboratorium rekayasa sangat tenang (-42 dBFS) sebagai alas akustik opsional → `KineraViewport.tsx` (opsional, *muted by default*) |
| 2112 | `ambience-dyno-control-room.ogg` | Suasana ruang kendali dinamometer sasis teredam dengan ventilasi udara halus (-38 dBFS) → `KineraViewport.tsx` (opsional, *muted by default*) |

---

## Kategori 55 — 12 Preset Skenario Edge-Case & Fisika Ekstrem (`.kinera.json`) + 12 Kartu Preview Visual (24 Aset)

**Status Saat Ini:** Wave 2 Kategori 24 (`#855`–`#894`) menyediakan 20 skenario pembelajaran inti. Kategori 55 menambahkan **12 preset deterministik lanjutan** khusus memicu kondisi batas ekstrem (`WARN_*`, batas stabilitas, & rezim kritis) agar pengguna dapat mereproduksi seluruh fenomena batas fisika dengan 1 klik di `SimulatorPage.tsx` & `SimModelGuidePanel.tsx`.

### 55A. 12 Preset Skenario Edge-Case Deterministik (`public/assets/scenarios-ext/...`, `.kinera.json`)

| # | Nama File Target | Nama Skenario | Kondisi Fisika & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 2113 | `scen21-ice-redline-fuel-cut.kinera.json` | ICE 6.800+ RPM Redline Fuel Cut | Memicu `WARN_ICE_REDLINE_CUT` pada gigi 2 kecepatan tinggi di `ICE-RWD` → `SimulatorPage.tsx` & `SimModelGuidePanel.tsx` |
| 2114 | `scen22-ev-low-soc-voltage-sag.kinera.json` | EV 8% Low-SOC Heavy Voltage Sag | Menguji lonjakan arus & penurunan tegangan terminal $V_{\text{term}}$ pada baterai hampir habis → `SimulatorPage.tsx` & `SimModelGuidePanel.tsx` |
| 2115 | `scen23-ev-full-soc-regen-disabled.kinera.json` | EV 100% Full-SOC Regen Disabled | Memicu `WARN_REGEN_FULL_SOC`: seluruh torsi rem dialihkan ke rem hidrolik friksi → `SimulatorPage.tsx` & `SimModelGuidePanel.tsx` |
| 2116 | `scen24-4wd-4l-30pct-extreme-climb.kinera.json` | ICE-4WD Mode 4L Extreme 30% Climb | Uji kemampuan tanjakan curam 30% menggunakan reduksi planetary `2.48:1` & gigi 1 → `SimulatorPage.tsx` & `SimModelGuidePanel.tsx` |
| 2117 | `scen25-4wd-dry-asphalt-windup-turn.kinera.json` | ICE-4WD Locked 4H Dry Pavement Turn | Memicu `WARN_4WD_WINDUP_RISK` saat berbelok tajam pada aspal kering $\mu=0.90$ → `SimulatorPage.tsx` & `SimModelGuidePanel.tsx` |
| 2118 | `scen26-wheel-lift-extreme-braking-suv.kinera.json` | High-CG SUV Extreme Pitch Unloading | Memicu `WARN_WHEEL_LIFT` pada roda belakang SUV tinggi ($h=0.65\text{ m}$) saat pengereman maksimal → `SimulatorPage.tsx` & `SimModelGuidePanel.tsx` |
| 2119 | `scen27-oversteer-critical-speed-onset.kinera.json` | Rearward-CG Critical Oversteer Onset | Menggeser CG ke belakang (42F/58R) hingga mendekati kecepatan kritis oversteer $v_{\text{crit}}$ → `SimulatorPage.tsx` & `SimModelGuidePanel.tsx` |
| 2120 | `scen28-neutral-steer-50-50-balanced.kinera.json` | Perfect 50/50 Neutral Steer Reference | Titik acuan $K_{us} \approx 0$ pada `EV-DUAL-AWD` untuk perbandingan respon yaw netral → `SimulatorPage.tsx` & `SimModelGuidePanel.tsx` |
| 2121 | `scen29-trail-braking-apex-saturation.kinera.json` | Trail-Braking Corner Entry Saturation | Kombinasi deselerasi `-6 m/s²` + kemudi masuk tikungan menguji batas lingkaran friksi ban depan → `SimulatorPage.tsx` & `SimModelGuidePanel.tsx` |
| 2122 | `scen30-ice-gravel-mixed-split-mu.kinera.json` | Asymmetric Ice (0.15) vs Gravel (0.45) | Skenario split-μ permukaan campuran off-road membandingkan LSD vs Locked Axle → `SimulatorPage.tsx` & `SimModelGuidePanel.tsx` |
| 2123 | `scen31-highway-200kmh-aero-power-wall.kinera.json` | 200 km/h Aerodynamic Drag Power Wall | Mengamati dominasi tahanan aerodinamika $P_{\text{aero}} \propto v^3$ vs daya roda maksimum → `SimulatorPage.tsx` & `SimModelGuidePanel.tsx` |
| 2124 | `scen32-ev-dual-awd-100kmh-regen-stop.kinera.json` | EV-DUAL-AWD 100→0 km/h Dual Regen Stop | Audit pemulihan energi kinetik (Wh) menggunakan motor depan + belakang sekaligus → `SimulatorPage.tsx` & `SimModelGuidePanel.tsx` |

### 55B. 12 Kartu Preview Visual Skenario Edge-Case (`public/assets/scenarios-ext/...`, `400×180` SVG)

| # | Nama File Target | Skenario Terkait | Peran Visual & Lokasi Pemasangan |
| :-: | :--- | :--- | :--- |
| 2125 | `scen21-ice-redline-fuel-cut-preview.svg` | ICE 6.800+ RPM Redline Fuel Cut | Thumbnail kartu pratinjau cepat skenario `scen21-ice-redline-fuel-cut` → `SimulatorPage.tsx` (preset picker) |
| 2126 | `scen22-ev-low-soc-voltage-sag-preview.svg` | EV 8% Low-SOC Heavy Voltage Sag | Thumbnail kartu pratinjau cepat skenario `scen22-ev-low-soc-voltage-sag` → `SimulatorPage.tsx` (preset picker) |
| 2127 | `scen23-ev-full-soc-regen-disabled-preview.svg` | EV 100% Full-SOC Regen Disabled | Thumbnail kartu pratinjau cepat skenario `scen23-ev-full-soc-regen-disabled` → `SimulatorPage.tsx` (preset picker) |
| 2128 | `scen24-4wd-4l-30pct-extreme-climb-preview.svg` | ICE-4WD Mode 4L Extreme 30% Climb | Thumbnail kartu pratinjau cepat skenario `scen24-4wd-4l-30pct-extreme-climb` → `SimulatorPage.tsx` (preset picker) |
| 2129 | `scen25-4wd-dry-asphalt-windup-turn-preview.svg` | ICE-4WD Locked 4H Dry Pavement Turn | Thumbnail kartu pratinjau cepat skenario `scen25-4wd-dry-asphalt-windup-turn` → `SimulatorPage.tsx` (preset picker) |
| 2130 | `scen26-wheel-lift-extreme-braking-suv-preview.svg` | High-CG SUV Extreme Pitch Unloading | Thumbnail kartu pratinjau cepat skenario `scen26-wheel-lift-extreme-braking-suv` → `SimulatorPage.tsx` (preset picker) |
| 2131 | `scen27-oversteer-critical-speed-onset-preview.svg` | Rearward-CG Critical Oversteer Onset | Thumbnail kartu pratinjau cepat skenario `scen27-oversteer-critical-speed-onset` → `SimulatorPage.tsx` (preset picker) |
| 2132 | `scen28-neutral-steer-50-50-balanced-preview.svg` | Perfect 50/50 Neutral Steer Reference | Thumbnail kartu pratinjau cepat skenario `scen28-neutral-steer-50-50-balanced` → `SimulatorPage.tsx` (preset picker) |
| 2133 | `scen29-trail-braking-apex-saturation-preview.svg` | Trail-Braking Corner Entry Saturation | Thumbnail kartu pratinjau cepat skenario `scen29-trail-braking-apex-saturation` → `SimulatorPage.tsx` (preset picker) |
| 2134 | `scen30-ice-gravel-mixed-split-mu-preview.svg` | Asymmetric Ice (0.15) vs Gravel (0.45) | Thumbnail kartu pratinjau cepat skenario `scen30-ice-gravel-mixed-split-mu` → `SimulatorPage.tsx` (preset picker) |
| 2135 | `scen31-highway-200kmh-aero-power-wall-preview.svg` | 200 km/h Aerodynamic Drag Power Wall | Thumbnail kartu pratinjau cepat skenario `scen31-highway-200kmh-aero-power-wall` → `SimulatorPage.tsx` (preset picker) |
| 2136 | `scen32-ev-dual-awd-100kmh-regen-stop-preview.svg` | EV-DUAL-AWD 100→0 km/h Dual Regen Stop | Thumbnail kartu pratinjau cepat skenario `scen32-ev-dual-awd-100kmh-regen-stop` → `SimulatorPage.tsx` (preset picker) |

---

## Kategori 56 — 10 Poster Dinding Laboratorium A3 (`1123×1587`) & 10 Lembar Potong Kartu Flashcard 4-Up A4 (20 Aset)

**Status Saat Ini:** Wave 2 mencetak datasheet A4 per konfigurasi dan 1 poster glosarium; Wave 3 mencetak 12 lembar praktikum & 6 sampul manual. Kategori 56 melengkapi paket cetak kampus/bengkel dengan **10 Poster Dinding Laboratorium A3 tematik** (termasuk *Periodic Table of 76 Automotive Components*) dan **10 Lembar Potong Kartu Belajar Flashcard 4-Up A4** (4 kartu per lembar dengan garis potong presisi) untuk seluruh 10 modul Technical Library.

### 56A. 10 Poster Dinding Laboratorium Siap Cetak A3 (`public/assets/education/posters-a3/...`, `1123×1587` SVG)

| # | Nama File Target | Tema Poster Dinding A3 & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 2137 | `poster-a3-01-periodic-table-76-components.svg` | Periodic Table of 76 KINERA Automotive Components (Dikelompokkan per 5 Domain & Kode Warna) → `LibraryPage.tsx` (unduh poster lab) & ruang kelas Teknik Mesin |
| 2138 | `poster-a3-02-7config-drivetrain-wallchart.svg` | Wall Chart Komparasi Arsitektur 7 Konfigurasi ICE & EV (Layout, CG, Efisiensi & Traksi) → `LibraryPage.tsx` (unduh poster lab) & ruang kelas Teknik Mesin |
| 2139 | `poster-a3-03-complete-si-equations-wallchart.svg` | Poster Dinding Lengkap 29 Persamaan Kanonik Otomotif & Hubungan Antar-Variabel SI → `LibraryPage.tsx` (unduh poster lab) & ruang kelas Teknik Mesin |
| 2140 | `poster-a3-04-ev-power-electronics-wallchart.svg` | Poster Sistem Tenaga EV 400V/800V: Sel Li-Ion, BMS, Inverter 3Φ SiC, PMSM & Regen → `LibraryPage.tsx` (unduh poster lab) & ruang kelas Teknik Mesin |
| 2141 | `poster-a3-05-vehicle-dynamics-stability-wallchart.svg` | Poster Dinamika Kendaraan: FBD Longitudinal, Model Sepeda 2-DOF, K_us & Transfer Beban → `LibraryPage.tsx` (unduh poster lab) & ruang kelas Teknik Mesin |
| 2142 | `poster-a3-06-ice-4stroke-6mt-cutaway-wallchart.svg` | Poster Mekanika ICE 2.0L I4: Siklus 4-Langkah, Urutan 1-3-4-2, Kopling & Girboks 6MT → `LibraryPage.tsx` (unduh poster lab) & ruang kelas Teknik Mesin |
| 2143 | `poster-a3-07-differential-4wd-traction-wallchart.svg` | Poster Traksi & Diferensial: Open vs LSD vs Locked, Split-μ & Transfer Case 2H/4H/4L → `LibraryPage.tsx` (unduh poster lab) & ruang kelas Teknik Mesin |
| 2144 | `poster-a3-08-friction-circle-braking-wallchart.svg` | Poster Keamanan Ban & Rem: Lingkaran Friksi 4-Roda, Bias Rem Ideal & Modulasi ABS → `LibraryPage.tsx` (unduh poster lab) & ruang kelas Teknik Mesin |
| 2145 | `poster-a3-09-iso8855-si-units-wallchart.svg` | Poster Standar Laboratorium: Sumbu Koordinat ISO 8855, Konversi Satuan & Disambiguasi Simbol → `LibraryPage.tsx` (unduh poster lab) & ruang kelas Teknik Mesin |
| 2146 | `poster-a3-10-kinera-curriculum-master-map.svg` | Peta Induk Kurikulum KINERA: Jaringan 10 Modul Library ↔ 37 Insights ↔ 29 Equations ↔ 76 Parts → `LibraryPage.tsx` (unduh poster lab) & ruang kelas Teknik Mesin |

### 56B. 10 Lembar Potong Kartu Belajar Flashcard 4-Up A4 (`public/assets/education/flashcards-a4/...`, `794×1123` SVG)

| # | Nama File Target | Paket Flashcard Cetak A4 & Lokasi Pemasangan |
| :-: | :--- | :--- |
| 2147 | `flashcards-a4-mod01-fundamentals.svg` | Lembar Potong 4-Up Flashcard A4 — Modul 01: Automotive Engineering Fundamentals → `LibraryPage.tsx` (cetak kartu belajar mandiri mahasiswa) |
| 2148 | `flashcards-a4-mod02-ice-engine.svg` | Lembar Potong 4-Up Flashcard A4 — Modul 02: Internal Combustion Engines → `LibraryPage.tsx` (cetak kartu belajar mandiri mahasiswa) |
| 2149 | `flashcards-a4-mod03-transmissions.svg` | Lembar Potong 4-Up Flashcard A4 — Modul 03: Transmission & Gear Systems → `LibraryPage.tsx` (cetak kartu belajar mandiri mahasiswa) |
| 2150 | `flashcards-a4-mod04-drivetrain-diff.svg` | Lembar Potong 4-Up Flashcard A4 — Modul 04: Drivetrain & Differential Systems → `LibraryPage.tsx` (cetak kartu belajar mandiri mahasiswa) |
| 2151 | `flashcards-a4-mod05-architecture.svg` | Lembar Potong 4-Up Flashcard A4 — Modul 05: Vehicle Architecture & Layout → `LibraryPage.tsx` (cetak kartu belajar mandiri mahasiswa) |
| 2152 | `flashcards-a4-mod06-ev-powertrain.svg` | Lembar Potong 4-Up Flashcard A4 — Modul 06: Electric Vehicle Powertrain → `LibraryPage.tsx` (cetak kartu belajar mandiri mahasiswa) |
| 2153 | `flashcards-a4-mod07-ev-motors.svg` | Lembar Potong 4-Up Flashcard A4 — Modul 07: Electric Motors & Power Electronics → `LibraryPage.tsx` (cetak kartu belajar mandiri mahasiswa) |
| 2154 | `flashcards-a4-mod08-dynamics.svg` | Lembar Potong 4-Up Flashcard A4 — Modul 08: Vehicle Dynamics Fundamentals → `LibraryPage.tsx` (cetak kartu belajar mandiri mahasiswa) |
| 2155 | `flashcards-a4-mod09-tire-traction.svg` | Lembar Potong 4-Up Flashcard A4 — Modul 09: Tire Mechanics & Traction → `LibraryPage.tsx` (cetak kartu belajar mandiri mahasiswa) |
| 2156 | `flashcards-a4-mod10-braking-stability.svg` | Lembar Potong 4-Up Flashcard A4 — Modul 10: Braking Systems & Vehicle Stability → `LibraryPage.tsx` (cetak kartu belajar mandiri mahasiswa) |

---

## 16. Matriks Pemasangan Wave 4 Berdasarkan File Kode (File-by-File Placement Map)

| File Kode / Dokumen Target | Nomor Aset Wave 4 | Peran Aset Saat Pemasangan Nanti |
| :--- | :--- | :--- |
| `apps/web/src/scene3d/VehicleAssembly.tsx` & `KineraViewport.tsx` | `#1598–#1697`, `#1977–#2000`, `#2073–#2084`, `#2111–#2112` | 100 model `LOD1/LOD2` mobile/tablet, 24 detail hardware/sensor GLB, 12 PBR baru, & 2 ambience lab opsional |
| `apps/web/src/features/anatomy/ComponentInspectorPanel.tsx` | `#1698–#1849`, `#2093–#2110` | 76 strip `workingPrincipleSteps` (Tab `Principle`), 76 kartu `limitations` (Tab `Systems & Limits`), & foley mekanis + mirror MP3 |
| `apps/web/src/features/anatomy/VehicleAnatomyPage.tsx` | `#1634–#1647`, `#1684–#1697`, `#2085–#2092` | Cutaway `LOD1/LOD2` & 8 ubin pola arsiran ISO 128 untuk *Section Cut* |
| `apps/web/src/features/insights/InsightsPage.tsx` | `#1850–#1923` | 37 kartu `practicalApplication` & 37 kartu `assumptionsAndLimitations` melengkapi detail seluruh 37 insight |
| `apps/web/src/features/journey/PowertrainJourneyPage.tsx` | `#1924–#1955`, `#2093–#2102` | 22 render spotlight 3D per tahap (16 drive + 6 regen), 10 powerflow Pure-CSS beranimasi, & foley mekanis |
| `apps/web/src/features/overview/OverviewPage.tsx` | `#1946–#1969`, `#2035–#2041` | 10 powerflow animasi, 7 blueprint 3-tampak CAD, 7 breakdown massa, & 7 kartu spesifikasi Bahasa Indonesia |
| `apps/web/src/shared/EngineeringChart.tsx` | `#2001–#2024` | 24 overlay rezim & batas fisika beranotasi langsung di atas kurva simulasi |
| `apps/web/src/features/simulator/SimulatorPage.tsx` & `SimModelGuidePanel.tsx` | `#2042–#2048`, `#2113–#2136` | 7 panduan cepat Bahasa Indonesia & 12 skenario edge-case `.kinera.json` + 12 preview SVG |
| `apps/web/src/features/simulator/PowertrainSimTab.tsx` | `#1970–#1976`, `#2001–#2008`, `#2113–#2117`, `#2122` | 7 diagram Sankey rugi-rugi energi, 8 overlay grafik powertrain, & skenario redline/SOC/4L/split-μ |
| `apps/web/src/features/simulator/DynamicsSimTab.tsx` | `#2009–#2022`, `#2118–#2124` | 14 overlay grafik dinamika (aero, grade, wheel lift, α=6°, understeer, ABS) & skenario batas kritis |
| `apps/web/src/features/simulator/ComparisonSimTab.tsx` | `#1963–#1976`, `#2023–#2024`, `#2047` | Breakdown massa 7 config, Sankey perbandingan efisiensi, & overlay *Matched vs Native* |
| `apps/web/src/features/library/LibraryPage.tsx` | `#1956–#1962`, `#2025–#2034`, `#2137–#2156` | 7 blueprint 3-tampak, 10 ringkasan modul Bahasa Indonesia, 10 poster dinding A3, & 10 lembar flashcard potong A4 |
| `apps/web/src/scene3d/materials.ts` | `#2073–#2092` | 12 paket PBR teknik tambahan (36 peta) & 8 pola arsiran potongan ISO 128 |
| `docs/02, 03, 04, 07, 10, 12/*.md` | `#2049–#2072` | 24 diagram spesifikasi teknik sasis, ODE fisika, kontrak data Rust, QA & tata kelola |

---

## 17. Prioritas Produksi Wave 4 & Checklist Validasi

### 17.1 Gelombang Prioritas Eksekusi Wave 4

| Gelombang | Kategori | Jumlah Aset | Dampak Utama pada Produk KINERA |
| :---: | :--- | :---: | :--- |
| **W4-P0** | Kat 43 (`100` `LOD1/LOD2` GLB), Kat 49 (`24` Detail Kit GLB), Kat 55 (`24` Edge-Case Scenarios) | **148** | Memenuhi kontrak 60 fps mobile/tablet (`KIN-3D-025`), realisme cutaway makro, & reproduksi edge-case 1 klik |
| **W4-P1** | Kat 44 (`76` Working Principle), Kat 45 (`76` Modeling Limits), Kat 46 (`74` Insights Practical & Validity) | **226** | Menutup 100% sisa blok teks polos di `ComponentInspectorPanel.tsx` & `InsightsPage.tsx` |
| **W4-P2** | Kat 47 (`32` Journey Spotlights & Powerflow), Kat 48 (`21` 3-View/Mass/Sankey), Kat 50 (`24` Chart Overlays), Kat 53 (`20` PBR & ISO 128) | **97** | Visualisasi beranotasi kelas buku teks & material teknik presisi |
| **W4-P3** | Kat 51 (`24` Lokalisasi ID), Kat 52 (`24` Docs Diagrams), Kat 54 (`20` Audio & MP3 Parity), Kat 56 (`20` Poster A3 & Flashcards A4) | **88** | Adopsi kampus Indonesia, dokumentasi visual lengkap, paritas Safari/iOS 100%, & paket cetak lab |

### 17.2 Checklist Validasi Produksi Wave 4 (Bila Diproduksi)

1. **Zero Collision & Additive-Only:** 0 file dari Wave 1–3 (`1.682` file) tertimpa; seluruh **`559` item (`583` file produksi)** Wave 4 berada di folder/nama uniknya masing-masing.
2. **Zero Source Code Edits:** Tidak ada perubahan apa pun pada `apps/web/src/`, `crates/`, `index.html`, maupun `vite.config.ts`.
3. **Validasi 3D GLB (`124` file baru: `100` `LOD1/LOD2` + `24` `detail-kit`):** Lolos `GLTFLoader` Three.js tanpa error, rasio poligon `LOD1 < LOD0` & `LOD2 < LOD1`, dan posisi vertex terhingga.
4. **Validasi SVG & CSP Strict (`361` file SVG termasuk 10 Pure-CSS Powerflow):** Lolos `xml.etree.ElementTree`, bebas `<script>`, bebas inline handler, bebas URL eksternal.
5. **Validasi Gambar, PBR & Pola ISO 128 (`22` WebP spotlight + `12` paket PBR = `36` WebP + `8` PNG ISO 128):** Seluruh gambar lulus Pillow `.verify()`.
6. **Validasi Skenario JSON & Audio (`12` `.kinera.json` + `12` `.ogg` + `8` `.mp3`):** Seluruh JSON lolos `json.load()` dan seluruh audio lolos `ffprobe` dengan durasi non-zero.

---

*Dokumen Wave 4 ini melengkapi ekosistem katalog aset KINERA menjadi **2.156 aset unik** (`#1`–`#513` Wave 1 + `#514`–`#1028` Wave 2 + `#1029`–`#1597` Wave 3 + `#1598`–`#2156` Wave 4) di **56 kategori** (`2.265` file produksi total). Seluruhnya dirancang siap diproduksi terpisah tanpa menyentuh kode aplikasi.*
