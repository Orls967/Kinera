import type { ComponentKnowledge } from '../../types/kinera';

export const DRIVETRAIN_KNOWLEDGE: Record<string, ComponentKnowledge> = {
  'drivetrain.common.universal-joint': {
    componentId: 'drivetrain.common.universal-joint',
    aliases: ['Cardan Joint', 'Hooke Joint', 'U-Joint'],
    classification: 'Articulated Shaft Torque Coupling',
    overview:
      'Universal joints couple the chassis-mounted longitudinal gearbox output shaft to the rear-angled propeller shaft in ICE-RWD, ICE-AWD, and ICE-4WD. They solve vertical driveline angle misalignment between the transmission tailhousing and the rear axle pinion.',
    internalAnatomy: {
      summary: 'Two forged steel yokes joined at 90 degrees by a four-trunnion steel spider cross riding on needle roller bearings.',
      parts: [
        { name: 'Cross-Trunnion Spider', role: 'Pivots on orthogonal axes to accommodate vertical/lateral driveshaft angles.', construction: 'Forged alloy steel cross with sealed needle-bearing caps.' },
      ],
      representation3dNote: 'Represented at the forward end of the longitudinal propeller shaft downstream of the manual gearbox.',
    },
    workingPrincipleSteps: [
      'Gearbox output yoke rotates the cross spider.',
      'Orthogonal trunnion bearings permit the propeller shaft to articulate vertically as suspension travels.',
      'Because a single Cardan joint exhibits minor twice-per-revolution speed fluctuation at large angles, opposite end joints are phased to cancel cyclic velocity ripple.',
    ],
    parameters: [
      { name: 'Driveshaft Speed', symbol: '\\mathrm{RPM}_{\\mathrm{shaft}}', unit: 'rev/min', meaning: 'Rotational speed transmitted past the U-joint into the propeller shaft.', effectOnSystem: 'Equals Engine RPM / |G_k| in RWD/AWD (or divided further by 2.48 in 4L).', typicalRange: '0–9,800 RPM (overdrive)', role: 'derived_output' },
    ],
    equationIds: ['eq.powertrain.gearbox-torque'],
    systemRelationships: {
      upstreamSummary: 'Bolted to longitudinal 6-speed gearbox output flange.',
      downstreamSummary: 'Drives the main longitudinal propeller shaft.',
      energyOrSignalFlow: 'Angulated rotary mechanical torque coupling.',
    },
    limitations: [
      'Phasing kinematics (Cardan secondary torsional vibration) and U-joint angle losses (~0.5%) are lumped into the longitudinal stage efficiency.',
    ],
    relatedInsightIds: ['insight.powertrain.drivetrain-efficiency', 'insight.architecture.rwd'],
    relatedLibraryIds: ['library.module.drivetrain-differential'],
  },

  'drivetrain.common.driveshaft-main': {
    componentId: 'drivetrain.common.driveshaft-main',
    aliases: ['Propeller Shaft', 'Propshaft'],
    classification: 'Longitudinal Torque Transmission Shaft',
    overview:
      'Used in ICE-RWD, the main longitudinal driveshaft is a precision-balanced hollow steel or aluminum tube running through the underbody floor tunnel from the 6-speed gearbox output to the rear differential pinion. Hollow tubular geometry maximizes torsional stiffness and critical whirling speed while minimizing rotating mass.',
    internalAnatomy: {
      summary: 'Thin-walled balanced tubular shaft with splined slip yoke to absorb fore-aft driveline length changes.',
      parts: [
        { name: 'Hollow Propeller Tube', role: 'Carries gearbox output torque T_eng * G_k rearward without torsional wind-up.', construction: 'Seam-welded steel or extruded aluminum tube with balance weights.' },
        { name: 'Splined Slip Yoke', role: 'Slides axially inside the gearbox tailhousing as rear suspension moves.', construction: 'Precision involute-splined steel sleeve.' },
      ],
      representation3dNote: 'Rendered spinning along the central longitudinal underbody axis in ICE-RWD.',
    },
    workingPrincipleSteps: [
      'Rotates at gearbox output speed RPM_eng / |G_k|—actually spinning faster than the engine in 5th/6th overdrive.',
      'Transmits multiplied gearbox torque rearward along the chassis wheelbase to the rear hypoid pinion.',
      'Slip yoke prevents axial suspension plunging forces from overloading gearbox or differential bearings.',
    ],
    parameters: [
      { name: 'Driveshaft RPM', symbol: '\\mathrm{RPM}_{\\mathrm{shaft}}', unit: 'rev/min', meaning: 'Rotational speed of propeller shaft ahead of the 3.94:1 final drive.', effectOnSystem: 'Reported directly in Powertrain Simulator metrics for longitudinal ICE layouts.', typicalRange: '0–9,800 RPM', role: 'derived_output' },
    ],
    equationIds: ['eq.powertrain.gearbox-torque', 'eq.powertrain.mechanical-power'],
    systemRelationships: {
      upstreamSummary: 'Driven by U-joint at manual gearbox output.',
      downstreamSummary: 'Couples directly to ICE RWD rear differential pinion.',
      energyOrSignalFlow: 'Longitudinal rotary shaft power transmission.',
    },
    limitations: [
      'Shaft torsional spring constant, critical bending speed, and rotational inertia are omitted in V1.',
    ],
    relatedInsightIds: ['insight.architecture.rwd', 'insight.powertrain.drivetrain-efficiency'],
    relatedLibraryIds: ['library.module.drivetrain-differential', 'library.module.vehicle-architecture'],
    simulatorLink: { tab: 'powertrain', label: 'Read Driveshaft RPM in Sim', configId: 'vehicle.config.ice-rwd' },
  },

  'drivetrain.common.driveshaft-front': {
    componentId: 'drivetrain.common.driveshaft-front',
    aliases: ['Front Propshaft'],
    classification: 'Forward Longitudinal Torque Branch',
    overview:
      'In ICE-AWD and ICE-4WD, the front propeller shaft routes the front share of drive torque forward from the mid-chassis center differential or transfer case to the front axle differential. In ICE-4WD 2H mode, this shaft is mechanically uncoupled to save parasitic drag.',
    internalAnatomy: {
      summary: 'Small-diameter solid or tubular steel propeller shaft with U-joints/CV joints.',
      parts: [
        { name: 'Forward Propeller Tube', role: 'Delivers front axle torque past the engine oil pan to the front differential pinion.', construction: 'Balanced alloy steel shaft.' },
      ],
      representation3dNote: 'Rendered offset slightly laterally beside the transmission/engine sump in ICE-AWD and ICE-4WD (darkened in 2H mode when disengaged).',
    },
    workingPrincipleSteps: [
      'In ICE-AWD, spins continuously carrying the front torque fraction from the center differential.',
      'In ICE-4WD 4H/4L, locked rigidly to the rear shaft inside the transfer case; in 2H, decoupled from transmission output.',
    ],
    parameters: [
      { name: '4WD Engagement Mode', symbol: '\\mathrm{Mode}_{\\mathrm{4WD}}', unit: '-', meaning: 'Selects whether front propeller shaft is uncoupled (2H) or locked (4H/4L).', effectOnSystem: 'Disengaging in 2H turns front axle torque to 0 N·m.', typicalRange: '2H / 4H / 4L (ICE-4WD)', role: 'simulator_input' },
    ],
    equationIds: ['eq.powertrain.gearbox-torque'],
    systemRelationships: {
      upstreamSummary: 'Driven by AWD Center Differential or 4WD Transfer Case.',
      downstreamSummary: 'Drives AWD or 4WD Front Differential pinion.',
      energyOrSignalFlow: 'Forward longitudinal branch torque transfer.',
    },
    limitations: [
      'Front hub-disconnect inertia when coasting in 2H is not modeled.',
    ],
    relatedInsightIds: ['insight.architecture.awd', 'insight.architecture.4wd'],
    relatedLibraryIds: ['library.module.drivetrain-differential'],
  },

  'drivetrain.common.driveshaft-rear': {
    componentId: 'drivetrain.common.driveshaft-rear',
    aliases: ['Rear Propshaft'],
    classification: 'Rearward Longitudinal Torque Branch',
    overview:
      'In ICE-AWD and ICE-4WD, the rear propeller shaft routes rear axle torque from the center differential or transfer case rearward to the rear differential. Unlike the front shaft on 4WD, the rear shaft stays continuously engaged across 2H, 4H, 4L, and AWD operation.',
    internalAnatomy: {
      summary: 'Tubular steel driveshaft with slip yoke and twin U-joints.',
      parts: [
        { name: 'Rear Propeller Tube & Slip Yoke', role: 'Transmits continuous rear drive torque across rear suspension travel.', construction: 'Balanced tubular steel.' },
      ],
      representation3dNote: 'Rendered along the central rear tunnel from the center diff / transfer case to the rear differential.',
    },
    workingPrincipleSteps: [
      'Receives rear torque share from AWD center diff or full/split torque from 4WD transfer case.',
      'Delivers torque at shaft RPM into rear hypoid pinion gear.',
    ],
    parameters: [
      { name: 'Rear Driveshaft Speed', symbol: '\\mathrm{RPM}_{\\mathrm{shaft}}', unit: 'rev/min', meaning: 'Shaft rotational speed downstream of center diff or transfer case.', effectOnSystem: 'Drops by 2.48x in 4WD 4L low range while multiplying torque 2.48x.', typicalRange: '0–9,800 RPM', role: 'derived_output' },
    ],
    equationIds: ['eq.powertrain.gearbox-torque'],
    systemRelationships: {
      upstreamSummary: 'Driven by AWD Center Differential or 4WD Transfer Case.',
      downstreamSummary: 'Drives AWD or 4WD Rear Differential.',
      energyOrSignalFlow: 'Rearward longitudinal mechanical drive.',
    },
    limitations: [
      'Torsional compliance and U-joint articulation drag are lumped into downstream efficiency.',
    ],
    relatedInsightIds: ['insight.architecture.awd', 'insight.architecture.4wd'],
    relatedLibraryIds: ['library.module.drivetrain-differential'],
  },

  'drivetrain.fwd.front-differential': {
    componentId: 'drivetrain.fwd.front-differential',
    aliases: ['Transaxle Bevel Differential'],
    classification: 'Transverse Torque-Splitting Differential',
    overview:
      'Housed inside the ICE-FWD transaxle, the front differential allows the outer front wheel to spin faster than the inner front wheel during a turn while dividing transaxle torque between left and right half-shafts. Under KINERA’s Open mode, both sides receive equal torque capped by whichever front tire has less grip (T_L = T_R <= min(T_cap,L, T_cap,R)).',
    internalAnatomy: {
      summary: 'Rotating carrier cage driven by the helical final-drive ring gear, housing two bevel spider pinions meshing with left/right side gears.',
      parts: [
        { name: 'Carrier & Spider Pinions', role: 'Equalizes torque reaction between left and right side gears while orbiting freely on speed differences.', construction: 'Forged steel bevel gears inside ductile-iron carrier.' },
      ],
      representation3dNote: 'Rendered as a cyan cylindrical carrier at the front axle centerline integrated beside the ICE-FWD transaxle.',
    },
    workingPrincipleSteps: [
      'Helical final-drive ring gear spins the differential carrier at wheel-average RPM.',
      'Spider gears rotate on their cross pin only when left and right wheel speeds differ (cornering or wheelspin).',
      'In Open mode, spider torque balance enforces T_L = T_R <= min(T_cap,L, T_cap,R); LSD biases up to TBR*T_low + T_preload; Locked forces omega_L = omega_R.',
    ],
    parameters: [
      { name: 'Differential Mode', symbol: '\\mathrm{Mode}_{\\mathrm{diff}}', unit: '-', meaning: 'Selects Open, Simplified LSD (TBR=2.5, preload=40 N·m), or Locked behavior.', effectOnSystem: 'Controls split-mu traction recovery when one front wheel sits on ice.', typicalRange: 'OPEN / LSD / LOCKED', role: 'simulator_input' },
    ],
    equationIds: ['eq.powertrain.open-diff', 'eq.powertrain.lsd-diff', 'eq.powertrain.locked-diff'],
    systemRelationships: {
      upstreamSummary: 'Driven by Integrated Front Transaxle helical final drive (F = 3.94).',
      downstreamSummary: 'Splits torque into front-left and front-right CV half-shafts.',
      energyOrSignalFlow: 'Differential angular-speed allowance + L/R torque allocation.',
    },
    limitations: [
      'LSD uses a static educational torque-bias clamp (TBR=2.5, preload=40 N·m) rather than speed-sensitive viscous or clutch-ramp dynamics.',
    ],
    relatedInsightIds: ['insight.powertrain.differential-operation', 'insight.architecture.fwd', 'insight.architecture.transaxle'],
    relatedLibraryIds: ['library.module.drivetrain-differential'],
    simulatorLink: { tab: 'powertrain', label: 'Run Split-mu Open vs LSD Test', configId: 'vehicle.config.ice-fwd' },
  },

  'drivetrain.rwd.rear-differential': {
    componentId: 'drivetrain.rwd.rear-differential',
    aliases: ['Rear Hypoid Final Drive & Diff', 'Rear Pumpkin'],
    classification: '90-Degree Final Drive & Torque Splitter',
    overview:
      'Mounted on the rear subframe of ICE-RWD, this unit performs two essential jobs: its 90-degree hypoid pinion-and-ring gear multiplies driveshaft torque by F = 3.94 while turning power 90 degrees into the transverse rear axle, and its internal bevel differential splits torque between rear-left and rear-right half-shafts.',
    internalAnatomy: {
      summary: 'Cast aluminum/iron housing holding offset hypoid pinion/ring gear (3.94:1) and bevel spider differential.',
      parts: [
        { name: 'Hypoid Pinion & Ring Gear (3.94:1)', role: 'Turns longitudinal torque 90° and multiplies torque by 3.94x at ~95.5% efficiency.', construction: 'Spiral hypoid-cut case-hardened steel.' },
        { name: 'Bevel Spider Differential', role: 'Allows left/right rear wheel speed differences in corners.', construction: 'Forged differential cross and side gears.' },
      ],
      representation3dNote: 'Rendered as a spherical rear axle housing at the rear axle centerline receiving the main driveshaft.',
    },
    workingPrincipleSteps: [
      'Main driveshaft spins the hypoid pinion, driving the larger 3.94x ring gear.',
      'Ring gear turns the differential carrier, splitting torque to RL and RR axle shafts per Open, LSD, or Locked law.',
      'Hypoid tooth sliding introduces ~4.5% loss (vs ~4% helical transaxle), reflected in ICE-RWD’s ~88.5% overall efficiency.',
    ],
    parameters: [
      { name: 'Final Drive Ratio', symbol: 'F', unit: '-', meaning: 'Hypoid ring-to-pinion gear reduction.', effectOnSystem: 'Multiplies driveshaft torque by 3.94x and divides RPM by 3.94x.', typicalRange: '3.94 (KINERA ICE-RWD)', role: 'vehicle_spec' },
      { name: 'Differential Mode', symbol: '\\mathrm{Mode}_{\\mathrm{diff}}', unit: '-', meaning: 'Open, Simplified LSD, or Locked rear axle split.', effectOnSystem: 'Determines traction on split-mu asphalt/ice launches.', typicalRange: 'OPEN / LSD / LOCKED', role: 'simulator_input' },
    ],
    equationIds: ['eq.powertrain.open-diff', 'eq.powertrain.lsd-diff', 'eq.powertrain.locked-diff', 'eq.powertrain.gearbox-torque'],
    systemRelationships: {
      upstreamSummary: 'Driven by Main Longitudinal Driveshaft.',
      downstreamSummary: 'Drives Rear-Left and Rear-Right axle shafts.',
      energyOrSignalFlow: '90-degree final drive reduction + L/R differential split.',
    },
    limitations: [
      'Hypoid efficiency is modeled as a constant 0.955 factor regardless of oil temperature or torque load.',
    ],
    relatedInsightIds: ['insight.powertrain.differential-operation', 'insight.architecture.rwd', 'insight.powertrain.drivetrain-efficiency'],
    relatedLibraryIds: ['library.module.drivetrain-differential'],
    simulatorLink: { tab: 'powertrain', label: 'Test Split-mu Rear Diff', configId: 'vehicle.config.ice-rwd' },
  },

  'drivetrain.awd.center-differential': {
    componentId: 'drivetrain.awd.center-differential',
    aliases: ['AWD Center Coupling', 'Inter-Axle Differential'],
    classification: 'Full-Time Front/Rear Torque Splitter',
    overview:
      'Used in ICE-AWD, the center differential sits at the tail of the 6-speed gearbox and divides torque continuously between the front and rear propeller shafts. Unlike a locked 4WD transfer case, it lets front and rear axles rotate at slightly different average speeds during dry-pavement cornering—eliminating driveline wind-up.',
    internalAnatomy: {
      summary: 'Planetary or bevel center differential with optional viscous/clutch-pack torque-biasing coupling.',
      parts: [
        { name: 'Inter-Axle Differential Carrier', role: 'Splits transmission output smoothly along front/rear torque allocation.', construction: 'Planetary or bevel gearset inside cast housing.' },
      ],
      representation3dNote: 'Rendered at the mid-chassis output behind the longitudinal 6-speed gearbox in ICE-AWD, branching into front and rear driveshafts.',
    },
    workingPrincipleSteps: [
      'Transmission output shaft spins the center differential input carrier.',
      'Torque splits between front and rear propeller shafts (adjustable in simulator via Front/Rear Torque Allocation slider).',
      'Allows front axle (traveling a wider cornering arc) to spin slightly faster than rear axle without scrubbing tires.',
    ],
    parameters: [
      { name: 'Front / Rear Torque Split', symbol: 's_F', unit: '[0, 1]', meaning: 'Fraction of AWD center torque directed to front vs. rear axle.', effectOnSystem: 'Balances front vs. rear traction utilization on launches.', typicalRange: '0.0–1.0 (default 0.40–0.50)', role: 'simulator_input' },
    ],
    equationIds: ['eq.powertrain.gearbox-torque', 'eq.dynamics.friction-limit'],
    systemRelationships: {
      upstreamSummary: 'Bolted directly to 6-speed manual gearbox output.',
      downstreamSummary: 'Drives Front and Rear Propeller Shafts simultaneously.',
      energyOrSignalFlow: 'Inter-axle torque division with continuous speed differentiation.',
    },
    limitations: [
      'Center diff stage adds ~3% parasitic loss (0.97 stage efficiency), contributing to ICE-AWD’s ~84.9% overall efficiency; viscous slip-speed hysteresis is omitted.',
    ],
    relatedInsightIds: ['insight.architecture.awd', 'insight.powertrain.drivetrain-efficiency'],
    relatedLibraryIds: ['library.module.drivetrain-differential', 'library.module.vehicle-architecture'],
    simulatorLink: { tab: 'powertrain', label: 'Adjust AWD F/R Torque Split', configId: 'vehicle.config.ice-awd' },
  },

  'drivetrain.awd.front-differential': {
    componentId: 'drivetrain.awd.front-differential',
    aliases: ['AWD Front Axle Diff'],
    classification: 'AWD Front Final Drive & L/R Splitter',
    overview:
      'Mounted on the front subframe of ICE-AWD, this differential multiplies front propeller shaft torque by the 3.94:1 final drive ratio (matching the rear axle ratio identically to prevent center-diff spin) and splits torque to the front-left and front-right half-shafts.',
    internalAnatomy: {
      summary: 'Compact front axle carrier housing matched 3.94:1 ring/pinion and bevel spider gears.',
      parts: [
        { name: 'Matched 3.94:1 Ring & Pinion + Spider Gears', role: 'Converts front propshaft rotation to transverse front wheel drive.', construction: 'Hardened alloy steel gears.' },
      ],
      representation3dNote: 'Rendered at the front axle centerline receiving the front propeller shaft in ICE-AWD.',
    },
    workingPrincipleSteps: [
      'Receives front branch torque from the front propeller shaft.',
      'Applies 3.94:1 final drive reduction and distributes torque between FL and FR half-shafts.',
    ],
    parameters: [
      { name: 'Final Drive Ratio', symbol: 'F', unit: '-', meaning: 'Matched front/rear axle ratio preventing continuous center-diff slip.', effectOnSystem: 'Keeps front and rear shaft speeds identical in straight-line driving.', typicalRange: '3.94 (KINERA ICE-AWD)', role: 'vehicle_spec' },
    ],
    equationIds: ['eq.powertrain.open-diff', 'eq.powertrain.gearbox-torque'],
    systemRelationships: {
      upstreamSummary: 'Driven by Front Propeller Shaft.',
      downstreamSummary: 'Drives Front-Left and Front-Right Half-Shafts.',
      energyOrSignalFlow: 'Front axle final reduction + L/R torque split.',
    },
    limitations: [
      'Shares the active differential mode setting (Open/LSD/Locked/Center Diff) uniformly in V1.',
    ],
    relatedInsightIds: ['insight.architecture.awd', 'insight.powertrain.differential-operation'],
    relatedLibraryIds: ['library.module.drivetrain-differential'],
  },

  'drivetrain.awd.rear-differential': {
    componentId: 'drivetrain.awd.rear-differential',
    aliases: ['AWD Rear Axle Diff'],
    classification: 'AWD Rear Final Drive & L/R Splitter',
    overview:
      'Mounted on the rear subframe of ICE-AWD, the AWD rear differential multiplies rear propeller shaft torque by 3.94:1 and divides it across the rear-left and rear-right half-shafts, exploiting rearward weight transfer during acceleration.',
    internalAnatomy: {
      summary: 'Rear hypoid 3.94:1 final drive and bevel spider differential.',
      parts: [
        { name: 'Hypoid Ring & Pinion (3.94:1)', role: 'Turns rear driveshaft torque 90° into rear axles.', construction: 'Spiral hypoid hardened steel.' },
      ],
      representation3dNote: 'Rendered at the rear axle centerline in ICE-AWD.',
    },
    workingPrincipleSteps: [
      'Receives rear branch torque from rear propeller shaft.',
      'Applies 3.94:1 reduction and splits torque across RL and RR wheels.',
    ],
    parameters: [
      { name: 'Final Drive Ratio', symbol: 'F', unit: '-', meaning: 'Rear hypoid ratio matched to front AWD differential.', effectOnSystem: 'Prevents driveline speed mismatch on straight roads.', typicalRange: '3.94 (KINERA ICE-AWD)', role: 'vehicle_spec' },
    ],
    equationIds: ['eq.powertrain.open-diff', 'eq.powertrain.gearbox-torque'],
    systemRelationships: {
      upstreamSummary: 'Driven by Rear Propeller Shaft.',
      downstreamSummary: 'Drives Rear-Left and Rear-Right Axle Shafts.',
      energyOrSignalFlow: 'Rear axle 90° reduction + L/R split.',
    },
    limitations: [
      'Active electronic rear torque-vectoring clutches are not modeled in V1.',
    ],
    relatedInsightIds: ['insight.architecture.awd', 'insight.powertrain.differential-operation'],
    relatedLibraryIds: ['library.module.drivetrain-differential'],
  },

  'drivetrain.4wd.transfer-case': {
    componentId: 'drivetrain.4wd.transfer-case',
    aliases: ['2H/4H/4L Transfer Box', 'Dual-Range Transfer Case'],
    classification: 'Part-Time 4WD Splitter & Low-Range Multiplier',
    overview:
      'Exclusive to ICE-4WD, the transfer case bolts behind the 6-speed manual gearbox and gives the driver mechanical range selection: 2H (rear-wheel highway cruise), 4H (locked 1:1 four-wheel drive for loose surfaces), and 4L (2.48:1 planetary low-range torque multiplication for steep off-road climbs). Because 4H/4L rigidly locks front and rear shafts together without a center differential, tight dry-pavement turns cause driveline wind-up.',
    internalAnatomy: {
      summary: 'Heavy-duty ribbed aluminum case housing an input planetary low-range gearset (2.48:1), shift collar, and wide Morse silent drive chain to the front output yoke.',
      parts: [
        { name: 'Planetary Low-Range Set (2.48:1)', role: 'Multiplies gearbox torque by 2.48x in 4L mode at ~93% mechanical efficiency.', construction: 'Hardened sun, planet carrier, and ring gear.' },
        { name: '4WD Lock Collar & Chain Drive', role: 'Mechanically locks front propeller shaft to rear shaft at 1:1 in 4H and 4L.', construction: 'Splined steel dog collar + heavy multi-link chain.' },
      ],
      representation3dNote: 'Rendered in amber/copper behind the 6-speed gearbox in ICE-4WD, splitting power to front and rear propeller shafts.',
    },
    workingPrincipleSteps: [
      'In 2H mode, front chain drive is decoupled; 100% of torque flows straight through to the rear shaft (eta = 0.97).',
      'In 4H mode, locking sleeve couples front and rear shafts rigidly (1:1 ratio, eta = 0.96, active on snow/gravel/mud).',
      'In 4L mode, planetary reduction engages (2.48:1 ratio, eta = 0.93), multiplying 1st gear * final drive up to 3.62 * 2.48 * 4.10 = 36.81:1 total.',
    ],
    parameters: [
      { name: 'Transfer Case Mode', symbol: '\\mathrm{Mode}_{\\mathrm{TC}}', unit: '-', meaning: 'Selects 2H (RWD), 4H (1:1 4WD), or 4L (2.48:1 low-range 4WD).', effectOnSystem: '4L increases tractive force by 2.48x (limited by tire grip) and drops wheel speed by 2.48x.', typicalRange: '2H / 4H / 4L', role: 'simulator_input' },
      { name: 'Low-Range Ratio', symbol: 'G_{\\mathrm{tc,4L}}', unit: '-', meaning: 'Planetary reduction active only in 4L.', effectOnSystem: 'Enables extreme gradeability on high-friction rock/soil.', typicalRange: '2.48:1 (KINERA ICE-4WD)', role: 'vehicle_spec' },
    ],
    equationIds: ['eq.powertrain.gearbox-torque', 'eq.dynamics.grade-resistance'],
    systemRelationships: {
      upstreamSummary: 'Bolted to longitudinal 6-speed manual gearbox output.',
      downstreamSummary: 'Drives Rear Propeller Shaft continuously and Front Propeller Shaft in 4H/4L.',
      energyOrSignalFlow: 'Selectable 2WD/4WD locking + optional 2.48:1 planetary multiplication.',
    },
    limitations: [
      'Rigid 4H/4L pavement cornering wind-up stress is flagged educationally rather than modeled as torsional shaft wind-up torque.',
    ],
    relatedInsightIds: ['insight.architecture.4wd', 'insight.dynamics.rolling-resistance'],
    relatedLibraryIds: ['library.module.transmission-systems', 'library.module.drivetrain-differential'],
    simulatorLink: { tab: 'powertrain', label: 'Toggle 2H / 4H / 4L Modes', configId: 'vehicle.config.ice-4wd' },
  },

  'drivetrain.4wd.front-differential': {
    componentId: 'drivetrain.4wd.front-differential',
    aliases: ['4WD Front Axle Diff'],
    classification: 'Heavy-Duty Front Final Drive (4.10:1)',
    overview:
      'Mounted on the ICE-4WD front ladder-frame suspension crossmember, this heavy-duty 4.10:1 final drive and differential engages in 4H and 4L to transmit front-axle crawling torque. In 2H highway mode, it receives zero engine torque to minimize fuel consumption and drivetrain noise.',
    internalAnatomy: {
      summary: 'Heavy-duty cast housing with 4.10:1 ring-and-pinion and selectable Open/LSD/Locked differential.',
      parts: [
        { name: '4.10:1 Heavy-Duty Ring & Pinion', role: 'Provides deep numerical axle gearing for larger 0.365 m 4WD tires.', construction: 'Forged alloy hypoid gearset.' },
      ],
      representation3dNote: 'Rendered at the front axle centerline in ICE-4WD (dimmed when transfer case is in 2H).',
    },
    workingPrincipleSteps: [
      'Active only when transfer case is shifted into 4H or 4L.',
      'Multiplies front propshaft torque by 4.10x and distributes it across FL and FR half-shafts.',
    ],
    parameters: [
      { name: '4WD Final Drive Ratio', symbol: 'F', unit: '-', meaning: 'Deep 4.10:1 axle ratio matched to 0.365 m off-road tires.', effectOnSystem: 'Compensates for larger tire radius and heavy 1,880 kg frame mass.', typicalRange: '4.10 (KINERA ICE-4WD)', role: 'vehicle_spec' },
    ],
    equationIds: ['eq.powertrain.open-diff', 'eq.powertrain.locked-diff'],
    systemRelationships: {
      upstreamSummary: 'Driven by Front Propeller Shaft in 4H/4L.',
      downstreamSummary: 'Drives Front-Left and Front-Right Half-Shafts.',
      energyOrSignalFlow: 'Selectable front axle 4.10:1 reduction + L/R split.',
    },
    limitations: [
      'Front locking hub freewheel drag in 2H is omitted.',
    ],
    relatedInsightIds: ['insight.architecture.4wd', 'insight.powertrain.differential-operation'],
    relatedLibraryIds: ['library.module.drivetrain-differential'],
  },

  'drivetrain.4wd.rear-differential': {
    componentId: 'drivetrain.4wd.rear-differential',
    aliases: ['4WD Rear Axle Diff'],
    classification: 'Heavy-Duty Rear Final Drive (4.10:1)',
    overview:
      'Continuously driven in 2H, 4H, and 4L, the 4WD rear differential multiplies rear propshaft torque by 4.10:1 and drives the rear wheels. Paired with Locked spool mode on steep off-road ruts, it lets the gripping rear tire pull independently even if the opposite rear wheel lifts off the ground (0 N normal load).',
    internalAnatomy: {
      summary: 'High-strength cast iron/steel rear axle carrier with 4.10:1 hypoid gearset and Open/LSD/Locked diff.',
      parts: [
        { name: '4.10:1 Hypoid Gearset & Spool/Locker', role: 'Withstands 36.81:1 4L low-range torque multiplication.', construction: 'Heavy-duty forged alloy steel.' },
      ],
      representation3dNote: 'Rendered at the rear axle centerline in ICE-4WD.',
    },
    workingPrincipleSteps: [
      'Receives continuous torque from the rear propeller shaft.',
      'Multiplies torque 4.10x and drives RL/RR axle shafts; Locked mode ensures omega_L = omega_R so wheel lift never zeroes rear propulsion.',
    ],
    parameters: [
      { name: 'Rear Final Drive Ratio', symbol: 'F', unit: '-', meaning: 'Heavy-duty 4.10:1 hypoid ratio.', effectOnSystem: 'Boosts climb tractive force.', typicalRange: '4.10 (KINERA ICE-4WD)', role: 'vehicle_spec' },
    ],
    equationIds: ['eq.powertrain.open-diff', 'eq.powertrain.locked-diff'],
    systemRelationships: {
      upstreamSummary: 'Driven continuously by Rear Propeller Shaft.',
      downstreamSummary: 'Drives Rear-Left and Rear-Right Axle Shafts.',
      energyOrSignalFlow: 'Continuous rear 4.10:1 final drive + L/R differential split.',
    },
    limitations: [
      'Axle shaft yield limits under extreme 4L locked shock loads are not modeled.',
    ],
    relatedInsightIds: ['insight.architecture.4wd', 'insight.powertrain.differential-operation'],
    relatedLibraryIds: ['library.module.drivetrain-differential'],
  },

  'drivetrain.ev.front-differential': {
    componentId: 'drivetrain.ev.front-differential',
    aliases: ['Front E-Axle Differential'],
    classification: 'Coaxial EV Front Torque Splitter',
    overview:
      'Packaged inside the front electric drive unit of EV-FWD and EV-DUAL-AWD, the EV front differential receives multiplied torque from the front single-speed helical reducer and divides it across the front half-shafts—supporting both forward propulsion and reverse regenerative braking.',
    internalAnatomy: {
      summary: 'Compact bevel differential nested coaxially inside the 8.65:1 / 8.90:1 helical reducer bull gear.',
      parts: [
        { name: 'Coaxial Differential Carrier', role: 'Splits e-axle torque smoothly between FL and FR wheels during turns.', construction: 'Forged steel bevel carrier in shared e-axle oil bath.' },
      ],
      representation3dNote: 'Rendered as a glowing cyan sphere coaxially aligned with the front e-axle reduction unit.',
    },
    workingPrincipleSteps: [
      'Front reduction gearbox bull gear rotates the differential carrier directly.',
      'Splits torque evenly (Open) or per LSD/Locked mode to FL and FR CV half-shafts.',
      'During front-axle regeneration, transmits road retarding torque backward into the motor generator.',
    ],
    parameters: [
      { name: 'Front Axle Grip Cap', symbol: 'T_{\\mathrm{cap},F}', unit: 'N·m', meaning: 'Instantaneous front tire friction torque cap mu * Fz * r_eff.', effectOnSystem: 'EV instant 310 N·m motor torque easily exceeds front Open diff grip on wet/icy roads.', typicalRange: '0–2,500+ N·m', role: 'derived_output' },
    ],
    equationIds: ['eq.powertrain.open-diff', 'eq.powertrain.tractive-force'],
    systemRelationships: {
      upstreamSummary: 'Driven coaxially by Front Single-Speed Reduction Gearbox.',
      downstreamSummary: 'Drives Front-Left and Front-Right Half-Shafts.',
      energyOrSignalFlow: 'Bidirectional front e-axle L/R differential torque split.',
    },
    limitations: [
      'Brake-based electronic torque vectoring (individual caliper micro-braking) is not modeled.',
    ],
    relatedInsightIds: ['insight.ev.reduction-gearbox', 'insight.powertrain.differential-operation'],
    relatedLibraryIds: ['library.module.drivetrain-differential', 'library.module.ev-powertrain'],
  },

  'drivetrain.ev.rear-differential': {
    componentId: 'drivetrain.ev.rear-differential',
    aliases: ['Rear E-Axle Differential'],
    classification: 'Coaxial EV Rear Torque Splitter',
    overview:
      'Housed inside the rear electric drive unit of EV-RWD and EV-DUAL-AWD, the EV rear differential splits high instantaneous torque from the 8.65:1 rear helical reducer between the rear-left and rear-right axle shafts while transmitting reverse torque smoothly during regenerative braking.',
    internalAnatomy: {
      summary: 'Bevel spider differential integrated into the rear e-axle final bull gear.',
      parts: [
        { name: 'Coaxial Spider Carrier', role: 'Permits rear wheel speed differentiation around corners under both acceleration and regen.', construction: 'Hardened forged steel gears.' },
      ],
      representation3dNote: 'Rendered at the rear axle centerline nested alongside the rear motor and helical reducer.',
    },
    workingPrincipleSteps: [
      'Driven directly by the rear 8.65:1 helical bull gear.',
      'Splits torque across RL and RR half-shafts; benefits from rearward launch weight transfer.',
    ],
    parameters: [
      { name: 'Rear Axle Torque', symbol: 'T_{\\mathrm{axle},R}', unit: 'N·m', meaning: 'Combined rear differential output torque.', effectOnSystem: 'Peaks near ~2,523 N·m at 0 RPM launch in EV-RWD.', typicalRange: '0–2,550 N·m', role: 'derived_output' },
    ],
    equationIds: ['eq.powertrain.open-diff', 'eq.powertrain.tractive-force'],
    systemRelationships: {
      upstreamSummary: 'Driven coaxially by Rear Single-Speed Reduction Gearbox.',
      downstreamSummary: 'Drives Rear-Left and Rear-Right Axle Shafts.',
      energyOrSignalFlow: 'Bidirectional rear e-axle L/R torque split.',
    },
    limitations: [
      'Assumes symmetric half-shaft stiffness without torsional twist.',
    ],
    relatedInsightIds: ['insight.ev.reduction-gearbox', 'insight.ev.regenerative-braking'],
    relatedLibraryIds: ['library.module.drivetrain-differential', 'library.module.ev-powertrain'],
  },

  'drivetrain.common.cv-joint': {
    componentId: 'drivetrain.common.cv-joint',
    aliases: ['Constant-Velocity Joint', 'Rzeppa / Tripod Joint'],
    classification: 'Homokinetic Articulated Half-Shaft Coupling',
    overview:
      'Constant-Velocity (CV) joints sit at both ends of independent-suspension half-shafts. Unlike a single U-joint—whose output speed oscillates twice per turn when angled—a Rzeppa ball-track CV joint forces its six steel drive balls onto the exact angle-bisecting plane, guaranteeing omega_out = omega_in smoothly even across 45-degree front steering lock and full suspension travel.',
    internalAnatomy: {
      summary: 'Outer bell housing, inner race, six precision steel balls in a fenestrated cage, and sealed elastomer grease boot.',
      parts: [
        { name: 'Rzeppa Ball-Track Assembly', role: 'Bisects articulation angle so input and output shaft speeds stay strictly identical.', construction: 'Induction-hardened steel races and chrome-steel balls packed in MoS2 grease.' },
        { name: 'Plunging Tripod (Inboard)', role: 'Allows axial telescoping as the suspension arm arcs up and down.', construction: 'Three needle-roller trunnions inside a slotted tulip housing.' },
      ],
      representation3dNote: 'Rendered as dark articulated joint boots at the inboard differential and outboard hub ends of driven half-shafts.',
    },
    workingPrincipleSteps: [
      'Inboard plunging CV joint slides axially as the wheel hub moves vertically over bumps.',
      'Outboard fixed Rzeppa joint maintains pure 1:1 constant angular velocity across large front steering angles.',
      'Together they eliminate steering-wheel torque shudder in FWD, AWD, 4WD, and EV platforms.',
    ],
    parameters: [
      { name: 'CV Joint Stage Efficiency', symbol: '\\eta_{\\mathrm{cv}}', unit: '-', meaning: 'Mechanical transmission efficiency across inboard and outboard CV joints.', effectOnSystem: 'Typically ~99% (0.99) per half-shaft pass.', typicalRange: '~0.99 (99% reference)', role: 'vehicle_spec' },
    ],
    equationIds: ['eq.powertrain.gearbox-torque'],
    systemRelationships: {
      upstreamSummary: 'Connects to differential side gears (inboard) and half-shaft bar.',
      downstreamSummary: 'Engages wheel hub bearing splines (outboard).',
      energyOrSignalFlow: 'Homokinetic articulated shaft torque transfer.',
    },
    limitations: [
      'Articulation-angle dependence of CV boot/ball friction (~1% nominal) is held constant at 0.99 efficiency.',
    ],
    relatedInsightIds: ['insight.powertrain.drivetrain-efficiency', 'insight.architecture.fwd'],
    relatedLibraryIds: ['library.module.drivetrain-differential'],
  },

  'drivetrain.common.axle-shaft-front-left': {
    componentId: 'drivetrain.common.axle-shaft-front-left',
    aliases: ['FL Half-Shaft', 'Front-Left Drive Axle'],
    classification: 'Driven Wheel Torque Shaft',
    overview:
      'The front-left half-shaft transmits the front differential’s left-side output torque T_wheel,FL directly into the front-left wheel hub bearing. Active in ICE-FWD, ICE-AWD, ICE-4WD (4H/4L), EV-FWD, and EV-DUAL-AWD, it carries both forward propulsion and (on EVs) regenerative braking torque.',
    internalAnatomy: {
      summary: 'Solid induction-hardened alloy steel bar splined at both ends to inboard tripod and outboard Rzeppa CV joints.',
      parts: [
        { name: 'Splined Alloy Steel Shaft', role: 'Transfers full front-left wheel torque across steering and jounce articulation.', construction: 'Heat-treated 4140/4340 alloy steel.' },
      ],
      representation3dNote: 'Rendered spanning transversely from the front differential to the front-left wheel hub on front-driven platforms.',
    },
    workingPrincipleSteps: [
      'Splined into front differential left side gear.',
      'Delivers T_wheel,FL across CV joints into FL hub; capped by mu_FL * Fz_FL * r_eff under Open diff mode.',
    ],
    parameters: [
      { name: 'Front-Left Wheel Torque', symbol: 'T_{\\mathrm{wheel},FL}', unit: 'N·m', meaning: 'Torque transmitted to FL tire.', effectOnSystem: 'Shown live in Powertrain Simulator per-wheel table.', typicalRange: '0–1,300+ N·m', role: 'derived_output' },
    ],
    equationIds: ['eq.powertrain.tractive-force', 'eq.powertrain.open-diff'],
    systemRelationships: {
      upstreamSummary: 'Driven by active front differential left side gear.',
      downstreamSummary: 'Drives front-left wheel hub & bearing unit.',
      energyOrSignalFlow: 'Transverse mechanical wheel torque delivery.',
    },
    limitations: [
      'Half-shaft torsional twist and unequal-length FWD wind-up torque steer are not modeled in V1.',
    ],
    relatedInsightIds: ['insight.powertrain.differential-operation', 'insight.architecture.fwd'],
    relatedLibraryIds: ['library.module.drivetrain-differential'],
    simulatorLink: { tab: 'powertrain', label: 'Inspect Per-Wheel FL Torque', configId: 'vehicle.config.ice-fwd' },
  },

  'drivetrain.common.axle-shaft-front-right': {
    componentId: 'drivetrain.common.axle-shaft-front-right',
    aliases: ['FR Half-Shaft', 'Front-Right Drive Axle'],
    classification: 'Driven Wheel Torque Shaft',
    overview:
      'The front-right half-shaft transmits right-side front differential torque T_wheel,FR to the front-right wheel hub across inboard/outboard CV joints. Comparing FL vs. FR torque under split-mu surface settings demonstrates Open vs. LSD vs. Locked differential behavior immediately.',
    internalAnatomy: {
      summary: 'Solid alloy steel shaft with splined CV joints and optional vibration-damping intermediate bearing on transverse layouts.',
      parts: [
        { name: 'Alloy Steel Half-Shaft', role: 'Carries FR wheel propulsion and front EV regeneration torque.', construction: 'Induction-hardened alloy steel.' },
      ],
      representation3dNote: 'Rendered spanning from the front differential to the front-right wheel hub on front-driven platforms.',
    },
    workingPrincipleSteps: [
      'Receives right-side differential output torque.',
      'Delivers T_wheel,FR cleanly across steering lock into the FR hub.',
    ],
    parameters: [
      { name: 'Front-Right Wheel Torque', symbol: 'T_{\\mathrm{wheel},FR}', unit: 'N·m', meaning: 'Torque delivered to FR tire.', effectOnSystem: 'Under LSD/Locked split-mu, FR on dry asphalt carries higher torque than FL on ice.', typicalRange: '0–1,300+ N·m', role: 'derived_output' },
    ],
    equationIds: ['eq.powertrain.tractive-force', 'eq.powertrain.lsd-diff'],
    systemRelationships: {
      upstreamSummary: 'Driven by active front differential right side gear.',
      downstreamSummary: 'Drives front-right wheel hub & bearing unit.',
      energyOrSignalFlow: 'Transverse mechanical wheel torque delivery.',
    },
    limitations: [
      'Assumes symmetric stiffness and zero intermediate-shaft wind-up.',
    ],
    relatedInsightIds: ['insight.powertrain.differential-operation', 'insight.architecture.fwd'],
    relatedLibraryIds: ['library.module.drivetrain-differential'],
  },

  'drivetrain.common.axle-shaft-rear-left': {
    componentId: 'drivetrain.common.axle-shaft-rear-left',
    aliases: ['RL Half-Shaft', 'Rear-Left Drive Axle'],
    classification: 'Driven Rear Wheel Torque Shaft',
    overview:
      'Active on ICE-RWD, ICE-AWD, ICE-4WD, EV-RWD, and EV-DUAL-AWD, the rear-left axle shaft carries left-side rear differential torque T_wheel,RL into the rear-left wheel hub, capitalizing on extra rear tire normal load generated during forward acceleration.',
    internalAnatomy: {
      summary: 'Solid hardened steel axle shaft with inboard and outboard CV joints (or flanged semi-floating axle in rigid 4WD beams).',
      parts: [
        { name: 'Rear Half-Shaft Bar', role: 'Transfers launch and steady-state torque from rear differential to RL hub.', construction: 'Forged alloy steel shaft.' },
      ],
      representation3dNote: 'Rendered between the rear differential and rear-left wheel hub on rear-driven configurations.',
    },
    workingPrincipleSteps: [
      'Couples rear differential left side gear to RL wheel hub splines.',
      'Transfers forward propulsion torque and EV rear-axle regenerative braking torque.',
    ],
    parameters: [
      { name: 'Rear-Left Wheel Torque', symbol: 'T_{\\mathrm{wheel},RL}', unit: 'N·m', meaning: 'Torque applied at RL wheel hub.', effectOnSystem: 'Directly reported in Powertrain Simulator wheel table.', typicalRange: '0–1,300+ N·m', role: 'derived_output' },
    ],
    equationIds: ['eq.powertrain.tractive-force', 'eq.powertrain.open-diff'],
    systemRelationships: {
      upstreamSummary: 'Driven by active rear differential left side gear.',
      downstreamSummary: 'Drives rear-left wheel hub.',
      energyOrSignalFlow: 'Transverse rear wheel torque delivery.',
    },
    limitations: [
      'Shaft torsional elasticity and shock-load wind-up are omitted in V1.',
    ],
    relatedInsightIds: ['insight.architecture.rwd', 'insight.powertrain.differential-operation'],
    relatedLibraryIds: ['library.module.drivetrain-differential'],
    simulatorLink: { tab: 'powertrain', label: 'Inspect Per-Wheel RL Torque', configId: 'vehicle.config.ice-rwd' },
  },

  'drivetrain.common.axle-shaft-rear-right': {
    componentId: 'drivetrain.common.axle-shaft-rear-right',
    aliases: ['RR Half-Shaft', 'Rear-Right Drive Axle'],
    classification: 'Driven Rear Wheel Torque Shaft',
    overview:
      'Active on ICE-RWD, ICE-AWD, ICE-4WD, EV-RWD, and EV-DUAL-AWD, the rear-right axle shaft transfers right-side rear differential output into the rear-right wheel hub across suspension travel.',
    internalAnatomy: {
      summary: 'Hardened alloy steel shaft coupling rear differential right side gear to RR hub.',
      parts: [
        { name: 'Rear Half-Shaft Bar', role: 'Carries RR wheel propulsion and rear EV regeneration torque.', construction: 'Forged alloy steel shaft.' },
      ],
      representation3dNote: 'Rendered between the rear differential and rear-right wheel hub on rear-driven configurations.',
    },
    workingPrincipleSteps: [
      'Receives right-side output from the rear differential.',
      'Transmits T_wheel,RR across suspension jounce/rebound into the RR hub.',
    ],
    parameters: [
      { name: 'Rear-Right Wheel Torque', symbol: 'T_{\\mathrm{wheel},RR}', unit: 'N·m', meaning: 'Torque applied at RR wheel hub.', effectOnSystem: 'Demonstrates asymmetric LSD/Locked torque biasing under split-mu testing.', typicalRange: '0–1,300+ N·m', role: 'derived_output' },
    ],
    equationIds: ['eq.powertrain.tractive-force', 'eq.powertrain.lsd-diff'],
    systemRelationships: {
      upstreamSummary: 'Driven by active rear differential right side gear.',
      downstreamSummary: 'Drives rear-right wheel hub.',
      energyOrSignalFlow: 'Transverse rear wheel torque delivery.',
    },
    limitations: [
      'Rigid torsional coupling assumed in V1.',
    ],
    relatedInsightIds: ['insight.architecture.rwd', 'insight.powertrain.differential-operation'],
    relatedLibraryIds: ['library.module.drivetrain-differential'],
  },
};
