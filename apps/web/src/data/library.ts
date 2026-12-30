import type { TechnicalLibraryModule } from '../types/kinera';

export const TECHNICAL_LIBRARY_MODULES: TechnicalLibraryModule[] = [
  {
    id: 'library.module.automotive-fundamentals',
    number: 1,
    title: 'Automotive Engineering Fundamentals',
    subtitle: 'SI Unit Discipline, Coordinate Systems (ISO 8855), and Energy Conservation',
    overview: {
      scope: 'Establishes rigorous SI unit conventions, ISO 8855 vs. Three.js coordinate transforms, rotational power conservation, and primary chassis structural engineering across unibody and body-on-frame platforms.',
      learningObjectives: [
        'Apply strict SI units (m, kg, s, N, N·m, rad/s, W, J, Pa, Ω, A, V) inside every vehicle engineering calculation.',
        'Convert deterministically between ISO 8855 (+X forward, +Y left, +Z up) and Three.js rendering coordinates (+X left, +Y up, +Z forward) with det = +1.',
        'Contrast unibody monocoque torsion boxes against body-on-frame ladder rails and elastomeric subframes.',
      ],
      prerequisites: [],
    },
    fundamentals: [
      'Every mechanical, electrical, and vehicle-dynamics law inside an automotive system reduces to Newton-Euler momentum balance and conservation of energy. In mixed-unit workflows (combining km/h, mph, horsepower, lb-ft, and degrees), hidden conversion constants obscure physical scaling and cause silent dimensional mismatches.',
      'KINERA enforces strict SI quantities exclusively inside its Rust/WASM physics core: velocities in m/s, angular speeds in rad/s, angles in rad, energy in J, and power in W. Engineering display units (km/h, kW, RPM, degrees) are computed purely at the user-interface boundary.',
      'Rigid-body orientation follows ISO 8855 (+X forward along vehicle nose, +Y to driver’s left, +Z vertically upward). Right-handed yaw rate r and steering angle delta are positive counterclockwise (turning left) when viewed from above.',
    ],
    componentIds: [
      'vehicle.structure.unibody',
      'vehicle.structure.ladder-frame',
      'vehicle.structure.front-subframe',
      'vehicle.structure.rear-subframe',
      'vehicle.structure.powertrain-mounts',
    ],
    operatingPrinciples: [
      'Rotational angular velocity maps strictly from revolutions per minute via omega = 2*pi*RPM/60 [rad/s], yielding instantaneous shaft power P = T * omega [W].',
      'Cyclic axis permutation (x_iso, y_iso, z_iso) -> (y_iso, z_iso, x_iso) maps vehicle dynamics into Three.js 3D space with determinant +1, avoiding mirror inversions.',
      'Closed-section unibody structures carry bending and torsion across roof, pillars, rockers, and floorpan; boxed ladder frames isolate off-road shock loads on ICE-4WD.',
    ],
    mechanismsAndAnatomy: [
      'Unibody Monocoque Shell: Stamped AHSS/aluminum closed-section beams welded into a stiff passenger safety cell; EV underfloor battery trays bolt directly into rocker rails to boost torsional stiffness and drop CG height.',
      'Isolated Subframes & Elastic Mounts: Front and rear subframes hold tight suspension pickup tolerances while elastomeric bushings attenuate high-frequency engine/road NVH.',
    ],
    equationIds: ['eq.powertrain.angular-velocity', 'eq.powertrain.mechanical-power'],
    workedExamples: [
      {
        title: 'Consistent SI Power & Speed Conversion',
        given: 'Engine torque T = 182 N·m at N = 2,500 RPM; vehicle speed v = 72 km/h.',
        steps: [
          'Convert speed to SI: v_x = 72 / 3.6 = 20.00 m/s.',
          'Convert RPM to rad/s: omega = (2 * pi * 2,500) / 60 = 261.799 rad/s.',
          'Compute SI shaft power: P = 182 * 261.799 = 47,647.5 W (47.65 kW).',
        ],
        result: 'omega = 261.80 rad/s, P = 47,648 W, v_x = 20.00 m/s.',
        interpretation: 'Operating purely in SI ensures P = F_tractive * v_x = T * omega * eta balances with zero conversion fudge factors.',
      },
    ],
    engineeringApplications: [
      'Unibody monocoques optimize stiffness-to-mass ratio on paved platforms (ICE-FWD, ICE-RWD, ICE-AWD, EV-FWD, EV-RWD, EV-DUAL-AWD).',
      'Boxed steel ladder frames isolate extreme articulation, towing, and rocky impact loads on ICE-4WD.',
      'Elastomeric front/rear subframes decouple suspension road harshness and driveline gear whine from the passenger cabin.',
    ],
    assumptionsAndLimitations: [
      'Chassis structures are treated as rigid bodies in V1 vehicle dynamics; torsional chassis compliance and bushing elastokinematics are excluded.',
      '3D exterior silhouettes represent aerodynamic proportions rather than FEA crash-cell thickness distributions.',
    ],
    diagramId: 'diag.fundamentals.iso8855',
    relatedSimulations: [
      {
        title: 'Powertrain RPM & Torque Sweep',
        description: 'Observe real-time SI conversion between RPM, rad/s, N·m, and Watts.',
        route: '/simulator',
        configId: 'vehicle.config.ice-rwd',
        tab: 'powertrain',
      },
    ],
    glossaryTerms: [
      { term: 'Angular Velocity', symbol: '\\omega', unit: 'rad/s', definition: 'Rotational rate equal to 2*pi*RPM/60.' },
      { term: 'Mechanical Power', symbol: 'P', unit: 'W', definition: 'Rate of mechanical work equal to shaft torque T multiplied by angular velocity omega.' },
      { term: 'ISO 8855', definition: 'International vehicle dynamics coordinate standard (+X forward, +Y left, +Z up).' },
      { term: 'Unibody Monocoque', definition: 'Integral stamped-metal body shell acting as both exterior cabin and primary load-bearing chassis.' },
    ],
    linkedInsightIds: ['insight.powertrain.torque-rotational-motion', 'insight.powertrain.mechanical-power', 'insight.architecture.chassis-subframes'],
    referenceIds: ['ref.book.gillespie-2021', 'ref.standard.iso-8855'],
  },

  {
    id: 'library.module.internal-combustion-engine',
    number: 2,
    title: 'Internal Combustion Engines',
    subtitle: 'Four-Stroke Kinematics, Displacement Geometry, Gas Exchange, and Steady-State Torque Maps',
    overview: {
      scope: 'Examines KINERA’s reference 2.0 L (1,998 cc) naturally aspirated inline-four spark-ignition gasoline engine from cylinder geometry and slider-crank mechanics to steady-state WOT curves and thermal cooling/lubrication systems.',
      learningObjectives: [
        'Derive total swept displacement V_d from cylinder bore B, stroke S, and cylinder count N_cyl.',
        'Explain four-stroke 720-degree phasing, 2:1 camshaft reduction, and 1-3-4-2 inline-4 firing cadence.',
        'Evaluate throttle-modulated torque output including closed-throttle pumping friction and redline fuel cut.',
      ],
      prerequisites: ['library.module.automotive-fundamentals'],
    },
    fundamentals: [
      'A spark-ignition four-stroke internal combustion engine converts gasoline chemical enthalpy into mechanical shaft torque across two full crankshaft revolutions (720°): Intake (0–180°), Compression (180–360°), Power (360–540°), and Exhaust (540–720°).',
      'Because only 25% of the cycle produces positive combustion expansion work, multi-cylinder phasing (four cylinders firing in 1-3-4-2 order every 180°) and a high-inertia rear flywheel are essential to sustain smooth crank rotation.',
      'Even at peak brake thermal efficiency (~34%), roughly two-thirds of fuel energy exits as exhaust gas enthalpy and cylinder-wall heat rejected through the liquid cooling radiator loop.',
    ],
    componentIds: [
      'ice.engine.assembly',
      'ice.engine.block',
      'ice.engine.cylinder-head',
      'ice.engine.piston',
      'ice.engine.connecting-rod',
      'ice.engine.crankshaft',
      'ice.engine.valvetrain',
      'ice.intake.manifold',
      'ice.fuel.delivery-system',
      'ice.exhaust.manifold-system',
      'ice.cooling.radiator-loop',
      'ice.lubrication.oil-circuit',
    ],
    operatingPrinciples: [
      'Slider-crank kinematics transform axial combustion gas force P_cyl * (pi/4)*B^2 across crank throw r_c = S/2 into continuous rotary torque.',
      'Full-load WOT torque climbs with mid-range intake tuning to 205 N·m @ 4,400 RPM; peak power reaches 117.96 kW @ 6,400 RPM; redline fuel cut enforces 0 N·m above 6,800 RPM.',
      'Throttle butterfly opening u_th blends linearly between WOT torque and parasitic pumping/rubbing drag T_fric(RPM) = 15 + 0.0025*RPM.',
    ],
    mechanismsAndAnatomy: [
      'Reciprocating Core: Four 86 mm forged aluminum pistons with compression/oil rings drive forged I-beam connecting rods onto a flat-plane 43 mm throw crankshaft riding in hydrodynamic oil films.',
      'DOHC 16-Valve Top End: Twin overhead camshafts spin at 0.5x crank speed inside the aluminum head, actuating intake and exhaust poppet valves over pent-roof 10.5:1 compression chambers.',
      'Supporting Thermal/Fluid Loops: Ethylene-glycol coolant rejects ~30–35% waste heat at the front radiator while a gerotor oil pump maintains bearing lubrication.',
    ],
    equationIds: ['eq.powertrain.ice-displacement', 'eq.powertrain.ice-torque-output', 'eq.powertrain.mechanical-power'],
    workedExamples: [
      {
        title: 'Engine Swept Volume & Part-Throttle Power Calculation',
        given: 'Square I4 geometry B = 0.086 m, S = 0.086 m, N_cyl = 4; operating at 4,400 RPM with u_th = 0.75 (T_WOT = 205 N·m).',
        steps: [
          'Displacement: V_d = (pi/4) * 0.086^2 * 0.086 * 4 = 0.0019982 m^3 (1,998.2 cc).',
          'Friction drag at 4,400 RPM: T_fric = 15 + 0.0025 * 4,400 = 26.0 N·m.',
          'Net engine torque: T_eng = 0.75 * 205 - (1 - 0.75) * 26.0 = 153.75 - 6.50 = 147.25 N·m.',
          'Shaft power: P = 147.25 * (2*pi*4400/60) = 67,848 W (67.85 kW).',
        ],
        result: 'V_d = 1.998 L, T_eng = 147.25 N·m, P = 67.85 kW.',
        interpretation: 'Part-throttle closing reduces manifold pressure and adds pumping drag, lowering net output below 75% of peak WOT torque.',
      },
    ],
    engineeringApplications: [
      'Square 86 x 86 mm bore/stroke balances mid-range urban drivability with safe mean piston speed (~19.5 m/s) at 6,800 RPM.',
      'Downsizing with turbocharging raises effective intake air density to match larger-displacement torque curves while lowering cruising pumping losses.',
    ],
    assumptionsAndLimitations: [
      'Uses steady-state WOT lookup table at sea-level standard atmosphere (101.325 kPa, 298 K) rather than 1D unsteady gas-dynamic CFD or in-cylinder P(theta) knock combustion.',
      'Cold-start oil viscosity and transient manifold-filling lag are excluded.',
    ],
    diagramId: 'diag.ice.four-stroke',
    relatedSimulations: [
      {
        title: '4-Stroke Cutaway & ICE Torque Curve',
        description: 'Inspect animated cutaway pistons/valvetrain and run WOT RPM sweeps.',
        route: '/journey',
        configId: 'vehicle.config.ice-rwd',
      },
    ],
    glossaryTerms: [
      { term: 'Swept Displacement', symbol: 'V_d', unit: 'm^3', definition: 'Total volume displaced by all pistons moving from BDC to TDC.' },
      { term: 'Compression Ratio', symbol: 'r_c', unit: '-', definition: 'Ratio of maximum cylinder volume at BDC to clearance volume at TDC (10.5:1 reference).' },
      { term: 'WOT', definition: 'Wide-Open Throttle (u_th = 1.0 full-load operating condition).' },
      { term: 'Volumetric Efficiency', symbol: '\\eta_v', unit: '-', definition: 'Ratio of actual trapped air mass per intake stroke to ideal swept-volume air mass.' },
    ],
    linkedInsightIds: ['insight.powertrain.engine-displacement', 'insight.powertrain.compression-ratio', 'insight.powertrain.four-stroke-cycle', 'insight.powertrain.torque-power-curves'],
    referenceIds: ['ref.book.heywood-2018'],
  },

  {
    id: 'library.module.transmission-systems',
    number: 3,
    title: 'Transmission and Gear Systems',
    subtitle: 'Clutches, 6-Speed Manual Gearboxes, Integrated Transaxles, Single-Speed EV Reducers & Transfer Cases',
    overview: {
      scope: 'Details why ICE vehicles require stepped multi-ratio transmissions and friction clutches while electric motors succeed with single-speed helical gearsets, alongside conceptual automatic transmission torque converters and 4WD low-range transfer cases.',
      learningObjectives: [
        'Calculate multiplied shaft torque and scaled wheel RPM across gear ratios G_k, transfer-case 4L (2.48:1), and final drive F.',
        'Distinguish transverse helical transaxles from longitudinal manual gearboxes and fixed EV e-axle reducers.',
        'Understand conceptual automatic planetary transmissions vs. synchronized manual gearboxes.',
      ],
      prerequisites: ['library.module.internal-combustion-engine'],
    },
    fundamentals: [
      'An internal combustion engine produces useful torque only across ~800–6,800 RPM (~8.5:1 speed span) and stalls below idle, requiring a friction clutch for launch slip and a 6-speed gearbox to cover 0–220+ km/h.',
      'In contrast, an electric traction motor develops peak torque from 0 RPM and spins cleanly past 14,000 RPM via field weakening—enabling one fixed 8.65:1 two-stage helical reducer to deliver brisk launch thrust and ~192 km/h cruising.',
      'Any gear stage with ratio G multiplies torque by G*eta and divides angular speed by |G|, leaving ideal mechanical power invariant minus mesh and churning losses.',
    ],
    componentIds: [
      'ice.clutch.flywheel',
      'ice.clutch.disc-pressure-plate',
      'ice.transmission.manual.gear-set',
      'ice.transmission.transaxle',
      'ice.transmission.automatic-conceptual',
      'ev.transmission.reduction-gearbox-front',
      'ev.transmission.reduction-gearbox-rear',
    ],
    operatingPrinciples: [
      'Manual 6-speed ratios [3.62, 2.04, 1.38, 1.03, 0.82, 0.69] span steep launch multiplication in 1st to quiet overdrive (<1.0) in 5th/6th, with Reverse (-3.45) and Neutral (0) decoupling.',
      'ICE-FWD transaxles pair parallel gear shafts with a 3.94:1 helical final drive (~96% efficiency), avoiding 90° hypoid bevel losses.',
      'ICE-4WD adds a planetary 2.48:1 low-range multiplier in 4L mode for 36.81:1 total 1st-gear reduction.',
    ],
    mechanismsAndAnatomy: [
      'Friction Clutch & Flywheel: Diaphragm-spring cover clamps a splined organic friction disc against the crankshaft flywheel; releasing the pedal interrupts torque for synchronizer shifts.',
      'Synchromesh Gearset vs. Conceptual Automatic: Manual gearboxes use brass friction cones and sliding sleeves; automatic transmissions use a fluid torque converter (~1.8–2.4x stall multiplication) and wet-clutch planetary gearsets.',
    ],
    equationIds: ['eq.powertrain.gearbox-torque', 'eq.powertrain.wheel-rpm', 'eq.powertrain.tractive-force'],
    workedExamples: [
      {
        title: 'ICE 1st-Gear vs. EV Single-Speed Axle Launch Torque',
        given: 'ICE peak torque 205 N·m in 1st gear (G1 = 3.62, eta_g = 0.95) with F = 3.94 (eta_down = 0.95); EV peak torque 310 N·m with G_red = 8.65 (eta_mech = 0.955).',
        steps: [
          'ICE axle torque: T_ice,axle = 205 * 3.62 * 0.95 * 3.94 * 0.95 = 2,638 N·m (only available near 4,400 RPM once clutch locks).',
          'EV axle torque: T_ev,axle = 310 * 8.65 * 0.955 = 2,561 N·m (available instantaneously at 0 RPM!).',
        ],
        result: 'ICE 1st peak = 2,638 N·m @ 4,400 RPM; EV launch = 2,561 N·m from 0 RPM.',
        interpretation: 'Despite having only one fixed ratio, the EV matches 1st-gear ICE launch torque right from standstill with zero clutch slip or shift pauses.',
      },
    ],
    engineeringApplications: [
      'Transverse transaxles maximize front-drive packaging efficiency and eliminate longitudinal tunnel intrusion.',
      'EV single-speed reducers cut drivetrain mass, part count, and maintenance while improving energy recovery during deceleration.',
    ],
    assumptionsAndLimitations: [
      'Automatic transmission (`ice.transmission.automatic-conceptual`) is provided as an educational anatomy reference; V1 solver executes discrete manual gear ratios.',
      'Gear efficiencies remain constant per gear independent of lubricant temperature.',
    ],
    diagramId: 'diag.transmission.cascade',
    relatedSimulations: [
      {
        title: 'Gear-by-Gear Tractive Force Comparison',
        description: 'Sweep gears 1–6 and compare against single-speed EV reduction.',
        route: '/simulator',
        configId: 'vehicle.config.ice-fwd',
        tab: 'powertrain',
      },
    ],
    glossaryTerms: [
      { term: 'Overdrive', definition: 'Gear ratio < 1.0 where transmission output shaft spins faster than input shaft.' },
      { term: 'Transaxle', definition: 'Combined transmission and differential housing used in transverse FWD layouts.' },
      { term: 'Synchromesh', definition: 'Frictional cone ring matching shaft and gear speeds prior to dog-collar engagement.' },
      { term: 'Torque Converter', definition: 'Hydrodynamic fluid coupling in automatic transmissions multiplying stall torque at launch.' },
    ],
    linkedInsightIds: ['insight.powertrain.gear-ratios', 'insight.powertrain.manual-transmission', 'insight.architecture.transaxle'],
    referenceIds: ['ref.book.gillespie-2021', 'ref.book.ehsani-2018'],
  },

  {
    id: 'library.module.drivetrain-differential',
    number: 4,
    title: 'Drivetrain and Differential Systems',
    subtitle: 'Open, Limited-Slip, Locked, Center Differentials, Transfer Cases & Single-Pass Efficiency Accounting',
    overview: {
      scope: 'Rigorous treatment of bevel differential kinematics, split-friction torque transfer mechanics (Open vs. LSD vs. Locked), longitudinal propeller shafts/U-joints/CV joints, and strict non-double-counted drivetrain efficiency.',
      learningObjectives: [
        'Prove mathematically why an open differential always delivers equal left/right torque capped by the lowest-traction tire.',
        'Compare Open, Simplified LSD (TBR + preload), Locked spool, Center Diff, and EV Electronic Allocation.',
        'Compute stage-by-stage drivetrain efficiency across FWD, RWD, AWD, 4WD, and EV topologies without double-counting.',
      ],
      prerequisites: ['library.module.transmission-systems'],
    },
    fundamentals: [
      'During any turn, the outside wheel travels a larger arc than the inside wheel, requiring omega_outer > omega_inner. A differential allows independent left/right wheel speeds while sharing input drive torque.',
      'Because symmetrical bevel spider gears act as a free-pivoting balance beam, an Open differential enforces T_L = T_R at all times. On a split-mu road (one tire on ice, one on dry asphalt), the icy tire limits total axle torque to 2 * T_cap,low.',
      'Stage mechanical losses (U-joints, center differentials, hypoid vs. helical final drives, CV joints) must be multiplied once per active hardware stage so power conservation P_in = P_out + P_loss holds rigorously.',
    ],
    componentIds: [
      'drivetrain.fwd.front-differential',
      'drivetrain.rwd.rear-differential',
      'drivetrain.awd.center-differential',
      'drivetrain.awd.front-differential',
      'drivetrain.awd.rear-differential',
      'drivetrain.4wd.transfer-case',
      'drivetrain.common.universal-joint',
      'drivetrain.common.driveshaft-main',
      'drivetrain.common.cv-joint',
    ],
    operatingPrinciples: [
      'Open Diff: T_L = T_R = min(0.5*T_axle, T_cap,L, T_cap,R) — zero cornering scrub, vulnerable on split-mu ice.',
      'Simplified LSD: T_high <= min(TBR * T_low + T_preload, T_axle - T_low, T_cap,high) with TBR = 2.5, preload = 40 N·m.',
      'Locked Spool: omega_L = omega_R; each wheel pulls independently up to T_cap,i = mu_i * F_z,i * r_eff, inducing tire scrub in tight paved turns.',
    ],
    mechanismsAndAnatomy: [
      'Hypoid vs. Helical Final Drives: Longitudinal RWD/AWD/4WD rear axles use offset 90° hypoid bevel gears (~95.5% efficiency), whereas transverse FWD transaxles and EV e-axles use parallel helical final gears (~96–96.5%).',
      'U-Joints vs. Rzeppa CV Joints: Cardan U-joints handle small longitudinal propshaft pitch angles; 6-ball Rzeppa CV joints maintain strict constant velocity across steep front steering lock.',
    ],
    equationIds: ['eq.powertrain.open-diff', 'eq.powertrain.lsd-diff', 'eq.powertrain.locked-diff', 'eq.powertrain.gearbox-torque'],
    workedExamples: [
      {
        title: 'Split-μ Launch: Open vs. LSD vs. Locked Axle',
        given: 'Rear axle input torque T_axle = 1,600 N·m; FL/RL on ice (T_cap,L = 250 N·m), FR/RR on dry asphalt (T_cap,R = 1,800 N·m).',
        steps: [
          'Open Diff: T_L = T_R = min(800, 250, 1800) = 250 N·m -> Total = 500 N·m (1,100 N·m wasted!).',
          'LSD (TBR = 2.5, preload = 40 N·m): T_L = 250 N·m; T_R = min(2.5*250 + 40, 1600 - 250, 1800) = 665 N·m -> Total = 915 N·m.',
          'Locked Spool: T_L = 250 N·m; T_R = min(1600 - 250, 1800) = 1,350 N·m -> Total = 1,600 N·m.',
        ],
        result: 'Total usable axle torque: Open = 500 N·m | LSD = 915 N·m | Locked = 1,600 N·m.',
        interpretation: 'Locking the axle triples tractive thrust on split-mu ice/asphalt, explaining why 4WD trucks include rear lockers.',
      },
    ],
    engineeringApplications: [
      'Center differentials enable full-time AWD on paved highways without driveline wind-up.',
      'Part-time 4WD transfer cases disable front shafts in 2H to save fuel and lock front/rear shafts in 4H/4L for off-road climbs.',
    ],
    assumptionsAndLimitations: [
      'LSD uses a static torque-bias inequality rather than dynamic clutch-pack heat or speed-sensitive viscous coupling.',
      'Locked-diff cornering scrub drag is explained qualitatively rather than modeled as an additional yaw resisting moment.',
    ],
    diagramId: 'diag.diff.modes',
    relatedSimulations: [
      {
        title: 'Split-μ Ice/Asphalt Differential Lab',
        description: 'Set Left mu=0.15 and Right mu=0.90 and toggle Open vs LSD vs Locked.',
        route: '/simulator',
        configId: 'vehicle.config.ice-rwd',
        tab: 'powertrain',
      },
    ],
    glossaryTerms: [
      { term: 'Torque Bias Ratio', symbol: '\\mathrm{TBR}', unit: '-', definition: 'Maximum torque multiplier an LSD can sustain on the gripping wheel relative to the slipping wheel.' },
      { term: 'Hypoid Gearset', definition: '90-degree offset spiral bevel final-drive gearset used in longitudinal RWD/AWD/4WD axles.' },
      { term: 'Driveline Wind-Up', definition: 'Torsional stress built up when locked 4WD axles turn on high-friction pavement.' },
    ],
    linkedInsightIds: ['insight.powertrain.differential-operation', 'insight.powertrain.drivetrain-efficiency'],
    referenceIds: ['ref.book.milliken-1995', 'ref.book.gillespie-2021'],
  },

  {
    id: 'library.module.vehicle-architecture',
    number: 5,
    title: 'Vehicle Architecture and Layout',
    subtitle: 'Comparative Engineering of All Seven Canonical ICE and EV Platforms',
    overview: {
      scope: 'Synthesizes packaging, static CG weight distribution, drivetrain efficiency, traction limits, and dynamic handling trade-offs across ICE-FWD, ICE-RWD, ICE-AWD, ICE-4WD, EV-FWD, EV-RWD, and EV-DUAL-AWD.',
      learningObjectives: [
        'Trace the complete mechanical/electrical topology paths across all 7 KINERA configurations.',
        'Use Matched Baseline Lock comparisons to isolate layout physics from mass and aerodynamic differences.',
        'Evaluate why no single architecture dominates all driving regimes.',
      ],
      prerequisites: ['library.module.drivetrain-differential'],
    },
    fundamentals: [
      'Vehicle architecture governs how mass sits between the front and rear axles (a vs. b), how high the CG sits above ground (h), how efficiently torque reaches the pavement, and whether steering and propulsion share the same front tires.',
      'FWD layouts achieve top ICE mechanical efficiency (~91.7%) and cabin packaging, but lose front normal load under hard launch. RWD preserves front steering purity and gains rear launch normal load (+Delta Fz), while AWD/4WD/EV-DUAL spread thrust across all four contact patches.',
      'EV platforms decouple drivetrain layout from mechanical driveshafts—routing 400 V DC cables cleanly to front, rear, or dual e-axles while keeping CG height low (h = 0.48 m).',
    ],
    componentIds: [
      'vehicle.axle.front',
      'vehicle.axle.rear',
      'ice.transmission.transaxle',
      'drivetrain.common.driveshaft-main',
      'drivetrain.awd.center-differential',
      'drivetrain.4wd.transfer-case',
      'ev.hv.pdu-cabling',
    ],
    operatingPrinciples: [
      'Every KINERA configuration runs through one unified topology-driven Rust/WASM physics engine and one shared 3D CAD assembly.',
      'Matched Baseline Lock sets identical mass, aero C_d*A, rolling resistance, tire radius, and surface mu across selected vehicles so only topology and prime mover traits differ.',
    ],
    mechanismsAndAnatomy: [
      'Transverse vs. Longitudinal ICE: Transverse front packaging merges gearbox and front diff inside the engine bay; longitudinal layouts route power rearward down a floor tunnel.',
      'Skateboard EV Architecture: Flat underfloor battery pack bridges front/rear subframes, eliminating transmission tunnels and lowering polar yaw inertia.',
    ],
    equationIds: ['eq.powertrain.tractive-force', 'eq.dynamics.weight-transfer-longitudinal', 'eq.dynamics.understeer-gradient'],
    workedExamples: [
      {
        title: 'Launch Normal Load Shift: ICE-FWD vs. ICE-RWD (equal mass, m = 1,400 kg)',
        given: 'L = 2.70 m, h = 0.54 m, acceleration a_x = 3.5 m/s^2; FWD static split 60/40 (a=1.08, b=1.62) vs RWD 48/52 (a=1.296, b=1.404).',
        steps: [
          'Weight transfer magnitude: Delta Fz = (1400 * 3.5 * 0.54) / 2.70 = 980 N.',
          'ICE-FWD dynamic driven front load: (0.60 * 1400 * 9.81) - 980 = 8,240 - 980 = 7,260 N.',
          'ICE-RWD dynamic driven rear load: (0.52 * 1400 * 9.81) + 980 = 7,142 + 980 = 8,122 N.',
        ],
        result: 'Driven axle load during launch: ICE-FWD = 7,260 N vs. ICE-RWD = 8,122 N.',
        interpretation: 'Even though FWD carries more static front weight at rest, RWD gains higher driven-axle normal load once accelerating forward.',
      },
    ],
    engineeringApplications: [
      'Matched-baseline experiments prove whether an acceleration gain comes from 4-wheel traction, power-to-weight ratio, or weight transfer.',
      'Choosing between EV-RWD and EV-DUAL-AWD trades +160 kg extra hardware and slightly higher cruise Wh/km for all-weather launch grip and dual-axle regeneration.',
    ],
    assumptionsAndLimitations: [
      'Matched Baseline Lock equalizes chassis/tire specifications, while natural prime mover power (118 kW ICE vs 150/240 kW EV) stays distinct and is flagged in the Parameter Baseline Audit.',
    ],
    diagramId: 'diag.arch.topologies',
    relatedSimulations: [
      {
        title: '7-Configuration Controlled Comparison',
        description: 'Run side-by-side matched-baseline acceleration and efficiency benchmarks.',
        route: '/simulator',
        configId: 'vehicle.config.ice-awd',
        tab: 'comparison',
      },
    ],
    glossaryTerms: [
      { term: 'Matched Baseline', definition: 'Controlled comparison locking mass, tires, aero, and road mu across configurations.' },
      { term: 'Drivetrain Topology', definition: 'Directed power-flow graph from prime mover(s) to driven wheel hubs.' },
      { term: 'Parameter Baseline Audit', definition: 'Automated table flagging which vehicle specs are matched vs. natively different.' },
    ],
    linkedInsightIds: ['insight.architecture.fwd', 'insight.architecture.rwd', 'insight.architecture.awd', 'insight.architecture.4wd'],
    referenceIds: ['ref.book.gillespie-2021', 'ref.book.wong-2022'],
  },

  {
    id: 'library.module.ev-powertrain',
    number: 6,
    title: 'Electric Vehicle Powertrain',
    subtitle: 'Battery Packs, Thevenin Voltage Sag, BMS Guardrails, Energy Accounting (Wh/km) & Dual-Motor Allocation',
    overview: {
      scope: 'Covers electrochemical traction battery packs in SI Joules, equivalent Thevenin internal resistance voltage sag, BMS discharge/SOC limits, dual-axle HV DC distribution, and electric energy consumption.',
      learningObjectives: [
        'Convert between kWh and SI Joules (1 kWh = 3.6 MJ) and solve terminal voltage V_term = V_oc - I_batt*R_int.',
        'Analyze BMS discharge ceilings (165 kW single / 240 kW dual), 2% low-SOC cutoff, and >95% regen tapering.',
        'Evaluate software front/rear torque allocation in EV-DUAL-AWD without mechanical shafts.',
      ],
      prerequisites: ['library.module.vehicle-architecture'],
    },
    fundamentals: [
      'EV powertrains store energy electrochemically inside underfloor lithium-ion packs (64.0 kWh = 230.4 MJ single-motor; 77.4 kWh = 278.64 MJ dual-motor at 400 V nominal), replacing fuel tanks, exhausts, clutches, and multi-speed gearboxes.',
      'Drawing power P_bus from a pack with open-circuit voltage V_oc(SOC) and series internal resistance R_int induces voltage sag I_batt*R_int and internal Joule heat I_batt^2*R_int.',
      'Because battery energy depletion integrates V_oc * I_batt over time, both useful terminal work and internal battery heating are properly charged against remaining SOC.',
    ],
    componentIds: [
      'ev.battery.pack',
      'ev.battery.enclosure',
      'ev.battery.cell-module',
      'ev.bms.controller',
      'ev.hv.pdu-cabling',
      'ev.thermal.battery-motor-loop',
    ],
    operatingPrinciples: [
      'Quadratic current solution: I_batt = (V_oc - sqrt(V_oc^2 - 4*R_int*P_bus)) / (2*R_int) guarantees exact terminal power balance.',
      'BMS enforces 165 kW (single) or 240 kW (dual) discharge caps, 2% minimum SOC cutoff, and smooth regenerative current tapering above 95% SOC.',
      'In EV-DUAL-AWD, front/rear torque split s_F in [0, 1] reallocates propulsion and regen purely through inverter software commands.',
    ],
    mechanismsAndAnatomy: [
      'Structural Battery Enclosure: Extruded aluminum crush tray houses series-parallel cell modules and liquid cold plate, lowering vehicle CG height h to 0.48 m.',
      'HV PDU & Liquid Thermal Loop: Pre-charge contactors protect DC-link capacitors on startup while glycol coolant stabilizes cell, inverter, and stator temperatures.',
    ],
    equationIds: ['eq.ev.electrical-power', 'eq.ev.energy-consumption'],
    workedExamples: [
      {
        title: 'Battery Terminal Voltage Sag & Current Calculation',
        given: 'EV-RWD battery with V_oc = 400 V, R_int = 0.065 Ohm supplying P_bus = 150,000 W.',
        steps: [
          'Evaluate discriminant: V_oc^2 - 4*R_int*P_bus = 160,000 - 4*0.065*150,000 = 160,000 - 39,000 = 121,000 V^2.',
          'Take square root: sqrt(121,000) = 347.85 V.',
          'Battery current: I_batt = (400 - 347.85) / (2 * 0.065) = 52.15 / 0.13 = 401.15 A.',
          'Terminal voltage: V_term = 400 - 401.15 * 0.065 = 373.93 V (Joule heat = I^2*R_int = 10.46 kW).',
        ],
        result: 'I_batt = 401.2 A, V_term = 373.9 V, internal Joule loss = 10.46 kW.',
        interpretation: 'Accounting for R_int reveals why doubling pack voltage to 800 V halves current and cuts resistive heat loss by 4x.',
      },
    ],
    engineeringApplications: [
      'EV-DUAL-AWD optimizes dry launch with rear-biased torque (~40/60) and slippery climbs with balanced 50/50 split.',
      'Underfloor packaging lowers rollover risk and improves handling agility despite higher battery mass.',
    ],
    assumptionsAndLimitations: [
      'Single-resistor Thevenin pack model excludes multi-RC transient polarization, cell imbalance, and cold-weather R_int spikes.',
      'Auxiliary 12 V / HVAC cabin heating loads are excluded from Wh/km cruise calculations.',
    ],
    diagramId: 'diag.ev.battery-bus',
    relatedSimulations: [
      {
        title: 'EV Single vs. Dual-Motor Comparison',
        description: 'Compare launch grip, Wh/km efficiency, and dual-axle regen.',
        route: '/simulator',
        configId: 'vehicle.config.ev-dual-awd',
        tab: 'comparison',
      },
    ],
    glossaryTerms: [
      { term: 'State of Charge', symbol: '\\mathrm{SOC}', unit: '[0, 1]', definition: 'Fraction of remaining usable electrochemical battery energy.' },
      { term: 'BMS', definition: 'Battery Management System supervising voltage, current, SOC, thermal margins, and power caps.' },
      { term: 'Open-Circuit Voltage', symbol: 'V_{\\mathrm{oc}}', unit: 'V', definition: 'Equilibrium pack voltage at zero load current.' },
      { term: 'Joule Heating', symbol: 'I^2 R_{\\mathrm{int}}', unit: 'W', definition: 'Internal resistive thermal loss inside battery cells and busbars.' },
    ],
    linkedInsightIds: ['insight.ev.battery-architecture', 'insight.ev.bms', 'insight.ev.reduction-gearbox', 'insight.ev.energy-efficiency'],
    referenceIds: ['ref.book.ehsani-2018'],
  },

  {
    id: 'library.module.ev-motors-electronics',
    number: 7,
    title: 'Electric Motors and Power Electronics',
    subtitle: 'Bidirectional Traction Inverters, PMSM Field-Weakening Envelopes & AC Induction Variants',
    overview: {
      scope: 'Details bidirectional DC-to-3-phase-AC power electronics, Interior Permanent Magnet Synchronous Motor (PMSM) torque-speed curves, 2D efficiency maps, and zero-coast-drag AC induction motor trade-offs.',
      learningObjectives: [
        'Compute base speed omega_base = P_peak / T_peak and motor torque across constant-torque and field-weakening zones.',
        'Chain inverter efficiency (96%) and motor efficiency (78%–96%) cleanly in both propulsion and regeneration.',
        'Explain why AC induction motors eliminate unpowered permanent-magnet back-EMF drag.',
      ],
      prerequisites: ['library.module.ev-powertrain'],
    },
    fundamentals: [
      'A traction inverter acts as the electronic throttle of an EV, using six SiC/IGBT half-bridge switches under Field-Oriented Control (FOC) to synthesize variable-frequency 3-phase AC currents from the 400 V DC bus.',
      'Below base speed omega_base = P_peak / T_peak, stator current limits hold torque flat at T_peak (310 N·m on KINERA’s 150 kW rear PMSM). Above omega_base, stator back-EMF approaches the bus voltage limit, requiring negative d-axis field-weakening current so torque tapers as P_peak / omega up to 14,000 RPM.',
      'Reversing q-axis torque current turns the inverter into an active synchronous rectifier, feeding regenerative braking energy backward into the HV DC bus.',
    ],
    componentIds: [
      'ev.inverter.front',
      'ev.inverter.rear',
      'ev.motor.front',
      'ev.motor.rear',
      'ev.motor.pmsm',
      'ev.motor.induction',
    ],
    operatingPrinciples: [
      'Motor envelope: T_max(omega) = min(T_peak, P_peak / |omega|), spanning 0 to 14,000 RPM cleanly without stepped shifting.',
      'Motor conversion efficiency eta_motor(omega, T) peaks at 95–96% in mid-speed cruise and tapers toward 78–80% at very low load.',
      'Total electrical-to-mechanical efficiency chains eta_inv * eta_motor * eta_gearbox cleanly with no double-counting.',
    ],
    mechanismsAndAnatomy: [
      '3-Phase Inverter Stage: DC-link film capacitor suppresses switching ripple while liquid-cooled IGBT/SiC modules modulate phases U, V, W at 8–20 kHz.',
      'PMSM vs. ACIM Rotors: PMSMs embed sintered NdFeB magnets for zero rotor I^2*R slip loss; Induction rotors use shorted aluminum/copper cage bars that lose all magnetic flux when unpowered.',
    ],
    equationIds: ['eq.ev.motor-envelope', 'eq.ev.motor-efficiency', 'eq.ev.electrical-power'],
    workedExamples: [
      {
        title: 'PMSM Base Speed & Highway Field-Weakening Torque',
        given: 'Rear 150 kW / 310 N·m PMSM spinning at 9,000 RPM (942.48 rad/s) with eta_motor = 0.92 and eta_inv = 0.96.',
        steps: [
          'Find base speed: omega_base = 150,000 / 310 = 483.87 rad/s (4,621 RPM).',
          'At 9,000 RPM (> 4,621 RPM), field-weakening cap: T_max = 150,000 / 942.48 = 159.15 N·m.',
          'Shaft power at full demand: P_mech = 159.15 * 942.48 = 150,000 W.',
          'DC bus electrical draw: P_dc = 150,000 / (0.92 * 0.96) = 169,837 W (within dual-motor 240 kW BMS cap, capped at 165 kW on single-motor BMS!).',
        ],
        result: 'omega_base = 4,621 RPM; T_max(9000 RPM) = 159.2 N·m; P_dc = 169.8 kW.',
        interpretation: 'Notice how single-motor BMS (165 kW) slightly trims extreme high-RPM peak draw once motor+inverter losses are accounted for.',
      },
    ],
    engineeringApplications: [
      'Pairing a rear PMSM with a front induction motor (or mechanical disconnect) maximizes both acceleration and highway cruise Wh/km.',
      'SiC MOSFET inverters boost urban efficiency by cutting switching losses at partial load.',
    ],
    assumptionsAndLimitations: [
      'Uses analytical torque-speed envelope and smooth 2D empirical efficiency map rather than electromagnetic finite-element analysis (FEA).',
      'Continuous thermal stator derating during sustained track laps is omitted in V1.',
    ],
    diagramId: 'diag.ev.motor-envelope',
    relatedSimulations: [
      {
        title: 'EV Motor Envelope & Efficiency Explorer',
        description: 'Sweep motor RPM from 0 to 14,000 RPM and observe field weakening.',
        route: '/simulator',
        configId: 'vehicle.config.ev-rwd',
        tab: 'powertrain',
      },
    ],
    glossaryTerms: [
      { term: 'Field Weakening', definition: 'Negative d-axis stator current reducing net air-gap flux to permit rotation above base speed.' },
      { term: 'Base Speed', symbol: '\\omega_{\\mathrm{base}}', unit: 'rad/s', definition: 'Speed P_peak / T_peak where motor transitions from constant torque to constant power.' },
      { term: 'PMSM', definition: 'Permanent Magnet Synchronous Motor with embedded rotor magnets.' },
      { term: 'FOC', definition: 'Field-Oriented Control decoupling stator flux and torque current components.' },
    ],
    linkedInsightIds: ['insight.ev.inverter', 'insight.ev.pmsm', 'insight.ev.induction-motor'],
    referenceIds: ['ref.book.ehsani-2018'],
  },

  {
    id: 'library.module.vehicle-dynamics',
    number: 8,
    title: 'Vehicle Dynamics Fundamentals',
    subtitle: 'Longitudinal Road Loads, Quasi-Static Weight Transfer, 2-DOF Linear Bicycle Model & RK4 Integration',
    overview: {
      scope: 'Presents KINERA’s core V1 longitudinal and lateral vehicle dynamics ODEs, Classical 4th-order Runge-Kutta (RK4) integration, quasi-static normal load redistribution, and explicit linear bicycle validity warnings.',
      learningObjectives: [
        'Formulate longitudinal force balance including quadratic aero drag (v^2), rolling resistance, and slope gravity.',
        'Solve 2-DOF bicycle lateral velocity v_y and yaw rate r ODEs under ISO 8855 coordinates.',
        'Classify steady-state handling via understeer gradient K_us and verify linear small-angle validity.',
      ],
      prerequisites: ['library.module.automotive-fundamentals'],
    },
    fundamentals: [
      'Longitudinal motion balances wheel tractive thrust F_tractive against aerodynamic drag (0.5*rho*C_d*A*v_x*|v_x|), rolling resistance (C_rr*m*g*cos(theta)), and grade force (m*g*sin(theta)). Because drag grows with v^2, required cruise power grows with v^3.',
      'Lateral handling collapses left/right tires onto a centerline bicycle with two states: lateral velocity v_y and yaw rate r. Front steer delta generates slip angles alpha_f, alpha_r and linear cornering forces F_y = C_alpha * alpha.',
      'Acceleration, braking, and cornering act through CG height h above ground, transferring normal loads Delta Fz_long = m*a_x*h/L and Delta Fz_lat = m*a_y*h/t while conserving total vertical force m*g*cos(theta).',
    ],
    componentIds: [
      'vehicle.dynamics.longitudinal',
      'vehicle.dynamics.lateral',
      'vehicle.dynamics.weight-transfer',
      'vehicle.steering.column-wheel',
      'vehicle.steering.rack-pinion',
      'vehicle.steering.tie-rod',
      'vehicle.suspension.front-control-arm',
      'vehicle.suspension.rear-control-arm',
      'vehicle.suspension.coil-spring',
      'vehicle.suspension.damper',
      'vehicle.suspension.anti-roll-bar',
    ],
    operatingPrinciples: [
      'Classical 4th-order Runge-Kutta (RK4) advances state derivatives cleanly at dt = 0.01 s with low-speed Ackermann transition below v_x = 1.0 m/s.',
      'Understeer gradient K_us = (m*b)/(L*C_af) - (m*a)/(L*C_ar): positive K_us stabilizes high-speed turns; negative K_us creates critical speed v_crit = sqrt(-L/K_us).',
      'Linear validity monitors check |alpha| <= 6 deg and |a_y| <= 0.4 g continuously and warn the user if exceeded.',
    ],
    mechanismsAndAnatomy: [
      'Steering Linkage: Column handwheel -> 15:1 rack-and-pinion -> articulated tie rods steer front knuckles by road-wheel angle delta.',
      'Suspension Hardpoints: Control arms constrain wheel paths while helical springs and hydraulic dampers maintain tire contact-patch normal load F_z.',
    ],
    equationIds: [
      'eq.dynamics.longitudinal-net-force',
      'eq.dynamics.longitudinal-accel',
      'eq.dynamics.aero-drag',
      'eq.dynamics.rolling-resistance',
      'eq.dynamics.grade-resistance',
      'eq.dynamics.bicycle-lateral',
      'eq.dynamics.bicycle-yaw',
      'eq.dynamics.tire-linear-lateral',
      'eq.dynamics.understeer-gradient',
      'eq.dynamics.weight-transfer-longitudinal',
      'eq.dynamics.weight-transfer-lateral',
    ],
    workedExamples: [
      {
        title: 'Understeer Gradient & Steady-State Cornering Check',
        given: 'ICE-RWD: m = 1,420 kg, L = 2.70 m, a = 1.296 m, b = 1.404 m, C_af = 65,000 N/rad, C_ar = 70,000 N/rad, v_x = 22 m/s, delta = 0.025 rad.',
        steps: [
          'K_us = (1420*1.404)/(2.70*65000) - (1420*1.296)/(2.70*70000) = 0.011359 - 0.009737 = +0.001622 rad/(m/s^2).',
          'Steady-state yaw rate: r_ss = (22 * 0.025) / (2.70 + 0.001622 * 22^2) = 0.55 / 3.485 = 0.1578 rad/s (9.04 deg/s).',
          'Lateral acceleration: a_y = v_x * r_ss = 22 * 0.1578 = 3.47 m/s^2 (0.354 g <= 0.4 g linear limit!).',
        ],
        result: 'K_us = +1.62 mrad/(m/s^2) (mild understeer), r_ss = 9.04 deg/s, a_y = 0.354 g.',
        interpretation: 'Because K_us > 0 and |a_y| < 0.4 g, the maneuver stays cleanly inside the stable linear bicycle regime.',
      },
    ],
    engineeringApplications: [
      'Shifting CG forward or stiffening rear tires relative to front tires tunes steady-state stability margin.',
      'Lowering CG height h reduces lateral load transfer and raises Static Stability Factor t/(2h).',
    ],
    assumptionsAndLimitations: [
      '2-DOF planar bicycle model ignores suspension roll/pitch kinematics (K&C), bump steer, and nonlinear tire cornering saturation.',
      'Lateral weight transfer assumes a 50/50 front-rear roll stiffness split.',
    ],
    diagramId: 'diag.dynamics.bicycle',
    relatedSimulations: [
      {
        title: 'Longitudinal & 2-DOF Bicycle Simulator',
        description: 'Run step-steer trajectories and grade-climb sweeps.',
        route: '/simulator',
        configId: 'vehicle.config.ice-rwd',
        tab: 'dynamics',
        subTab: 'lateral',
      },
    ],
    glossaryTerms: [
      { term: 'Understeer Gradient', symbol: 'K_{\\mathrm{us}}', unit: 'rad/(m/s^2)', definition: 'Steady-state steering sensitivity classifying understeer (>0), neutral (=0), or oversteer (<0).' },
      { term: 'Slip Angle', symbol: '\\alpha', unit: 'rad', definition: 'Angle between tire heading direction and wheel hub velocity vector.' },
      { term: 'Cornering Stiffness', symbol: 'C_{\\alpha}', unit: 'N/rad', definition: 'Initial slope of tire lateral force F_y versus slip angle alpha.' },
      { term: 'Yaw Rate', symbol: 'r', unit: 'rad/s', definition: 'Vehicle angular rotation rate about the vertical ISO +Z axis.' },
    ],
    linkedInsightIds: [
      'insight.dynamics.longitudinal',
      'insight.dynamics.aero-drag',
      'insight.dynamics.rolling-resistance',
      'insight.dynamics.weight-transfer',
      'insight.dynamics.lateral-bicycle',
      'insight.dynamics.yaw-response',
      'insight.dynamics.understeer-oversteer',
    ],
    referenceIds: ['ref.book.gillespie-2021', 'ref.book.rajamani-2012', 'ref.standard.sae-j670'],
  },

  {
    id: 'library.module.tire-traction',
    number: 9,
    title: 'Tire Mechanics and Traction',
    subtitle: 'Normal-Load Friction Bounds (μ · F_z) and the Simplified Isotropic Friction Circle',
    overview: {
      scope: 'Bridges vehicle weight transfer to individual contact-patch adhesion boundaries, explaining wheelspin saturation, corner-exit understeer, power oversteer, and the simplified isotropic friction circle.',
      learningObjectives: [
        'Compute combined tire force utilization Util_i <= 1.0 across all four corners.',
        'Explain why longitudinal drive/brake forces reduce remaining cornering grip and vice versa.',
        'Distinguish KINERA’s isotropic educational friction circle from full Pacejka Magic Formula models.',
      ],
      prerequisites: ['library.module.vehicle-dynamics'],
    },
    fundamentals: [
      'Every steering, braking, and propulsion command acts exclusively through four small elastomer contact patches whose maximum total horizontal force equals F_max,i = mu_i * F_z,i.',
      'Because adhesion comes from one shared rubber-road interface, longitudinal force F_x and lateral force F_y compete inside the friction circle: (F_x / (mu*F_z))^2 + (F_y / (mu*F_z))^2 <= 1.',
      'As dynamic weight transfer shifts F_z toward outer and rear/front tires, each corner’s circle expands or shrinks instantaneously.',
    ],
    componentIds: [
      'vehicle.wheel.tire',
      'vehicle.wheel.contact-patch',
      'vehicle.wheel.rim',
      'vehicle.wheel.hub-bearing',
      'vehicle.dynamics.tire-traction',
    ],
    operatingPrinciples: [
      'Available longitudinal thrust while holding lateral cornering force F_y shrinks to F_x,avail = sqrt((mu*F_z)^2 - F_y^2).',
      'When combined utilization reaches 1.0 (100%), excess longitudinal demand clamps cleanly at the circle boundary and raises WARN_TRACTION_SATURATED.',
    ],
    mechanismsAndAnatomy: [
      'Radial Tire Carcass & Tread: Steel belts stabilize footprint shape under slip angle alpha while silica-rubber tread blocks deform across leading adhesion and trailing micro-slip zones.',
      'Wheel Hub & Alloy Rim: Double-row angular-contact bearings react combined radial F_z and lateral F_y loads cleanly into the suspension knuckle.',
    ],
    equationIds: ['eq.dynamics.friction-limit', 'eq.dynamics.friction-circle', 'eq.powertrain.tractive-force'],
    workedExamples: [
      {
        title: 'Remaining Cornering Grip Under Hard Acceleration',
        given: 'Front-outer tire supports F_z = 4,800 N on wet asphalt (mu = 0.55) while transmitting F_x = 2,000 N drive force.',
        steps: [
          'Total tire grip circle radius: F_max = 0.55 * 4,800 = 2,640 N.',
          'Longitudinal fraction used: 2,000 / 2,640 = 0.7576 (75.8%).',
          'Remaining lateral grip capacity: F_y,avail = sqrt(2,640^2 - 2,000^2) = sqrt(6,969,600 - 4,000,000) = 1,723 N (65.3% of peak).',
        ],
        result: 'F_max = 2,640 N; F_y,avail = 1,723 N.',
        interpretation: 'Applying 2,000 N of drive thrust consumes 75.8% of the circle radius and leaves 65.3% for turning before sliding.',
      },
    ],
    engineeringApplications: [
      'Explains why FWD cars understeer under mid-corner power while RWD cars oversteer—and why AWD spreads F_x across four circles.',
      'Surface presets (Dry 0.90, Wet 0.55, Gravel 0.45, Snow 0.30, Ice 0.15) reveal how quickly traction caps dominate high-torque EVs.',
    ],
    assumptionsAndLimitations: [
      'Explicitly an isotropic circular friction boundary with Amontons-Coulomb mu*F_z scaling rather than Pacejka Magic Formula combined-slip ellipses or tire load sensitivity.',
    ],
    diagramId: 'diag.dynamics.friction-circle',
    relatedSimulations: [
      {
        title: '4-Wheel Friction Circle Lab',
        description: 'Combine heavy throttle with steering on dry and wet surfaces.',
        route: '/simulator',
        configId: 'vehicle.config.ice-fwd',
        tab: 'dynamics',
        subTab: 'traction',
      },
    ],
    glossaryTerms: [
      { term: 'Friction Circle', definition: 'Simplified isotropic boundary (Fx / mu*Fz)^2 + (Fy / mu*Fz)^2 <= 1.' },
      { term: 'Friction Utilization', symbol: '\\mathrm{Util}_i', unit: '[0, 1]', definition: 'Vector norm of Fx and Fy normalized by peak tire grip mu*Fz.' },
      { term: 'Effective Rolling Radius', symbol: 'r_{\\mathrm{eff}}', unit: 'm', definition: 'Lever arm converting wheel hub torque to road tractive force.' },
    ],
    linkedInsightIds: ['insight.dynamics.tire-friction', 'insight.dynamics.combined-tire-forces'],
    referenceIds: ['ref.book.milliken-1995', 'ref.book.wong-2022'],
  },

  {
    id: 'library.module.braking-stability',
    number: 10,
    title: 'Braking Systems and Vehicle Stability',
    subtitle: 'Hydraulic Actuation, Stopping Distance, Front/Rear Bias, Conceptual ABS & EV Regenerative Blending',
    overview: {
      scope: 'Unifies physical hydraulic braking hardware (pedal booster, master cylinder, ABS modulator, lines, calipers, pads, vented rotors) with stopping-distance kinematics, forward load transfer, conceptual ABS, and EV regenerative braking.',
      learningObjectives: [
        'Trace mechanical and hydraulic amplification from driver foot force to rotor friction torque.',
        'Compute ideal stopping distance d = v_0^2 / (2*|a|) and compare against biased time-stepped braking with/without conceptual ABS.',
        'Analyze rear lockup yaw instability and EV regenerative-to-friction brake blending.',
      ],
      prerequisites: ['library.module.tire-traction'],
    },
    fundamentals: [
      'Stopping a passenger car dissipates translational kinetic energy E_kin = 0.5*m*v_0^2—which quadruples every time initial speed doubles. That energy must either heat vented cast-iron brake rotors or flow back into an EV battery via motor regeneration.',
      'During deceleration, inertial pitch moment shifts Delta Fz = m*|a_x|*h/L from the rear axle onto the front axle. Consequently, front hydraulic brake bias (~70%) is essential so front tires utilize their higher dynamic load without letting unloaded rear tires lock first.',
      'If rear tires lock before front tires, rear lateral cornering stiffness vanishes and any slight yaw disturbance spins the vehicle uncontrollably.',
    ],
    componentIds: [
      'vehicle.braking.pedal-booster',
      'vehicle.braking.master-cylinder',
      'vehicle.braking.abs-modulator',
      'vehicle.braking.hydraulic-lines',
      'vehicle.braking.caliper',
      'vehicle.braking.pads',
      'vehicle.braking.disc-rotor',
      'vehicle.dynamics.braking',
    ],
    operatingPrinciples: [
      'Pascal Amplification: Pedal force * pedal ratio * booster assist pressurizes tandem master cylinder lines; caliper piston area scales line pressure into pad clamping force F_clamp.',
      'Conceptual ABS Clamping: Prevents axle lockup by holding saturated braking force at 0.95*mu*F_z rather than degrading to 0.80*mu*F_z locked sliding friction.',
      'EV Regen Blending: Motor/inverter reverses torque to capture deceleration energy first (bounded by motor envelope, >95% SOC BMS taper, and driven-axle tire grip), seamlessly adding hydraulic friction for remaining demand.',
    ],
    mechanismsAndAnatomy: [
      'Dual-Diagonal Hydraulic Circuit: Steel chassis hardlines and braided corner hoses split FL+RR and FR+RL so a single leak preserves balanced front/rear stopping capability.',
      'Vented Rotor & Composite Pads: Radial internal vanes pump cooling air centrifugally while composite pads convert kinetic energy into friction torque T_b = 2*mu_pad*F_clamp*r_m.',
    ],
    equationIds: ['eq.dynamics.braking-force', 'eq.dynamics.stopping-distance', 'eq.dynamics.weight-transfer-longitudinal', 'eq.ev.energy-consumption'],
    workedExamples: [
      {
        title: 'Emergency Braking Distance & Dynamic Axle Load Split',
        given: 'ICE-FWD (m = 1,380 kg, a = 1.08 m, b = 1.62 m, L = 2.70 m, h = 0.54 m) braking at |a_x| = 7.5 m/s^2 from v_0 = 27.78 m/s (100 km/h).',
        steps: [
          'Ideal stopping distance: d = 27.78^2 / (2 * 7.5) = 771.7 / 15.0 = 51.45 m.',
          'Static axle loads: Fz_F0 = 1380*9.81*(1.62/2.70) = 8,123 N; Fz_R0 = 5,415 N.',
          'Forward braking transfer: Delta Fz = (1380 * 7.5 * 0.54) / 2.70 = 2,070 N.',
          'Dynamic loads: Fz_F = 10,193 N (75.3%) and Fz_R = 3,345 N (24.7%).',
        ],
        result: 'd = 51.45 m; dynamic loads shift to 75.3% Front / 24.7% Rear.',
        interpretation: 'Because 75% of normal load rests on the front axle during this stop, a 70% front brake bias cleanly prevents premature rear lockup.',
      },
    ],
    engineeringApplications: [
      'Zero-crossing sub-step interpolation inside KINERA’s RK4 solver resolves exact stopping distance without phantom negative speed creep.',
      'EV regenerative braking dramatically reduces brake pad dust and wear in urban stop-and-go duty cycles.',
    ],
    assumptionsAndLimitations: [
      'Conceptual ABS models steady threshold clamping (0.95 vs 0.80*mu*F_z) rather than high-frequency solenoid pressure modulation or Pacejka slip-ratio curves.',
      'Rotor thermal capacity, brake fade, and driver pedal reaction delay are excluded.',
    ],
    diagramId: 'diag.braking.transfer',
    relatedSimulations: [
      {
        title: 'Braking Bias, Weight Transfer & Conceptual ABS Lab',
        description: 'Toggle conceptual ABS and inspect 4-wheel deceleration normal loads.',
        route: '/simulator',
        configId: 'vehicle.config.ev-rwd',
        tab: 'dynamics',
        subTab: 'braking',
      },
    ],
    glossaryTerms: [
      { term: 'Brake Bias', symbol: '\\beta_f', unit: '[0, 1]', definition: 'Fraction of total hydraulic braking force allocated to the front axle (default 70%).' },
      { term: 'Conceptual ABS', definition: 'Slip-limiting threshold holding saturated braking force near 0.95*mu*Fz instead of 0.80*mu locked sliding.' },
      { term: 'Regenerative Blending', definition: 'Coordinating electric motor generator braking with hydraulic caliper friction.' },
      { term: 'Stopping Distance', symbol: 'd', unit: 'm', definition: 'Road distance traveled from brake initiation to standstill, scaling quadratically with v0^2.' },
    ],
    linkedInsightIds: ['insight.architecture.braking', 'insight.dynamics.braking', 'insight.ev.regenerative-braking'],
    referenceIds: ['ref.book.gillespie-2021', 'ref.book.ehsani-2018'],
  },
];
