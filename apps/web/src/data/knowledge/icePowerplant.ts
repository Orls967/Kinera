import type { ComponentKnowledge } from '../../types/kinera';

export const ICE_POWERPLANT_KNOWLEDGE: Record<string, ComponentKnowledge> = {
  'ice.engine.assembly': {
    componentId: 'ice.engine.assembly',
    aliases: ['2.0L I4 Powerplant', 'Naturally Aspirated Spark-Ignition Engine'],
    classification: 'Chemical-to-Mechanical Prime Mover Assembly',
    overview:
      'KINERA’s reference 2.0 L (1,998 cc) naturally aspirated inline-four spark-ignition engine converts chemical energy in gasoline into continuous crankshaft torque and power. Mounted transversely in ICE-FWD or longitudinally in ICE-RWD, ICE-AWD, and ICE-4WD, it solves vehicle propulsion across a 800–6,800 RPM operating band when paired with a multi-ratio transmission.',
    internalAnatomy: {
      summary: 'Parent engine assembly uniting the 4-cylinder block, DOHC 16-valve head, reciprocating pistons/rods, crankshaft, intake/exhaust manifolds, and cooling/lubrication loops.',
      parts: [
        { name: 'Reciprocating Core', role: 'Four 86 mm pistons, connecting rods, and counterweighted 43 mm throw crankshaft.', construction: 'Forged steel crank/rods and aluminum pistons inside cast block.' },
        { name: 'Gas-Exchange Top End', role: 'Twin overhead camshafts, 16 poppet valves, intake plenum, and 4-into-1 exhaust header.', construction: 'Cast aluminum DOHC cylinder head.' },
      ],
      representation3dNote: 'In 3D Vehicle Anatomy, selecting child parts highlights individual cutaway moving pistons, rods, crankshaft, block, and DOHC valvetrain.',
    },
    workingPrincipleSteps: [
      'Throttle butterfly opening u_th in [0, 1] regulates air mass entering the intake manifold; injectors meter gasoline near stoichiometric 14.7:1 AFR.',
      'Each cylinder executes Intake (0–180°), Compression (180–360°), Power (360–540°), and Exhaust (540–720°) over two crank revolutions.',
      'With firing order 1-3-4-2, one cylinder fires every 180° of crank rotation, turning piston pressure into flywheel torque.',
      'Net torque T_eng follows the steady-state WOT lookup curve (peaking at 205 N·m @ 4,400 RPM) minus closed-throttle pumping/friction drag, with fuel cut above 6,800 RPM.',
    ],
    parameters: [
      { name: 'Swept Displacement', symbol: 'V_d', unit: 'm^3', meaning: 'Total volume displaced across all 4 cylinders.', effectOnSystem: 'Sets upper air-breathing capacity and naturally aspirated torque potential.', typicalRange: '0.001998 m^3 (1,998 cc)', role: 'vehicle_spec' },
      { name: 'Engine Speed', symbol: '\\mathrm{RPM}', unit: 'rev/min', meaning: 'Crankshaft rotational speed.', effectOnSystem: 'Determines WOT torque, friction drag, and shaft power P = T*omega.', typicalRange: '800–6,800 RPM (fuel cut > 6,800)', role: 'simulator_input' },
      { name: 'Throttle Demand', symbol: 'u_{\\mathrm{th}}', unit: '[0, 1]', meaning: 'Driver accelerator pedal / throttle valve fraction.', effectOnSystem: 'Blends between negative friction braking (-T_fric) at 0% and full-load torque T_WOT at 100%.', typicalRange: '0.0–1.0', role: 'simulator_input' },
      { name: 'Peak Shaft Power', symbol: 'P_{\\max}', unit: 'W', meaning: 'Maximum mechanical power output at the flywheel.', effectOnSystem: 'Governs high-speed acceleration and theoretical top speed.', typicalRange: '117,956 W (~118 kW @ 6,400 RPM)', role: 'derived_output' },
    ],
    equationIds: ['eq.powertrain.ice-displacement', 'eq.powertrain.ice-torque-output', 'eq.powertrain.mechanical-power', 'eq.powertrain.angular-velocity'],
    systemRelationships: {
      upstreamSummary: 'Consumes ambient air (intake manifold) and atomized gasoline (fuel delivery system).',
      downstreamSummary: 'Delivers crankshaft torque to the flywheel and clutch; rejects heat to radiator loop and exhaust.',
      energyOrSignalFlow: 'Chemical fuel enthalpy -> cylinder pressure -> rotary mechanical shaft power + exhaust/coolant heat.',
    },
    limitations: [
      'Uses an explicit steady-state WOT torque map + linear friction curve rather than simulating transient 1D gas dynamics, intake acoustic Helmholtz resonance, or knock/flame-front CFD.',
      'Assumes sea-level standard atmosphere (101.325 kPa, 298 K); altitude air-density derating is not applied.',
    ],
    relatedInsightIds: ['insight.powertrain.engine-displacement', 'insight.powertrain.four-stroke-cycle', 'insight.powertrain.torque-power-curves', 'insight.powertrain.mechanical-power'],
    relatedLibraryIds: ['library.module.internal-combustion-engine'],
    simulatorLink: { tab: 'powertrain', label: 'Sweep ICE RPM & Throttle', configId: 'vehicle.config.ice-rwd' },
  },

  'ice.engine.block': {
    componentId: 'ice.engine.block',
    aliases: ['Cylinder Block', 'Crankcase'],
    classification: 'Primary Engine Structural & Cylinder Housing',
    overview:
      'The engine cylinder block forms the rigid structural skeleton of the inline-four engine, machining four precision cylindrical bores (86 mm diameter) that guide the pistons, internal water jackets that circulate coolant around the hot cylinder walls, and main bearing saddles that support the spinning crankshaft.',
    internalAnatomy: {
      summary: 'Semi-transparent cutaway block casting revealing four inline cylinder sleeves, water jacket cavities, and five main bearing bulkheads.',
      parts: [
        { name: 'Cylinder Bores (4x 86 mm)', role: 'Guide reciprocating pistons and seal combustion pressure via piston rings.', construction: 'Cast aluminum block with cast-iron/plasma-coated cylinder liners.' },
        { name: 'Coolant Water Jackets', role: 'Surround upper cylinder walls to absorb combustion heat without distorting bore roundness.', construction: 'Open-deck or closed-deck cast cooling passages.' },
        { name: 'Main Bearing Webs & Bulkheads', role: 'React downward combustion thrust and crankshaft rotational loads.', construction: 'Reinforced lower crankcase webs with bolted bearing caps.' },
      ],
      representation3dNote: 'Rendered as a semi-transparent metallic cylinder block so internal moving pistons, connecting rods, and crankshaft remain visible during live animation.',
    },
    workingPrincipleSteps: [
      'Piston rings slide vertically along honed cylinder bores from Bottom Dead Center (BDC) to Top Dead Center (TDC) across an 86 mm stroke.',
      'Combustion gas pressure pushes simultaneously downward on the piston crown and upward against the cylinder head, putting the block deck bolts in tension.',
      'Coolant circulates through block jackets while pressurized oil feeds main bearing journals at the bottom of the webs.',
    ],
    parameters: [
      { name: 'Cylinder Bore', symbol: 'B', unit: 'm', meaning: 'Internal diameter of each cylinder barrel.', effectOnSystem: 'Swept displacement scales with B^2; larger bore enables larger intake/exhaust valves.', typicalRange: '0.086 m (86 mm reference)', role: 'vehicle_spec' },
      { name: 'Piston Stroke', symbol: 'S', unit: 'm', meaning: 'Axial travel distance of piston between TDC and BDC (2 * crank throw).', effectOnSystem: 'Swept displacement scales linearly with S; longer stroke raises mean piston speed at high RPM.', typicalRange: '0.086 m (86 mm square geometry)', role: 'vehicle_spec' },
      { name: 'Cylinder Count', symbol: 'N_{\\mathrm{cyl}}', unit: '-', meaning: 'Number of active combustion cylinders.', effectOnSystem: 'Multiplies single-cylinder swept volume and smoothes firing interval (720° / N_cyl).', typicalRange: '4 (inline-4)', role: 'vehicle_spec' },
    ],
    equationIds: ['eq.powertrain.ice-displacement'],
    systemRelationships: {
      upstreamSummary: 'Supports cylinder head on top deck and houses pistons/crankshaft internally.',
      downstreamSummary: 'Bolts via bellhousing to gearbox/transaxle and sits on elastic powertrain mounts.',
      energyOrSignalFlow: 'Reacted mechanical gas forces and conductive heat transfer to coolant.',
    },
    limitations: [
      '3D block omits fine casting ribs, oil gallery drillings, and head-gasket fasteners for visual clarity.',
    ],
    relatedInsightIds: ['insight.powertrain.engine-displacement', 'insight.powertrain.compression-ratio'],
    relatedLibraryIds: ['library.module.internal-combustion-engine'],
  },

  'ice.engine.cylinder-head': {
    componentId: 'ice.engine.cylinder-head',
    aliases: ['DOHC 16-Valve Head', 'Combustion Chamber Roof'],
    classification: 'Gas-Exchange & Combustion Sealing Assembly',
    overview:
      'The double-overhead-cam (DOHC) cylinder head bolts onto the top deck of the engine block to seal the four combustion chambers. It houses four valves per cylinder (two intake, two exhaust), internal intake/exhaust runners, central spark plugs, and camshaft bearing towers—controlling how efficiently the engine breathes and burns.',
    internalAnatomy: {
      summary: 'Aluminum casting containing pent-roof combustion domes, 16 valve seats/guides, spark-plug wells, and coolant passages.',
      parts: [
        { name: 'Pent-Roof Combustion Chambers', role: 'Define clearance volume V_c at TDC to achieve a 10.5:1 compression ratio and promote fast flame burn.', construction: 'CNC-machined cast aluminum chambers.' },
        { name: 'Intake & Exhaust Ports', role: 'Direct fresh air-fuel charge in with tumble motion and route hot exhaust out with minimal flow loss.', construction: 'High-tumble siamesed aluminum runners.' },
      ],
      representation3dNote: 'Rendered directly atop the cylinder block, housing the rotating camshaft & valvetrain assembly.',
    },
    workingPrincipleSteps: [
      'Intake ports admit fresh air-fuel mixture when intake valves open during the 0–180° intake stroke.',
      'With all four valves sealed shut, the piston compresses the charge into the clearance volume V_c (10.5:1 compression ratio).',
      'The centrally mounted spark plug ignites the compressed mixture near TDC, triggering rapid flame propagation.',
      'Exhaust valves open during 540–720° to expel burned gases into the exhaust manifold.',
    ],
    parameters: [
      { name: 'Geometric Compression Ratio', symbol: 'r_c', unit: '-', meaning: 'Ratio of maximum cylinder volume at BDC (V_d,cyl + V_c) to minimum clearance volume at TDC (V_c).', effectOnSystem: 'Higher r_c increases ideal Otto thermal efficiency, limited in gasoline engines by end-gas knock.', typicalRange: '10.5:1 (KINERA reference)', role: 'conceptual' },
    ],
    equationIds: ['eq.powertrain.ice-displacement'],
    supplementalFormulas: [
      {
        name: 'Ideal Air-Standard Otto Thermal Efficiency',
        latex: '\\eta_{\\mathrm{th,Otto}} = 1 - \\frac{1}{r_c^{\\gamma - 1}}',
        variables: [
          { symbol: '\\eta_{\\mathrm{th,Otto}}', meaning: 'Ideal air-standard cycle thermal efficiency', unit: '-' },
          { symbol: 'r_c', meaning: 'Geometric compression ratio (V_max / V_min)', unit: '-' },
          { symbol: '\\gamma', meaning: 'Specific heat ratio c_p / c_v (~1.35–1.40 for air/charge)', unit: '-' },
        ],
        interpretation: 'Explains why higher compression ratio extracts more expansion work per unit fuel energy; real brake thermal efficiency (~34% peak) is lower due to heat, pumping, and dissociation losses.',
        assumptions: 'Ideal reversible adiabatic compression/expansion with constant-volume heat addition.',
        validityRange: 'Educational thermodynamic context; knock limits spark-ignition r_c.',
        application: 'Contextualizes ICE fuel-to-shaft efficiency (~34% peak) vs. EV electrical conversion (~85–92%).',
        referenceId: 'ref.book.heywood-2018',
      },
    ],
    systemRelationships: {
      upstreamSummary: 'Receives fresh air charge from intake manifold and camshaft lobe timing.',
      downstreamSummary: 'Seals combustion pressure above the pistons and vents exhaust into the exhaust manifold.',
      energyOrSignalFlow: 'Gas-exchange flow boundary and high-flux thermal rejection to coolant.',
    },
    limitations: [
      'V1 uses a calibrated steady-state torque map rather than solving thermodynamic in-cylinder pressure-volume P(theta) cycles.',
    ],
    relatedInsightIds: ['insight.powertrain.compression-ratio', 'insight.powertrain.four-stroke-cycle', 'insight.powertrain.torque-power-curves'],
    relatedLibraryIds: ['library.module.internal-combustion-engine'],
  },

  'ice.engine.piston': {
    componentId: 'ice.engine.piston',
    aliases: ['Piston & Ring Pack'],
    classification: 'Thermodynamic-to-Mechanical Reciprocating Transducer',
    overview:
      'Each piston assembly slides up and down inside its cylinder bore to seal combustion gases and convert high-pressure expanding gas force into axial mechanical force on the connecting rod. Forged aluminum construction minimizes reciprocating mass to allow safe operation up to the 6,800 RPM redline.',
    internalAnatomy: {
      summary: 'Crown, ring lands with two compression rings + one oil scraper ring, skirt, and wrist-pin bosses.',
      parts: [
        { name: 'Piston Crown & Ring Pack', role: 'Withstands peak combustion pressure/temperature and seals blow-by gas while metering cylinder wall oil.', construction: 'Forged aluminum alloy with iron/nitride steel rings.' },
        { name: 'Wrist Pin (Gudgeon Pin) & Skirt', role: 'Pivots the connecting rod small end and guides piston squareness against bore side-thrust.', construction: 'Hardened hollow steel pin; low-friction coated aluminum skirt.' },
      ],
      representation3dNote: 'Four animated pistons oscillate vertically inside the cutaway cylinder block with 0-pi-pi-0 crank phase offsets (firing order 1-3-4-2).',
    },
    workingPrincipleSteps: [
      'During Intake (0–180°), downward piston travel drops cylinder pressure below atmospheric to draw in air-fuel charge.',
      'During Compression (180–360°), upward motion compresses the trapped charge to ~1/10.5th volume.',
      'During Power (360–540°), combustion gas pressure P_cyl pushes the piston crown downward with axial force F_gas = P_cyl * (pi/4) * B^2.',
      'During Exhaust (540–720°), upward stroke sweeps burned exhaust gases out past the open exhaust valves.',
    ],
    parameters: [
      { name: 'Piston Crown Area', symbol: 'A_p', unit: 'm^2', meaning: 'Circular cross-sectional area (pi/4)*B^2 exposed to cylinder gas pressure.', effectOnSystem: 'Multiplies mean effective pressure (BMEP) into average downward force.', typicalRange: '0.005809 m^2 (58.09 cm^2 for 86 mm bore)', role: 'conceptual' },
      { name: 'Stroke Length', symbol: 'S', unit: 'm', meaning: 'Total distance traveled from TDC to BDC.', effectOnSystem: 'Sets mean piston speed v_p = 2*S*RPM/60 (~19.5 m/s at 6,800 RPM).', typicalRange: '0.086 m', role: 'vehicle_spec' },
    ],
    equationIds: ['eq.powertrain.ice-displacement', 'eq.powertrain.ice-torque-output'],
    systemRelationships: {
      upstreamSummary: 'Driven downward by expanding combustion gases inside cylinder head/block.',
      downstreamSummary: 'Transmits axial force through wrist pin into the connecting rod.',
      energyOrSignalFlow: 'Gas pressure enthalpy -> linear reciprocating force.',
    },
    limitations: [
      '3D animation uses sinusoidal crank-throw approximation rather than exact connecting-rod obliquity harmonics; piston slap and ring friction are lumped into T_fric(RPM).',
    ],
    relatedInsightIds: ['insight.powertrain.engine-displacement', 'insight.powertrain.four-stroke-cycle'],
    relatedLibraryIds: ['library.module.internal-combustion-engine'],
  },

  'ice.engine.connecting-rod': {
    componentId: 'ice.engine.connecting-rod',
    aliases: ['Con-Rod'],
    classification: 'Slider-Crank Articulated Link',
    overview:
      'The connecting rod bridges the reciprocating piston wrist pin and the rotating crankshaft journal. It solves the kinematic conversion between straight-line vertical piston motion and circular crankpin rotation, enduring alternating high-compression combustion loads and high-tensile inertia loads near TDC exhaust.',
    internalAnatomy: {
      summary: 'I-beam/H-beam forged steel shank with a bushed small end and split-cap big-end journal bearing.',
      parts: [
        { name: 'Small End & Wrist Pin Bush', role: 'Oscillates back and forth around the piston wrist pin.', construction: 'Bronze-lined eye.' },
        { name: 'I-Beam Shank & Split Big End', role: 'Resists column buckling under combustion peak force and clamps onto the rotating crankpin oil film.', construction: 'Forged micro-alloy steel with two high-tensile cap bolts.' },
      ],
      representation3dNote: 'Four animated metallic rods pivot between the reciprocating pistons and the rotating crankshaft throws.',
    },
    workingPrincipleSteps: [
      'The small end translates purely vertically with the piston while the big end orbits circularly around the crankshaft axis at radius r_c = S/2.',
      'At crank angle theta from TDC, rod obliquity angle phi creates a tangential force component at the crankpin.',
      'Tangential force acting at crank radius r_c generates instantaneous turning torque around the crankshaft centerline.',
    ],
    parameters: [
      { name: 'Crank Throw Radius', symbol: 'r_c', unit: 'm', meaning: 'Half of piston stroke (S/2), defining the moment arm of the connecting rod.', effectOnSystem: 'Directly scales torque generated per Newton of tangential rod force.', typicalRange: '0.043 m (43 mm)', role: 'vehicle_spec' },
    ],
    equationIds: ['eq.powertrain.ice-torque-output'],
    systemRelationships: {
      upstreamSummary: 'Receives axial force from piston assembly via wrist pin.',
      downstreamSummary: 'Applies crankpin tangential force onto the crankshaft.',
      energyOrSignalFlow: 'Reciprocating axial force -> crankpin turning moment.',
    },
    limitations: [
      'Secondary reciprocating imbalance forces (2nd-order shaking) and rod-to-crank ratio L_rod/r_c harmonics are not solved in V1.',
    ],
    relatedInsightIds: ['insight.powertrain.four-stroke-cycle', 'insight.powertrain.torque-rotational-motion'],
    relatedLibraryIds: ['library.module.internal-combustion-engine'],
  },

  'ice.engine.crankshaft': {
    componentId: 'ice.engine.crankshaft',
    aliases: ['Engine Crank', 'Flat-Plane I4 Crankshaft'],
    classification: 'Reciprocating-to-Rotary Torque Converter',
    overview:
      'The crankshaft collects power-stroke impulses from all four connecting rods and converts them into continuous rotational torque and angular velocity at the rear flywheel flange. Its 180-degree flat-plane throw phasing (cylinders 1&4 at 0°, 2&3 at 180°) balances primary inertia forces while spacing combustion power strokes evenly.',
    internalAnatomy: {
      summary: 'One-piece forged steel shaft featuring five main journals, four offset crankpins (43 mm throw), integral counterweights, and internal oil drillings.',
      parts: [
        { name: 'Main Journals & Crankpins', role: 'Spin inside hydrodynamic oil films in the block webs while receiving rod thrust.', construction: 'Induction-hardened forged steel.' },
        { name: 'Counterweights', role: 'Balance rotating big-end mass to reduce main bearing loads and NVH.', construction: 'Integral forged steel lobes opposite each crankpin.' },
      ],
      representation3dNote: 'Animated spinning shaft inside the lower cylinder block driving the flywheel.',
    },
    workingPrincipleSteps: [
      'Each connecting rod pushes/pulls its offset crankpin, applying torque T = F_tangential * r_c.',
      'Because each cylinder fires once every 720° in 1-3-4-2 order, a fresh combustion pulse arrives every 180° of crank rotation.',
      'Net cycle-averaged torque T_eng(RPM, u_th) and angular velocity omega = 2*pi*RPM/60 exit through the rear flange to the flywheel.',
    ],
    parameters: [
      { name: 'Crankshaft Speed', symbol: '\\mathrm{RPM}', unit: 'rev/min', meaning: 'Rotational speed of crankshaft and flywheel.', effectOnSystem: 'Sets angular velocity omega = 2*pi*RPM/60 and determines operating point on WOT torque curve.', typicalRange: '800–6,800 RPM', role: 'simulator_input' },
      { name: 'Net Flywheel Torque', symbol: 'T_{\\mathrm{eng}}', unit: 'N·m', meaning: 'Cycle-averaged shaft torque after internal friction and pumping losses.', effectOnSystem: 'Multiplied by transmission and final drive ratios to produce wheel tractive force.', typicalRange: '-32 N·m (overrun braking) to +205 N·m (WOT @ 4,400 RPM)', role: 'derived_output' },
    ],
    equationIds: ['eq.powertrain.angular-velocity', 'eq.powertrain.mechanical-power', 'eq.powertrain.ice-torque-output'],
    systemRelationships: {
      upstreamSummary: 'Driven by four connecting rods; drives timing gear/chain to valvetrain at 2:1.',
      downstreamSummary: 'Bolted directly to the engine flywheel.',
      energyOrSignalFlow: 'Summation of crankpin moments -> continuous rotary shaft power P = T_eng * omega.',
    },
    limitations: [
      'V1 uses cycle-averaged torque T_eng(RPM) rather than resolving instantaneous crank-angle torque ripple T(theta) or torsional crankshaft flex.',
    ],
    relatedInsightIds: ['insight.powertrain.torque-rotational-motion', 'insight.powertrain.mechanical-power', 'insight.powertrain.torque-power-curves'],
    relatedLibraryIds: ['library.module.internal-combustion-engine', 'library.module.automotive-fundamentals'],
    simulatorLink: { tab: 'powertrain', label: 'Explore Crankshaft Torque & Power', configId: 'vehicle.config.ice-rwd' },
  },

  'ice.engine.valvetrain': {
    componentId: 'ice.engine.valvetrain',
    aliases: ['DOHC Camshafts & Poppet Valves', 'Timing Drive'],
    classification: 'Phase-Locked Gas-Exchange Timing Mechanism',
    overview:
      'The camshaft and valvetrain synchronize intake and exhaust valve opening across the 720-degree four-stroke cycle. Because each cylinder needs its valves to open only once every two crankshaft revolutions, the overhead camshafts are geared/chained to rotate at strictly half crankshaft speed (omega_cam = 0.5 * omega_crank).',
    internalAnatomy: {
      summary: 'Twin overhead lobed camshafts, cam followers/buckets, helical valve springs, and 16 poppet valves.',
      parts: [
        { name: 'Overhead Camshafts', role: 'Rotate at 0.5x crankshaft RPM with egg-shaped lobes lifting valves on schedule.', construction: 'Chilled cast iron or hollow-tube assembled steel lobes.' },
        { name: 'Poppet Valves & Return Springs', role: 'Seal high combustion pressures when closed and open rapidly without floating up to 6,800 RPM.', construction: 'Heat-resistant alloy steel exhaust valves; chrome-silicon coil springs.' },
      ],
      representation3dNote: 'Animated camshaft rotating at exactly 0.5x crankshaft angular velocity atop the DOHC cylinder head.',
    },
    workingPrincipleSteps: [
      'Timing belt/chain reduces crankshaft speed by 2:1 so one camshaft turn equals 720° of crank rotation.',
      'Intake cam lobes depress intake valves during 0–180° (with slight overlap/late-closing tuning for volumetric efficiency).',
      'Both valve sets remain shut during compression and combustion (180–540°).',
      'Exhaust cam lobes open exhaust valves across 540–720° to clear burned gas.',
    ],
    parameters: [
      { name: 'Camshaft-to-Crank Speed Ratio', symbol: '\\omega_{\\mathrm{cam}} / \\omega_{\\mathrm{crank}}', unit: '-', meaning: 'Fixed 0.50 kinematic timing ratio for four-stroke engines.', effectOnSystem: 'Ensures one intake and one exhaust event per 720° cycle.', typicalRange: '0.500 (exact 4-stroke kinematic ratio)', role: 'conceptual' },
    ],
    equationIds: ['eq.powertrain.angular-velocity', 'eq.powertrain.ice-torque-output'],
    systemRelationships: {
      upstreamSummary: 'Driven at 1/2 speed by crankshaft timing drive.',
      downstreamSummary: 'Controls cylinder breathing between intake manifold, cylinder head chambers, and exhaust manifold.',
      energyOrSignalFlow: 'Kinematic 2:1 timing synchronization governing volumetric efficiency.',
    },
    limitations: [
      'Variable valve timing (VVT) cam phasing effects on the WOT torque curve are embedded implicitly inside the empirical torque lookup table rather than simulated as valve lift profiles.',
    ],
    relatedInsightIds: ['insight.powertrain.four-stroke-cycle', 'insight.powertrain.torque-power-curves'],
    relatedLibraryIds: ['library.module.internal-combustion-engine'],
  },

  'ice.intake.manifold': {
    componentId: 'ice.intake.manifold',
    aliases: ['Intake Plenum & Throttle Body', 'Air Induction System'],
    classification: 'Airflow Metering & Acoustic Charging System',
    overview:
      'The intake manifold and throttle body filter, meter, and distribute fresh combustion air to all four cylinders. The driver’s accelerator pedal directly actuates the butterfly throttle valve (u_th in [0, 1]), controlling manifold pressure and therefore engine torque output.',
    internalAnatomy: {
      summary: 'Throttle body butterfly valve, central surge plenum, and four equal-length tuned intake runners.',
      parts: [
        { name: 'Throttle Body & Butterfly Plate', role: 'Restricts intake airflow at part load to modulate engine torque.', construction: 'Cast aluminum bore with brass/aluminum throttle plate.' },
        { name: 'Plenum & Tuned Runners', role: 'Equalize air distribution across cylinders 1–4 and boost mid-range volumetric efficiency.', construction: 'Glass-filled nylon composite or cast aluminum.' },
      ],
      representation3dNote: 'Rendered along the intake side of the cylinder head as a plenum with four curved runners.',
    },
    workingPrincipleSteps: [
      'At Wide-Open Throttle (u_th = 1.0), the butterfly plate lies parallel to airflow, minimizing pumping restriction.',
      'At partial or closed throttle (u_th < 1.0), intake manifold vacuum builds; pistons expend pumping work drawing air past the throttle plate, creating engine braking drag T_fric.',
      'Tuned runner acoustics peak cylinder filling around 4,400 RPM where WOT torque reaches 205 N·m.',
    ],
    parameters: [
      { name: 'Throttle Position', symbol: 'u_{\\mathrm{th}}', unit: '[0, 1]', meaning: 'Normalized butterfly throttle opening controlling cylinder air charge.', effectOnSystem: 'Directly modulates net torque T_eng = u_th*T_WOT - (1-u_th)*T_fric.', typicalRange: '0.0 (closed) to 1.0 (WOT)', role: 'simulator_input' },
    ],
    equationIds: ['eq.powertrain.ice-torque-output'],
    systemRelationships: {
      upstreamSummary: 'Receives filtered ambient air and driver throttle command.',
      downstreamSummary: 'Feeds metered air into DOHC cylinder head intake ports.',
      energyOrSignalFlow: 'Air mass flow control regulating engine load torque.',
    },
    limitations: [
      'Manifold filling lag (1st-order plenum dynamics) and turbo/supercharger boost pressure are excluded in V1 naturally aspirated modeling.',
    ],
    relatedInsightIds: ['insight.powertrain.torque-power-curves', 'insight.powertrain.four-stroke-cycle'],
    relatedLibraryIds: ['library.module.internal-combustion-engine'],
    simulatorLink: { tab: 'powertrain', label: 'Modulate Throttle u_th in Sim', configId: 'vehicle.config.ice-rwd' },
  },

  'ice.fuel.delivery-system': {
    componentId: 'ice.fuel.delivery-system',
    aliases: ['Fuel Tank, Pump, Rail & Injectors'],
    classification: 'Chemical Fuel Storage & Metering System',
    overview:
      'The fuel delivery system safely stores liquid gasoline in a rear tank and pumps it under pressure to electromagnetic fuel injectors mounted near each cylinder intake port. Working with the Engine Control Unit (ECU), it meters fuel mass proportionally to intake air mass to preserve clean stoichiometric combustion (14.7:1 air-fuel ratio) and cuts fuel immediately above redline.',
    internalAnatomy: {
      summary: 'Rear baffled fuel tank, in-tank electric fuel pump, underbody feed line, pressurized fuel rail, and 4 solenoid injectors.',
      parts: [
        { name: 'In-Tank Electric Pump & Pressure Regulator', role: 'Maintains constant fuel rail pressure differential above manifold pressure.', construction: 'Submerged turbine pump inside baffled HDPE tank.' },
        { name: 'Fuel Rail & Solenoid Injectors', role: 'Atomize fine fuel droplets timed to each cylinder’s intake stroke.', construction: 'Stainless rail with multi-hole piezoelectric/solenoid nozzles.' },
      ],
      representation3dNote: 'Represented conceptually in the ICE powerplant subsystem (excluded as discrete underbody fuel tank mesh to avoid visual clutter with rear suspension/differential).',
    },
    workingPrincipleSteps: [
      'Electric pump delivers pressurized gasoline forward to the engine-bay fuel rail.',
      'ECU measures airflow and pulses each injector open for milliseconds to target 14.7 kg air : 1 kg gasoline.',
      'If engine speed exceeds 6,800 RPM redline, ECU cuts injector pulses cleanly, dropping engine torque to 0 N·m to protect valvetrain and rods.',
    ],
    parameters: [
      { name: 'Stoichiometric Air-Fuel Ratio', symbol: '\\mathrm{AFR}_{\\mathrm{stoich}}', unit: '-', meaning: 'Ideal air mass to gasoline mass ratio for complete oxidation and 3-way catalyst operation.', effectOnSystem: 'Ensures clean emissions and stable combustion across operating loads.', typicalRange: '~14.7:1 (gasoline)', role: 'conceptual' },
      { name: 'Redline Fuel-Cut Speed', symbol: '\\mathrm{RPM}_{\\mathrm{cut}}', unit: 'rev/min', meaning: 'Crankshaft speed threshold where fuel injection terminates.', effectOnSystem: 'Forces T_eng = 0 N·m above 6,800 RPM and triggers WARN_RPM_CLAMPED in simulator.', typicalRange: '6,800 RPM (KINERA ICE)', role: 'vehicle_spec' },
    ],
    equationIds: ['eq.powertrain.ice-torque-output'],
    systemRelationships: {
      upstreamSummary: 'Receives liquid gasoline and ECU injector pulse width commands.',
      downstreamSummary: 'Delivers atomized fuel into intake ports / cylinder head.',
      energyOrSignalFlow: 'Stored chemical fuel energy metered into cylinders.',
    },
    limitations: [
      'Instantaneous fuel mass flow (g/s) and tank level depletion are not integrated over time in V1.',
    ],
    relatedInsightIds: ['insight.powertrain.torque-power-curves', 'insight.powertrain.four-stroke-cycle'],
    relatedLibraryIds: ['library.module.internal-combustion-engine'],
  },

  'ice.exhaust.manifold-system': {
    componentId: 'ice.exhaust.manifold-system',
    aliases: ['Exhaust Header, Catalyst & Muffler'],
    classification: 'Gas Scavenging & Emissions Aftertreatment System',
    overview:
      'The exhaust system collects high-temperature burned gases from all four cylinder head exhaust ports, passes them through a three-way catalytic converter to neutralize CO, HC, and NOx pollutants, and attenuates combustion pressure pulses in acoustic mufflers before tailpipe exit.',
    internalAnatomy: {
      summary: '4-into-1 tubular header, ceramic honeycomb three-way catalyst, resonator, and rear acoustic muffler.',
      parts: [
        { name: '4-into-1 Exhaust Header', role: 'Merges staggered cylinder exhaust pulses (1-3-4-2) to minimize backpressure interference.', construction: 'Heat-resistant stainless steel primaries.' },
        { name: 'Three-Way Catalytic Converter', role: 'Oxidizes CO/hydrocarbons and reduces NOx using platinum-group washcoats.', construction: 'Cordierite monolith substrate in stainless shell.' },
      ],
      representation3dNote: 'Rendered as a metallic 4-into-1 manifold exiting the exhaust side of the cylinder head.',
    },
    workingPrincipleSteps: [
      'When exhaust valves open (540–720°), pressurized burned gas blows down into the primary header tubes.',
      'Staggered 180° firing order keeps consecutive cylinders from pressurizing each other’s exhaust ports.',
      'Hot gases (~600–900 °C) pass through the catalytic converter and exit rearward.',
    ],
    parameters: [
      { name: 'Exhaust Gas Rejection', symbol: '\\dot{Q}_{\\mathrm{exh}}', unit: 'W', meaning: 'Thermal energy exiting via exhaust enthalpy (~30–35% of fuel LHV).', effectOnSystem: 'Part of unavoidable thermodynamic Carnot/Otto heat rejection.', typicalRange: 'Roughly comparable to useful shaft power at full load', role: 'conceptual' },
    ],
    equationIds: ['eq.powertrain.ice-torque-output'],
    systemRelationships: {
      upstreamSummary: 'Receives burned combustion gas from DOHC cylinder head exhaust ports.',
      downstreamSummary: 'Vents treated, muffled exhaust gas to atmosphere.',
      energyOrSignalFlow: 'High-enthalpy exhaust gas flow and acoustic attenuation.',
    },
    limitations: [
      'Exhaust backpressure dynamics, acoustic waves, and catalyst light-off thermal state are excluded from V1 steady-state maps.',
    ],
    relatedInsightIds: ['insight.powertrain.compression-ratio', 'insight.powertrain.four-stroke-cycle'],
    relatedLibraryIds: ['library.module.internal-combustion-engine'],
  },

  'ice.cooling.radiator-loop': {
    componentId: 'ice.cooling.radiator-loop',
    aliases: ['Engine Cooling System', 'Radiator & Water Pump'],
    classification: 'Forced-Convection Thermal Management Loop',
    overview:
      'Because internal combustion converts only ~30–35% of fuel energy into crankshaft work at peak efficiency, roughly a third of the fuel energy heats the cylinder walls and head. The liquid cooling loop circulates pressurized ethylene-glycol coolant to carry that heat to a front crossflow radiator cooled by ram air.',
    internalAnatomy: {
      summary: 'Centrifugal water pump, wax-pellet thermostat, pressurized hoses, and finned aluminum radiator core.',
      parts: [
        { name: 'Aluminum Crossflow Radiator', role: 'Transfers heat from hot coolant tubes across louvered air fins into oncoming airflow.', construction: 'Brazed aluminum tubes and folded cooling fins.' },
        { name: 'Water Pump & Thermostat', role: 'Drives forced circulation and regulates engine temperature near ~90 °C.', construction: 'Belt/chain-driven impeller pump and thermostatic bypass valve.' },
      ],
      representation3dNote: 'Rendered at the front nose ahead of the engine block as a finned rectangular radiator assembly.',
    },
    workingPrincipleSteps: [
      'Water pump pressurizes and pushes coolant through block cylinder jackets and cylinder head passages.',
      'Below ~88 °C, thermostat stays closed for fast warm-up; once warm, it opens flow to the front radiator.',
      'Vehicle motion (and electric fan at standstill) drives ambient air across radiator fins, rejecting heat Q_cool = m_dot * c_p * Delta T.',
    ],
    parameters: [
      { name: 'Operating Coolant Temperature', symbol: 'T_{\\mathrm{cool}}', unit: '°C (K)', meaning: 'Regulated thermostat coolant temperature maintaining piston clearance and oil viscosity.', effectOnSystem: 'Prevents knock/warping while minimizing cold-oil viscous friction.', typicalRange: '85–105 °C (358–378 K illustrative)', role: 'conceptual' },
    ],
    equationIds: ['eq.powertrain.mechanical-power'],
    systemRelationships: {
      upstreamSummary: 'Absorbs conductive combustion heat from cylinder block and head.',
      downstreamSummary: 'Rejects heat to ambient airflow at the vehicle nose.',
      energyOrSignalFlow: 'Closed-loop forced convective thermal rejection.',
    },
    limitations: [
      'V1 does not compute transient coolant warm-up or high-ambient thermal derating.',
    ],
    relatedInsightIds: ['insight.powertrain.compression-ratio'],
    relatedLibraryIds: ['library.module.internal-combustion-engine'],
  },

  'ice.lubrication.oil-circuit': {
    componentId: 'ice.lubrication.oil-circuit',
    aliases: ['Engine Oil Sump & Pump', 'Hydrodynamic Lubrication Loop'],
    classification: 'Tribological Friction & Cooling Circuit',
    overview:
      'The engine lubrication circuit pumps filtered engine oil under pressure to every high-load journal bearing (crankshaft mains, connecting-rod big ends, camshaft journals) and sprays piston skirts/cylinder walls. It creates microscopic hydrodynamic oil wedges that separate metal surfaces and keep internal friction T_fric(RPM) low.',
    internalAnatomy: {
      summary: 'Lower oil pan sump, positive-displacement gear/gerotor pump, spin-on/cartridge oil filter, and drilled block/crank galleries.',
      parts: [
        { name: 'Oil Sump & Pickup Strainer', role: 'Collects draining oil beneath the crankcase and provides thermal reservoir mass.', construction: 'Stamped steel or finned cast aluminum pan.' },
        { name: 'Oil Pump & Drilled Galleries', role: 'Builds 2–5 bar oil pressure to sustain hydrodynamic bearing wedges.', construction: 'Crank-driven gerotor pump feeding cross-drilled passages.' },
      ],
      representation3dNote: 'Conceptually integrated within the lower engine block crankcase (not shown as separate internal oil gallery meshes).',
    },
    workingPrincipleSteps: [
      'Oil pump draws oil from the wet sump through a pickup screen and pushes it through a pleated filter.',
      'Pressurized oil feeds main bearing webs and travels through cross-drilled crankshaft passages to connecting-rod journals.',
      'Rotation drags viscous oil into converging bearing clearances, generating hydrodynamic pressure that floats the shaft without metal-on-metal contact.',
    ],
    parameters: [
      { name: 'Engine Friction & Pumping Torque', symbol: 'T_{\\mathrm{fric}}', unit: 'N·m', meaning: 'Parasitic mechanical rubbing and pumping drag torque modeled in V1.', effectOnSystem: 'Subtracted at closed/partial throttle: T_fric(RPM) = 15 + 0.0025 * RPM.', typicalRange: '17 N·m @ 800 RPM to 32 N·m @ 6,800 RPM', role: 'derived_output' },
    ],
    equationIds: ['eq.powertrain.ice-torque-output'],
    systemRelationships: {
      upstreamSummary: 'Draws power mechanically from crankshaft to drive oil pump.',
      downstreamSummary: 'Lubricates and cools crankshaft, connecting rods, pistons, and valvetrain.',
      energyOrSignalFlow: 'Pressurized viscous fluid film reducing mechanical rubbing loss.',
    },
    limitations: [
      'Oil temperature-dependent viscosity changes (cold-start friction penalty) are omitted in V1 T_fric(RPM).',
    ],
    relatedInsightIds: ['insight.powertrain.torque-power-curves'],
    relatedLibraryIds: ['library.module.internal-combustion-engine'],
  },

  // Clutch & Transmissions
  'ice.clutch.flywheel': {
    componentId: 'ice.clutch.flywheel',
    aliases: ['Engine Flywheel', 'Dual-Mass Flywheel (DMF)'],
    classification: 'Rotational Inertia & Friction Interface',
    overview:
      'Bolted to the rear flange of the ICE crankshaft, the flywheel performs three vital jobs: its high rotational inertia smooths out cyclic firing-pulse speed fluctuations between combustion strokes, its machined rear face forms the friction drive surface for the clutch disc, and its outer ring gear meshes with the electric starter motor.',
    internalAnatomy: {
      summary: 'Machined high-inertia steel/nodular-iron disc with outer starter ring gear and clutch friction face.',
      parts: [
        { name: 'Inertia Mass & Friction Surface', role: 'Stores kinetic energy E = 0.5*J*omega^2 to stabilize idle and smooth torque pulses.', construction: 'Cast nodular iron or machined billet steel.' },
        { name: 'Starter Ring Gear', role: 'Engages starter pinion during engine cranking.', construction: 'Shrink-fitted hardened steel gear ring.' },
      ],
      representation3dNote: 'Rendered as a rotating metallic disc directly between the engine rear flange and the transmission housing.',
    },
    workingPrincipleSteps: [
      'During each 180° power stroke, excess cylinder torque accelerates the flywheel slightly, storing kinetic energy.',
      'Between firing peaks, flywheel inertia releases stored energy to keep crankshaft rotation smooth.',
      'When the clutch is engaged, clamping load presses the clutch friction disc firmly against the flywheel face.',
    ],
    parameters: [
      { name: 'Flywheel Output Torque', symbol: 'T_{\\mathrm{eng}}', unit: 'N·m', meaning: 'Net cycle-averaged torque delivered across the flywheel friction face.', effectOnSystem: 'Serves as T_in for the clutch and transmission.', typicalRange: 'Up to 205 N·m (KINERA 2.0L ICE)', role: 'derived_output' },
    ],
    equationIds: ['eq.powertrain.mechanical-power', 'eq.powertrain.ice-torque-output'],
    systemRelationships: {
      upstreamSummary: 'Bolted directly to the ICE crankshaft.',
      downstreamSummary: 'Drives the friction clutch disc & pressure plate.',
      energyOrSignalFlow: 'Rotational kinetic energy smoothing and friction-surface torque delivery.',
    },
    limitations: [
      'Flywheel rotational inertia J_fw is excluded from baseline V1 longitudinal acceleration a_x = F_net / m.',
    ],
    relatedInsightIds: ['insight.powertrain.four-stroke-cycle', 'insight.powertrain.manual-transmission'],
    relatedLibraryIds: ['library.module.internal-combustion-engine', 'library.module.transmission-systems'],
  },

  'ice.clutch.disc-pressure-plate': {
    componentId: 'ice.clutch.disc-pressure-plate',
    aliases: ['Friction Clutch', 'Clutch Cover & Disc'],
    classification: 'Controllable Frictional Torque Coupling',
    overview:
      'The friction clutch solves a fundamental ICE limitation: an internal combustion engine stalls if forced below ~800 RPM idle, whereas a vehicle starts from 0 km/h. By slipping momentarily at launch and interrupting torque flow during manual gear shifts, the clutch smoothly bridges stationary wheels and a spinning engine.',
    internalAnatomy: {
      summary: 'Bolted diaphragm-spring pressure plate cover trapping a splined organic-friction clutch disc against the flywheel.',
      parts: [
        { name: 'Clutch Friction Disc', role: 'Splined onto the transmission input shaft; carries woven friction linings and torsional damper springs.', construction: 'Steel hub with copper-reinforced organic friction facings.' },
        { name: 'Diaphragm Pressure Plate', role: 'Applies high axial clamping force when engaged and releases when the driver depresses the clutch pedal.', construction: 'Tempered spring-steel diaphragm fingers and cast iron pressure ring.' },
      ],
      representation3dNote: 'Rendered as a distinct clutch disc & pressure-plate housing immediately downstream of the spinning flywheel.',
    },
    workingPrincipleSteps: [
      'With the clutch pedal released, diaphragm springs clamp the friction disc tightly between flywheel and pressure plate (zero slip).',
      'During launch from standstill, controlled pedal release allows kinetic friction slip while accelerating the transmission input shaft.',
      'Depressing the pedal lifts the pressure plate, interrupting engine torque so gearbox synchronizers can match speeds cleanly.',
    ],
    parameters: [
      { name: 'Transmission Coupling State', symbol: 'G', unit: '-', meaning: 'Engaged gear vs. Neutral (G = 0 decouples driveline completely).', effectOnSystem: 'In Neutral or during simulated 0.20 s upshifts, engine torque transmitted downstream drops to 0 N·m.', typicalRange: 'Engaged (1–6, R) / Decoupled (N)', role: 'simulator_input' },
    ],
    equationIds: ['eq.powertrain.gearbox-torque', 'eq.powertrain.mechanical-power'],
    systemRelationships: {
      upstreamSummary: 'Clamps against the engine flywheel.',
      downstreamSummary: 'Splined directly onto the manual gearbox or transaxle input shaft.',
      energyOrSignalFlow: 'Controllable frictional torque coupling (100% locked at steady cruise; decoupled in Neutral/shifts).',
    },
    limitations: [
      'Steady-state powertrain snapshots assume zero clutch slip; launch dynamics below 4.5 m/s use a minimum 1,800 RPM launch slip floor rather than solving clutch thermal energy dissipation.',
    ],
    relatedInsightIds: ['insight.powertrain.manual-transmission', 'insight.powertrain.gear-ratios'],
    relatedLibraryIds: ['library.module.transmission-systems'],
    simulatorLink: { tab: 'powertrain', label: 'Test Neutral & Gear Coupling', configId: 'vehicle.config.ice-rwd' },
  },

  'ice.transmission.manual.gear-set': {
    componentId: 'ice.transmission.manual.gear-set',
    aliases: ['6-Speed Synchromesh Gearbox', 'Longitudinal Manual Transmission'],
    classification: 'Multi-Ratio Stepped Mechanical Torque Multiplier',
    overview:
      'The longitudinal 6-speed manual gearbox adapts the ICE’s narrow 800–6,800 RPM torque band across all driving speeds—from steep low-speed launches to low-RPM highway cruising. Used in ICE-RWD, ICE-AWD, and ICE-4WD, it uses helical constant-mesh gear pairs locked by brass synchromesh cones.',
    internalAnatomy: {
      summary: 'Aluminum bellhousing/case containing coaxial input and output mainshafts, parallel layshaft (countershaft), helical gear pairs, and synchronizer hubs.',
      parts: [
        { name: 'Input, Layshaft & Output Mainshaft', role: 'Route torque through selected helical gear pairs (1st–3rd, 5th–6th) or direct-ish 4th.', construction: 'Case-hardened alloy steel shafts on tapered roller bearings.' },
        { name: 'Synchromesh Rings & Sleeves', role: 'Match gear-to-shaft rotational speeds via friction cones before dog teeth lock cleanly.', construction: 'Forged brass/carbon-lined blocker rings and steel sliding collars.' },
      ],
      representation3dNote: 'Rendered along the central tunnel directly behind the engine flywheel on ICE-RWD, ICE-AWD, and ICE-4WD.',
    },
    workingPrincipleSteps: [
      'Input shaft drives the layshaft via a constant-mesh primary gear pair.',
      'Moving the shift fork slides a synchronizer sleeve to lock one gear pair (1st: 3.62, 2nd: 2.04, 3rd: 1.38, 4th: 1.03, 5th: 0.82, 6th: 0.69, Reverse: -3.45).',
      'Output torque becomes T_out = T_in * G_k * eta_k while output angular speed scales down by 1 / |G_k|.',
      '4th gear (1.03:1) achieves highest efficiency (96.5%) due to near-1:1 gear mesh loading.',
    ],
    parameters: [
      { name: 'Gear Selection', symbol: 'k', unit: '-', meaning: 'Selected manual gear index (R=-1, N=0, 1..6).', effectOnSystem: 'Lower gears maximize wheel thrust; 5th/6th overdrive gears lower engine RPM for highway cruise.', typicalRange: 'R (-3.45), N (0), 1 (3.62) to 6 (0.69)', role: 'simulator_input' },
      { name: 'Gear Mechanical Efficiency', symbol: '\\eta_{\\mathrm{gear}}', unit: '-', meaning: 'Ratio of gearbox output power to input power.', effectOnSystem: 'Accounts for helical tooth sliding and oil churning losses once per pass.', typicalRange: '0.93 (Reverse) to 0.965 (4th gear)', role: 'derived_output' },
    ],
    equationIds: ['eq.powertrain.gearbox-torque', 'eq.powertrain.wheel-rpm', 'eq.powertrain.mechanical-power'],
    systemRelationships: {
      upstreamSummary: 'Splined to friction clutch disc.',
      downstreamSummary: 'Drives U-joint/main driveshaft (RWD), center differential (AWD), or transfer case (4WD).',
      energyOrSignalFlow: 'Stepped torque multiplication and rotational speed scaling.',
    },
    limitations: [
      'Uses constant stage efficiency per gear rather than speed/oil-temperature-dependent churning maps; shift transitions in comparison mode use a simplified 0.20 s zero-throttle cut.',
    ],
    relatedInsightIds: ['insight.powertrain.gear-ratios', 'insight.powertrain.manual-transmission', 'insight.powertrain.drivetrain-efficiency'],
    relatedLibraryIds: ['library.module.transmission-systems'],
    simulatorLink: { tab: 'powertrain', label: 'Sweep Gears 1–6 in Simulator', configId: 'vehicle.config.ice-rwd' },
  },

  'ice.transmission.transaxle': {
    componentId: 'ice.transmission.transaxle',
    aliases: ['Transverse 6-Speed Transaxle', 'FWD Gearbox-Differential Unit'],
    classification: 'Integrated Gearbox & Final-Drive Packaging Unit',
    overview:
      'Used exclusively in ICE-FWD, the integrated front transaxle packages the 6-speed manual gearset, helical final drive (F = 3.94), and front bevel differential inside one compact transverse housing beside the engine. By keeping all shafts parallel, it eliminates the heavy longitudinal driveshaft and 90-degree hypoid gear losses.',
    internalAnatomy: {
      summary: 'Split die-cast aluminum housing enclosing parallel input/output gear shafts and a large helical final-drive ring gear surrounding the front differential.',
      parts: [
        { name: 'Parallel 6-Speed Gear Shafts', role: 'Provide the same [3.62 .. 0.69] ratios along compact transverse center distances.', construction: 'Hardened helical steel gears in shared gear oil.' },
        { name: 'Helical Final Drive (3.94:1)', role: 'Reduces output pinion speed 3.94x into the differential carrier without 90° bevel sliding friction.', construction: 'Precision-ground helical pinion and ring gear.' },
      ],
      representation3dNote: 'Rendered adjacent to the transverse inline-4 engine in ICE-FWD, paired directly with the front differential carrier.',
    },
    workingPrincipleSteps: [
      'Transverse engine torque enters the coaxial clutch and parallel transmission input shaft.',
      'Selected helical gear pair multiplies torque by G_k and passes it to the output pinion.',
      'The parallel helical final drive multiplies torque another 3.94x at ~96% stage efficiency directly into the front differential.',
    ],
    parameters: [
      { name: 'Final Drive Ratio', symbol: 'F', unit: '-', meaning: 'Fixed helical reduction between gearbox output pinion and front differential carrier.', effectOnSystem: 'Multiplies every gear ratio equally (1st total = 3.62 * 3.94 = 14.26:1).', typicalRange: '3.94 (KINERA ICE-FWD)', role: 'vehicle_spec' },
      { name: 'Overall Mechanical Efficiency', symbol: '\\eta_{\\mathrm{total}}', unit: '-', meaning: 'Combined transmission + final-drive + CV efficiency.', effectOnSystem: 'ICE-FWD reaches ~91.7% in 4th gear—highest among all KINERA ICE layouts.', typicalRange: '~90.3%–91.7%', role: 'derived_output' },
    ],
    equationIds: ['eq.powertrain.gearbox-torque', 'eq.powertrain.wheel-rpm'],
    systemRelationships: {
      upstreamSummary: 'Bolted directly to transverse engine flywheel/clutch.',
      downstreamSummary: 'Drives integrated ICE-FWD front differential and CV half-shafts.',
      energyOrSignalFlow: 'Compact parallel-axis stepped reduction + final drive.',
    },
    limitations: [
      'Unequal-length FWD half-shaft torque-steer compliance is not modeled in V1.',
    ],
    relatedInsightIds: ['insight.architecture.transaxle', 'insight.architecture.fwd', 'insight.powertrain.drivetrain-efficiency'],
    relatedLibraryIds: ['library.module.transmission-systems', 'library.module.vehicle-architecture'],
    simulatorLink: { tab: 'powertrain', label: 'Explore ICE-FWD Transaxle Efficiency', configId: 'vehicle.config.ice-fwd' },
  },

  'ice.transmission.automatic-conceptual': {
    componentId: 'ice.transmission.automatic-conceptual',
    aliases: ['Planetary Automatic Transmission', 'Torque Converter Automatic (Concept)'],
    classification: 'Conceptual Alternative Transmission Architecture',
    overview:
      'An automatic transmission replaces the driver-operated dry friction clutch and sliding synchromesh sleeves with a fluid torque converter and epicyclic planetary gearsets. Included in KINERA as a conceptual reference alongside ICE platforms, it explains how smooth launch torque multiplication and power-on shifts occur without interrupting drive torque.',
    internalAnatomy: {
      summary: 'Hydrodynamic fluid torque converter feeding compound planetary gearsets (sun, planets, carrier, ring) controlled by wet multi-plate clutches and hydraulic valve body.',
      parts: [
        { name: 'Hydrodynamic Torque Converter', role: 'Uses automatic transmission fluid (ATF) circulation between impeller, stator, and turbine to allow idle standstill and multiply launch torque (~2:1 at stall); locks up at cruise to avoid slip loss.', construction: 'Bladed aluminum/steel torus housing with one-way stator clutch.' },
        { name: 'Planetary Gearsets & Wet Clutches', role: 'Engage different gear ratios seamlessly under load by holding or driving sun, carrier, or ring members.', construction: 'Hardened planetary gears with hydraulically actuated friction clutch packs.' },
      ],
      representation3dNote: 'Conceptual educational component only: the 3D cutaway displays the 6-speed manual gearbox/transaxle matching the Rust/WASM solver.',
    },
    workingPrincipleSteps: [
      'At standstill in Drive, the engine spins the torque-converter impeller, pumping ATF across the stator blades to turn the turbine with ~1.8x–2.4x stall torque multiplication.',
      'Once vehicle speed rises, a lock-up clutch mechanically bridges impeller and turbine to eliminate fluid shear loss.',
      'Hydraulic solenoids overlap release of one wet clutch pack with engagement of the next, changing planetary ratio without a torque gap.',
    ],
    parameters: [
      { name: 'Torque Converter Stall Ratio', symbol: 'k_{\\mathrm{TC}}', unit: '-', meaning: 'Hydrodynamic torque multiplication at zero turbine speed.', effectOnSystem: 'Boosts initial launch thrust smoothly without clutch wear.', typicalRange: '1.8:1–2.4:1 (illustrative educational range)', role: 'conceptual' },
    ],
    equationIds: ['eq.powertrain.gearbox-torque', 'eq.powertrain.mechanical-power'],
    systemRelationships: {
      upstreamSummary: 'Bolts to engine flexplate (analogous to manual flywheel).',
      downstreamSummary: 'Outputs to driveshaft, center diff, or transfer case.',
      energyOrSignalFlow: 'Hydrodynamic fluid coupling -> planetary gear torque multiplication.',
    },
    limitations: [
      'Conceptual anatomy record only: KINERA V1’s Rust/WASM solver executes discrete manual gear ratios [3.62 .. 0.69] and does not simulate fluid torque-converter slip curves or ATF pump losses.',
    ],
    relatedInsightIds: ['insight.powertrain.manual-transmission', 'insight.powertrain.gear-ratios'],
    relatedLibraryIds: ['library.module.transmission-systems'],
  },
};
