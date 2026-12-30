import type { InsightEnrichment } from './insightDetailsA';

export const INSIGHT_ENRICHMENT_CD: Record<string, InsightEnrichment> = {
  // Group C: Vehicle Dynamics (10)
  'insight.dynamics.longitudinal': {
    background:
      'A vehicle moving along a straight road accelerates only when total wheel tractive thrust exceeds the combined resistances of air, tire hysteresis, and gravity on a slope.',
    corePrinciple:
      'Newton’s second law along the longitudinal axis gives a_x = (F_tractive - F_drag - F_rolling - F_grade) / m, integrated over time using RK4.',
    extraExplanation:
      'At standstill (v_x = 0), aerodynamic drag is zero, so almost 100% of excess tractive force accelerates the vehicle—limited initially only by prime mover torque and tire friction cap mu*F_z. As speed builds, F_drag climbs quadratically until F_net reaches zero at theoretical top speed. At v_x = 0, rolling resistance behaves as static holding friction so a parked car does not creep backward on flat ground.',
    workedSteps: [
      'Given F_tractive = 4,000 N, F_drag = 340 N, F_rolling = 161.44 N, F_grade = 0 N, m = 1,500 kg.',
      'Sum net longitudinal force: F_net = 4,000 - 340 - 161.44 - 0 = 3,498.56 N.',
      'Divide by vehicle mass: a_x = 3,498.56 / 1,500 = 2.332 m/s^2 (~0.238 g).',
    ],
    workedInterpretation: 'Every 100 kg of added passenger or battery mass directly lowers longitudinal acceleration by ~6–7% for the same tractive force.',
    practicalApplication:
      'Lightweight aluminum/AHSS body structures improve launch responsiveness, braking, and energy consumption simultaneously.',
    systemRelationships:
      'Connects Powertrain tractive output (`F_tractive`) to tire contact patches, body aero (`C_d * A`), and road slope (`theta`).',
    assumptionsAndLimitations: [
      'Baseline V1 treats vehicle mass m as rigid translational inertia without rotating wheel/flywheel effective mass factor (1 + delta_m).',
    ],
    relatedLibraryIds: ['library.module.vehicle-dynamics'],
    tab: 'dynamics',
    subTab: 'longitudinal',
  },

  'insight.dynamics.aero-drag': {
    background:
      'At urban speeds below 50 km/h, rolling resistance dominates road load; above ~70–80 km/h, pushing ambient air aside creates a dynamic pressure force that grows rapidly with the square of speed.',
    corePrinciple:
      'Aerodynamic drag force scales as v_x^2 (F_drag = 0.5*rho*C_d*A*v_x*|v_x|), which means mechanical power required to overcome drag scales with the CUBE of speed (P_drag = F_drag * v_x ~ v_x^3).',
    extraExplanation:
      'This cubic power law explains two huge automotive engineering realities: (1) doubling cruising speed from 60 km/h to 120 km/h increases aerodynamic power demand by 8x (2^3), slashing EV highway range; and (2) achieving +20% higher top speed requires roughly +73% (1.2^3) more peak power!',
    workedSteps: [
      'Given rho = 1.225 kg/m^3, C_d = 0.28, A = 2.20 m^2, v_x = 30.0 m/s (108 km/h).',
      'Compute drag force: F_drag = 0.5 * 1.225 * 0.28 * 2.20 * (30.0)^2 = 339.57 N.',
      'Compute aerodynamic power: P_drag = 339.57 * 30.0 = 10,187 W (10.19 kW).',
      'Compare at 60.0 m/s (216 km/h): F_drag = 1,358.3 N (4x) and P_drag = 81.50 kW (8x)!',
    ],
    workedInterpretation: 'At 108 km/h, aerodynamic drag alone absorbs >10 kW before rolling resistance or drivetrain losses.',
    practicalApplication:
      'Active grille shutters, smooth underbody battery trays, and low C_d (~0.25) silhouettes extend EV highway range dramatically.',
    systemRelationships:
      'Governed by exterior body silhouette (`C_d`, `A`) and ambient air density (`rho`).',
    assumptionsAndLimitations: [
      'Assumes still ambient air (zero headwind/crosswind) and speed-independent constant drag coefficient C_d.',
    ],
    relatedLibraryIds: ['library.module.vehicle-dynamics'],
    tab: 'dynamics',
    subTab: 'longitudinal',
  },

  'insight.dynamics.rolling-resistance': {
    background:
      'Even on a perfectly flat, windless road, pneumatic tires resist motion because rubber tread and sidewall plies deform viscoelastically at the contact patch and recover slightly less energy on exit than was spent compressing them on entry.',
    corePrinciple:
      'Rolling resistance scales with normal load (F_rolling = C_rr * m * g * cos(theta)), whereas hill gradient adds a direct gravity component F_grade = m * g * sin(theta).',
    extraExplanation:
      'While passenger radial tires exhibit low C_rr (~0.010–0.012, roughly 1% of vehicle weight), even a modest 10% uphill grade (sin(theta) ~ 0.0995) adds ~10x more resistance than rolling resistance! Conversely, driving downhill (theta < 0) turns F_grade negative, assisting acceleration or feeding EV regenerative braking.',
    workedSteps: [
      'Given m = 1,500 kg, g = 9.81 m/s^2, C_rr = 0.011, and 10% road grade (tan(theta) = 0.10 -> sin(theta) = 0.09950, cos(theta) = 0.9950).',
      'Rolling resistance: F_rolling = 0.011 * 1500 * 9.81 * 0.9950 = 161.06 N.',
      'Grade force: F_grade = 1500 * 9.81 * 0.09950 = 1,464.2 N.',
    ],
    workedInterpretation: 'A 10% climb adds ~1,464 N of gravity resistance—nearly nine times larger than tire rolling resistance.',
    practicalApplication:
      'Low-rolling-resistance silica tire compounds (C_rr ~ 0.008–0.010) and 4L transfer cases address urban cruise range and steep off-road climbs respectively.',
    systemRelationships:
      'Links `vehicle.wheel.tire` hysteresis (`C_rr`), vehicle mass (`m`), and road elevation gradient (`theta`).',
    assumptionsAndLimitations: [
      'Uses constant speed-independent C_rr; real tire rolling resistance rises gradually above ~120 km/h and rises sharply at low tire inflation.',
    ],
    relatedLibraryIds: ['library.module.vehicle-dynamics', 'library.module.tire-traction'],
    tab: 'dynamics',
    subTab: 'longitudinal',
  },

  'insight.dynamics.tire-friction': {
    background:
      'A high-output engine or 310 N·m electric motor cannot accelerate a car faster than its tires can grip the pavement. Peak horizontal force is strictly capped at each tire contact patch.',
    corePrinciple:
      'Peak horizontal tire force obeys Amontons-Coulomb friction scaling F_max = mu * F_z, where mu reflects road surface conditions and F_z is instantaneous normal load.',
    extraExplanation:
      'On dry asphalt (mu = 0.90), a tire supporting 4,000 N delivers up to 3,600 N of force. On glare ice (mu = 0.15), that exact same tire drops to 600 N—meaning even gentle throttle in 1st gear saturates the contact patch into wheelspin. Only increasing normal load F_z on driven axles or engaging additional driven wheels (AWD/4WD/EV-DUAL) raises total vehicle traction.',
    workedSteps: [
      'Given F_z = 4,000 N on one wheel.',
      'On Dry Asphalt (mu = 0.90): F_max = 0.90 * 4,000 = 3,600 N.',
      'On Packed Snow (mu = 0.30): F_max = 0.30 * 4,000 = 1,200 N.',
      'On Ice (mu = 0.15): F_max = 0.15 * 4,000 = 600 N (83% grip loss vs dry asphalt).',
    ],
    workedInterpretation: 'On ice, adding engine horsepower yields zero extra acceleration—only all-wheel traction utilization and smooth torque modulation help.',
    practicalApplication:
      'Traction Control Systems (TCS) and winter tread siping keep tire force near peak adhesion rather than spinning wildly past peak slip.',
    systemRelationships:
      'Connects `vehicle.wheel.contact-patch` normal load F_z (from weight transfer) to differential torque caps and braking limits.',
    assumptionsAndLimitations: [
      'Assumes constant mu independent of normal load F_z (neglects real tire load sensitivity where peak mu tapers slightly at very high F_z).',
    ],
    relatedLibraryIds: ['library.module.tire-traction'],
    tab: 'dynamics',
    subTab: 'traction',
  },

  'insight.dynamics.weight-transfer': {
    background:
      'When a vehicle accelerates, brakes, or corners, inertial forces act through the center of gravity (height h above ground) while tire reaction forces act at ground level (z = 0)—creating a pitch or roll couple that redistributes vertical load across the four tires.',
    corePrinciple:
      'Longitudinal load transfer equals Delta Fz_long = m*a_x*h / L and lateral load transfer equals Delta Fz_lat = m*a_y*h / t, while total vertical load across all four tires always remains conserved (sum F_z = m*g*cos(theta)).',
    extraExplanation:
      'Note that "weight transfer" does NOT require soft suspension squat or body roll—even a completely rigid go-kart transfers identical Delta Fz = m*a_x*h/L! Lowering CG height h (like EV floorpan battery trays at h = 0.48 m), lengthening wheelbase L, or widening track width t reduces load transfer—preserving higher combined tire grip and raising rollover resistance.',
    workedSteps: [
      'Given m = 1,500 kg, h = 0.54 m, L = 2.70 m, t = 1.56 m, accelerating at a_x = +5.0 m/s^2 (a_y = 0).',
      'Longitudinal transfer: Delta Fz_long = (1500 * 5.0 * 0.54) / 2.70 = 1,500 N.',
      'Assuming 50/50 static split (7,358 N per axle): Rear axle rises to 8,858 N (+750 N/wheel); Front axle drops to 5,858 N (-750 N/wheel).',
      'Check conservation: 8,858 + 5,858 = 14,716 N = 1500 * 9.81 N.',
    ],
    workedInterpretation: 'Hard acceleration adds 1,500 N to the rear axle (helping RWD) while unloading the front axle by 1,500 N (hurting FWD).',
    practicalApplication:
      'Low-slung EV skateboard packs reduce lateral and longitudinal weight transfer, improving braking stability and cornering margins.',
    systemRelationships:
      'Feeds instantaneous wheel normal loads `F_z[0..3]` directly into differential torque caps, braking lock limits, and friction circles.',
    assumptionsAndLimitations: [
      'Quasi-static rigid model; assumes 50/50 front-rear lateral roll stiffness split and omits roll-center heights and pitch/heave spring lag.',
    ],
    relatedLibraryIds: ['library.module.vehicle-dynamics', 'library.module.tire-traction'],
    tab: 'dynamics',
    subTab: 'braking',
  },

  'insight.dynamics.lateral-bicycle': {
    background:
      'To analyze vehicle cornering and directional stability mathematically without solving 20+ suspension links, automotive engineers collapse left and right tires onto single front and rear centerline wheels—creating the classic 2-DOF linear bicycle model.',
    corePrinciple:
      'Tracking lateral body velocity v_y and yaw rate r balances lateral acceleration m*(v_y_dot + v_x*r) = F_yf + F_yr and yaw moment I_z*r_dot = a*F_yf - b*F_yr.',
    extraExplanation:
      'Steered front tires point at angle delta while moving along local velocity vector (v_x, v_y + a*r), producing front slip angle alpha_f = delta - (v_y + a*r)/v_x. Rear tires experience alpha_r = -(v_y - b*r)/v_x. Multiplying by axle cornering stiffnesses C_af, C_ar yields lateral forces F_yf, F_yr. Below v_x = 1.0 m/s, KINERA switches smoothly to kinematic Ackermann steering to avoid dividing by zero.',
    workedSteps: [
      'Given axle cornering stiffness C_alpha = 55,000 N/rad and slip angle alpha = 0.04 rad (2.29 deg).',
      'Verify linear bound: |2.29 deg| <= 6.0 deg linear tire region.',
      'Compute linear cornering force: F_y = 55,000 * 0.04 = 2,200 N.',
    ],
    workedInterpretation: 'Even 2.3 degrees of tire carcass slip angle generates 2.2 kN of lateral turning force on an axle.',
    practicalApplication:
      'Forms the core state-space plant model used inside Electronic Stability Control (ESC) and autonomous lane-keeping controllers.',
    systemRelationships:
      'Driven by `vehicle.steering.rack-pinion` angle delta and `vehicle.wheel.tire` cornering stiffnesses `C_af`, `C_ar`.',
    assumptionsAndLimitations: [
      'Valid strictly in the small-angle linear regime (|alpha| <= 6 deg, |a_y| <= 0.4 g); KINERA emits a warning whenever simulation exceeds these bounds.',
    ],
    relatedLibraryIds: ['library.module.vehicle-dynamics'],
    tab: 'dynamics',
    subTab: 'lateral',
  },

  'insight.dynamics.yaw-response': {
    background:
      'When a driver turns the steering wheel abruptly into a corner (step-steer), the car does not snap instantaneously onto a circle—its heading rate (yaw rate r) and sideslip angle (beta = arctan(v_y / v_x)) evolve dynamically before reaching steady state.',
    corePrinciple:
      'Front cornering force builds immediately upon steer delta, applying yaw torque a*F_yf that swings the nose inward until rear slip angle alpha_r grows enough to balance yaw moment a*F_yf = b*F_yr.',
    extraExplanation:
      'Because tire damping terms scale inversely with forward speed (C_alpha / v_x), higher highway speeds reduce effective yaw damping ratio. On a step-steer input at 20–35 m/s, yaw rate exhibits slight overshoot before settling smoothly onto steady-state curvature r_ss = v_x * delta / (L + K_us * v_x^2).',
    workedSteps: [
      'Given ICE-RWD: L = 2.70 m, K_us = +0.001622 rad/(m/s^2), v_x = 20 m/s, delta = 0.03 rad.',
      'Compute steady-state denominator: L + K_us * v_x^2 = 2.70 + 0.001622 * 400 = 3.3488 m.',
      'Steady-state yaw rate: r_ss = (20 * 0.03) / 3.3488 = 0.1792 rad/s (10.27 deg/s).',
      'Resulting steady lateral acceleration: a_y = v_x * r_ss = 20 * 0.1792 = 3.58 m/s^2 (0.365 g).',
    ],
    workedInterpretation: 'Notice how K_us * v_x^2 reduces yaw rate slightly below the pure geometric Ackermann rate (v_x*delta/L = 0.222 rad/s), keeping high-speed steering calm.',
    practicalApplication:
      'Chassis engineers tune yaw inertia I_z (keeping heavy components like EV batteries centralized inside the wheelbase) to sharpen transient yaw turn-in.',
    systemRelationships:
      'Integrates `eq.dynamics.bicycle-yaw` and `eq.dynamics.bicycle-lateral` to trace 2D world trajectory (X, Y).',
    assumptionsAndLimitations: [
      'Transient roll dynamics, steering rack lash, and tire relaxation length are omitted in the 2-DOF planar ODE.',
    ],
    relatedLibraryIds: ['library.module.vehicle-dynamics'],
    tab: 'dynamics',
    subTab: 'lateral',
  },

  'insight.dynamics.understeer-oversteer': {
    background:
      'Why do nearly all production cars naturally widen their turn radius slightly as cornering speed rises (understeer) rather than snapping inward into a spin (oversteer)? The answer lies in the understeer gradient K_us.',
    corePrinciple:
      'K_us = (m*b)/(L*C_af) - (m*a)/(L*C_ar) compares front axle compliance per Newton against rear axle compliance: K_us > 0 yields stable understeer, K_us = 0 neutral steer, and K_us < 0 unstable oversteer above critical speed v_crit.',
    extraExplanation:
      'Shifting CG forward (smaller a, larger b) loads the front axle more heavily relative to front stiffness, making alpha_f > alpha_r (K_us > 0). Conversely, heavy rear cargo or softer rear tires can push K_us negative—creating a critical speed v_crit = sqrt(-L / K_us) where yaw gain diverges to infinity and the vehicle spins unless counter-steered.',
    workedSteps: [
      'Given m = 1,500 kg, L = 2.70 m, a = 1.15 m, b = 1.55 m, C_af = 55,000 N/rad, C_ar = 60,000 N/rad.',
      'Front term: (1500 * 1.55) / (2.70 * 55,000) = 2325 / 148,500 = 0.015657 rad/(m/s^2).',
      'Rear term: (1500 * 1.15) / (2.70 * 60,000) = 1725 / 162,000 = 0.010648 rad/(m/s^2).',
      'Subtract: K_us = 0.015657 - 0.010648 = +0.005008 rad/(m/s^2) (+5.01 mrad/(m/s^2)) -> Stable Understeer.',
    ],
    workedInterpretation: 'Every +1 m/s^2 increase in lateral acceleration requires +5.01 mrad (+0.29 deg) additional front road-wheel steer to hold the same radius.',
    practicalApplication:
      'Wider rear tires (higher C_ar), stiffer front anti-roll bars, and front-biased static mass keep production platforms safely in mild understeer.',
    systemRelationships:
      'Couples CG position (`a`, `b`), vehicle mass (`m`), and front/rear tire cornering stiffnesses (`C_af`, `C_ar`).',
    assumptionsAndLimitations: [
      'Steady-state linear constant K_us; nonlinear tire saturation at high g can induce terminal understeer or lift-off oversteer not captured by linear C_alpha.',
    ],
    relatedLibraryIds: ['library.module.vehicle-dynamics'],
    tab: 'dynamics',
    subTab: 'lateral',
  },

  'insight.dynamics.braking': {
    background:
      'Stopping distance does NOT scale linearly with speed—because kinetic energy equals 0.5 * m * v_0^2, doubling driving speed requires dissipating FOUR TIMES as much energy across the brakes and tires.',
    corePrinciple:
      'Ideal constant-deceleration stopping distance equals d = v_0^2 / (2*|a|), while real stops depend on dynamic forward load transfer, front/rear brake bias, and whether ABS prevents wheel lockup.',
    extraExplanation:
      'In a time-stepped stop, aerodynamic drag assists braking at high speed while forward load transfer loads front tires and unloads rear tires. If front brake bias (default 70%) matches dynamic weight distribution, both axles approach grip together. Without ABS (`absConceptualEnabled = false`), exceeding mu*F_z drops locked axle force to 0.80*mu*F_z sliding friction and risks rear-axle yaw spin.',
    workedSteps: [
      'Given initial speed v_0 = 100 km/h = 27.778 m/s and constant deceleration |a| = 8.0 m/s^2.',
      'Compute v_0^2: 27.778^2 = 771.61 m^2/s^2.',
      'Divide by 2*|a|: d = 771.61 / (2 * 8.0) = 48.23 m.',
      'Compare from 50 km/h (13.889 m/s): d = 13.889^2 / 16 = 12.06 m (one-fourth!).',
    ],
    workedInterpretation: 'Halving speed cuts stopping distance by 75%; conversely, small increases in highway speed add disproportionately long stopping zones.',
    practicalApplication:
      'Governs safe following-distance rules, rotor thermal sizing, ABS calibration, and EV regen blending.',
    systemRelationships:
      'Couples `vehicle.braking.*` hydraulics, `vehicle.dynamics.weight-transfer`, and `vehicle.wheel.contact-patch` friction limits.',
    assumptionsAndLimitations: [
      'Excludes driver perception/reaction time (~0.7–1.5 s before pedal contact) and brake hydraulic ramp-up delay.',
    ],
    relatedLibraryIds: ['library.module.braking-stability', 'library.module.tire-traction'],
    tab: 'dynamics',
    subTab: 'braking',
  },

  'insight.dynamics.combined-tire-forces': {
    background:
      'Tires never get a separate grip budget for steering and another for acceleration/braking—every Newton of longitudinal thrust or braking subtracts directly from the total adhesion available to keep the car turning.',
    corePrinciple:
      'The simplified isotropic friction circle requires (F_x / (mu*F_z))^2 + (F_y / (mu*F_z))^2 <= 1, leaving maximum lateral grip F_y,avail = sqrt((mu*F_z)^2 - F_x^2).',
    extraExplanation:
      'This explains classic cornering physics across drivetrains: if a FWD driver floors the throttle mid-turn, F_x consumes the front friction circles, leaving insufficient F_y and pushing the car wide (corner-exit understeer). If an RWD driver does the same on slick pavement, rear F_x saturates the rear circles and swings the tail outward (power oversteer).',
    workedSteps: [
      'Given peak tire grip mu * F_z = 3,600 N, longitudinal demand F_x = 2,400 N, lateral demand F_y = 2,400 N.',
      'Compute normalized longitudinal & lateral ratios: 2400 / 3600 = 0.6667 each.',
      'Evaluate friction circle utilization: Util = sqrt(0.6667^2 + 0.6667^2) = sqrt(0.8889) = 0.9428 (94.3% utilized — High Slip Risk!).',
    ],
    workedInterpretation: 'Even though F_x (67%) and F_y (67%) are individually well below 100%, their vector sum consumes 94.3% of the tire’s total grip circle.',
    practicalApplication:
      'Teaches smooth "trail-braking" release into apexes and progressive throttle application on corner exit.',
    systemRelationships:
      'Unites longitudinal powertrain/braking force `F_x` with 2-DOF bicycle cornering force `F_y` at all four `vehicle.wheel.contact-patch` boundaries.',
    assumptionsAndLimitations: [
      'Explicitly labeled an isotropic circular educational model rather than a Pacejka combined-slip elliptical brush model.',
    ],
    relatedLibraryIds: ['library.module.tire-traction'],
    tab: 'dynamics',
    subTab: 'traction',
  },

  // Group D: EV Engineering (8)
  'insight.ev.battery-architecture': {
    background:
      'An EV traction battery pack stores electrical energy electrochemically at high DC voltage (400 V nominal in KINERA) inside a structural underfloor tray—simultaneously serving as fuel tank and low-CG chassis stiffener.',
    corePrinciple:
      'Energy capacity converts strictly as 1 kWh = 3.6 MJ, while pack terminal voltage sags under load current due to internal series resistance: V_term = V_oc(SOC) - I_batt * R_int.',
    extraExplanation:
      'Using SI Joules (230.4 MJ = 64.0 kWh single-motor; 278.64 MJ = 77.4 kWh dual-motor) keeps all energy calculations dimensionally consistent with power in Watts (1 J = 1 W·s). Because internal Joule heat scales as I_batt^2 * R_int, higher nominal voltage (400 V vs 48 V) carries the same kW power at ~8x lower current and ~64x less resistive heat loss.',
    workedSteps: [
      'Given usable energy rating E_kWh = 64.0 kWh.',
      'Convert hours to seconds: 1 kWh = 1,000 W * 3,600 s = 3,600,000 J (3.6 MJ).',
      'Compute SI energy: E_pack = 64.0 * 3.6e6 = 230,400,000 J (230.4 MJ).',
      'At P_elec = 120 kW, V_oc = 400 V, R_int = 0.065 Ohm -> I_batt = (400 - sqrt(400^2 - 4*0.065*120000))/(2*0.065) = 316.2 A; V_term = 379.4 V.',
    ],
    workedInterpretation: 'Under heavy 120 kW acceleration, internal resistance causes a ~20.6 V terminal sag and dissipates I^2*R_int = 6.5 kW as battery heat.',
    practicalApplication:
      '800 V EV architectures halve current for a given kW, cutting cable mass and enabling faster DC charging.',
    systemRelationships:
      'Connects `ev.battery.cell-module` -> `ev.battery.pack` -> `ev.hv.pdu-cabling` -> traction inverters, while `ev.battery.enclosure` drops CG height h to 0.48 m.',
    assumptionsAndLimitations: [
      'Equivalent Thevenin R_int model without multi-RC transient polarization or temperature-dependent internal resistance rise.',
    ],
    relatedLibraryIds: ['library.module.ev-powertrain'],
    tab: 'powertrain',
  },

  'insight.ev.bms': {
    background:
      'Lithium-ion cells suffer permanent capacity loss or safety hazards if over-discharged below ~2% SOC, over-charged above 100% SOC, or pushed past thermal current limits. The Battery Management System (BMS) enforces real-time operational guardrails.',
    corePrinciple:
      'The BMS integrates total internal pack power -(V_oc * I_batt * Delta t) / E_pack to track SOC, cuts off propulsion at SOC <= 2%, caps discharge power (165 / 240 kW), and tapers regenerative braking above 95% SOC.',
    extraExplanation:
      'Notice the subtle physics in Delta SOC = -(V_oc * I_batt * Delta t) / E_pack: it uses V_oc rather than V_term so internal Joule heat I_batt^2 * R_int is properly deducted from remaining chemical SOC! Above 95% SOC, there is insufficient chemical headroom for high regen current without exceeding cell max voltage (~4.2 V), so the BMS tapers regen smoothly to zero and transfers deceleration to friction brakes.',
    workedSteps: [
      'Given V_oc = 400 V, discharge current I_batt = 150 A, duration Delta t = 60 s, E_pack = 216 MJ (60 kWh example).',
      'Compute total internal chemical energy drawn: Delta E = 400 * 150 * 60 = 3,600,000 J (3.6 MJ = 1.0 kWh).',
      'Compute SOC change: Delta SOC = -3.6e6 / 216e6 = -0.01667 (-1.67% SOC).',
    ],
    workedInterpretation: 'One minute at 60 kW continuous cruise consumes 1.67% of a 60 kWh pack (~3.6 MJ).',
    practicalApplication:
      'Explains why EV drivers feel reduced "one-pedal" regenerative braking right after charging to 100% at the top of a mountain descent.',
    systemRelationships:
      'Supervises `ev.battery.pack` and commands dynamic torque/current ceilings to `ev.inverter.*` and blended brake controllers.',
    assumptionsAndLimitations: [
      'Deterministic energy-integration SOC model; omits cell-imbalance balancing and cold-temperature charge-rate derating.',
    ],
    relatedLibraryIds: ['library.module.ev-powertrain'],
    tab: 'powertrain',
  },

  'insight.ev.inverter': {
    background:
      'Lithium-ion batteries store direct current (DC), whereas AC traction motors require 3-phase variable-frequency alternating current (AC) whose frequency tracks rotor speed and whose amplitude controls torque.',
    corePrinciple:
      'Using six high-speed SiC/IGBT semiconductor switches under Field-Oriented Control (FOC), the traction inverter converts 400 V DC into 3-phase AC at ~96% efficiency—and reverses seamlessly to rectify AC back to DC during regenerative braking.',
    extraExplanation:
      'Unlike an ICE throttle butterfly that restricts airflow and incurs pumping loss, a traction inverter modulates motor torque purely electronically within microseconds, enabling razor-sharp traction control and independent dual-axle torque allocation.',
    workedSteps: [
      'Given motor 3-phase AC electrical input power P_ac = 100,000 W and inverter efficiency eta_inv = 0.96.',
      'During propulsion (DC -> AC): P_dc = P_ac / eta_inv = 100,000 / 0.96 = 104,167 W drawn from the battery bus.',
      'Inverter switching/conduction heat loss: P_loss,inv = 104,167 - 100,000 = 4,167 W (4.17 kW).',
    ],
    workedInterpretation: 'During 100 kW regenerative braking (AC -> DC), 96% reaches the DC bus (96 kW) while 4 kW heats the inverter cold plate.',
    practicalApplication:
      'Silicon Carbide (SiC) MOSFETs reduce switching losses at partial urban cruise loads compared to traditional silicon IGBTs.',
    systemRelationships:
      'Bridges `ev.hv.pdu-cabling` (400 V DC) and `ev.motor.front` / `ev.motor.rear` (3-phase AC).',
    assumptionsAndLimitations: [
      'Constant 96% inverter conversion efficiency across all speeds and loads; PWM switching harmonics are omitted.',
    ],
    relatedLibraryIds: ['library.module.ev-motors-electronics'],
    tab: 'powertrain',
  },

  'insight.ev.pmsm': {
    background:
      'Why do EVs launch smoothly from 0 km/h without a clutch and accelerate smoothly past highway speed without shifting gears? The electromagnetic torque-speed envelope of a Permanent Magnet Synchronous Motor (PMSM) answers both.',
    corePrinciple:
      'Below base angular speed omega_base = P_peak / T_peak, motor torque stays flat at T_peak; above omega_base, field weakening tapers torque hyperbolically as T_max = P_peak / omega while holding constant peak power.',
    extraExplanation:
      'For KINERA’s 310 N·m / 150 kW rear PMSM, omega_base = 150,000 / 310 = 483.87 rad/s (4,621 RPM). From 0 to 4,621 RPM, the inverter delivers full 310 N·m; above 4,621 RPM, stator back-EMF approaches the 400 V DC bus ceiling, so the inverter injects negative d-axis current ("field weakening") to suppress flux and spin cleanly up to 14,000 RPM at constant 150 kW power.',
    workedSteps: [
      'Given T_peak = 320 N·m, P_peak = 150,000 W, omega = 625 rad/s (5,968 RPM).',
      'Find base speed: omega_base = 150,000 / 320 = 468.75 rad/s.',
      'Since 625 > 468.75 rad/s, motor is in constant-power field weakening: T_max = min(320, 150,000 / 625) = 240.0 N·m.',
    ],
    workedInterpretation: 'Even at ~6,000 RPM, the PMSM delivers 240 N·m and full 150 kW—requiring no multi-gear transmission.',
    practicalApplication:
      'High-efficiency interior permanent magnet motors power nearly all modern long-range passenger EVs.',
    systemRelationships:
      'Excited by `ev.inverter.*`, mechanically coupled to `ev.transmission.reduction-gearbox-*`.',
    assumptionsAndLimitations: [
      'Idealized constant-torque + hyperbolic constant-power envelope with 2D empirical efficiency map [0.78, 0.96] (no electromagnetic FEA or thermal derating).',
    ],
    relatedLibraryIds: ['library.module.ev-motors-electronics'],
    tab: 'powertrain',
  },

  'insight.ev.induction-motor': {
    background:
      'While PMSMs achieve highest peak efficiency under load, their spinning permanent magnets induce continuous back-EMF voltage and minor magnetic drag if spun unpowered on a secondary axle.',
    corePrinciple:
      'An AC Induction Motor (ACIM) uses rotor currents induced solely by stator slip—meaning when inverter excitation turns off, rotor magnetism collapses to zero for virtually zero-drag mechanical coasting.',
    extraExplanation:
      'In dual-motor AWD EVs, the rear primary axle typically uses a high-efficiency PMSM for continuous highway cruising, while pairing an AC induction motor (or mechanical disconnect clutch) on the front axle lets the vehicle deliver rapid AWD traction when needed without paying permanent-magnet drag penalties during steady cruise.',
    workedSteps: [
      'Compare unpowered coasting at 110 km/h (~8,200 motor RPM):',
      'Un-disconnected PMSM: spinning NdFeB rotor magnets sweep past stator iron, causing hysteresis/eddy core drag.',
      'Unpowered AC Induction Motor: zero stator excitation -> zero induced rotor bar current -> zero magnetic core drag.',
    ],
    workedInterpretation: 'Dual-motor EVs combine PMSM efficiency on one axle with zero-drag induction (or clutch disconnect) on the secondary axle.',
    practicalApplication:
      'Used as secondary boost axles in dual-motor EV sedans and performance SUVs.',
    systemRelationships:
      'Conceptual alternative motor architecture compared alongside `ev.motor.pmsm` on `EV-DUAL-AWD`.',
    assumptionsAndLimitations: [
      'Included as an educational architectural reference; KINERA’s EV-DUAL-AWD solver executes dual PMSM torque-speed envelopes.',
    ],
    relatedLibraryIds: ['library.module.ev-motors-electronics'],
  },

  'insight.ev.reduction-gearbox': {
    background:
      'A 6-speed manual gearbox exists to keep a narrow-band ICE inside ~1,500–6,500 RPM. When an electric motor delivers full peak torque from 0 RPM and spins smoothly to 14,000 RPM, one fixed gear ratio covers everything from standstill launch to top speed.',
    corePrinciple:
      'A compact two-stage 8.65:1 helical gear reducer multiplies 310 N·m motor torque to ~2,523 N·m at the axle from 0 RPM while scaling 14,000 motor RPM to ~192 km/h.',
    extraExplanation:
      'Eliminating synchronizers, shift forks, and friction clutches cuts mass, packaging volume, cost, and shift-pause torque drops. Note that 8.65:1 represents a deliberate speed-vs-launch engineering compromise: a shorter ratio (e.g. 10:1) boosts launch thrust at the cost of lower top speed at 14,000 RPM.',
    workedSteps: [
      'Given T_motor = 310 N·m, G_red = 8.65, combined mechanical efficiency eta_mech = 0.941 (0.95 * 0.99), r_eff = 0.315 m.',
      'Axle torque at 0 RPM launch: T_axle = 310 * 8.65 * 0.941 = 2,523.3 N·m (F_tractive = 2523.3 / 0.315 = 8,010 N!).',
      'Top wheel speed at 14,000 motor RPM: RPM_wheel = 14,000 / 8.65 = 1,618.5 RPM -> v_max = 2*pi*(1618.5/60)*0.315 = 53.39 m/s (192.2 km/h).',
    ],
    workedInterpretation: 'A single 8.65:1 gearset delivers launch torque rivaling 1st gear in an ICE manual while cruising cleanly to 192 km/h.',
    practicalApplication:
      'High-speed performance EVs occasionally add a 2-speed rear gearbox only when targeting both extreme launch and >250 km/h Autobahn speeds.',
    systemRelationships:
      'Couples `ev.motor.*` directly to `drivetrain.ev.*-differential` inside compact e-axle housings.',
    assumptionsAndLimitations: [
      'Fixed single-speed ratio in V1; multi-speed EV gearboxes are outside V1 scope.',
    ],
    relatedLibraryIds: ['library.module.transmission-systems', 'library.module.ev-powertrain'],
    tab: 'powertrain',
  },

  'insight.ev.regenerative-braking': {
    background:
      'Friction brake pads throw away a vehicle’s hard-earned kinetic energy into atmospheric heat. Electric motors are inherently reversible machines—capable of acting as generators during deceleration to recharge the traction battery.',
    corePrinciple:
      'During regenerative braking, road kinetic energy spins the wheels backward through the e-axle into the motor/inverter, bounded strictly by three limits: (1) motor generator envelope, (2) BMS battery charge rate (tapering above 95% SOC), and (3) driven tire grip mu*F_z.',
    extraExplanation:
      'Any braking demand exceeding what regen can absorb (panic stops, full battery >95% SOC, or undriven-axle braking on EV-FWD/EV-RWD) is seamlessly supplemented by hydraulic friction calipers. Dual-motor EV-DUAL-AWD captures braking energy across both front and rear axles, enabling stronger deceleration recovery—especially important on the front axle which gains F_z during braking.',
    workedSteps: [
      'Consider a 1,680 kg EV-RWD braking from 25 m/s (90 km/h) -> initial kinetic energy E_kin = 0.5 * 1680 * 25^2 = 525,000 J (525 kJ).',
      'Assume 65% of stop deceleration is captured by rear regen at ~82% round-trip mechanical-to-chemical efficiency.',
      'Recovered battery energy: E_rec = 525,000 * 0.65 * 0.82 = 279,825 J (~280 kJ = 77.7 Wh recovered in one stop).',
    ],
    workedInterpretation: 'Urban stop-and-go driving recovers substantial kinetic energy, keeping EV city efficiency remarkably low while extending brake pad life.',
    practicalApplication:
      'Blended brake-by-wire pedals and selectable one-pedal regeneration levels.',
    systemRelationships:
      'Reverses flow along `vehicle.wheel.contact-patch` -> `ev.transmission.reduction-*` -> `ev.motor.*` -> `ev.inverter.*` -> `ev.battery.pack` alongside `vehicle.braking.caliper`.',
    assumptionsAndLimitations: [
      'Low-speed regen cutoff below ~1–2 m/s (where friction brakes complete the full stop hold) is handled seamlessly with zero-crossing clamping.',
    ],
    relatedLibraryIds: ['library.module.braking-stability', 'library.module.ev-powertrain'],
    tab: 'dynamics',
    subTab: 'braking',
  },

  'insight.ev.energy-efficiency': {
    background:
      'Dual-motor AWD EVs eliminate the mechanical center differential and propeller shafts of ICE-AWD, linking front and rear e-axles purely through 400 V DC cables and software torque commands.',
    corePrinciple:
      'In EV-DUAL-AWD, independent front (110 kW / 200 N·m) and rear (150 kW / 310 N·m) inverters split torque dynamically in software while sharing a 240 kW BMS battery discharge ceiling.',
    extraExplanation:
      'Notice the classic EV trade-off visible in KINERA’s Comparison Simulator: EV-DUAL-AWD carries +160 kg more mass than EV-RWD (1,840 kg vs 1,680 kg) and slightly wider frontal area, raising steady cruise Wh/km slightly. On dry or snowy launches, however, driving all four tires with software-tuned F/R split (default 40/60) unlocks dramatically stronger traction.',
    workedSteps: [
      'At steady 100 km/h (27.78 m/s) cruise on flat dry road, road load F_drag + F_rolling ~ 450 N -> P_wheel = 450 * 27.78 = 12.5 kW.',
      'With combined EV motor*inverter*gear efficiency ~0.85, battery draw is 12.5 / 0.85 = 14.7 kW.',
      'Energy intensity: 14,700 W / 100 km/h = 147 Wh/km (vs ~500+ Wh/km fuel thermal equivalent in an ICE at ~30% cruise thermal efficiency).',
    ],
    workedInterpretation: 'EVs use roughly 3–4x less primary onboard energy per km than ICE vehicles primarily because electric drivetrains avoid Carnot/Otto thermal rejection.',
    practicalApplication:
      'Software torque-split maps shift torque rearward under dry launch (maximizing rear load transfer) and balance 50/50 on snow/ice.',
    systemRelationships:
      'Coordinates `ev.hv.pdu-cabling`, dual `ev.inverter.*`, dual `ev.motor.*`, and `ev.bms.controller` power ceiling.',
    assumptionsAndLimitations: [
      'Cruise Wh/km metric excludes cabin HVAC heating/cooling and auxiliary 12 V electronics.',
    ],
    relatedLibraryIds: ['library.module.ev-powertrain', 'library.module.vehicle-architecture'],
    tab: 'comparison',
  },
};
