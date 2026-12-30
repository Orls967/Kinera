import type { ComponentKnowledge } from '../../types/kinera';

export const STRUCTURE_AND_CHASSIS_KNOWLEDGE: Record<string, ComponentKnowledge> = {
  'vehicle.structure.unibody': {
    componentId: 'vehicle.structure.unibody',
    aliases: ['Monocoque Body-in-White (BIW)', 'Integral Body Structure'],
    classification: 'Primary Load-Bearing Structural Assembly',
    overview:
      'The unibody monocoque shell integrates the floorpan, rockers, A/B/C pillars, roof rails, and front/rear shock towers into a single load-bearing structure. It solves the mass-vs-rigidity trade-off for passenger cars and EVs by turning the entire enclosed cabin volume into a torsionally stiff structural box, serving as the primary mounting datum for subframes, suspension towers, and safety cells across ICE-FWD, ICE-RWD, ICE-AWD, and all EV platforms.',
    internalAnatomy: {
      summary: 'Closed-section stamped sheet-metal beams and panels joined by spot welds, structural adhesives, and laser welds.',
      parts: [
        { name: 'Front & Rear Longitudinal Rails', role: 'Absorb axial crash energy via progressive buckling and support subframe mounts.', construction: 'Tailor-welded high-strength steel (AHSS) or extruded aluminum box sections.' },
        { name: 'Rocker Sills & Central Tunnel / Floorpan', role: 'React global bending and torsional shear across the wheelbase.', construction: 'Multi-chamber closed-section stamped steel; central tunnel omitted or flattened on dedicated EV skateboards.' },
        { name: 'Strut/Shock Towers & Bulkhead', role: 'Transfer vertical spring/damper loads and isolate engine-bay heat/noise from the cabin.', construction: 'Cast aluminum or reinforced multi-layer stamped steel.' },
      ],
      representation3dNote: 'In 3D Vehicle Anatomy, the unibody is represented by a semi-transparent aerodynamic body silhouette whose opacity is controlled by the Shell Transparency slider so internal powertrain and chassis assemblies remain visible.',
    },
    workingPrincipleSteps: [
      'Vertical tire forces entering through suspension springs and dampers flow into the front and rear shock towers and subframe attachment points.',
      'Closed-section rocker sills, roof rails, and floorpan panels distribute bending moments across the wheelbase and resist asymmetric cornering twist (torsion).',
      'Front and rear crumple zones deform progressively during impacts while high-strength B-pillars and roof headers preserve cabin survival space.',
      'Aerodynamic exterior surfaces govern drag force F_drag = 0.5 * rho * C_d * A * v^2 during longitudinal motion.',
    ],
    parameters: [
      { name: 'Vehicle Curb Mass', symbol: 'm', unit: 'kg', meaning: 'Total vehicle mass carried by the structure and suspension.', effectOnSystem: 'Higher mass increases longitudinal inertia, braking demand, and rolling resistance.', typicalRange: '1,380–1,840 kg (KINERA unibody platforms)', role: 'simulator_input' },
      { name: 'Wheelbase', symbol: 'L', unit: 'm', meaning: 'Longitudinal distance between front and rear axle centerlines.', effectOnSystem: 'Longer wheelbase reduces pitch sensitivity and longitudinal weight transfer for a given acceleration.', typicalRange: '2.70 m (KINERA passenger unibody)', role: 'vehicle_spec' },
      { name: 'Drag Coefficient', symbol: 'C_d', unit: '-', meaning: 'Dimensionless aerodynamic drag factor of the exterior body profile.', effectOnSystem: 'Higher C_d raises quadratic aero drag and reduces top speed and highway EV range.', typicalRange: '0.25–0.30 (KINERA unibody platforms)', role: 'simulator_input' },
      { name: 'Frontal Area', symbol: 'A', unit: 'm^2', meaning: 'Projected frontal cross-sectional area facing airflow.', effectOnSystem: 'Multiplies C_d directly in aerodynamic drag force.', typicalRange: '2.25–2.30 m^2 (KINERA passenger platforms)', role: 'vehicle_spec' },
    ],
    equationIds: ['eq.dynamics.aero-drag', 'eq.dynamics.weight-transfer-longitudinal'],
    systemRelationships: {
      upstreamSummary: 'Receives static gravity loads and dynamic reaction forces from the front/rear subframes and upper suspension mounts.',
      downstreamSummary: 'Supports passenger/cargo payload, aerodynamic bodywork, and powertrain mounting cradles.',
      energyOrSignalFlow: 'Bidirectional structural load path reacting inertial, aerodynamic, and road-input forces.',
    },
    limitations: [
      'The 3D mesh shows an external shell silhouette rather than individual stamped internal pillars or finite-element weld seams.',
      'V1 dynamics treats the sprung chassis as a rigid body; structural torsional compliance (k_torsion) and modal NVH flex are not simulated.',
    ],
    relatedInsightIds: ['insight.architecture.chassis-subframes', 'insight.dynamics.aero-drag', 'insight.dynamics.weight-transfer'],
    relatedLibraryIds: ['library.module.automotive-fundamentals', 'library.module.vehicle-architecture'],
    simulatorLink: { tab: 'dynamics', subTab: 'longitudinal', label: 'Test C_d & Mass in Dynamics Sim', configId: 'vehicle.config.ice-rwd' },
  },

  'vehicle.structure.ladder-frame': {
    componentId: 'vehicle.structure.ladder-frame',
    aliases: ['Body-on-Frame Chassis', 'Ladder Rail Chassis'],
    classification: 'Heavy-Duty Structural Frame Assembly',
    overview:
      'The body-on-frame ladder chassis uses twin longitudinal steel frame rails joined by welded transverse crossmembers. It solves the durability and articulation requirements of off-road and heavy towing 4WD vehicles (ICE-4WD) by carrying high driveline, transfer-case, and axle shock loads independently of the upper passenger cab.',
    internalAnatomy: {
      summary: 'Twin parallel longitudinal box-section rails bridged by ladder-style crossmembers and suspension brackets.',
      parts: [
        { name: 'Main Longitudinal Frame Rails', role: 'Carry primary bending, towing, and off-road impact loads front to rear.', construction: 'Hydroformed or welded boxed high-strength steel channels.' },
        { name: 'Tubular & Stamped Crossmembers', role: 'Resist lateral racking, mount the transmission/transfer case, and tie left/right rails together.', construction: 'Closed-section steel crossbeams riveted or welded to the rails.' },
        { name: 'Body Isolator Mounts', role: 'Decouple drivetrain and rough-terrain frame flex from the cabin body.', construction: 'Elastomeric rubber/polyurethane isolator pucks.' },
      ],
      representation3dNote: 'In 3D Vehicle Anatomy (ICE-4WD), the twin longitudinal rails and transverse crossmembers are rendered directly beneath the semi-transparent utility SUV silhouette.',
    },
    workingPrincipleSteps: [
      'Longitudinal engine, 6-speed gearbox, and 2H/4H/4L transfer case bolt to crossmembers spanning the twin rails.',
      'Front and rear suspension links react heavy vertical bump and tractive forces directly into the steel frame rails.',
      'Elastomeric body mounts filter high-frequency driveline gear whine and rough-trail impacts before they reach the cabin.',
    ],
    parameters: [
      { name: 'Vehicle Curb Mass (4WD)', symbol: 'm', unit: 'kg', meaning: 'Total reference mass of the body-on-frame 4WD utility platform.', effectOnSystem: 'Higher frame and driveline mass raises rolling/grade force demand and braking energy.', typicalRange: '1,880 kg (KINERA ICE-4WD)', role: 'simulator_input' },
      { name: 'Center of Gravity Height', symbol: 'h', unit: 'm', meaning: 'Vertical height of vehicle CG above ground plane.', effectOnSystem: 'Higher h (~0.65 m) amplifies longitudinal and lateral weight transfer and lowers rollover threshold t/(2h).', typicalRange: '0.65 m (KINERA ICE-4WD)', role: 'vehicle_spec' },
      { name: 'Wheelbase (4WD)', symbol: 'L', unit: 'm', meaning: 'Axle-to-axle spacing on the ladder frame.', effectOnSystem: 'Longer 2.85 m wheelbase accommodates longitudinal gearbox + transfer case.', typicalRange: '2.85 m (KINERA ICE-4WD)', role: 'vehicle_spec' },
    ],
    equationIds: ['eq.dynamics.weight-transfer-longitudinal', 'eq.dynamics.weight-transfer-lateral', 'eq.dynamics.grade-resistance'],
    systemRelationships: {
      upstreamSummary: 'Receives suspension, transfer-case, and powertrain mount reactions.',
      downstreamSummary: 'Supports upper cab/body and reacts towing and off-road climbing loads.',
      energyOrSignalFlow: 'Mechanical load-bearing backbone isolating drivetrain shock from cabin structure.',
    },
    limitations: [
      '3D geometry shows simplified twin rails and crossmembers without detailed spring perches, body mount pucks, or gusset plates.',
      'Frame torsional flex during extreme diagonal off-road articulation is not modeled in V1 planar vehicle dynamics.',
    ],
    relatedInsightIds: ['insight.architecture.chassis-subframes', 'insight.architecture.4wd', 'insight.dynamics.weight-transfer'],
    relatedLibraryIds: ['library.module.automotive-fundamentals', 'library.module.vehicle-architecture'],
    simulatorLink: { tab: 'dynamics', subTab: 'longitudinal', label: 'Run ICE-4WD Grade Climb Sim', configId: 'vehicle.config.ice-4wd' },
  },

  'vehicle.structure.front-subframe': {
    componentId: 'vehicle.structure.front-subframe',
    aliases: ['Front K-Frame', 'Front Engine Cradle'],
    classification: 'Isolated Front Structural Module',
    overview:
      'The front subframe cradle is a rigid perimeter or crossmember module bolted beneath the front chassis rails. It solves two competing engineering demands: maintaining tight kinematic alignment between left/right lower control arms and the steering rack, while filtering engine and road vibrations through elastomeric bushings before they enter the cabin.',
    internalAnatomy: {
      summary: 'Stiff stamped-steel or cast-aluminum cradle frame with forged mounting ears and compliant chassis bushings.',
      parts: [
        { name: 'Perimeter Cradle Box', role: 'Ties left and right lower control arm pivots rigidly together under cornering.', construction: 'Hydroformed steel or hollow-cast aluminum alloy.' },
        { name: 'Steering Rack & Powertrain Mount Bosses', role: 'Fix steering gear and lower engine/e-axle torque-roll mount locations.', construction: 'Machined structural bosses.' },
        { name: 'Elastomeric Isolation Bushings', role: 'Attenuate road texture and engine idle NVH transmitted into the main body.', construction: 'Bonded rubber-steel sleeves.' },
      ],
      representation3dNote: 'Rendered as a metallic structural cradle positioned along the front axle centerline beneath the powerplant.',
    },
    workingPrincipleSteps: [
      'Front control arms and steering rack transmit lateral cornering forces and braking forces into the subframe bosses.',
      'The stiff cradle reacts left-vs-right lateral forces internally so front toe and camber geometry remain predictable.',
      'Compliant mounting bushings absorb high-frequency vibrations while transferring gross acceleration and braking loads to the unibody/frame.',
    ],
    parameters: [
      { name: 'Front Track Width', symbol: 't', unit: 'm', meaning: 'Lateral spacing between front left and right tire centerlines anchored by the subframe/arms.', effectOnSystem: 'Wider track reduces lateral weight transfer Delta Fz_lat = m*ay*h/t.', typicalRange: '1.56–1.60 m (KINERA platforms)', role: 'vehicle_spec' },
    ],
    equationIds: ['eq.dynamics.weight-transfer-lateral'],
    systemRelationships: {
      upstreamSummary: 'Receives front control arm, steering rack, anti-roll bar, and front powertrain mount loads.',
      downstreamSummary: 'Transfers filtered structural loads into the unibody rails or ladder frame.',
      energyOrSignalFlow: 'Structural load transfer and NVH isolation junction at the front axle.',
    },
    limitations: [
      'Bushing compliance (elastokinematic toe/camber deflection under load) is omitted in V1 linear bicycle dynamics.',
    ],
    relatedInsightIds: ['insight.architecture.chassis-subframes', 'insight.architecture.suspension'],
    relatedLibraryIds: ['library.module.automotive-fundamentals'],
    simulatorLink: { tab: 'dynamics', subTab: 'lateral', label: 'Explore Front Axle Handling', configId: 'vehicle.config.ice-fwd' },
  },

  'vehicle.structure.rear-subframe': {
    componentId: 'vehicle.structure.rear-subframe',
    aliases: ['Rear Axle Cradle', 'Rear Suspension Carrier'],
    classification: 'Isolated Rear Structural Module',
    overview:
      'The rear subframe cradle carries the rear multi-link suspension arms and, on RWD/AWD/EV-RWD/EV-DUAL platforms, houses the rear differential or rear electric drive unit. It isolates gear mesh whine and road harshness from the cabin while keeping rear wheel toe and camber stable under acceleration and braking.',
    internalAnatomy: {
      summary: 'Tubular or cast-aluminum rear carrier linking suspension pickup points, differential bushings, and body mounts.',
      parts: [
        { name: 'Crossmember Carrier Frame', role: 'Supports rear differential/e-axle housing and inner control arm pivots.', construction: 'Cast aluminum or welded tubular steel.' },
        { name: 'Differential / E-Axle Bushings', role: 'React pinion torque while damping driveline gear whine.', construction: 'Voided elastomeric mounts.' },
      ],
      representation3dNote: 'Rendered as a structural cradle aligned with the rear axle centerline beneath the rear trunk/e-axle bay.',
    },
    workingPrincipleSteps: [
      'Rear control arms transmit lateral cornering and longitudinal braking/tractive forces into the subframe pickup points.',
      'In rear-driven configurations, the rear differential or e-axle reacts driveshaft/motor torque into the subframe mounts.',
      'Four perimeter chassis mounts distribute loads into the rear longitudinal rails.',
    ],
    parameters: [
      { name: 'Rear Axle Cornering Stiffness', symbol: 'C_{\\alpha r}', unit: 'N/rad', meaning: 'Effective rear axle lateral stiffness supported by subframe and rear tires.', effectOnSystem: 'Higher rear stiffness reduces oversteer tendency (raises understeer gradient K_us).', typicalRange: '66,000–75,000 N/rad (KINERA platforms)', role: 'vehicle_spec' },
    ],
    equationIds: ['eq.dynamics.understeer-gradient'],
    systemRelationships: {
      upstreamSummary: 'Receives rear suspension link forces and rear differential / e-axle torque reactions.',
      downstreamSummary: 'Transfers structural loads to the unibody shell or ladder frame.',
      energyOrSignalFlow: 'Rear axle structural and NVH isolation bridge.',
    },
    limitations: [
      'Rear subframe bushing deflection and passive rear-wheel toe compliance are not modeled in V1.',
    ],
    relatedInsightIds: ['insight.architecture.chassis-subframes', 'insight.dynamics.understeer-oversteer'],
    relatedLibraryIds: ['library.module.automotive-fundamentals'],
    simulatorLink: { tab: 'dynamics', subTab: 'lateral', label: 'Inspect Rear Stiffness & K_us', configId: 'vehicle.config.ice-rwd' },
  },

  'vehicle.structure.powertrain-mounts': {
    componentId: 'vehicle.structure.powertrain-mounts',
    aliases: ['Engine Mounts', 'Motor Mounts', 'Roll Restrictor'],
    classification: 'Elastomeric Isolation & Torque Reaction Element',
    overview:
      'Powertrain elastic mounts secure the engine-transmission assembly or electric drive unit to the front/rear subframe. They solve the conflict between reacting full powertrain output torque (hundreds of N·m at launch) and preventing engine firing pulses or high-frequency electric motor whine from vibrating the passenger cabin.',
    internalAnatomy: {
      summary: 'Metal mounting brackets bonded to tuned rubber or fluid-damped hydraulic chambers.',
      parts: [
        { name: 'Elastomeric / Hydraulic Core', role: 'Provides frequency-dependent stiffness and damping.', construction: 'Natural rubber compound with optional glycol damping chamber.' },
        { name: 'Torque Strut / Roll Restrictor', role: 'Limits fore-aft powertrain rock during hard throttle or braking.', construction: 'Forged aluminum link with dual rubber bushings.' },
      ],
      representation3dNote: 'Conceptually integrated at the interface between the powerplant and subframes (not drawn as separate small bracket meshes to preserve viewport clarity).',
    },
    workingPrincipleSteps: [
      'Engine/motor reaction torque (equal and opposite to output torque) loads the elastomeric mounts in shear and compression.',
      'Internal rubber hysteresis or fluid orifice flow dissipates low-frequency engine shake while decoupling high-frequency vibration.',
      'A torque-roll restrictor engages progressive bump stops under abrupt full-throttle launch.',
    ],
    parameters: [
      { name: 'Mount Reaction Torque', symbol: 'T_{\\mathrm{react}}', unit: 'N·m', meaning: 'Reaction moment balanced by mounts against prime mover output.', effectOnSystem: 'Stiffer mounts sharpen throttle response at the expense of cabin NVH.', typicalRange: 'Up to ~205 N·m (ICE) / ~310 N·m (EV) at crank/motor', role: 'conceptual' },
    ],
    equationIds: ['eq.powertrain.mechanical-power'],
    systemRelationships: {
      upstreamSummary: 'Reacts torque from ICE assembly or EV drive units.',
      downstreamSummary: 'Anchors into front or rear subframe cradles.',
      energyOrSignalFlow: 'Mechanical reaction path and vibration attenuation boundary.',
    },
    limitations: [
      'Mount compliance and driveline shunt oscillations are omitted from V1 rigid-body powertrain equations.',
    ],
    relatedInsightIds: ['insight.architecture.chassis-subframes'],
    relatedLibraryIds: ['library.module.automotive-fundamentals'],
  },

  // Suspension
  'vehicle.suspension.front-control-arm': {
    componentId: 'vehicle.suspension.front-control-arm',
    aliases: ['Lower Wishbone', 'A-Arm'],
    classification: 'Kinematic Suspension Linkage',
    overview:
      'Front control arms (lower A-arms or MacPherson links) locate each front wheel knuckle laterally and longitudinally relative to the front subframe. They allow vertical wheel travel over road bumps while maintaining predictable steering axis inclination, camber, and toe geometry under cornering and braking forces.',
    internalAnatomy: {
      summary: 'Triangulated structural arm with two subframe pivot bushings and one outer ball joint.',
      parts: [
        { name: 'Forged Arm Body', role: 'Resists lateral cornering compression/tension and longitudinal braking bending.', construction: 'Forged aluminum or stamped high-strength steel.' },
        { name: 'Inner Pivot Bushings', role: 'Permit smooth vertical rotation while providing controlled longitudinal impact compliance.', construction: 'Rubber-steel cylindrical bushings.' },
        { name: 'Outer Ball Joint', role: 'Allows simultaneous vertical articulation and front wheel steering rotation.', construction: 'Hardened steel ball stud in polymer socket.' },
      ],
      representation3dNote: 'Modeled as articulated structural links spanning from the front subframe toward each front wheel hub.',
    },
    workingPrincipleSteps: [
      'When a front tire encounters a bump, the arm pivots upward around its inner subframe bushings.',
      'During cornering, tire lateral force F_yf flows axially through the control arm into the subframe.',
      'During braking, longitudinal force reacts across the wide triangulated arm legs to resist caster/toe deflection.',
    ],
    parameters: [
      { name: 'Front Track Width', symbol: 't', unit: 'm', meaning: 'Lateral wheel spacing maintained by left and right control arms.', effectOnSystem: 'Governs lateral load transfer magnitude Delta Fz_lat.', typicalRange: '1.56–1.60 m (KINERA)', role: 'vehicle_spec' },
    ],
    equationIds: ['eq.dynamics.weight-transfer-lateral', 'eq.dynamics.tire-linear-lateral'],
    systemRelationships: {
      upstreamSummary: 'Attaches to front wheel hub/knuckle assembly.',
      downstreamSummary: 'Pivots on the front subframe cradle and links to coil spring/damper and anti-roll bar.',
      energyOrSignalFlow: 'Carries lateral, longitudinal, and kinematic alignment reaction forces.',
    },
    limitations: [
      'V1 dynamics uses a planar 2-DOF bicycle model with constant axle cornering stiffness rather than solving 3D multibody camber/caster curves.',
    ],
    relatedInsightIds: ['insight.architecture.suspension', 'insight.dynamics.weight-transfer'],
    relatedLibraryIds: ['library.module.vehicle-dynamics'],
    simulatorLink: { tab: 'dynamics', subTab: 'lateral', label: 'Test Lateral Cornering Dynamics', configId: 'vehicle.config.ice-rwd' },
  },

  'vehicle.suspension.rear-control-arm': {
    componentId: 'vehicle.suspension.rear-control-arm',
    aliases: ['Multi-Link Rear Suspension', 'Trailing / Lateral Links'],
    classification: 'Kinematic Suspension Linkage',
    overview:
      'Rear multi-link control arms locate each rear wheel hub cleanly in space under acceleration, braking, and cornering. By separating longitudinal and lateral links, engineers can allow slight rearward compliance over sharp bumps while keeping rear toe rock-solid (or mildly toe-in) under hard cornering for high-speed stability.',
    internalAnatomy: {
      summary: 'Multi-link array of lateral camber/toe links and a longitudinal trailing arm with compliant bushings.',
      parts: [
        { name: 'Lower Lateral & Toe Links', role: 'Control rear wheel camber and toe angles throughout wheel travel.', construction: 'Stamped steel or forged aluminum links with eccentric alignment bolts.' },
        { name: 'Trailing Link', role: 'Reacts longitudinal braking and RWD/AWD/EV-RWD launch thrust.', construction: 'Boxed steel or aluminum arm.' },
      ],
      representation3dNote: 'Rendered at the rear axle corners connecting the rear subframe to each rear hub.',
    },
    workingPrincipleSteps: [
      'Vertical wheel motion compresses the rear spring and damper while links guide the hub along a controlled camber arc.',
      'Under RWD/AWD/EV acceleration, forward tractive force pushes through the trailing links into the rear subframe.',
      'Under cornering, lateral links resist rear tire force F_yr without permitting unstable toe-out deflection.',
    ],
    parameters: [
      { name: 'Rear Cornering Stiffness', symbol: 'C_{\\alpha r}', unit: 'N/rad', meaning: 'Effective rear axle lateral force per radian of slip angle.', effectOnSystem: 'Governs rear slip angle alpha_r and steady-state understeer stability.', typicalRange: '66,000–75,000 N/rad (KINERA)', role: 'vehicle_spec' },
    ],
    equationIds: ['eq.dynamics.bicycle-yaw', 'eq.dynamics.understeer-gradient'],
    systemRelationships: {
      upstreamSummary: 'Connects to rear wheel hub carriers.',
      downstreamSummary: 'Anchors to rear subframe cradle (or ladder-frame mounts in 4WD).',
      energyOrSignalFlow: 'Transfers rear longitudinal drive/brake thrust and cornering reaction loads.',
    },
    limitations: [
      'Anti-squat, anti-lift, and elastokinematic rear toe steer are omitted in V1 rigid-plane vehicle dynamics.',
    ],
    relatedInsightIds: ['insight.architecture.suspension', 'insight.dynamics.understeer-oversteer'],
    relatedLibraryIds: ['library.module.vehicle-dynamics'],
    simulatorLink: { tab: 'dynamics', subTab: 'lateral', label: 'Run Rear Handling Sweep', configId: 'vehicle.config.ice-rwd' },
  },

  'vehicle.suspension.coil-spring': {
    componentId: 'vehicle.suspension.coil-spring',
    aliases: ['Helical Suspension Spring'],
    classification: 'Elastic Energy-Storage Element',
    overview:
      'Helical coil springs support the vehicle’s static sprung weight and absorb vertical road-bump energy elastically. Without springs, every road undulation would transmit jarring shock loads directly to the chassis and cause tires to lose contact with the road surface.',
    internalAnatomy: {
      summary: 'Helically wound bar of tempered spring steel mounted coaxially over or alongside the hydraulic damper.',
      parts: [
        { name: 'Active Helical Coils', role: 'Store elastic strain energy primarily via torsional shear along the wire cross-section.', construction: 'Shot-peened silicon-chromium spring steel wire.' },
        { name: 'Upper & Lower Spring Seats', role: 'Isolate spring ends against chassis strut mount and lower control arm.', construction: 'Molded elastomer seats.' },
      ],
      representation3dNote: 'Rendered as a cyan helical coil geometry at each of the four wheel corners.',
    },
    workingPrincipleSteps: [
      'Static sprung corner mass compresses the coil spring to its equilibrium ride height.',
      'When a wheel hits a bump, upward hub travel compresses the spring further, storing kinetic impact energy as elastic potential energy.',
      'During rebound, the compressed spring pushes the tire back down toward the pavement to maintain normal load F_z.',
    ],
    parameters: [
      { name: 'Spring Rate', symbol: 'k_s', unit: 'N/m', meaning: 'Vertical force required per unit spring deflection.', effectOnSystem: 'Higher k_s reduces pitch/roll angles and increases natural ride frequency.', typicalRange: '25,000–45,000 N/m (illustrative passenger car)', role: 'conceptual' },
    ],
    equationIds: [],
    supplementalFormulas: [
      {
        name: 'Linear Helical Spring Force',
        latex: 'F_s = k_s \\cdot \\Delta x_s',
        variables: [
          { symbol: 'F_s', meaning: 'Spring restoring force', unit: 'N' },
          { symbol: 'k_s', meaning: 'Spring stiffness rate', unit: 'N/m' },
          { symbol: '\\Delta x_s', meaning: 'Axial spring deflection from free length', unit: 'm' },
        ],
        interpretation: 'Spring force rises linearly with compression, supporting sprung weight and resisting pitch/roll.',
        assumptions: 'Linear Hookean coil pitch; excludes progressive bump stops.',
        validityRange: 'Within elastic coil-bind clearance.',
        application: 'Used to size ride frequency f_n = (1/2pi)*sqrt(k_w / m_corner).',
        referenceId: 'ref.book.gillespie-2021',
      },
    ],
    systemRelationships: {
      upstreamSummary: 'Loaded vertically by wheel hub/control arm motion.',
      downstreamSummary: 'Reacts vertical corner weight into chassis shock towers.',
      energyOrSignalFlow: 'Bidirectional elastic mechanical energy storage.',
    },
    limitations: [
      'V1 dynamics computes quasi-static normal loads F_z from CG height, wheelbase, and track width directly without simulating 4-corner spring heave/pitch ODEs.',
    ],
    relatedInsightIds: ['insight.architecture.suspension', 'insight.dynamics.weight-transfer'],
    relatedLibraryIds: ['library.module.vehicle-dynamics'],
    simulatorLink: { tab: 'dynamics', subTab: 'braking', label: 'Inspect 4-Wheel Normal Loads', configId: 'vehicle.config.ice-rwd' },
  },

  'vehicle.suspension.damper': {
    componentId: 'vehicle.suspension.damper',
    aliases: ['Shock Absorber', 'Telescopic Strut Damper'],
    classification: 'Velocity-Dependent Energy Dissipator',
    overview:
      'Hydraulic telescopic dampers convert unwanted spring oscillation energy into heat by forcing oil through calibrated shim valves. Springs store bump energy, whereas dampers dissipate it—preventing sustained bouncing and keeping tire vertical normal load F_z consistent for braking and cornering grip.',
    internalAnatomy: {
      summary: 'Sealed oil-filled cylinder, valved piston on a chrome rod, and pressurized nitrogen gas chamber.',
      parts: [
        { name: 'Valved Piston & Shim Stack', role: 'Generates asymmetric compression (bump) and extension (rebound) damping resistance.', construction: 'Sintered piston with spring-steel deflection shims.' },
        { name: 'Pressurized Gas / Twin-Tube Chamber', role: 'Accommodates piston rod displaced volume and prevents oil cavitation.', construction: 'Steel pressure tube with high-pressure nitrogen.' },
      ],
      representation3dNote: 'Rendered as the central metallic telescopic piston rod inside each corner coil spring assembly.',
    },
    workingPrincipleSteps: [
      'As the suspension compresses or extends at velocity v_s, the damper piston drives hydraulic oil through narrow orifices and spring-loaded shim stacks.',
      'Fluid pressure drop across the piston creates a velocity-dependent damping force opposing suspension oscillation.',
      'Rebound damping is typically tuned higher than bump damping to arrest stored spring energy smoothly without harsh impact transmission.',
    ],
    parameters: [
      { name: 'Damping Coefficient', symbol: 'c', unit: 'N·s/m', meaning: 'Ratio of damping force to suspension stroke velocity.', effectOnSystem: 'Controls body settling time and tire contact-patch load variation over bumps.', typicalRange: '1,500–3,500 N·s/m (illustrative passenger car)', role: 'conceptual' },
    ],
    equationIds: [],
    supplementalFormulas: [
      {
        name: 'Viscous Damping Force',
        latex: 'F_d = c \\cdot \\dot{x}_s',
        variables: [
          { symbol: 'F_d', meaning: 'Damping resisting force', unit: 'N' },
          { symbol: 'c', meaning: 'Effective damping coefficient', unit: 'N·s/m' },
          { symbol: '\\dot{x}_s', meaning: 'Suspension vertical velocity', unit: 'm/s' },
        ],
        interpretation: 'Damping force acts only when the suspension is moving, dissipating bounce energy as heat.',
        assumptions: 'Linear symmetric viscous approximation (real dampers use asymmetric digressive valving).',
        validityRange: 'Typical vertical damper velocities (0.01–1.5 m/s).',
        application: 'Targets critical damping ratio zeta ~ 0.25–0.40 for passenger ride comfort vs. body control.',
        referenceId: 'ref.book.gillespie-2021',
      },
    ],
    systemRelationships: {
      upstreamSummary: 'Driven by relative vertical velocity between control arm/hub and chassis.',
      downstreamSummary: 'Dissipates mechanical oscillation energy into thermal energy.',
      energyOrSignalFlow: 'Mechanical-to-thermal energy dissipation stabilizing tire normal load F_z.',
    },
    limitations: [
      'V1 vehicle dynamics does not solve vertical ride/heave/pitch/roll vibration ODEs; normal loads F_z are quasi-static.',
    ],
    relatedInsightIds: ['insight.architecture.suspension', 'insight.dynamics.tire-friction'],
    relatedLibraryIds: ['library.module.vehicle-dynamics'],
  },

  'vehicle.suspension.anti-roll-bar': {
    componentId: 'vehicle.suspension.anti-roll-bar',
    aliases: ['Sway Bar', 'Stabilizer Bar'],
    classification: 'Differential Roll-Stiffness Torsion Element',
    overview:
      'An anti-roll stabilizer bar is a U-shaped torsion spring linking the left and right lower control arms across an axle. It solves the ride-vs-handling trade-off by adding roll stiffness during cornering without making the ride harsh when both wheels hit a speed bump together.',
    internalAnatomy: {
      summary: 'Spring-steel torsion bar mounted in subframe pivot bushings with drop links to left/right arms.',
      parts: [
        { name: 'Central Torsion Section', role: 'Twists elastically whenever left and right wheel vertical positions differ.', construction: 'Solid or tubular spring steel bar.' },
        { name: 'Drop Links & Subframe Bushings', role: 'Transmit vertical shear from control arms into bar twist torque.', construction: 'Ball-jointed links and polyurethane/rubber pivot bushings.' },
      ],
      representation3dNote: 'Rendered as a transverse U-shaped bar spanning the front and rear subframes with drop arms toward each lower control arm.',
    },
    workingPrincipleSteps: [
      'When both left and right wheels compress equally over a bump, the bar rotates freely in its subframe bushings with zero twist.',
      'During cornering, outer suspension compresses while inner suspension extends, twisting the central bar.',
      'Torsional resistance transfers part of the cornering roll moment across the axle, influencing front-vs-rear lateral load transfer distribution.',
    ],
    parameters: [
      { name: 'Roll Stiffness Contribution', symbol: 'K_{\\phi,\\mathrm{arb}}', unit: 'N·m/rad', meaning: 'Roll resisting torque per radian of body roll.', effectOnSystem: 'Stiffening the front anti-roll bar shifts lateral load transfer forward, increasing understeer.', typicalRange: '300–900 N·m/deg (illustrative axle roll stiffness)', role: 'conceptual' },
    ],
    equationIds: ['eq.dynamics.weight-transfer-lateral'],
    systemRelationships: {
      upstreamSummary: 'Coupled to left and right suspension control arms via drop links.',
      downstreamSummary: 'Pivots on front/rear subframe and tunes front-vs-rear roll stiffness split.',
      energyOrSignalFlow: 'Differential side-to-side torsional coupling.',
    },
    limitations: [
      'V1 lateral weight transfer approximates a 50/50 front-to-rear roll stiffness split (Delta Fz_lat = m*a_y*h/t) rather than modeling asymmetric front/rear anti-roll bar stiffnesses.',
    ],
    relatedInsightIds: ['insight.architecture.suspension', 'insight.dynamics.weight-transfer', 'insight.dynamics.understeer-oversteer'],
    relatedLibraryIds: ['library.module.vehicle-dynamics'],
    simulatorLink: { tab: 'dynamics', subTab: 'lateral', label: 'Explore Cornering & Weight Transfer', configId: 'vehicle.config.ice-rwd' },
  },

  // Steering
  'vehicle.steering.column-wheel': {
    componentId: 'vehicle.steering.column-wheel',
    aliases: ['Steering Wheel & Intermediate Shaft'],
    classification: 'Driver Steering Input Interface',
    overview:
      'The steering column and handwheel capture driver directional intent (handwheel angle delta_sw) and transmit rotational torque down through intermediate universal joints to the steering rack pinion. Modern columns incorporate energy-absorbing collapsible sections for frontal crash safety.',
    internalAnatomy: {
      summary: 'Driver rim/hub, collapsible tubular column, torque/angle sensor, and intermediate U-joint shaft.',
      parts: [
        { name: 'Steering Handwheel', role: 'Ergonomic driver interface applying steering angle delta_sw.', construction: 'Magnesium/aluminum armature with molded rim.' },
        { name: 'Collapsible Shaft & U-Joints', role: 'Routes rotation past the firewall while telescoping safely in a crash.', construction: 'Splined steel shaft with twin Cardan joints.' },
      ],
      representation3dNote: 'Rendered on the driver side as an angled steering shaft terminating in a circular handwheel rim.',
    },
    workingPrincipleSteps: [
      'Driver turns the steering wheel by angle delta_sw.',
      'Intermediate universal joints accommodate the angle between the ergonomic cabin column and the subframe-mounted rack pinion.',
      'Column torque and angle feed the rack pinion (and electric power steering assist if equipped).',
    ],
    parameters: [
      { name: 'Steering Ratio', symbol: 'G_{\\mathrm{steer}}', unit: '-', meaning: 'Ratio of steering wheel angle delta_sw to road-wheel steer angle delta.', effectOnSystem: 'Higher ratio slows steering response and reduces steering effort.', typicalRange: '14:1–16:1 (illustrative passenger car)', role: 'conceptual' },
    ],
    equationIds: ['eq.dynamics.tire-linear-lateral'],
    systemRelationships: {
      upstreamSummary: 'Receives manual steering input from driver.',
      downstreamSummary: 'Drives steering rack-and-pinion gearset.',
      energyOrSignalFlow: 'Mechanical rotational steering input.',
    },
    limitations: [
      'Simulator inputs take road-wheel steer angle delta directly in radians/degrees rather than handwheel angle delta_sw; EPS assist torque is not simulated.',
    ],
    relatedInsightIds: ['insight.architecture.steering', 'insight.dynamics.lateral-bicycle'],
    relatedLibraryIds: ['library.module.vehicle-dynamics'],
    simulatorLink: { tab: 'dynamics', subTab: 'lateral', label: 'Run Step-Steer Maneuver', configId: 'vehicle.config.ice-rwd' },
  },

  'vehicle.steering.rack-pinion': {
    componentId: 'vehicle.steering.rack-pinion',
    aliases: ['Steering Gear', 'Rack and Pinion'],
    classification: 'Rotary-to-Linear Steering Actuator',
    overview:
      'The rack-and-pinion steering gear translates rotary steering column input into precise lateral linear displacement of the steering rack. Mounted rigidly to the front subframe, it establishes the mechanical steering ratio and provides direct, low-backlash road feel.',
    internalAnatomy: {
      summary: 'Helical pinion gear meshing with a precision-cut linear toothed steel rack inside an aluminum housing.',
      parts: [
        { name: 'Helical Pinion Shaft', role: 'Converts steering column rotation into linear rack teeth thrust.', construction: 'Case-hardened alloy steel.' },
        { name: 'Toothed Steering Rack', role: 'Slides laterally to push/pull left and right tie rods simultaneously.', construction: 'Induction-hardened steel bar.' },
      ],
      representation3dNote: 'Rendered as a transverse cylindrical housing mounted behind the front axle centerline on the front subframe.',
    },
    workingPrincipleSteps: [
      'Pinion rotation pushes the toothed rack laterally left or right by displacement x_rack = r_pinion * theta_pinion.',
      'Inner ball joints at both ends of the rack transmit equal lateral displacement to the left and right tie rods.',
      'Steered front hubs develop slip angle alpha_f = delta - (v_y + a*r)/v_x, initiating lateral cornering force.',
    ],
    parameters: [
      { name: 'Road-Wheel Steer Angle', symbol: '\\delta', unit: 'rad', meaning: 'Effective front wheel steer angle entered into the 2-DOF bicycle model.', effectOnSystem: 'Larger delta increases front slip angle alpha_f, yaw rate r, and lateral acceleration a_y.', typicalRange: '-0.25 to +0.25 rad (simulator range)', role: 'simulator_input' },
    ],
    equationIds: ['eq.dynamics.bicycle-lateral', 'eq.dynamics.bicycle-yaw', 'eq.dynamics.tire-linear-lateral'],
    supplementalFormulas: [
      {
        name: 'Overall Steering Ratio Kinematic Relation',
        latex: '\\delta = \\frac{\\delta_{\\mathrm{sw}}}{G_{\\mathrm{steer}}}',
        variables: [
          { symbol: '\\delta', meaning: 'Average front road-wheel steer angle', unit: 'rad' },
          { symbol: '\\delta_{\\mathrm{sw}}', meaning: 'Driver steering wheel angle', unit: 'rad' },
          { symbol: 'G_{\\mathrm{steer}}', meaning: 'Overall steering ratio', unit: '-' },
        ],
        interpretation: 'Divides handwheel angle by steering ratio (~15:1) to obtain the road-wheel angle used in dynamics.',
        assumptions: 'Rigid steering linkage (ignores column torsion compliance and Ackermann left/right split).',
        validityRange: 'Within rack travel lock-to-lock stops.',
        application: 'Converts driver wheel turns into bicycle-model steer input delta.',
        referenceId: 'ref.book.rajamani-2012',
      },
    ],
    systemRelationships: {
      upstreamSummary: 'Driven by steering column intermediate shaft.',
      downstreamSummary: 'Pushes left and right steering tie rods.',
      energyOrSignalFlow: 'Rotary-to-linear mechanical actuation.',
    },
    limitations: [
      'Ackermann inner-vs-outer angle differential and rack compliance are collapsed into a single average front steer angle delta in the 2-DOF bicycle model.',
    ],
    relatedInsightIds: ['insight.architecture.steering', 'insight.dynamics.lateral-bicycle', 'insight.dynamics.yaw-response'],
    relatedLibraryIds: ['library.module.vehicle-dynamics'],
    simulatorLink: { tab: 'dynamics', subTab: 'lateral', label: 'Test Steer Angle delta', configId: 'vehicle.config.ice-rwd' },
  },

  'vehicle.steering.tie-rod': {
    componentId: 'vehicle.steering.tie-rod',
    aliases: ['Inner & Outer Tie Rods', 'Track Rods'],
    classification: 'Articulated Steering Linkage',
    overview:
      'Steering tie rods connect the ends of the laterally sliding steering rack to the steering arms on the front wheel knuckles. Ball joints at both ends allow the front wheels to steer cleanly while moving vertically over bumps without binding or causing erratic bump-steer.',
    internalAnatomy: {
      summary: 'Threaded inner axial ball joint, turnbuckle toe adjuster, and sealed outer spherical ball joint.',
      parts: [
        { name: 'Inner Axial Ball Joint', role: 'Follows vertical suspension jounce/rebound at the rack end.', construction: 'Steel ball stud under rubber bellows boot.' },
        { name: 'Outer Tie-Rod End', role: 'Swivels the wheel knuckle steering arm around the kingpin axis.', construction: 'Forged steel housing with tapered stud.' },
      ],
      representation3dNote: 'Rendered as slender metallic tie-rod links bridging the ends of the steering rack to the left and right front wheel hubs.',
    },
    workingPrincipleSteps: [
      'Lateral displacement of the steering rack pushes one tie rod outward and pulls the opposite tie rod inward.',
      'Each tie rod acts at a lever arm offset from the knuckle steering axis, rotating the front wheel hub by steer angle delta.',
      'Threaded turnbuckles allow static front wheel toe alignment adjustment.',
    ],
    parameters: [
      { name: 'Front Axle Slip Angle', symbol: '\\alpha_f', unit: 'rad', meaning: 'Angle between tire heading (steered via tie rods) and wheel velocity vector.', effectOnSystem: 'Produces cornering force F_yf = C_af * alpha_f up to the linear +/-6 deg bound.', typicalRange: '0 to ±0.105 rad (±6 deg linear regime)', role: 'derived_output' },
    ],
    equationIds: ['eq.dynamics.tire-linear-lateral'],
    systemRelationships: {
      upstreamSummary: 'Receives lateral translation from steering rack ends.',
      downstreamSummary: 'Rotates front wheel hub carriers around kingpin axes.',
      energyOrSignalFlow: 'Axial tension/compression steering linkage force.',
    },
    limitations: [
      'Bump-steer kinematics and Ackermann trapezoid asymmetry are not modeled in V1.',
    ],
    relatedInsightIds: ['insight.architecture.steering', 'insight.dynamics.lateral-bicycle'],
    relatedLibraryIds: ['library.module.vehicle-dynamics'],
  },

  // Braking (7)
  'vehicle.braking.pedal-booster': {
    componentId: 'vehicle.braking.pedal-booster',
    aliases: ['Brake Pedal & Vacuum Servo', 'Electro-Hydraulic Brake Booster'],
    classification: 'Driver Deceleration Input & Force Multiplier',
    overview:
      'The brake pedal and booster convert driver foot force into amplified pushrod force driving the tandem master cylinder. Because hydraulic disc brakes require several thousand Newtons of clamping force, pedal leverage alone is insufficient—requiring vacuum manifold assistance (ICE) or an electro-hydraulic motor booster (EV) to deliver controllable pedal feel.',
    internalAnatomy: {
      summary: 'Pivoting pedal arm connected via clevis rod to a vacuum diaphragm chamber or electric ball-screw actuator.',
      parts: [
        { name: 'Brake Pedal Lever', role: 'Provides ~4:1 mechanical leverage and houses the brake-light / demand sensor.', construction: 'Stamped steel or forged aluminum lever arm.' },
        { name: 'Brake Force Booster', role: 'Multiplies driver pushrod force by ~4.5x–6.0x using intake vacuum differential (ICE) or electric motor (EV).', construction: 'Dual-diaphragm steel shell or brushless electro-hydraulic actuator.' },
      ],
      representation3dNote: 'Rendered at the driver firewall position adjacent to the steering column and master cylinder.',
    },
    workingPrincipleSteps: [
      'Driver depresses the brake pedal, multiplying foot force via the pedal pivot ratio.',
      'In an ICE vehicle, opening the booster control valve admits atmospheric air behind a vacuum diaphragm (fed by intake manifold vacuum), adding assist force.',
      'In an EV, an electric booster actuator modulates pushrod force while allowing brake-by-wire blending between regenerative braking and friction hydraulics.',
    ],
    parameters: [
      { name: 'Brake Demand', symbol: 'u_{\\mathrm{brake}}', unit: '[0, 1]', meaning: 'Normalized driver braking request passed to the simulation solver.', effectOnSystem: 'Scales requested deceleration force up to 1.15*m*g, bounded by tire grip and ABS.', typicalRange: '0.0–1.0 (simulator slider)', role: 'simulator_input' },
    ],
    equationIds: ['eq.dynamics.braking-force'],
    systemRelationships: {
      upstreamSummary: 'Receives manual foot force from driver.',
      downstreamSummary: 'Drives master cylinder pushrod and signals EV regenerative braking demand.',
      energyOrSignalFlow: 'Mechanical leverage + pneumatic/electrical boost into hydraulic actuation.',
    },
    limitations: [
      'V1 simulator accepts normalized brake demand u_brake in [0, 1] directly without modeling pedal travel curves or vacuum depletion.',
    ],
    relatedInsightIds: ['insight.architecture.braking', 'insight.dynamics.braking', 'insight.ev.regenerative-braking'],
    relatedLibraryIds: ['library.module.braking-stability'],
    simulatorLink: { tab: 'dynamics', subTab: 'braking', label: 'Run Braking & ABS Sim', configId: 'vehicle.config.ice-fwd' },
  },

  'vehicle.braking.master-cylinder': {
    componentId: 'vehicle.braking.master-cylinder',
    aliases: ['Tandem Hydraulic Master Cylinder'],
    classification: 'Mechanical-to-Hydraulic Pressure Generator',
    overview:
      'The tandem master cylinder converts boosted mechanical pushrod force into pressurized hydraulic brake fluid across two independent safety circuits. By using two series pistons inside one precision bore, it ensures that even if one hydraulic line fails, the remaining circuit still builds stopping pressure.',
    internalAnatomy: {
      summary: 'Fluid reservoir feeding primary and secondary anodized aluminum bore pistons with EPDM cup seals.',
      parts: [
        { name: 'Primary & Secondary Pistons', role: 'Compress incompressible DOT 4 fluid into two isolated brake circuits.', construction: 'Hard-anodized aluminum bore with elastomeric cup seals.' },
        { name: 'Compensating Ports & Reservoir', role: 'Allow fluid thermal expansion when pedal is released and replenish circuit volume.', construction: 'Molded translucent polymer reservoir.' },
      ],
      representation3dNote: 'Rendered directly forward of the firewall brake booster along the hydraulic path to the ABS modulator.',
    },
    workingPrincipleSteps: [
      'Pushrod advance closes the compensating port and pressurizes the primary hydraulic chamber.',
      'Primary chamber pressure pushes the secondary floating piston forward, equalizing pressure in both circuits via Pascal’s law.',
      'Line pressure P_line = F_push / A_mc travels downstream to the ABS modulator.',
    ],
    parameters: [
      { name: 'Hydraulic Line Pressure', symbol: 'P_{\\mathrm{line}}', unit: 'Pa', meaning: 'Uniform static fluid pressure generated across master cylinder bore area A_mc.', effectOnSystem: 'Multiplies across larger caliper piston area to amplify clamping force.', typicalRange: '0–12 MPa (0–120 bar illustrative max stop)', role: 'conceptual' },
    ],
    equationIds: ['eq.dynamics.braking-force'],
    supplementalFormulas: [
      {
        name: 'Pascal Hydraulic Pressure Amplification',
        latex: 'P_{\\mathrm{line}} = \\frac{F_{\\mathrm{push}}}{A_{\\mathrm{mc}}}, \\qquad F_{\\mathrm{clamp}} = P_{\\mathrm{line}} \\cdot A_{\\mathrm{cal}}',
        variables: [
          { symbol: 'P_{\\mathrm{line}}', meaning: 'Hydraulic brake fluid pressure', unit: 'Pa' },
          { symbol: 'F_{\\mathrm{push}}', meaning: 'Master cylinder pushrod force', unit: 'N' },
          { symbol: 'A_{\\mathrm{mc}}', meaning: 'Master cylinder piston cross-sectional area', unit: 'm^2' },
          { symbol: 'F_{\\mathrm{clamp}}', meaning: 'Caliper piston clamping force', unit: 'N' },
          { symbol: 'A_{\\mathrm{cal}}', meaning: 'Total caliper piston area per pad side', unit: 'm^2' },
        ],
        interpretation: 'Small master-cylinder bore area creates high fluid pressure that scales up at larger caliper pistons.',
        assumptions: 'Incompressible brake fluid; negligible seal drag and line expansion.',
        validityRange: 'Zero air entrapment; below fluid boiling point.',
        application: 'Sizes front vs. rear caliper bore diameters to achieve target static brake bias (~70% front).',
        referenceId: 'ref.book.gillespie-2021',
      },
    ],
    systemRelationships: {
      upstreamSummary: 'Actuated mechanically by the brake pedal & booster pushrod.',
      downstreamSummary: 'Feeds pressurized brake fluid into the ABS hydraulic modulator.',
      energyOrSignalFlow: 'Mechanical force -> incompressible hydraulic pressure.',
    },
    limitations: [
      'V1 braking dynamics calculates axle brake forces directly from brake demand and front brake bias rather than integrating fluid compliance or pedal travel.',
    ],
    relatedInsightIds: ['insight.architecture.braking', 'insight.dynamics.braking'],
    relatedLibraryIds: ['library.module.braking-stability'],
    simulatorLink: { tab: 'dynamics', subTab: 'braking', label: 'Test Front Brake Bias', configId: 'vehicle.config.ice-fwd' },
  },

  'vehicle.braking.abs-modulator': {
    componentId: 'vehicle.braking.abs-modulator',
    aliases: ['ABS HCU', 'Anti-Lock Braking Control Unit'],
    classification: 'Electronic-Hydraulic Slip Limiting Controller',
    overview:
      'The ABS hydraulic modulator prevents wheel lockup during hard braking on low-friction or split-mu surfaces. Locked wheels lose lateral cornering stiffness (causing loss of steering control on the front axle or yaw spin on the rear axle) and drop from peak rubber grip down to sliding friction.',
    internalAnatomy: {
      summary: 'Machined aluminum valve block, solenoid inlet/outlet valves, return pump motor, and ECU.',
      parts: [
        { name: 'Solenoid Hold & Dump Valves', role: 'Hold or relieve pressure independently on wheel circuits when wheel deceleration spikes.', construction: 'Electromagnetic poppet valves in manifold block.' },
        { name: 'Wheel Speed Sensors & ECU', role: 'Compare individual wheel angular deceleration against vehicle reference speed.', construction: 'Hall-effect tone rings and embedded microcontroller.' },
      ],
      representation3dNote: 'Rendered as a red hydraulic modulator block in the engine bay / front bulkhead connected to the master cylinder and brake lines.',
    },
    workingPrincipleSteps: [
      'In normal braking below tire grip limit mu * F_z, ABS valves remain open so master-cylinder pressure passes directly to calipers.',
      'When requested axle braking force exceeds peak tire grip mu * F_z, wheel lockup is imminent.',
      'In KINERA V1, Conceptual ABS clamps saturated axle braking force at 0.95 * mu * F_z to preserve directional stability, whereas disabling ABS drops locked axle force to 0.80 * mu * F_z sliding friction.',
    ],
    parameters: [
      { name: 'Conceptual ABS Toggle', symbol: '\\mathrm{ABS}', unit: 'bool', meaning: 'Enables (0.95*mu*Fz clamp) vs disables (0.80*mu*Fz lock) slip limiting.', effectOnSystem: 'Enabling ABS shortens emergency stops on slick roads and prevents rear axle lockup warnings.', typicalRange: 'ENABLED / DISABLED (simulator toggle)', role: 'simulator_input' },
      { name: 'Front Brake Bias', symbol: '\\beta_f', unit: '[0, 1]', meaning: 'Fraction of requested braking force allocated to the front axle.', effectOnSystem: 'Matches forward weight transfer (~70% front) to prevent premature rear lockup.', typicalRange: '0.45–0.85 (default 0.70)', role: 'simulator_input' },
    ],
    equationIds: ['eq.dynamics.braking-force', 'eq.dynamics.stopping-distance', 'eq.dynamics.friction-limit'],
    systemRelationships: {
      upstreamSummary: 'Receives pressurized fluid from master cylinder and wheel speed feedback.',
      downstreamSummary: 'Outputs modulated hydraulic pressure through brake lines to four corner calipers.',
      energyOrSignalFlow: 'Hydraulic pressure modulation governed by tire grip limits.',
    },
    limitations: [
      'Explicitly a conceptual threshold clamping model (0.95*mu*Fz vs 0.80*mu*Fz)—does not simulate high-frequency solenoid pressure pulsing, hydraulic accumulators, or full Pacejka longitudinal slip-ratio curves.',
    ],
    relatedInsightIds: ['insight.architecture.braking', 'insight.dynamics.braking'],
    relatedLibraryIds: ['library.module.braking-stability'],
    simulatorLink: { tab: 'dynamics', subTab: 'braking', label: 'Toggle Conceptual ABS in Lab', configId: 'vehicle.config.ice-fwd' },
  },

  'vehicle.braking.hydraulic-lines': {
    componentId: 'vehicle.braking.hydraulic-lines',
    aliases: ['Brake Fluid Lines & Flex Hoses', 'Dual-Diagonal Hydraulic Circuit'],
    classification: 'Hydraulic Pressure Distribution Network',
    overview:
      'Brake hydraulic lines route high-pressure incompressible fluid from the ABS modulator to all four corner calipers. Hard steel tubing runs along protected chassis rails, transitioning to flexible braided elastomer hoses at each corner so wheels can steer and travel vertically without fatiguing the lines.',
    internalAnatomy: {
      summary: 'Corrosion-resistant coated steel hardlines paired with reinforced flexible corner hoses.',
      parts: [
        { name: 'Chassis Hardlines', role: 'Carry pressure with negligible volumetric expansion along underbody rails.', construction: 'Double-walled brazed steel tubing with flare fittings.' },
        { name: 'Flexible Corner Hoses', role: 'Accommodate steering lock and suspension stroke at each knuckle.', construction: 'Multi-braid reinforced EPDM or PTFE braided stainless hose.' },
      ],
      representation3dNote: 'Rendered as sleek red hydraulic line conduits routing from the ABS modulator along the chassis toward front and rear brake calipers.',
    },
    workingPrincipleSteps: [
      'Modulated hydraulic pressure enters the front and rear branch lines simultaneously.',
      'Dual-diagonal split pairing (FL+RR and FR+RL) preserves balanced braking if one circuit loses pressure.',
      'Flexible hoses flex cleanly with steering and suspension jounce to deliver fluid to each caliper cylinder.',
    ],
    parameters: [
      { name: 'Front / Rear Pressure Split', symbol: '\\beta_f', unit: '[0, 1]', meaning: 'Effective hydraulic force distribution delivered to front vs. rear calipers.', effectOnSystem: 'Governs which axle approaches tire lockup first during hard deceleration.', typicalRange: '0.70 front / 0.30 rear (KINERA default)', role: 'simulator_input' },
    ],
    equationIds: ['eq.dynamics.braking-force'],
    systemRelationships: {
      upstreamSummary: 'Connects to ABS hydraulic modulator outlet ports.',
      downstreamSummary: 'Terminates at the four corner brake calipers.',
      energyOrSignalFlow: 'Incompressible hydraulic pressure transmission.',
    },
    limitations: [
      'Fluid viscosity lag, pressure wave propagation delay, and hose volumetric compliance are neglected in V1.',
    ],
    relatedInsightIds: ['insight.architecture.braking'],
    relatedLibraryIds: ['library.module.braking-stability'],
  },

  'vehicle.braking.caliper': {
    componentId: 'vehicle.braking.caliper',
    aliases: ['Hydraulic Disc Brake Caliper'],
    classification: 'Hydraulic-to-Mechanical Clamping Actuator',
    overview:
      'Each hydraulic brake caliper straddles the outer edge of a spinning disc rotor and converts hydraulic fluid pressure into mechanical clamping force against the brake pads. It solves the challenge of applying several kilonewtons of symmetrical clamping load uniformly to both rotor faces.',
    internalAnatomy: {
      summary: 'Rigid aluminum or cast-iron bridge housing cylindrical hydraulic pistons and sliding guide pins.',
      parts: [
        { name: 'Hydraulic Piston & Square-Cut Seal', role: 'Translates line pressure into axial clamping force and retracts slightly upon pedal release.', construction: 'Phenolic or plated steel piston with EPDM square-cut seal.' },
        { name: 'Caliper Bridge / Carrier', role: 'Reacts equal and opposite clamping forces across inner and outer pads.', construction: 'Cast ductile iron or monoblock aluminum alloy.' },
      ],
      representation3dNote: 'Rendered as red caliper housings straddling each of the four disc rotors.',
    },
    workingPrincipleSteps: [
      'Pressurized fluid enters the caliper bore behind the piston.',
      'Force F_clamp = P_line * A_piston pushes the inboard pad onto the rotor face.',
      'In a floating caliper, equal reaction pressure slides the caliper bridge inward on guide pins, clamping the outboard pad symmetrically.',
    ],
    parameters: [
      { name: 'Brake Demand', symbol: 'u_{\\mathrm{brake}}', unit: '[0, 1]', meaning: 'Driver demand scaling caliper clamping and retarding torque.', effectOnSystem: 'Higher demand increases deceleration up to tire-road grip mu * F_z.', typicalRange: '0.0–1.0', role: 'simulator_input' },
    ],
    equationIds: ['eq.dynamics.braking-force'],
    systemRelationships: {
      upstreamSummary: 'Pressurized by brake hydraulic lines.',
      downstreamSummary: 'Clamps friction brake pads against the spinning disc rotor.',
      energyOrSignalFlow: 'Hydraulic pressure -> normal clamping force.',
    },
    limitations: [
      'Fixed vs. floating caliper piston counts, pad knock-back, and fluid thermal boil are not simulated in V1.',
    ],
    relatedInsightIds: ['insight.architecture.braking', 'insight.dynamics.braking'],
    relatedLibraryIds: ['library.module.braking-stability'],
    simulatorLink: { tab: 'dynamics', subTab: 'braking', label: 'Simulate Braking Deceleration', configId: 'vehicle.config.ev-rwd' },
  },

  'vehicle.braking.pads': {
    componentId: 'vehicle.braking.pads',
    aliases: ['Disc Brake Pads', 'Friction Lining'],
    classification: 'Kinetic-to-Thermal Friction Element',
    overview:
      'Friction brake pads sit inside each caliper on both sides of the disc rotor. Pressed inward by the caliper pistons, they convert vehicle translational kinetic energy (0.5 * m * v^2) directly into frictional thermal energy at the pad-rotor sliding interface.',
    internalAnatomy: {
      summary: 'Rigid steel backing plate bonded to a formulated composite friction puck with chamfered edges and wear slot.',
      parts: [
        { name: 'Composite Friction Material', role: 'Maintains stable friction coefficient mu_pad across wide rotor temperatures.', construction: 'Ceramic, non-asbestos organic (NAO), or semi-metallic resin composite.' },
        { name: 'Steel Backing Plate & Shim', role: 'Distributes piston force evenly and damps high-frequency brake squeal.', construction: 'Stamped steel plate with constrained-layer damping shim.' },
      ],
      representation3dNote: 'Rendered as dark composite pad blocks nested inside each corner caliper straddling the disc rotor.',
    },
    workingPrincipleSteps: [
      'Caliper clamping normal force F_clamp presses both inner and outer pads against the spinning rotor faces.',
      'Sliding friction at effective pad radius r_eff,pad creates retarding torque T_b = 2 * mu_pad * F_clamp * r_eff,pad.',
      'Frictional work heats both the pad surface and the cast-iron rotor, decelerating the wheel hub.',
    ],
    parameters: [
      { name: 'Pad-Rotor Friction Coefficient', symbol: '\\mu_{\\mathrm{pad}}', unit: '-', meaning: 'Kinetic friction coefficient between friction lining and cast-iron rotor.', effectOnSystem: 'Higher mu_pad yields greater braking torque per unit hydraulic pressure.', typicalRange: '0.35–0.45 (illustrative cold-to-warm dry)', role: 'conceptual' },
    ],
    equationIds: ['eq.dynamics.braking-force'],
    supplementalFormulas: [
      {
        name: 'Disc Brake Torque',
        latex: 'T_{\\mathrm{brake}} = 2 \\, \\mu_{\\mathrm{pad}} \\, F_{\\mathrm{clamp}} \\, r_{\\mathrm{m}}',
        variables: [
          { symbol: 'T_{\\mathrm{brake}}', meaning: 'Single-wheel friction braking torque', unit: 'N·m' },
          { symbol: '\\mu_{\\mathrm{pad}}', meaning: 'Pad-to-rotor friction coefficient', unit: '-' },
          { symbol: 'F_{\\mathrm{clamp}}', meaning: 'Normal clamping force per side', unit: 'N' },
          { symbol: 'r_{\\mathrm{m}}', meaning: 'Effective mean friction radius on rotor', unit: 'm' },
        ],
        interpretation: 'Factor of 2 accounts for both inboard and outboard friction faces clamping the disc.',
        assumptions: 'Uniform pad pressure across friction annulus; constant mu_pad (no thermal fade).',
        validityRange: 'Below thermal fade threshold of pad resin.',
        application: 'Links caliper hydraulic clamping to wheel retarding torque T_brake = F_brake,wheel * r_eff.',
        referenceId: 'ref.book.gillespie-2021',
      },
    ],
    systemRelationships: {
      upstreamSummary: 'Clamped by hydraulic brake caliper pistons.',
      downstreamSummary: 'Applies retarding friction torque directly to the disc rotor faces.',
      energyOrSignalFlow: 'Mechanical clamping -> frictional torque and thermal energy dissipation.',
    },
    limitations: [
      'Pad thermal fade at elevated temperatures and EV regenerative blending wear reduction are discussed educationally rather than simulated thermally in V1.',
    ],
    relatedInsightIds: ['insight.architecture.braking', 'insight.dynamics.braking'],
    relatedLibraryIds: ['library.module.braking-stability'],
  },

  'vehicle.braking.disc-rotor': {
    componentId: 'vehicle.braking.disc-rotor',
    aliases: ['Brake Disc', 'Vented Rotor'],
    classification: 'Rotating Friction & Thermal Sink Element',
    overview:
      'Vented cast-iron disc rotors bolt to each wheel hub and spin at wheel angular velocity. They serve as both the precision friction surface for the brake pads and the vehicle’s primary thermal heat sink and radiator during repeated stops.',
    internalAnatomy: {
      summary: 'Twin friction rings separated by radial cooling vanes attached to a central mounting hat.',
      parts: [
        { name: 'Cast-Iron Friction Faces', role: 'Absorb high thermal flux without warping and sustain consistent pad friction.', construction: 'High-carbon grey cast iron.' },
        { name: 'Radial Cooling Vanes', role: 'Pump ambient air outward centrifugally as the wheel spins to reject heat.', construction: 'Cast internal radial vane channels.' },
      ],
      representation3dNote: 'Rendered as metallic cylindrical brake discs mounted inboard of each wheel rim.',
    },
    workingPrincipleSteps: [
      'The rotor spins locked to the wheel hub bearing at wheel speed omega_wheel.',
      'Friction pads clamp both faces, creating retarding torque T_brake transmitted into the hub and tire contact patch.',
      'Kinetic energy converted to heat raises rotor temperature; spinning radial vanes pump cooling air to shed heat into the wheel well.',
    ],
    parameters: [
      { name: 'Stopping Distance', symbol: 'd', unit: 'm', meaning: 'Road distance required to dissipate initial kinetic energy 0.5*m*v0^2.', effectOnSystem: 'Doubling initial speed quadruples thermal energy and ideal stopping distance.', typicalRange: 'Dependent on v0, mu, bias, and ABS', role: 'derived_output' },
    ],
    equationIds: ['eq.dynamics.braking-force', 'eq.dynamics.stopping-distance'],
    systemRelationships: {
      upstreamSummary: 'Receives frictional retarding torque from brake pads.',
      downstreamSummary: 'Bolted directly to the wheel hub & bearing unit.',
      energyOrSignalFlow: 'Rotational kinetic energy -> thermal heat rejection.',
    },
    limitations: [
      'Rotor thermal capacity, temperature rise delta_T = E_kin / (m_rotor * c_p), and brake fade are not tracked dynamically in V1.',
    ],
    relatedInsightIds: ['insight.architecture.braking', 'insight.dynamics.braking', 'insight.ev.regenerative-braking'],
    relatedLibraryIds: ['library.module.braking-stability'],
    simulatorLink: { tab: 'dynamics', subTab: 'braking', label: 'Run 100–0 Braking Sim', configId: 'vehicle.config.ev-rwd' },
  },

  // Wheels & Axles
  'vehicle.wheel.rim': {
    componentId: 'vehicle.wheel.rim',
    aliases: ['Alloy Wheel', 'Road Wheel Rim'],
    classification: 'Rotating Unsprung Structural Wheel',
    overview:
      'The alloy wheel rim structurally connects the wheel hub flange to the pneumatic tire beads. By using flow-formed aluminum with lightweight spokes, it reduces unsprung mass and rotational inertia while providing open ventilation around the brake rotor and caliper.',
    internalAnatomy: {
      summary: 'Outer cylindrical rim barrel with bead seats, drop center, five structural spokes, and hub mounting pad.',
      parts: [
        { name: 'Rim Barrel & Bead Seats', role: 'Maintain airtight tubeless seal against tire beads under lateral cornering load.', construction: 'Flow-formed A356 aluminum alloy.' },
        { name: 'Spoke Web & Hub Flange', role: 'Transmit hub drive/brake torque and cornering bending moments while venting brake heat.', construction: 'Cast/forged aluminum spokes.' },
      ],
      representation3dNote: 'Rendered at all four corners as a metallic barrel with five rotating alloy spokes.',
    },
    workingPrincipleSteps: [
      'Bolted to the hub flange, the rim rotates at wheel speed omega_wheel.',
      'Drive torque from driven half-shafts or retarding torque from brake rotors passes radially through the spokes to the tire bead.',
      'Open spoke geometry admits airflow over the vented brake rotor.',
    ],
    parameters: [
      { name: 'Wheel Angular Speed', symbol: '\\mathrm{RPM}_{\\mathrm{wheel}}', unit: 'rev/min', meaning: 'Rotational speed shared by hub, rotor, rim, and tire.', effectOnSystem: 'Governs linear ground speed v = omega_wheel * r_eff under zero slip.', typicalRange: '0–1,700 RPM (0–200 km/h passenger tire)', role: 'derived_output' },
    ],
    equationIds: ['eq.powertrain.wheel-rpm', 'eq.powertrain.tractive-force'],
    systemRelationships: {
      upstreamSummary: 'Bolted onto the wheel hub & bearing unit.',
      downstreamSummary: 'Supports the pneumatic radial tire beads.',
      energyOrSignalFlow: 'Transmits drive, braking, vertical, and lateral wheel loads.',
    },
    limitations: [
      'Rotational inertia J_wheel of rims and tires is omitted in baseline V1 acceleration a_x = F_net / m unless equivalent mass factor is enabled.',
    ],
    relatedInsightIds: ['insight.powertrain.gear-ratios'],
    relatedLibraryIds: ['library.module.tire-traction'],
  },

  'vehicle.wheel.hub-bearing': {
    componentId: 'vehicle.wheel.hub-bearing',
    aliases: ['Wheel Hub Unit', 'Wheel Bearing Assembly'],
    classification: 'Low-Friction Rotating Support Interface',
    overview:
      'The wheel hub and bearing unit allows the wheel rim and brake rotor to spin smoothly under massive radial (vertical weight) and axial (cornering) loads while staying rigidly aligned to the suspension knuckle. On driven corners, an internal splined bore engages the CV half-shaft.',
    internalAnatomy: {
      summary: 'Preloaded double-row angular-contact ball or tapered roller bearing integrated with a flanged splined hub.',
      parts: [
        { name: 'Double-Row Angular-Contact Bearing', role: 'Supports combined vertical F_z and high lateral cornering F_y moments with minimal rolling friction.', construction: 'Through-hardened bearing steel races and balls/rollers.' },
        { name: 'Splined Drive Flange', role: 'Accepts outer CV axle shaft splines on driven wheels and mounts the rotor and wheel studs.', construction: 'Forged alloy steel.' },
      ],
      representation3dNote: 'Rendered at the center of each wheel assembly where the half-shaft, brake rotor, and wheel rim meet.',
    },
    workingPrincipleSteps: [
      'The stationary outer bearing race bolts firmly to the suspension knuckle.',
      'The rotating inner hub flange carries the brake disc and wheel rim while spinning on low-friction steel rolling elements.',
      'On driven axles, CV shaft splines transmit axle torque T_wheel directly into the hub flange.',
    ],
    parameters: [
      { name: 'Wheel Torque', symbol: 'T_{\\mathrm{wheel},i}', unit: 'N·m', meaning: 'Net driving or braking torque reacted through the hub.', effectOnSystem: 'Divides by r_eff to yield tire longitudinal force F_x.', typicalRange: '0–2,500 N·m per driven wheel at launch', role: 'derived_output' },
    ],
    equationIds: ['eq.powertrain.tractive-force'],
    systemRelationships: {
      upstreamSummary: 'Accepts CV half-shaft torque (if driven), brake rotor retarding torque, and steering tie-rod rotation (front).',
      downstreamSummary: 'Drives wheel rim and transmits vertical/lateral loads into suspension arms.',
      energyOrSignalFlow: 'Rotating mechanical interface isolating chassis knuckle from spinning wheel.',
    },
    limitations: [
      'Bearing parasitic drag torque is lumped into stage mechanical efficiencies rather than modeled as speed/load-dependent loss.',
    ],
    relatedInsightIds: ['insight.powertrain.drivetrain-efficiency'],
    relatedLibraryIds: ['library.module.drivetrain-differential'],
  },

  'vehicle.wheel.tire': {
    componentId: 'vehicle.wheel.tire',
    aliases: ['Radial Pneumatic Tire'],
    classification: 'Viscoelastic Traction & Compliance Element',
    overview:
      'The pneumatic radial tire is the only vehicle component touching the road—every propulsion, braking, and steering command must be converted into road reaction forces through its elastomer tread and pressurized carcass. It also provides primary small-bump ride cushioning and introduces rolling resistance through carcass hysteresis.',
    internalAnatomy: {
      summary: 'Steel-belted radial carcass, polyester sidewall plies, steel bead bundles, and vulcanized rubber tread.',
      parts: [
        { name: 'Tread Compound & Grooves', role: 'Generates adhesive/hysteretic grip and evacuates water on wet roads.', construction: 'Silica-reinforced vulcanized elastomer.' },
        { name: 'Steel Belts & Radial Carcass', role: 'Stabilize the contact footprint under lateral slip angle alpha and high speed.', construction: 'Brass-coated steel cords over polyester body plies.' },
      ],
      representation3dNote: 'Rendered as a dark rubber toroidal tread and sidewall ring spinning at speed proportional to vehicle velocity.',
    },
    workingPrincipleSteps: [
      'Internal air pressure and sidewall tension carry vertical normal load F_z while flattening the bottom into the contact patch.',
      'Driving or braking torque T_wheel shears tread blocks longitudinally, generating tractive force F_x = T_wheel / r_eff.',
      'Steering angle creates lateral tread deflection (slip angle alpha), generating cornering force F_y = C_alpha * alpha in the linear regime.',
      'Cyclic flexing of rubber through the footprint dissipates energy as rolling resistance F_rolling = C_rr * m * g * cos(theta).',
    ],
    parameters: [
      { name: 'Effective Rolling Radius', symbol: 'r_{\\mathrm{eff}}', unit: 'm', meaning: 'Effective lever arm converting wheel torque to road tractive force.', effectOnSystem: 'Smaller r_eff increases tractive force for a given axle torque at the cost of higher wheel RPM.', typicalRange: '0.315 m (passenger) / 0.365 m (4WD)', role: 'vehicle_spec' },
      { name: 'Rolling Resistance Coefficient', symbol: 'C_{rr}', unit: '-', meaning: 'Dimensionless hysteresis loss ratio F_rolling / F_z.', effectOnSystem: 'Higher C_rr increases steady-state road load and EV Wh/km consumption.', typicalRange: '0.010–0.014 (KINERA platforms)', role: 'simulator_input' },
      { name: 'Axle Cornering Stiffness', symbol: 'C_{\\alpha}', unit: 'N/rad', meaning: 'Slope of lateral force vs. small slip angle.', effectOnSystem: 'Governs steering responsiveness and understeer gradient K_us.', typicalRange: '62,000–75,000 N/rad per axle', role: 'vehicle_spec' },
    ],
    equationIds: ['eq.powertrain.tractive-force', 'eq.dynamics.rolling-resistance', 'eq.dynamics.tire-linear-lateral', 'eq.dynamics.friction-limit', 'eq.dynamics.friction-circle'],
    systemRelationships: {
      upstreamSummary: 'Mounted to the alloy wheel rim and hub unit.',
      downstreamSummary: 'Interacts with the road surface across the tire-road contact patch.',
      energyOrSignalFlow: 'Converts wheel torque and steer angle into road forces Fx and Fy while absorbing hysteresis loss.',
    },
    limitations: [
      'V1 models tires with linear cornering stiffness C_alpha (valid for |alpha| <= 6 deg) and an isotropic friction circle rather than nonlinear Pacejka Magic Formula combined-slip equations.',
    ],
    relatedInsightIds: ['insight.dynamics.tire-friction', 'insight.dynamics.combined-tire-forces', 'insight.dynamics.rolling-resistance', 'insight.dynamics.lateral-bicycle'],
    relatedLibraryIds: ['library.module.tire-traction', 'library.module.vehicle-dynamics'],
    simulatorLink: { tab: 'dynamics', subTab: 'traction', label: 'Open Friction Circle Lab', configId: 'vehicle.config.ice-fwd' },
  },

  'vehicle.wheel.contact-patch': {
    componentId: 'vehicle.wheel.contact-patch',
    aliases: ['Tire Footprint', 'Road Contact Interface'],
    classification: 'Force-Limiting Tribological Interface',
    overview:
      'The tire-road contact patch is the palm-sized flattened footprint where vertical normal load F_z and surface friction coefficient mu govern how much longitudinal and lateral force a tire can transmit before sliding. Every vehicle performance limit—launch acceleration, emergency braking distance, and peak cornering g—is set here.',
    internalAnatomy: {
      summary: 'Logical friction boundary divided into an adhesion (stick) zone at the leading edge and a micro-slip zone toward the trailing edge.',
      parts: [
        { name: 'Adhesion Region', role: 'Tread blocks deform elastically without sliding relative to pavement aggregate.', construction: 'Conceptual tire-road boundary zone.' },
        { name: 'Slip Region', role: 'Shear stress reaches mu * p(x,y) limit; full saturation leads to wheelspin or lockup.', construction: 'Conceptual tire-road boundary zone.' },
      ],
      representation3dNote: 'Visualized directly underneath each tire as a glowing footprint marker indicating driven vs. undriven corners.',
    },
    workingPrincipleSteps: [
      'Quasi-static longitudinal and lateral weight transfer redistribute total normal load m*g*cos(theta) across the four contact patches.',
      'Peak total horizontal grip on corner i is bounded by F_max,i = mu_i * F_z,i.',
      'Combined longitudinal and lateral demands satisfy the simplified isotropic friction circle (Fx / mu*Fz)^2 + (Fy / mu*Fz)^2 <= 1.',
      'If combined force exceeds 100% utilization, excess longitudinal drive/brake force saturates and triggers traction warnings.',
    ],
    parameters: [
      { name: 'Surface Friction Coefficient', symbol: '\\mu_i', unit: '-', meaning: 'Peak tire-road adhesion coefficient per corner (supports split-mu left/right).', effectOnSystem: 'Directly scales maximum acceleration, cornering, and braking force.', typicalRange: '0.15 (Ice) to 0.90 (Dry Asphalt)', role: 'simulator_input' },
      { name: 'Instantaneous Normal Load', symbol: 'F_{z,i}', unit: 'N', meaning: 'Vertical load supported by wheel i after longitudinal and lateral weight transfer.', effectOnSystem: 'Increases or decreases available friction radius mu*F_z dynamically.', typicalRange: '0 to ~10,000 N (0 N = wheel lift)', role: 'derived_output' },
      { name: 'Friction Utilization', symbol: '\\mathrm{Util}_i', unit: '[0, 1]', meaning: 'Combined normalized tire force usage relative to mu*Fz.', effectOnSystem: 'Approaching 1.0 indicates imminent wheelspin, lockup, or lateral slide.', typicalRange: '0.0–1.0', role: 'derived_output' },
    ],
    equationIds: ['eq.dynamics.friction-limit', 'eq.dynamics.friction-circle', 'eq.dynamics.weight-transfer-longitudinal', 'eq.dynamics.weight-transfer-lateral'],
    systemRelationships: {
      upstreamSummary: 'Receives torque-derived Fx from tire/wheel and lateral Fy from slip angle.',
      downstreamSummary: 'Applies net horizontal reaction forces Fx, Fy back to the vehicle chassis.',
      energyOrSignalFlow: 'Final mechanical force reaction interface between vehicle and road.',
    },
    limitations: [
      'Uses an isotropic circular friction boundary and Amontons-Coulomb mu*Fz scaling; real tires exhibit load sensitivity (effective mu drops slightly at high Fz) and elliptical combined-slip asymmetry.',
    ],
    relatedInsightIds: ['insight.dynamics.tire-friction', 'insight.dynamics.combined-tire-forces', 'insight.dynamics.weight-transfer'],
    relatedLibraryIds: ['library.module.tire-traction'],
    simulatorLink: { tab: 'dynamics', subTab: 'traction', label: 'Inspect 4-Wheel Friction Circles', configId: 'vehicle.config.ice-fwd' },
  },

  'vehicle.axle.front': {
    componentId: 'vehicle.axle.front',
    aliases: ['Front Axle System (FL + FR)'],
    classification: 'Logical Steered Axle Aggregation',
    overview:
      'The front axle assembly aggregates the front-left and front-right wheel corners. Across all seven KINERA configurations, the front axle performs steering and ~70% of baseline friction braking, and in FWD, AWD, 4WD (4H/4L), EV-FWD, and EV-DUAL-AWD it also transmits longitudinal propulsion torque.',
    internalAnatomy: {
      summary: 'Logical grouping encompassing left/right steered hubs, suspension corners, brakes, and optional driven half-shafts.',
      parts: [
        { name: 'FL & FR Steered Wheel Corners', role: 'Develop combined front lateral cornering force F_yf = C_af * alpha_f.', construction: 'Symmetric corner assemblies tied by front subframe and steering rack.' },
      ],
      representation3dNote: 'Logical aggregation node representing the combined front corner hardware rather than a single solid rigid beam.',
    },
    workingPrincipleSteps: [
      'Static front normal load F_z,F0 = m*g*(b*cos(theta) - h*sin(theta))/L sets baseline front tire grip.',
      'Under acceleration, longitudinal weight transfer unloads the front axle by Delta Fz = m*a_x*h/L (reducing FWD launch traction).',
      'Under braking, load transfers forward onto the front axle, empowering ~70% front brake bias.',
    ],
    parameters: [
      { name: 'CG to Front Axle Distance', symbol: 'a', unit: 'm', meaning: 'Longitudinal distance from vehicle CG to front axle centerline.', effectOnSystem: 'Smaller a puts more static weight on the front axle and increases understeer gradient.', typicalRange: '1.08–1.404 m (KINERA platforms)', role: 'simulator_input' },
      { name: 'Front Axle Torque', symbol: 'T_{\\mathrm{axle},F}', unit: 'N·m', meaning: 'Sum of FL and FR driven wheel torques.', effectOnSystem: 'Zero on RWD/EV-RWD/4WD-2H; active on FWD/AWD/4WD-4H/EV-FWD/EV-DUAL.', typicalRange: '0–3,000+ N·m', role: 'derived_output' },
    ],
    equationIds: ['eq.dynamics.weight-transfer-longitudinal', 'eq.dynamics.bicycle-yaw', 'eq.dynamics.understeer-gradient'],
    systemRelationships: {
      upstreamSummary: 'Fed by front differential (when driven), steering tie rods, and front brake lines.',
      downstreamSummary: 'Reacts front tire forces into front subframe and body.',
      energyOrSignalFlow: 'Steered front axle mechanical summation.',
    },
    limitations: [
      'Logical subsystem aggregation; individual corner geometry asymmetries (camber/caster) are not modeled.',
    ],
    relatedInsightIds: ['insight.architecture.fwd', 'insight.dynamics.weight-transfer'],
    relatedLibraryIds: ['library.module.vehicle-architecture'],
    simulatorLink: { tab: 'comparison', label: 'Compare FWD vs RWD Axle Behavior', configId: 'vehicle.config.ice-fwd' },
  },

  'vehicle.axle.rear': {
    componentId: 'vehicle.axle.rear',
    aliases: ['Rear Axle System (RL + RR)'],
    classification: 'Logical Rear Axle Aggregation',
    overview:
      'The rear axle assembly aggregates the rear-left and rear-right wheel corners. Unsteered across all seven KINERA platforms, it provides directional yaw stabilization in cornering, carries ~30% of static hydraulic brake bias, and acts as the primary traction beneficiary of rearward weight transfer during hard forward acceleration in RWD, AWD, 4WD, EV-RWD, and EV-DUAL-AWD.',
    internalAnatomy: {
      summary: 'Logical grouping encompassing RL/RR wheel hubs, rear multi-link suspension, rear brakes, and rear half-shafts (when driven).',
      parts: [
        { name: 'RL & RR Stabilizing Corners', role: 'Generate rear lateral restoring force F_yr = C_ar * alpha_r.', construction: 'Independent multi-link (or 4WD utility rear) corner assemblies.' },
      ],
      representation3dNote: 'Logical aggregation node for rear left and right wheel assemblies.',
    },
    workingPrincipleSteps: [
      'Static rear normal load F_z,R0 = m*g*(a*cos(theta) + h*sin(theta))/L supports the rear of the vehicle.',
      'During forward acceleration, rearward weight transfer adds Delta Fz = m*a_x*h/L to rear tires, boosting RWD/EV-RWD traction.',
      'During braking, rear normal load drops, making rear-wheel lockup a yaw instability hazard if rear brake bias is excessive.',
    ],
    parameters: [
      { name: 'CG to Rear Axle Distance', symbol: 'b', unit: 'm', meaning: 'Longitudinal distance from CG to rear axle centerline (L - a).', effectOnSystem: 'Smaller b shifts static weight rearward toward rear tires.', typicalRange: '1.296–1.62 m (KINERA platforms)', role: 'derived_output' },
      { name: 'Rear Axle Torque', symbol: 'T_{\\mathrm{axle},R}', unit: 'N·m', meaning: 'Sum of RL and RR driven wheel torques.', effectOnSystem: 'Zero on FWD/EV-FWD; active on RWD/AWD/4WD/EV-RWD/EV-DUAL.', typicalRange: '0–3,000+ N·m', role: 'derived_output' },
    ],
    equationIds: ['eq.dynamics.weight-transfer-longitudinal', 'eq.dynamics.bicycle-yaw', 'eq.dynamics.understeer-gradient'],
    systemRelationships: {
      upstreamSummary: 'Fed by rear differential (when driven) and rear hydraulic brake lines.',
      downstreamSummary: 'Reacts rear tire forces into rear subframe and chassis.',
      energyOrSignalFlow: 'Unsteered rear axle mechanical summation.',
    },
    limitations: [
      'Logical aggregation; solid-axle vs. independent-suspension roll-steer differences are omitted in V1.',
    ],
    relatedInsightIds: ['insight.architecture.rwd', 'insight.dynamics.weight-transfer', 'insight.dynamics.braking'],
    relatedLibraryIds: ['library.module.vehicle-architecture'],
    simulatorLink: { tab: 'comparison', label: 'Compare RWD vs FWD Launch', configId: 'vehicle.config.ice-rwd' },
  },
};
