export interface InsightEnrichment {
  background: string;
  corePrinciple: string;
  extraExplanation: string;
  workedSteps: string[];
  workedInterpretation: string;
  practicalApplication: string;
  systemRelationships: string;
  assumptionsAndLimitations: string[];
  relatedLibraryIds: string[];
  tab?: 'powertrain' | 'dynamics' | 'comparison';
  subTab?: 'longitudinal' | 'lateral' | 'braking' | 'traction';
}

export const INSIGHT_ENRICHMENT_AB: Record<string, InsightEnrichment> = {
  'insight.powertrain.torque-rotational-motion': {
    background:
      'In automotive powertrains, chemical or electrical prime movers generate rotational twisting effort rather than direct straight-line thrust. Because engine tachometers display revolutions per minute (RPM) while Newton-Euler equations require radians per second (rad/s), clean SI unit conversion is the foundation of all powertrain calculations.',
    corePrinciple:
      'Torque T [N·m] measures rotational twisting moment around a shaft axis, whereas angular velocity omega = 2*pi*RPM/60 [rad/s] measures how rapidly that shaft completes angular displacement.',
    extraExplanation:
      'A common engineering misconception is treating torque as an indicator of acceleration without accounting for rotational speed and gear ratio. A high-revving motor producing 150 N·m at 8,000 RPM delivers identical power—and after gearing, identical wheel thrust at a given road speed—as a low-speed engine producing 300 N·m at 4,000 RPM.',
    workedSteps: [
      'Given rotational speed N = 3,000 rev/min.',
      'Convert revolutions to radians: 1 rev = 2*pi rad -> 3,000 * 2*pi = 18,849.56 rad/min.',
      'Convert minutes to seconds: omega = 18,849.56 / 60 = 314.159 rad/s.',
    ],
    workedInterpretation: 'Every 1,000 RPM corresponds to 104.72 rad/s, forming the exact SI multiplier used inside KINERA’s Rust/WASM solver.',
    practicalApplication:
      'Engineers size transmission gear steps so that shifting up keeps engine angular velocity within its high-efficiency, high-torque RPM plateau.',
    systemRelationships:
      'Connects ICE crankshafts and EV rotors upstream to flywheels, clutches, single-speed reducers, and multi-speed gearboxes downstream.',
    assumptionsAndLimitations: [
      'Assumes steady cycle-averaged shaft rotation; cyclic crankshaft firing-pulse torsional oscillations are smoothed by the flywheel.',
      'Ignores shaft torsional twist compliance k_theta.',
    ],
    relatedLibraryIds: ['library.module.automotive-fundamentals', 'library.module.internal-combustion-engine'],
    tab: 'powertrain',
  },

  'insight.powertrain.mechanical-power': {
    background:
      'Vehicle acceleration at a given forward speed v_x is governed by tractive power P_wheel = F_tractive * v_x. Because ideal gears multiply torque by G and divide speed by G, mechanical power P = T * omega remains invariant through any lossless gear stage.',
    corePrinciple:
      'Instantaneous shaft power equals the scalar product of torque and angular velocity: P [W] = T [N·m] * omega [rad/s].',
    extraExplanation:
      'Understanding P = T * omega resolves the classic "torque vs. horsepower" confusion. Wheel torque accelerates the car at a given instant, but wheel torque equals engine torque multiplied by total gear ratio. At any fixed road speed v_x, choosing a lower gear raises engine RPM (raising omega) and multiplies torque, delivering maximum wheel force specifically when the prime mover operates near peak power.',
    workedSteps: [
      'Given T = 205 N·m at N = 4,400 RPM.',
      'Compute angular velocity: omega = (2 * pi * 4,400) / 60 = 460.767 rad/s.',
      'Multiply torque by omega: P = 205 * 460.767 = 94,457 W = 94.46 kW.',
    ],
    workedInterpretation: 'Although 4,400 RPM is peak torque (205 N·m), the engine reaches higher peak power (117.96 kW) at 6,400 RPM because omega grows faster than torque tapers.',
    practicalApplication:
      'Automated shift schedules (such as KINERA’s 6,450 RPM comparison upshift point) hold gears past peak torque up toward peak power to maximize sustained 0–100 km/h acceleration.',
    systemRelationships:
      'Links prime mover torque-speed maps to gearbox ratio selection, drivetrain power loss P_loss = P_in - P_out, and longitudinal road-load balance.',
    assumptionsAndLimitations: [
      'Assumes rigid rotating shafts; kinetic energy stored in accelerating shaft inertia (J * alpha) is omitted in steady-state snapshots.',
    ],
    relatedLibraryIds: ['library.module.automotive-fundamentals', 'library.module.transmission-systems'],
    tab: 'powertrain',
  },

  'insight.powertrain.engine-displacement': {
    background:
      'In naturally aspirated internal combustion engines, cylinder air-breathing capacity per cycle scales directly with total swept volume V_d. Cylinder bore B and piston stroke S establish both displacement and mechanical speed limits.',
    corePrinciple:
      'Swept displacement equals the cross-sectional bore area (pi/4)*B^2 multiplied by piston stroke S and cylinder count N_cyl.',
    extraExplanation:
      'Bore-to-stroke ratio (B/S) strongly shapes engine character. KINERA’s reference 2.0 L inline-four uses a "square" 86 mm x 86 mm geometry (B/S = 1.0), balancing mid-range breathing torque against safe mean piston speeds up to 6,800 RPM (v_p,mean = 2*S*RPM/60 = 19.49 m/s). Oversquare engines (B > S) allow larger valves and higher RPM; undersquare engines (S > B) favor compact combustion chambers and low-RPM torque.',
    workedSteps: [
      'Given B = 0.086 m, S = 0.086 m, N_cyl = 4.',
      'Single-cylinder area: A_p = (pi / 4) * (0.086)^2 = 0.0058088 m^2.',
      'Multiply by stroke and 4 cylinders: V_d = 0.0058088 * 0.086 * 4 = 0.0019982 m^3 (1.998 L).',
    ],
    workedInterpretation: 'Each cylinder sweeps 499.56 cc per stroke, yielding ~102.5 N·m peak torque per liter—typical of modern naturally aspirated spark-ignition engines.',
    practicalApplication:
      'Engine families share bore spacing and vary stroke or cylinder count to hit specific displacement tax brackets and vehicle torque targets.',
    systemRelationships:
      'Defined physically by `ice.engine.block` bore diameter and `ice.engine.crankshaft` throw radius r_c = S/2.',
    assumptionsAndLimitations: [
      'Measures geometric swept volume only; actual trapped air mass depends on volumetric efficiency eta_v, throttle opening, and ambient air density.',
    ],
    relatedLibraryIds: ['library.module.internal-combustion-engine'],
  },

  'insight.powertrain.compression-ratio': {
    background:
      'Not all chemical fuel energy entering an engine becomes shaft work. The geometric compression ratio r_c = (V_d,cyl + V_c) / V_c sets the thermodynamic expansion ratio of the Otto cycle, determining the theoretical upper limit of thermal efficiency.',
    corePrinciple:
      'Higher compression ratio raises peak cycle temperature and expansion ratio, extracting more mechanical work per unit fuel energy before exhaust valves open.',
    extraExplanation:
      'In spark-ignition gasoline engines, raising r_c indefinitely triggers destructive end-gas auto-ignition ("knock"), bounding typical naturally aspirated passenger engines near 10.0:1–11.5:1 (KINERA reference: 10.5:1). Even at peak brake thermal efficiency (~34%), ~66% of gasoline Lower Heating Value (~43 MJ/kg) exits through exhaust enthalpy and liquid cooling.',
    workedSteps: [
      'Assume ideal air-standard Otto cycle with r_c = 10.5 and gamma = 1.35.',
      'Evaluate ideal efficiency: eta_Otto = 1 - 10.5^(1 - 1.35) = 1 - 10.5^(-0.35) = 0.561 (56.1%).',
      'Account for real heat transfer, finite burn duration, and pumping losses (~0.60x factor) -> ~34% peak brake thermal efficiency.',
    ],
    workedInterpretation: 'Real gasoline engines convert roughly one-third of fuel energy into useful crank power at best load, whereas EV battery-to-wheel paths convert ~80–90% of stored electrical energy.',
    practicalApplication:
      'Direct injection, cooled EGR, and Miller/Atkinson valve timing enable higher geometric compression ratios without knock on modern hybrids.',
    systemRelationships:
      'Links cylinder head clearance dome geometry (`ice.engine.cylinder-head`) to cooling radiator heat rejection (`ice.cooling.radiator-loop`) and cruise energy intensity.',
    assumptionsAndLimitations: [
      'Provided as educational thermodynamic context: KINERA V1 computes ICE torque from a calibrated steady-state map and does not simulate in-cylinder chemical kinetics or knock.',
    ],
    relatedLibraryIds: ['library.module.internal-combustion-engine'],
  },

  'insight.powertrain.four-stroke-cycle': {
    background:
      'Unlike an electric motor that applies continuous electromagnetic torque at every rotor angle, a piston engine requires four distinct strokes across two complete crankshaft revolutions (720°) to breathe air, compress it, burn fuel, and expel exhaust.',
    corePrinciple:
      'In a 4-cylinder inline engine with 1-3-4-2 firing order, each cylinder runs 180° out of phase with the next, overlapping strokes so one cylinder is always in its Power stroke.',
    extraExplanation:
      'Stroke 1 (0–180°): Intake valve opens, piston descends drawing air-fuel charge. Stroke 2 (180–360°): All valves close, piston rises compressing charge 10.5:1; spark fires just before TDC. Stroke 3 (360–540°): Expanding gas pushes piston down, delivering positive torque to the crankpin. Stroke 4 (540–720°): Exhaust valve opens, piston sweeps burned gas out. Because valves open once every two crank revolutions, overhead camshafts spin at strictly 0.5x crankshaft RPM.',
    workedSteps: [
      'Given crankshaft speed N_crank = 4,000 RPM.',
      '4-stroke cycle spans 720° = 2 crankshaft revolutions per camshaft revolution.',
      'Camshaft speed N_cam = 4,000 / 2 = 2,000 RPM (firing frequency = 4,000 * 2 / 60 = 133.3 combustion events/s).',
    ],
    workedInterpretation: 'At 4,000 RPM, the engine completes 133 power strokes every second, appearing smooth downstream of the flywheel.',
    practicalApplication:
      'Crankshaft counterweights and dual-mass flywheels absorb the positive/negative torque pulses of individual 180° power strokes before they excite transmission gear rattle.',
    systemRelationships:
      'Coordinates `ice.engine.valvetrain`, `ice.engine.piston`, `ice.engine.connecting-rod`, `ice.engine.crankshaft`, and `ice.clutch.flywheel`.',
    assumptionsAndLimitations: [
      'Cycle-averaged torque lookup smooths instantaneous crank-angle pressure ripple.',
    ],
    relatedLibraryIds: ['library.module.internal-combustion-engine'],
  },

  'insight.powertrain.torque-power-curves': {
    background:
      'An ICE cannot sustain constant torque from 0 RPM like an electric motor. Below ~800 RPM it stalls; across mid-range speeds intake runner acoustics boost cylinder filling; at high RPM valve flow choking and mechanical friction erode torque.',
    corePrinciple:
      'Net flywheel torque blends full-load volumetric torque T_WOT(RPM) and part-throttle pumping/friction drag T_fric(RPM): T_eng = u_th*T_WOT - (1-u_th)*T_fric.',
    extraExplanation:
      'Inspecting KINERA’s 2.0 L WOT table (135 N·m @ 800 RPM -> 205 N·m @ 4,400 RPM -> 176 N·m @ 6,400 RPM -> 162 N·m @ 6,800 RPM) shows why peak torque (4,400 RPM) and peak power (117.96 kW @ 6,400 RPM) occur at different speeds: between 4,400 and 6,400 RPM, omega climbs +45.5% while torque falls only -14.1%, so P = T * omega keeps climbing until 6,400 RPM.',
    workedSteps: [
      'Given u_th = 0.60, T_WOT = 220 N·m, T_fric = 25 N·m (analytical check example).',
      'Compute positive throttle contribution: 0.60 * 220 = 132.0 N·m.',
      'Subtract closed-throttle pumping/friction weighting: (1 - 0.60) * 25 = 10.0 N·m -> T_eng = 132.0 - 10.0 = 122.0 N·m.',
    ],
    workedInterpretation: 'At closed throttle (u_th = 0), T_eng becomes -T_fric, providing natural engine braking downhill.',
    practicalApplication:
      'Turbocharging flattens the mid-range torque plateau by raising intake manifold density artificially.',
    systemRelationships:
      'Governed by `ice.intake.manifold` throttle opening, `ice.fuel.delivery-system` redline fuel cut, and `ice.lubrication.oil-circuit` friction.',
    assumptionsAndLimitations: [
      'Steady-state sea-level curve; excludes cold-start enrichment, turbo spool lag, and altitude air density loss.',
    ],
    relatedLibraryIds: ['library.module.internal-combustion-engine'],
    tab: 'powertrain',
  },

  'insight.powertrain.gear-ratios': {
    background:
      'Because an ICE stalls below ~800 RPM and cuts fuel above 6,800 RPM while road speed spans 0 to 200+ km/h, a multi-ratio gearbox is mandatory to map engine speed into useful wheel speeds and multiply launch force.',
    corePrinciple:
      'A gear pair with ratio G multiplies torque (T_out = T_in * G * eta) and divides rotational speed (RPM_out = RPM_in / |G|) simultaneously.',
    extraExplanation:
      'Total driveline reduction equals G_k * F (plus transfer-case ratio 2.48 in 4WD 4L). In 1st gear (3.62) with final drive F = 3.94, overall multiplication is 14.26:1—turning 205 N·m crank torque into ~2,650 N·m at the axle! In 6th overdrive (0.69), overall ratio drops to 2.72:1, letting the engine cruise quietly at low RPM with reduced friction and pumping loss.',
    workedSteps: [
      'Given RPM_eng = 3,000 rev/min, 3rd gear G = 1.38, final drive F = 3.94.',
      'Compute total reduction: G_total = 1.38 * 3.94 = 5.4372.',
      'Divide engine RPM by G_total: RPM_wheel = 3,000 / 5.4372 = 551.75 rev/min.',
    ],
    workedInterpretation: 'With r_eff = 0.315 m, 551.75 wheel RPM corresponds to v = 2*pi*(551.75/60)*0.315 = 18.20 m/s (65.5 km/h).',
    practicalApplication:
      'Close-ratio sports transmissions cluster 2nd–5th gears tightly to keep the engine near peak power during shifts.',
    systemRelationships:
      'Connects `ice.transmission.manual.gear-set` or `ice.transmission.transaxle` to differentials and tire rolling radius r_eff.',
    assumptionsAndLimitations: [
      'Assumes zero clutch slip and zero longitudinal tire slip when relating engine RPM to vehicle speed.',
    ],
    relatedLibraryIds: ['library.module.transmission-systems'],
    tab: 'powertrain',
  },

  'insight.powertrain.manual-transmission': {
    background:
      'A manual transmission uses parallel constant-mesh helical gear pairs on an input shaft, layshaft, and output mainshaft. Brass/carbon synchronizer cones match shaft speeds smoothly when the driver depresses the clutch and moves the shift lever.',
    corePrinciple:
      'Selecting gear k locks one helical pair to the output shaft, while Neutral (G = 0) leaves all gears freewheeling so zero torque reaches the wheels.',
    extraExplanation:
      'In longitudinal manuals (ICE-RWD/AWD/4WD), 4th gear (1.03:1) routes torque nearly straight through with minimal layshaft tooth loading, achieving the highest gearbox efficiency (96.5%). Reverse uses a third idler gear to reverse output shaft rotation (-3.45:1) at slightly lower efficiency (93%).',
    workedSteps: [
      'Given gearbox input torque T_in = 200 N·m, gear ratio G = 3.50, stage efficiency eta = 0.96.',
      'Apply torque multiplication: T_out = 200 * 3.50 * 0.96 = 672.0 N·m.',
      'Power lost as gear-mesh heat: (1 - 0.96) = 4% of input power.',
    ],
    workedInterpretation: 'Gearboxes amplify torque without creating energy—output speed drops by 3.50x so output power is 96% of input power.',
    practicalApplication:
      'Dual-clutch transmissions (DCTs) automate two parallel manual shafts with wet clutches to eliminate the 0.20 s shift torque interruption.',
    systemRelationships:
      'Fed by `ice.clutch.flywheel` and `ice.clutch.disc-pressure-plate`; feeds driveshaft or differential downstream.',
    assumptionsAndLimitations: [
      'Steady-state simulator assumes synchronized engagement; comparison benchmark applies a 0.20 s zero-throttle shift cut at 6,450 RPM.',
    ],
    relatedLibraryIds: ['library.module.transmission-systems'],
    tab: 'powertrain',
  },

  'insight.powertrain.differential-operation': {
    background:
      'During any turn, the outside wheel traces a wider radius and must spin faster than the inside wheel. Without a differential, a solid rear axle scrubs tires violently on pavement; yet a simple open differential creates a notorious traction trap on split-friction ice/asphalt roads.',
    corePrinciple:
      'Because a bevel open differential acts like a symmetrical balance beam on its spider gears, left and right wheel torques are always equal—and therefore both are capped by whichever wheel has LESS grip: T_L = T_R <= min(T_cap,L, T_cap,R).',
    extraExplanation:
      'An open differential does NOT "send power to the slipping wheel"; rather, the spinning low-grip wheel can support only tiny reaction torque (e.g. 300 N·m on ice), forcing the bevel spider gears to apply that same tiny 300 N·m to the dry-asphalt wheel! A Limited-Slip Differential (LSD) adds internal clutch/helical friction so the high-grip tire can receive up to TBR * T_low + T_preload, while a Locked spool forces omega_L = omega_R so each wheel pulls up to its independent grip limit.',
    workedSteps: [
      'Given T_cap,L = 300 N·m (ice), T_cap,R = 1,800 N·m (asphalt), T_axle = 1,200 N·m.',
      'Open mode: T_L = T_R = min(600, 300, 1800) = 300 N·m -> Total = 600 N·m (50% of axle torque wasted!).',
      'LSD mode (TBR = 2.5, preload = 50 N·m): T_L = 300 N·m, T_R = min(2.5*300 + 50, 1200 - 300, 1800) = 800 N·m -> Total = 1,100 N·m.',
      'Locked mode: T_L = 300 N·m, T_R = min(1200 - 300, 1800) = 900 N·m -> Total = 1,200 N·m.',
    ],
    workedInterpretation: 'Switching from Open to LSD nearly doubles usable traction (600 -> 1,100 N·m) on split-mu surfaces without locking the axle permanently.',
    practicalApplication:
      'Off-road 4WD vehicles provide manual/electric axle lockers for rock crawling, while performance RWD/FWD cars use Torsen or clutch-pack LSDs.',
    systemRelationships:
      'Sits downstream of the final-drive ring gear in every driven front, rear, and e-axle differential.',
    assumptionsAndLimitations: [
      'KINERA models Open, Locked, and a static TBR+preload LSD approximation rather than transient speed-sensing viscous fluid dynamics.',
    ],
    relatedLibraryIds: ['library.module.drivetrain-differential'],
    tab: 'powertrain',
  },

  'insight.powertrain.drivetrain-efficiency': {
    background:
      'Every gear mesh, universal joint, transfer chain, and CV boot converts a small percentage of transmitted mechanical power into heat. Rigorous drivetrain modeling must apply each stage’s efficiency strictly once—never double-counting a gearbox or differential.',
    corePrinciple:
      'Total mechanical efficiency equals the product of active stage efficiencies along the power path: eta_total = eta_trans * eta_transfer * eta_final_drive * eta_cv.',
    extraExplanation:
      'In 4th gear (eta_trans = 0.965): ICE-FWD uses parallel helical final drive (0.96) + CV joints (0.99) -> 0.965 * 0.96 * 0.99 = 91.7%. ICE-RWD adds U-joint/propshaft (0.97) + 90° hypoid bevel (0.955) + CV (0.99) -> ~88.5%. ICE-AWD adds center diff splitting (0.96) + propshafts (0.97) + front/rear hypoids (0.955) + CV (0.99) -> ~84.9%.',
    workedSteps: [
      'Given 100 kW engine shaft output in 4th gear.',
      'ICE-FWD wheel power: 100 kW * 0.917 = 91.7 kW (8.3 kW dissipated as gear/CV heat).',
      'ICE-AWD wheel power: 100 kW * 0.849 = 84.9 kW (15.1 kW dissipated across center diff, dual shafts, and two final drives).',
    ],
    workedInterpretation: 'AWD trades ~6.8 kW of mechanical efficiency (at 100 kW) in exchange for doubling the number of driven tire contact patches on slippery surfaces.',
    practicalApplication:
      'Part-time 4WD transfer cases disconnect the front driveline in 2H highway mode specifically to eliminate parasitic front-axle losses.',
    systemRelationships:
      'Links transmission stage efficiency, transfer case / center differential losses, hypoid vs. helical final drives, and CV joints.',
    assumptionsAndLimitations: [
      'Stage efficiencies are constant nominal values independent of oil temperature, load torque, or vehicle speed.',
    ],
    relatedLibraryIds: ['library.module.drivetrain-differential', 'library.module.vehicle-architecture'],
    tab: 'comparison',
  },

  // Group B: Vehicle Architecture (9)
  'insight.architecture.fwd': {
    background:
      'Front-Wheel Drive (FWD) places a transverse engine, transaxle, and front differential directly between the steered front wheels, freeing cabin floor space and eliminating a heavy longitudinal driveshaft.',
    corePrinciple:
      'Static front weight bias (~60% F / 40% R in ICE-FWD) helps low-speed snow traction, but forward acceleration shifts load rearward off the driven front tires while steering and propulsion share the same front friction circles.',
    extraExplanation:
      'In KINERA’s ICE-FWD (m = 1,380 kg, a = 1.08 m, b = 1.62 m), 60% of static weight sits over the front wheels. However, during a 0.4 g launch, Delta Fz = m*a_x*h/L transfers ~1,073 N off the front axle onto the undriven rear axle—causing front tires to spin earlier on dry asphalt launches than RWD, and consuming front lateral cornering grip if throttled hard mid-corner.',
    workedSteps: [
      'Static front normal load: Fz_F0 = 1380 * 9.81 * (1.62 / 2.70) = 8,123 N (60% of 13,538 N).',
      'At acceleration a_x = 4.0 m/s^2 (h = 0.54 m, L = 2.70 m): Delta Fz = 1380 * 4.0 * 0.54 / 2.70 = 1,104 N.',
      'Dynamic front load drops to 8,123 - 1,104 = 7,019 N (shrinking peak front dry grip by 13.6%).',
    ],
    workedInterpretation: 'Even with high static front weight, hard acceleration unloads the driven front wheels precisely when drive torque peaks.',
    practicalApplication:
      'Dominates compact and midsize passenger sedans due to superior interior packaging, lower cost, and ~91.7% drivetrain efficiency.',
    systemRelationships:
      'Relies on `ice.transmission.transaxle`, `drivetrain.fwd.front-differential`, and Rzeppa `drivetrain.common.cv-joint` shafts.',
    assumptionsAndLimitations: [
      'Unequal-length half-shaft torque-steer compliance is not simulated in V1 planar dynamics.',
    ],
    relatedLibraryIds: ['library.module.vehicle-architecture', 'library.module.transmission-systems'],
    tab: 'comparison',
  },

  'insight.architecture.rwd': {
    background:
      'Rear-Wheel Drive (RWD) mounts the engine longitudinally up front and routes torque rearward through a central tunnel driveshaft to a rear hypoid differential, cleanly decoupling front steering from rear propulsion.',
    corePrinciple:
      'Forward acceleration transfers normal load onto the driven rear axle (+Delta Fz), increasing available rear tire traction as acceleration rises while leaving 100% of front tire grip dedicated to steering.',
    extraExplanation:
      'With a near-50/50 weight balance (ICE-RWD: 48% F / 52% R), RWD handles cleanly with neutral-to-mild understeer. Under hard throttle in low-grip corners, saturating the rear tires’ friction circle causes power oversteer—which skilled drivers balance via counter-steering.',
    workedSteps: [
      'Given ICE-RWD: m = 1,420 kg, h = 0.54 m, L = 2.70 m, a_x = +4.0 m/s^2.',
      'Compute longitudinal weight transfer: Delta Fz = (1420 * 4.0 * 0.54) / 2.70 = +1,136 N.',
      'Static rear load (1420 * 9.81 * 1.296 / 2.70 = 6,687 N) increases by +1,136 N to 7,823 N (+17% grip bonus!).',
    ],
    workedInterpretation: 'RWD gains launch grip as the vehicle accelerates—the exact opposite of FWD launch unloading.',
    practicalApplication:
      'Preferred for high-power sports sedans and balanced performance chassis where front steering purity and launch traction matter most.',
    systemRelationships:
      'Chains `ice.transmission.manual.gear-set`, `drivetrain.common.universal-joint`, `drivetrain.common.driveshaft-main`, and `drivetrain.rwd.rear-differential`.',
    assumptionsAndLimitations: [
      'Carries ~3% extra hypoid bevel loss (~88.5% overall 4th gear efficiency) and intrudes slightly into cabin floor space via the driveshaft tunnel.',
    ],
    relatedLibraryIds: ['library.module.vehicle-architecture', 'library.module.drivetrain-differential'],
    tab: 'comparison',
  },

  'insight.architecture.awd': {
    background:
      'All-Wheel Drive (AWD) continuously sends torque to all four tires via a center differential between the front and rear propeller shafts, maximizing traction across wet, gravel, and snow surfaces.',
    corePrinciple:
      'Driving all four tires utilizes 100% of vehicle normal weight (sum F_z = m*g) for propulsion, roughly doubling slippery-surface acceleration capacity compared to 2WD.',
    extraExplanation:
      'Because a center differential permits front and rear axles to spin at slightly different speeds when turning (front tires travel a larger radius than rear tires), AWD operates safely on high-friction dry pavement at all speeds. The engineering cost is +100–140 kg extra drivetrain hardware and ~84.9% overall efficiency.',
    workedSteps: [
      'On packed snow (mu = 0.30) with m = 1,520 kg (total weight W = 14,911 N):',
      '2WD FWD/RWD utilizes ~50–60% of weight -> max snow thrust ~0.30 * 0.55 * 14,911 = 2,460 N.',
      'AWD utilizes ~100% of weight across 4 contact patches -> max snow thrust ~0.30 * 14,911 = 4,473 N (+82% more launch force!).',
    ],
    workedInterpretation: 'Even though AWD weighs 100–140 kg more than 2WD, its 4-wheel traction ceiling dominates acceleration whenever surface mu < ~0.50.',
    practicalApplication:
      'All-weather passenger crossovers and rally-derived performance sedans.',
    systemRelationships:
      'Branches through `drivetrain.awd.center-differential` to both `drivetrain.awd.front-differential` and `drivetrain.awd.rear-differential`.',
    assumptionsAndLimitations: [
      'Center diff uses configurable torque split without modeling active electronic clutch vectoring.',
    ],
    relatedLibraryIds: ['library.module.vehicle-architecture', 'library.module.drivetrain-differential'],
    tab: 'comparison',
  },

  'insight.architecture.4wd': {
    background:
      'Part-time Four-Wheel Drive (4WD) pairs a rugged body-on-frame ladder chassis with a two-speed transfer case (`2H`, `4H`, `4L`) engineered for severe off-road grades, mud, and towing rather than high-speed paved cornering.',
    corePrinciple:
      'A 4WD transfer case rigidly locks front and rear propeller shafts together in `4H` (1:1) and engages a 2.48:1 planetary low-range gearset in `4L` for extreme wheel torque.',
    extraExplanation:
      'Because there is NO center differential inside a part-time transfer case, `4H` and `4L` force front and rear driveshafts to turn at identical RPM. On loose dirt/snow tires slip harmlessly to relieve angle differences during turns; on high-grip dry asphalt, forced speed mismatch creates severe "driveline wind-up" stress and tire scrub—which is why drivers shift back to `2H` on paved highways.',
    workedSteps: [
      'Given ICE-4WD in 1st gear (G_1 = 3.62), transfer case 4L (G_tc = 2.48), final drive (F = 4.10).',
      'Multiply all three gear reductions: G_total = 3.62 * 2.48 * 4.10 = 36.81 : 1.',
      'At 205 N·m peak engine torque with ~82% multi-stage efficiency: T_wheels ~ 205 * 36.81 * 0.82 = 6,188 N·m (~16,950 N thrust on 0.365 m tires)!',
    ],
    workedInterpretation: '4L multiplies torque nearly 37x—enough to climb extreme off-road slopes exceeding 50% grade when tire grip permits.',
    practicalApplication:
      'Utility off-roaders, expedition trucks, and heavy towing vehicles.',
    systemRelationships:
      'Combines `vehicle.structure.ladder-frame`, `drivetrain.4wd.transfer-case`, and 4.10:1 heavy-duty front/rear differentials.',
    assumptionsAndLimitations: [
      'Driveline wind-up on dry pavement in 4H/4L is communicated via warning/educational context rather than simulated as axle torsional binding torque.',
    ],
    relatedLibraryIds: ['library.module.vehicle-architecture', 'library.module.transmission-systems'],
    tab: 'powertrain',
  },

  'insight.architecture.transaxle': {
    background:
      'When an engine sits transversely across the front bay, power shafts already lie parallel to the front wheel axles—removing the need to bend power 90 degrees through a hypoid bevel gear.',
    corePrinciple:
      'An integrated transaxle combines the 6-speed gearbox, helical final drive, and front differential inside one compact housing with parallel shaft axes.',
    extraExplanation:
      'Parallel helical final-drive gears transmit load mostly via rolling/helical contact (~96% efficiency), avoiding the higher sliding friction of offset 90-degree hypoid bevel gears (~95.5% plus U-joint losses). It also shortens the engine bay, maximizing crash crush space and cabin legroom.',
    workedSteps: [
      'Compare ICE-FWD transaxle final drive (0.96) * CV (0.99) = 0.9504 downstream factor.',
      'Compare ICE-RWD U-joint/shaft (0.97) * hypoid rear diff (0.955) * CV (0.99) = 0.9171 downstream factor.',
      'Transaxle saves ~3.3% of engine power from becoming drivetrain heat.',
    ],
    workedInterpretation: 'Fewer gear turns and zero longitudinal propshaft give transverse transaxles the highest mechanical efficiency among ICE layouts.',
    practicalApplication:
      'Standard packaging across nearly all front-wheel-drive vehicles and mid/rear-engine sports cars.',
    systemRelationships:
      'Unites `ice.transmission.transaxle` and `drivetrain.fwd.front-differential` directly beside the transverse engine.',
    assumptionsAndLimitations: [
      'Assumes constant helical final-drive efficiency (0.96).',
    ],
    relatedLibraryIds: ['library.module.transmission-systems', 'library.module.vehicle-architecture'],
  },

  'insight.architecture.chassis-subframes': {
    background:
      'A vehicle’s chassis must be stiff enough so suspension geometry never flexes unpredictably in corners, yet isolated enough so road bumps and powertrain vibration do not rattle the passenger cabin.',
    corePrinciple:
      'Unibody monocoques integrate body and floor into one lightweight torsion box, ladder frames decouple heavy off-road shock loads, and elastomeric subframes filter suspension/powertrain NVH.',
    extraExplanation:
      'In electric vehicles, bolting a rigid aluminum battery enclosure directly into the unibody floorpan serves a dual purpose: it boosts floor torsional stiffness while dropping center-of-gravity height h down to ~0.48 m (vs 0.54 m in ICE sedans and 0.65 m in ladder-frame 4WD).',
    workedSteps: [
      'Compare Static Stability Factor SSF = t / (2 * h) for track t = 1.56 m:',
      'EV unibody (h = 0.48 m): SSF = 1.56 / (2 * 0.48) = 1.625.',
      '4WD ladder frame (t = 1.60 m, h = 0.65 m): SSF = 1.60 / (2 * 0.65) = 1.231.',
    ],
    workedInterpretation: 'Lower underfloor EV packaging raises static rollover threshold by +32% and sharply reduces cornering weight transfer.',
    practicalApplication:
      'Dedicated EV skateboard platforms maximize crash rigidity and low-CG handling stability.',
    systemRelationships:
      'Connects `vehicle.structure.unibody`, `vehicle.structure.ladder-frame`, `vehicle.structure.front-subframe`, `vehicle.structure.rear-subframe`, and `ev.battery.enclosure`.',
    assumptionsAndLimitations: [
      'V1 treats the chassis as a rigid body; torsional flex stiffness (N·m/deg) and bushing compliance are omitted.',
    ],
    relatedLibraryIds: ['library.module.automotive-fundamentals', 'library.module.vehicle-architecture'],
  },

  'insight.architecture.suspension': {
    background:
      'Tires generate maximum grip only when their contact patches remain pressed evenly against uneven pavement. Suspension isolates the heavy vehicle body from sharp bumps while keeping wheels tracking the road.',
    corePrinciple:
      'Control arms constrain wheel path, coil springs support vertical weight elastically (F_s = k_s * Delta x), dampers dissipate bounce velocity (F_d = c * v_s), and anti-roll bars resist body roll asymmetrically.',
    extraExplanation:
      'Separating spring support from damping dissipation is critical: a spring without a damper bounces endlessly after hitting a pothole, oscillating normal load F_z and causing tire grip to drop momentarily at the top of each bounce. Meanwhile, an anti-roll bar twists only when left and right wheels move oppositely during cornering—adding roll resistance without stiffening straight-line two-wheel bump comfort.',
    workedSteps: [
      'Suppose a corner supports m_corner = 375 kg on a spring k_s = 30,000 N/m.',
      'Static spring deflection under weight: Delta x = (375 * 9.81) / 30,000 = 0.123 m.',
      'Natural ride frequency: f_n = (1 / 2*pi) * sqrt(30,000 / 375) = 1.42 Hz (comfortable passenger range ~1.1–1.5 Hz).',
    ],
    workedInterpretation: 'Matching spring stiffness to corner mass sets ride frequency, while damper valving arrests oscillation within 1–2 cycles.',
    practicalApplication:
      'Stiffening front vs. rear anti-roll bars is a primary chassis tuning lever to shift lateral weight transfer and tune understeer balance.',
    systemRelationships:
      'Links wheel hubs (`vehicle.wheel.hub-bearing`) to front/rear subframes (`vehicle.structure.front-subframe` / `rear-subframe`).',
    assumptionsAndLimitations: [
      'V1 dynamics computes quasi-static normal loads F_z directly rather than running a 4-corner spring-damper vertical heave/pitch/roll ODE solver.',
    ],
    relatedLibraryIds: ['library.module.vehicle-dynamics'],
    tab: 'dynamics',
    subTab: 'braking',
  },

  'insight.architecture.steering': {
    background:
      'To turn a vehicle dynamically at speed, the steering system does not merely point the car like a railcar—it rotates the front tires slightly relative to the vehicle velocity vector to build slip angle alpha_f and lateral tire force F_yf.',
    corePrinciple:
      'The steering column rotates a helical pinion, translating the steering rack laterally to pivot tie rods and rotate front knuckles by road-wheel steer angle delta = delta_sw / G_steer.',
    extraExplanation:
      'Typical passenger rack-and-pinion ratios (~15:1) provide fine steering precision at highway speeds without requiring excessive handwheel effort. In KINERA’s 2-DOF bicycle model, road-wheel angle delta directly drives front slip angle alpha_f = delta - (v_y + a*r)/v_x.',
    workedSteps: [
      'Given driver steering wheel angle delta_sw = 25 deg and overall steering ratio G_steer = 15:1.',
      'Compute road-wheel angle in degrees: delta = 25 / 15 = 1.667 deg.',
      'Convert to SI radians: delta = 1.667 * (pi / 180) = 0.02909 rad.',
    ],
    workedInterpretation: 'Even small road-wheel steer angles (~0.03 rad = 1.7°) generate 0.3–0.4 g cornering acceleration at highway speeds.',
    practicalApplication:
      'Variable-ratio racks and Electric Power Steering (EPS) tailor steering sensitivity between tight parking maneuvers and stable highway lane-keeping.',
    systemRelationships:
      'Chains `vehicle.steering.column-wheel` -> `vehicle.steering.rack-pinion` -> `vehicle.steering.tie-rod` -> front `vehicle.wheel.hub-bearing`.',
    assumptionsAndLimitations: [
      'Simulator uses road-wheel angle delta directly and collapses inner/outer Ackermann geometry into a single centerline steer angle above 1 m/s.',
    ],
    relatedLibraryIds: ['library.module.vehicle-dynamics'],
    tab: 'dynamics',
    subTab: 'lateral',
  },

  'insight.architecture.braking': {
    background:
      'Stopping a 1,500 kg vehicle from 100 km/h dissipates ~579 kJ of kinetic energy—far more power than the engine produces! Hydraulic disc brakes amplify driver foot force via Pascal’s law and convert kinetic energy into rotor heat, while EVs capture much of that energy electrically first.',
    corePrinciple:
      'Braking transfers normal weight onto the front tires and off the rear tires, requiring ~70% front brake bias so front tires work harder while preventing unstable rear axle lockup.',
    extraExplanation:
      'Foot force multiplies through pedal leverage (~4:1) and brake booster (~5:1) into the tandem master cylinder, pressurizing incompressible DOT 4 fluid along dual-diagonal lines through the ABS modulator to caliper pistons. On EVs, brake-by-wire blending commands regenerative motor torque first before engaging friction calipers for excess demand, high-SOC tapering (>95%), or final stop hold.',
    workedSteps: [
      'Consider a 1,500 kg car braking at |a_x| = 8.0 m/s^2 (h = 0.54 m, L = 2.70 m, 50/50 static split).',
      'Static axle loads: Fz_F0 = 7,358 N, Fz_R0 = 7,358 N.',
      'Forward braking load transfer: Delta Fz = (1500 * 8.0 * 0.54) / 2.70 = 2,400 N.',
      'Dynamic loads become Fz_F = 9,758 N (66.3%) and Fz_R = 4,958 N (33.7%)—explaining why ~70% front bias matches tire grip!',
    ],
    workedInterpretation: 'If rear brake bias exceeded ~34% in this stop, the unloaded rear tires would lock first and spin the car.',
    practicalApplication:
      'Electronic Brakeforce Distribution (EBD) and regenerative torque blending dynamically proportion front/rear stopping force across varying cargo loads.',
    systemRelationships:
      'Chains `vehicle.braking.pedal-booster` -> `master-cylinder` -> `abs-modulator` -> `hydraulic-lines` -> `caliper` -> `pads` -> `disc-rotor`.',
    assumptionsAndLimitations: [
      'ABS is modeled as conceptual threshold clamping (0.95*mu*Fz vs 0.80*mu*Fz lock) without high-frequency valve pulsing or rotor thermal fade.',
    ],
    relatedLibraryIds: ['library.module.braking-stability'],
    tab: 'dynamics',
    subTab: 'braking',
  },
};
