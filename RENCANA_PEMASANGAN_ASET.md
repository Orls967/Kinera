# Rencana Pemasangan Aset KINERA

Total 3761 file. Setiap file masuk tepat satu baris di bawah, dihitung dengan skrip dari isi `apps/web/public/`.

## Fase 1: Pondasi: branding, font, PWA, registry aset (64 file)

| Folder | File | Dipasang di |
| :--- | ---: | :--- |
| `(root)` | 4 | index.html, manifest PWA, 404.html, header AppShell |
| `icons` | 15 | index.html, manifest PWA, 404.html, header AppShell |
| `og` | 8 | index.html, manifest PWA, 404.html, header AppShell |
| `fonts` | 12 | @font-face di index.css |
| `assets` | 1 | Registry aset (loader ID → file) |
| `assets/tokens` | 3 | Kamus UI EN/ID (Fase 9 memakai toggle-nya) |
| `assets/tokens` | 21 | Registry aset, token tema, aturan cache PWA, jalur belajar |

## Fase 2: Mobil 3D utama (336 file)

| Folder | File | Dipasang di |
| :--- | ---: | :--- |
| `assets/models/assemblies` | 30 | Scene 3D utama (VehicleAssembly), LOD ikut kualitas high/medium/low |
| `assets/models/components/chassis` | 21 | Scene 3D utama (VehicleAssembly), LOD ikut kualitas high/medium/low |
| `assets/models/components/drivetrain` | 26 | Scene 3D utama (VehicleAssembly), LOD ikut kualitas high/medium/low |
| `assets/models/components/ev` | 12 | Scene 3D utama (VehicleAssembly), LOD ikut kualitas high/medium/low |
| `assets/models/components/ice` | 12 | Scene 3D utama (VehicleAssembly), LOD ikut kualitas high/medium/low |
| `assets/models/components/structure` | 5 | Scene 3D utama (VehicleAssembly), LOD ikut kualitas high/medium/low |
| `assets/models/lod1/assemblies` | 30 | Scene 3D utama (VehicleAssembly), LOD ikut kualitas high/medium/low |
| `assets/models/lod1/components/chassis` | 21 | Scene 3D utama (VehicleAssembly), LOD ikut kualitas high/medium/low |
| `assets/models/lod1/components/drivetrain` | 26 | Scene 3D utama (VehicleAssembly), LOD ikut kualitas high/medium/low |
| `assets/models/lod1/components/ev` | 12 | Scene 3D utama (VehicleAssembly), LOD ikut kualitas high/medium/low |
| `assets/models/lod1/components/ice` | 12 | Scene 3D utama (VehicleAssembly), LOD ikut kualitas high/medium/low |
| `assets/models/lod1/components/structure` | 5 | Scene 3D utama (VehicleAssembly), LOD ikut kualitas high/medium/low |
| `assets/models/lod1/shells` | 6 | Scene 3D utama (VehicleAssembly), LOD ikut kualitas high/medium/low |
| `assets/models/lod2/assemblies` | 30 | Scene 3D utama (VehicleAssembly), LOD ikut kualitas high/medium/low |
| `assets/models/lod2/components/chassis` | 21 | Scene 3D utama (VehicleAssembly), LOD ikut kualitas high/medium/low |
| `assets/models/lod2/components/drivetrain` | 26 | Scene 3D utama (VehicleAssembly), LOD ikut kualitas high/medium/low |
| `assets/models/lod2/components/ev` | 12 | Scene 3D utama (VehicleAssembly), LOD ikut kualitas high/medium/low |
| `assets/models/lod2/components/ice` | 12 | Scene 3D utama (VehicleAssembly), LOD ikut kualitas high/medium/low |
| `assets/models/lod2/components/structure` | 5 | Scene 3D utama (VehicleAssembly), LOD ikut kualitas high/medium/low |
| `assets/models/lod2/shells` | 6 | Scene 3D utama (VehicleAssembly), LOD ikut kualitas high/medium/low |
| `assets/models/shells` | 6 | Scene 3D utama (VehicleAssembly), LOD ikut kualitas high/medium/low |

## Fase 3: Detail 3D, panggung, animasi (527 file)

| Folder | File | Dipasang di |
| :--- | ---: | :--- |
| `assets/models/cutaways` | 14 | Tab Anatomy: viewer sub-part, hero cutaway, hardware detail |
| `assets/models/detail-kit` | 24 | Tab Anatomy: viewer sub-part, hero cutaway, hardware detail |
| `assets/models/lod1/cutaways` | 14 | Tab Anatomy: viewer sub-part, hero cutaway, hardware detail |
| `assets/models/lod1/detail-kit` | 24 | Tab Anatomy: viewer sub-part, hero cutaway, hardware detail |
| `assets/models/lod1/subparts` | 45 | Tab Anatomy: viewer sub-part, hero cutaway, hardware detail |
| `assets/models/lod1/subparts-ext` | 104 | Tab Anatomy: viewer sub-part, hero cutaway, hardware detail |
| `assets/models/lod2/cutaways` | 14 | Tab Anatomy: viewer sub-part, hero cutaway, hardware detail |
| `assets/models/subparts` | 45 | Tab Anatomy: viewer sub-part, hero cutaway, hardware detail |
| `assets/models/subparts-ext` | 104 | Tab Anatomy: viewer sub-part, hero cutaway, hardware detail |
| `assets/models/lod1/variants` | 14 | Anatomy: varian trim/pelek/rotor dan tutup potongan section cut |
| `assets/models/variants` | 14 | Anatomy: varian trim/pelek/rotor dan tutup potongan section cut |
| `assets/models/gizmos` | 12 | Panggung 3D, gizmo dinamika, prop dyno/skidpad |
| `assets/models/lab-props` | 12 | Panggung 3D, gizmo dinamika, prop dyno/skidpad |
| `assets/models/lod1/gizmos` | 12 | Panggung 3D, gizmo dinamika, prop dyno/skidpad |
| `assets/models/lod1/lab-props` | 12 | Panggung 3D, gizmo dinamika, prop dyno/skidpad |
| `assets/models/lod1/stage` | 16 | Panggung 3D, gizmo dinamika, prop dyno/skidpad |
| `assets/models/stage` | 16 | Panggung 3D, gizmo dinamika, prop dyno/skidpad |
| `assets/animations` | 19 | Timeline Journey, turntable, explode, kinematika mekanisme, peta efisiensi |
| `assets/animations/kinematics-ext` | 12 | Timeline Journey, turntable, explode, kinematika mekanisme, peta efisiensi |

## Fase 4: Material, cahaya, efek (339 file)

| Folder | File | Dipasang di |
| :--- | ---: | :--- |
| `assets/env` | 8 | Panel Studio: pencahayaan, latar, LUT warna, matcap kualitas low, target kalibrasi |
| `assets/textures/calibration` | 8 | Panel Studio: pencahayaan, latar, LUT warna, matcap kualitas low, target kalibrasi |
| `assets/textures/env-backdrops` | 8 | Panel Studio: pencahayaan, latar, LUT warna, matcap kualitas low, target kalibrasi |
| `assets/textures/luts` | 6 | Panel Studio: pencahayaan, latar, LUT warna, matcap kualitas low, target kalibrasi |
| `assets/textures/matcaps` | 8 | Panel Studio: pencahayaan, latar, LUT warna, matcap kualitas low, target kalibrasi |
| `assets/textures/skyboxes` | 6 | Panel Studio: pencahayaan, latar, LUT warna, matcap kualitas low, target kalibrasi |
| `assets/textures/decals` | 12 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/decals-ext` | 12 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/masks` | 6 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/patterns-iso128` | 8 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr-ext/alcantara-steering-grip` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr-ext/cast-magnesium-housing` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr-ext/concrete-dyno-floor` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr-ext/epdm-weatherseal-rubber` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr-ext/fiberglass-heat-wrap` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr-ext/forged-titanium-rod` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr-ext/nickel-busbar-plated` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr-ext/painted-safety-yellow-stripe` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr-ext/silicone-coolant-hose-blue` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr-ext/sintered-copper-clutch` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr-ext/stainless-braided-hose` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr-ext/zinc-plated-fastener` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr-pro/alcantara-cabin-trim` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr-pro/anodized-cobalt-billet` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr-pro/carbon-ceramic-brake-rotor` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr-pro/ceramic-insulator-sparkplug` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr-pro/copper-hairpin-stator-winding` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr-pro/elastomer-engine-mount-bushing` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr-pro/forged-titanium-conrod` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr-pro/kevlar-clutch-friction-lining` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr-pro/magnesium-alloy-housing` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr-pro/silicone-thermal-gap-pad` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr-pro/stainless-braided-brake-line` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr-pro/titanium-heat-tinted-exhaust` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/anodized-blue-billet` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/anodized-red-caliper` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/body-clearcoat-graphite` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/brake-rotor-radial-brushed` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/brass-synchromesh-alloy` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/brushed-titanium-exhaust` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/cad-section-cut-hatch` | 5 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/carbon-fiber-twill-weave` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/cast-aluminum-sand` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/cast-iron-diff-housing` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/ceramic-brake-pad-friction` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/ceramic-insulator-alumina` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/copper-stator-winding` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/ev-cell-module-prismatic` | 4 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/exhaust-heat-tinted-stainless` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/forged-steel-dark` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/hardened-gear-steel` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/hv-orange-conduit` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/laminated-silicon-steel` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/machined-aluminum-cnc` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/matte-polypropylene-trim` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/pcb-bms-controller` | 4 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/polished-chrome-shaft` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/powdercoat-chassis-satin` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/rubber-corrugated-boot` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/tinted-cabin-glass-coat` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/tire-sidewall-radial` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/tire-tread-allterrain-4wd` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/tire-tread-passenger` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/pbr/unibody-stamped-steel` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/surfaces/surface-dry-asphalt` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/surfaces/surface-gravel` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/surfaces/surface-ice` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/surfaces/surface-packed-snow` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/textures/surfaces/surface-wet-asphalt` | 3 | Material model 3D, permukaan jalan, arsiran section cut, stiker teknis |
| `assets/shaders` | 20 | Efek aliran energi, panas, percikan, dan mode visualisasi shader |
| `assets/shaders-ext` | 18 | Efek aliran energi, panas, percikan, dan mode visualisasi shader |
| `assets/shaders-ext/pipelines` | 9 | Efek aliran energi, panas, percikan, dan mode visualisasi shader |
| `assets/shaders/presets` | 8 | Efek aliran energi, panas, percikan, dan mode visualisasi shader |
| `assets/textures/vfx` | 7 | Efek aliran energi, panas, percikan, dan mode visualisasi shader |
| `assets/textures/vfx-sprites` | 6 | Efek aliran energi, panas, percikan, dan mode visualisasi shader |
| `assets/textures/gauges` | 8 | Dial instrumen Journey dan Simulator |

## Fase 5: Component Inspector (795 file)

| Folder | File | Dipasang di |
| :--- | ---: | :--- |
| `assets/diagrams/component-flows` | 76 | Component Inspector (Principle, Anatomy, Physics, Systems & Limits) |
| `assets/diagrams/component-fmea` | 76 | Component Inspector (Principle, Anatomy, Physics, Systems & Limits) |
| `assets/diagrams/component-limits` | 76 | Component Inspector (Principle, Anatomy, Physics, Systems & Limits) |
| `assets/diagrams/component-ports` | 76 | Component Inspector (Principle, Anatomy, Physics, Systems & Limits) |
| `assets/diagrams/component-principles` | 76 | Component Inspector (Principle, Anatomy, Physics, Systems & Limits) |
| `assets/diagrams/component-specs` | 76 | Component Inspector (Principle, Anatomy, Physics, Systems & Limits) |
| `assets/diagrams/components` | 76 | Component Inspector (Principle, Anatomy, Physics, Systems & Limits) |
| `assets/renders/components-3d` | 76 | Thumbnail daftar komponen dan sub-part, cadangan tanpa WebGL |
| `assets/renders/cutaways-3d` | 14 | Thumbnail daftar komponen dan sub-part, cadangan tanpa WebGL |
| `assets/renders/detail-kit-3d` | 24 | Thumbnail daftar komponen dan sub-part, cadangan tanpa WebGL |
| `assets/renders/subparts-3d` | 149 | Thumbnail daftar komponen dan sub-part, cadangan tanpa WebGL |

## Fase 6: Overview dan Journey (151 file)

| Folder | File | Dipasang di |
| :--- | ---: | :--- |
| `assets/diagrams/blueprints-3view` | 7 | Overview dan detail konfigurasi |
| `assets/diagrams/config-perf-sheets` | 7 | Overview dan detail konfigurasi |
| `assets/diagrams/configs` | 7 | Overview dan detail konfigurasi |
| `assets/diagrams/energy-sankey` | 7 | Overview dan detail konfigurasi |
| `assets/diagrams/mass-packaging` | 7 | Overview dan detail konfigurasi |
| `assets/renders/camera-presets` | 42 | Cadangan tanpa WebGL per sudut kamera, galeri reveal di Overview |
| `assets/renders/states` | 21 | Cadangan tanpa WebGL per sudut kamera, galeri reveal di Overview |
| `assets/diagrams/journey` | 14 | Powertrain Journey per tahap |
| `assets/diagrams/powerflow-animated` | 10 | Powertrain Journey per tahap |
| `assets/renders/journey-stages` | 22 | Powertrain Journey per tahap |
| `assets/marketing` | 7 | Kartu konfigurasi di Overview |

## Fase 7: Simulator (312 file)

| Folder | File | Dipasang di |
| :--- | ---: | :--- |
| `assets/diagrams/chart-overlays` | 24 | Simulator: panduan model, tombol ?, peringatan, grafik, perbandingan |
| `assets/diagrams/comparisons-matrix` | 21 | Simulator: panduan model, tombol ?, peringatan, grafik, perbandingan |
| `assets/diagrams/diagnostics-playbooks` | 24 | Simulator: panduan model, tombol ?, peringatan, grafik, perbandingan |
| `assets/diagrams/param-sensitivity` | 37 | Simulator: panduan model, tombol ?, peringatan, grafik, perbandingan |
| `assets/diagrams/params` | 32 | Simulator: panduan model, tombol ?, peringatan, grafik, perbandingan |
| `assets/diagrams/sim-model-cards` | 6 | Simulator: panduan model, tombol ?, peringatan, grafik, perbandingan |
| `assets/diagrams/sim-scenarios-guide` | 6 | Simulator: panduan model, tombol ?, peringatan, grafik, perbandingan |
| `assets/diagrams/simulator` | 5 | Simulator: panduan model, tombol ?, peringatan, grafik, perbandingan |
| `assets/diagrams/warnings` | 10 | Simulator: panduan model, tombol ?, peringatan, grafik, perbandingan |
| `assets/scenarios` | 40 | Galeri skenario sekali klik di Simulator |
| `assets/scenarios-ext` | 24 | Galeri skenario sekali klik di Simulator |
| `assets/marketing` | 3 | HUD telemetri, ekspor laporan A4, tab Comparison |
| `assets/marketing/comparisons` | 10 | HUD telemetri, ekspor laporan A4, tab Comparison |
| `assets/ui/hud-widgets` | 14 | HUD telemetri, ekspor laporan A4, tab Comparison |
| `assets/ui/reports-ux` | 8 | HUD telemetri, ekspor laporan A4, tab Comparison |
| `assets/datasets` | 28 | Kurva acuan di grafik, unduhan data, dan fixture test |
| `assets/datasets/validation-ext` | 20 | Kurva acuan di grafik, unduhan data, dan fixture test |

## Fase 8: Insights, Library, persamaan, kuis (564 file)

| Folder | File | Dipasang di |
| :--- | ---: | :--- |
| `assets/diagrams/eq-dimensions` | 29 | Engineering Insights dan Equation Drawer |
| `assets/diagrams/eq-rearrangements` | 29 | Engineering Insights dan Equation Drawer |
| `assets/diagrams/equations` | 35 | Engineering Insights dan Equation Drawer |
| `assets/diagrams/insights` | 37 | Engineering Insights dan Equation Drawer |
| `assets/diagrams/insights-challenges` | 37 | Engineering Insights dan Equation Drawer |
| `assets/diagrams/insights-limits` | 37 | Engineering Insights dan Equation Drawer |
| `assets/diagrams/insights-practical` | 37 | Engineering Insights dan Equation Drawer |
| `assets/diagrams/insights-prereqs` | 37 | Engineering Insights dan Equation Drawer |
| `assets/diagrams/insights-worked` | 37 | Engineering Insights dan Equation Drawer |
| `assets/diagrams/animated` | 20 | Technical Library, glosarium, mode cetak |
| `assets/diagrams/glossary` | 10 | Technical Library, glosarium, mode cetak |
| `assets/diagrams/glossary-terms` | 37 | Technical Library, glosarium, mode cetak |
| `assets/diagrams/library` | 10 | Technical Library, glosarium, mode cetak |
| `assets/diagrams/library-applications` | 10 | Technical Library, glosarium, mode cetak |
| `assets/diagrams/library-assumptions` | 10 | Technical Library, glosarium, mode cetak |
| `assets/diagrams/library-fundamentals` | 10 | Technical Library, glosarium, mode cetak |
| `assets/diagrams/library-labs` | 10 | Technical Library, glosarium, mode cetak |
| `assets/diagrams/library-mechanisms` | 10 | Technical Library, glosarium, mode cetak |
| `assets/diagrams/library-tradeoffs` | 10 | Technical Library, glosarium, mode cetak |
| `assets/diagrams/library-worked` | 10 | Technical Library, glosarium, mode cetak |
| `assets/diagrams/library/covers` | 10 | Technical Library, glosarium, mode cetak |
| `assets/diagrams/operating-principles` | 10 | Technical Library, glosarium, mode cetak |
| `assets/diagrams/print-light` | 30 | Technical Library, glosarium, mode cetak |
| `assets/diagrams/reference-maps` | 8 | Technical Library, glosarium, mode cetak |
| `assets/education/certificates` | 4 | Kuis Insights, ujian modul Library, sertifikat |
| `assets/education/quizzes` | 12 | Kuis Insights, ujian modul Library, sertifikat |
| `assets/education/quizzes-ext` | 20 | Kuis Insights, ujian modul Library, sertifikat |
| `assets/ui/references` | 8 | Lencana buku referensi di Library dan Equation Drawer |

## Fase 9: Ikon, status UI, aksesibilitas, bahasa Indonesia (227 file)

| Folder | File | Dipasang di |
| :--- | ---: | :--- |
| `assets/ui/badges` | 4 | Ikon, kursor 3D, toast, skeleton, layar kosong/error di seluruh aplikasi |
| `assets/ui/cursors` | 8 | Ikon, kursor 3D, toast, skeleton, layar kosong/error di seluruh aplikasi |
| `assets/ui/icons/camera` | 7 | Ikon, kursor 3D, toast, skeleton, layar kosong/error di seluruh aplikasi |
| `assets/ui/icons/controls` | 12 | Ikon, kursor 3D, toast, skeleton, layar kosong/error di seluruh aplikasi |
| `assets/ui/icons/diagnostics` | 22 | Ikon, kursor 3D, toast, skeleton, layar kosong/error di seluruh aplikasi |
| `assets/ui/icons/domain` | 20 | Ikon, kursor 3D, toast, skeleton, layar kosong/error di seluruh aplikasi |
| `assets/ui/icons/flow` | 12 | Ikon, kursor 3D, toast, skeleton, layar kosong/error di seluruh aplikasi |
| `assets/ui/icons/layers` | 7 | Ikon, kursor 3D, toast, skeleton, layar kosong/error di seluruh aplikasi |
| `assets/ui/icons/layouts` | 7 | Ikon, kursor 3D, toast, skeleton, layar kosong/error di seluruh aplikasi |
| `assets/ui/icons/sim` | 13 | Ikon, kursor 3D, toast, skeleton, layar kosong/error di seluruh aplikasi |
| `assets/ui/skeletons` | 6 | Ikon, kursor 3D, toast, skeleton, layar kosong/error di seluruh aplikasi |
| `assets/ui/states` | 6 | Ikon, kursor 3D, toast, skeleton, layar kosong/error di seluruh aplikasi |
| `assets/ui/toasts` | 4 | Ikon, kursor 3D, toast, skeleton, layar kosong/error di seluruh aplikasi |
| `assets/ui/a11y` | 8 | Tur pengenalan, panduan gestur, menu aksesibilitas |
| `assets/ui/a11y-boards` | 6 | Tur pengenalan, panduan gestur, menu aksesibilitas |
| `assets/ui/gestures` | 6 | Tur pengenalan, panduan gestur, menu aksesibilitas |
| `assets/ui/onboarding` | 8 | Tur pengenalan, panduan gestur, menu aksesibilitas |
| `assets/i18n/id` | 24 | Toggle bahasa Indonesia: kartu Library, Insights, Simulator, praktikum |
| `assets/i18n/id/insights` | 37 | Toggle bahasa Indonesia: kartu Library, Insights, Simulator, praktikum |
| `assets/i18n/id/labs` | 10 | Toggle bahasa Indonesia: kartu Library, Insights, Simulator, praktikum |

## Fase 10: Suara (158 file)

| Folder | File | Dipasang di |
| :--- | ---: | :--- |
| `assets/audio/a11y-cues` | 10 | Mesin suara (default mati), OGG dengan cadangan MP3 untuk Safari |
| `assets/audio/ambience` | 2 | Mesin suara (default mati), OGG dengan cadangan MP3 untuk Safari |
| `assets/audio/dynamics` | 12 | Mesin suara (default mati), OGG dengan cadangan MP3 untuk Safari |
| `assets/audio/fallback-mp3/a11y-cues` | 10 | Mesin suara (default mati), OGG dengan cadangan MP3 untuk Safari |
| `assets/audio/fallback-mp3/ambience` | 2 | Mesin suara (default mati), OGG dengan cadangan MP3 untuk Safari |
| `assets/audio/fallback-mp3/dynamics` | 12 | Mesin suara (default mati), OGG dengan cadangan MP3 untuk Safari |
| `assets/audio/fallback-mp3/foley` | 8 | Mesin suara (default mati), OGG dengan cadangan MP3 untuk Safari |
| `assets/audio/fallback-mp3/foley-ext` | 10 | Mesin suara (default mati), OGG dengan cadangan MP3 untuk Safari |
| `assets/audio/fallback-mp3/powertrain` | 11 | Mesin suara (default mati), OGG dengan cadangan MP3 untuk Safari |
| `assets/audio/fallback-mp3/sim-loops` | 6 | Mesin suara (default mati), OGG dengan cadangan MP3 untuk Safari |
| `assets/audio/fallback-mp3/ui` | 9 | Mesin suara (default mati), OGG dengan cadangan MP3 untuk Safari |
| `assets/audio/fallback-mp3/ui-ext` | 8 | Mesin suara (default mati), OGG dengan cadangan MP3 untuk Safari |
| `assets/audio/foley` | 8 | Mesin suara (default mati), OGG dengan cadangan MP3 untuk Safari |
| `assets/audio/foley-ext` | 10 | Mesin suara (default mati), OGG dengan cadangan MP3 untuk Safari |
| `assets/audio/impulse-responses` | 6 | Mesin suara (default mati), OGG dengan cadangan MP3 untuk Safari |
| `assets/audio/powertrain` | 11 | Mesin suara (default mati), OGG dengan cadangan MP3 untuk Safari |
| `assets/audio/sim-loops` | 6 | Mesin suara (default mati), OGG dengan cadangan MP3 untuk Safari |
| `assets/audio/ui` | 9 | Mesin suara (default mati), OGG dengan cadangan MP3 untuk Safari |
| `assets/audio/ui-ext` | 8 | Mesin suara (default mati), OGG dengan cadangan MP3 untuk Safari |

## Fase 11: Halaman Resources, docs, README (288 file)

| Folder | File | Dipasang di |
| :--- | ---: | :--- |
| `assets/education/flashcards-a4` | 10 | Halaman Resources: cetak dan unduh |
| `assets/education/journeys` | 3 | Halaman Resources: cetak dan unduh |
| `assets/education/lab-sheets` | 12 | Halaman Resources: cetak dan unduh |
| `assets/education/personas` | 4 | Halaman Resources: cetak dan unduh |
| `assets/education/posters-a3` | 10 | Halaman Resources: cetak dan unduh |
| `assets/education/slides` | 8 | Halaman Resources: cetak dan unduh |
| `assets/marketing` | 1 | Halaman Resources: cetak dan unduh |
| `assets/marketing/cheatsheets` | 10 | Halaman Resources: cetak dan unduh |
| `assets/marketing/covers` | 6 | Halaman Resources: cetak dan unduh |
| `assets/marketing/spec-sheets` | 10 | Halaman Resources: cetak dan unduh |
| `assets/models/lod1/roadmap` | 15 | Halaman Resources: seksi Roadmap, berlabel belum ada di simulator |
| `assets/renders/roadmap-3d` | 15 | Halaman Resources: seksi Roadmap, berlabel belum ada di simulator |
| `assets/roadmap` | 12 | Halaman Resources: seksi Roadmap, berlabel belum ada di simulator |
| `assets/roadmap/v2-diagrams` | 12 | Halaman Resources: seksi Roadmap, berlabel belum ada di simulator |
| `assets/roadmap/v2-models` | 12 | Halaman Resources: seksi Roadmap, berlabel belum ada di simulator |
| `assets/marketing` | 1 | Halaman Resources: media kit, juga README |
| `assets/marketing/badges` | 12 | Halaman Resources: media kit, juga README |
| `assets/marketing/promo-kit` | 20 | Halaman Resources: media kit, juga README |
| `assets/marketing/releases` | 6 | Halaman Resources: media kit, juga README |
| `assets/ui/mockups` | 6 | Halaman Resources: media kit, juga README |
| `assets/diagrams/qa-validation` | 43 | Dokumen docs/*.md dan halaman Resources: arsitektur dan validasi |
| `assets/docs/architecture` | 12 | Dokumen docs/*.md dan halaman Resources: arsitektur dan validasi |
| `assets/docs/contracts-qa` | 12 | Dokumen docs/*.md dan halaman Resources: arsitektur dan validasi |
| `assets/docs/engineering` | 12 | Dokumen docs/*.md dan halaman Resources: arsitektur dan validasi |
| `assets/docs/product-ops` | 24 | Dokumen docs/*.md dan halaman Resources: arsitektur dan validasi |
