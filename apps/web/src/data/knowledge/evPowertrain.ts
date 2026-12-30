import type { ComponentKnowledge } from '../../types/kinera';

export const EV_POWERTRAIN_KNOWLEDGE: Record<string, ComponentKnowledge> = {
  'ev.battery.pack': {
    componentId: 'ev.battery.pack',
    aliases: ['Traction Battery Pack', 'HV Lithium-Ion Pack'],
    classification: 'Bidirectional Electrochemical Energy Storage System',
    overview:
      'The high-voltage traction battery pack replaces the liquid fuel tank in EV-FWD, EV-RWD, and EV-DUAL-AWD. Packaged flat beneath the passenger floorpan at 400 V nominal (64.0 kWh / 230.4 MJ single-motor; 77.4 kWh / 278.64 MJ dual-motor), it supplies DC propulsion energy and absorbs recovered kinetic energy during regenerative braking while lowering vehicle center of gravity.',
    internalAnatomy: {
      summary: 'Series-parallel lithium-ion cell modules, structural aluminum enclosure, busbars, pyro-fuse/contactors, and thermal cold plate.',
      parts: [
        { name: 'Lithium-Ion Cell Modules', role: 'Store reversible electrochemical energy at ~3.6–4.2 V per cell, stacked to 400 V nominal.', construction: 'NMC/LFP prismatic or pouch cells in compression frames.' },
        { name: 'Integrated Cold Plate & HV Busbars', role: 'Conduct heat into glycol loop and carry up to ~600 A DC cleanly.', construction: 'Brazed aluminum serpentine plate and copper/aluminum busbars.' },
      ],
      representation3dNote: 'Rendered as a glowing cyan underfloor skateboard module nested inside the protective structural battery tray.',
    },
    workingPrincipleSteps: [
      'Open-circuit voltage V_oc(SOC) varies smoothly with State of Charge around 400 V nominal.',
      'Under discharge current I_batt > 0, internal ohmic resistance R_int causes terminal voltage sag V_term = V_oc - I_batt * R_int and Joule heat I_batt^2 * R_int.',
      'State of Charge evolves via Delta SOC = -(V_oc * I_batt * Delta t) / E_pack, accounting for both terminal electrical work and internal heat loss.',
      'During regenerative braking (I_batt < 0), current flows back into the cells, raising SOC within BMS charge limits.',
    ],
    parameters: [
      { name: 'Usable Energy Capacity', symbol: 'E_{\\mathrm{pack}}', unit: 'J', meaning: 'Total stored electrochemical energy in SI Joules (1 kWh = 3.6 MJ).', effectOnSystem: 'Determines driving range and scales SOC drop per Joule consumed.', typicalRange: '230.4 MJ (64 kWh single) / 278.64 MJ (77.4 kWh dual)', role: 'vehicle_spec' },
      { name: 'Initial State of Charge', symbol: '\\mathrm{SOC}_0', unit: '[0, 1]', meaning: 'Fraction of remaining usable battery charge (0% to 100%).', effectOnSystem: 'Below 2% propulsion cuts off; above 95% BMS tapers regenerative braking acceptance.', typicalRange: '0.02–1.00 (default 0.85)', role: 'simulator_input' },
      { name: 'Internal Pack Resistance', symbol: 'R_{\\mathrm{int}}', unit: '\\Omega', meaning: 'Equivalent Thevenin series resistance of cells, welds, and busbars.', effectOnSystem: 'Causes terminal voltage sag under heavy throttle and I^2*R_int thermal loss.', typicalRange: '0.065 Ohm (single) / 0.055 Ohm (dual)', role: 'vehicle_spec' },
      { name: 'DC Terminal Power', symbol: 'P_{\\mathrm{elec}}', unit: 'W', meaning: 'Bidirectional electrical power V_term * I_batt leaving/entering pack.', effectOnSystem: 'Capped by BMS at 165 kW (single) or 240 kW (dual).', typicalRange: '-75 kW regen to +240 kW discharge', role: 'derived_output' },
    ],
    equationIds: ['eq.ev.electrical-power', 'eq.ev.energy-consumption'],
    systemRelationships: {
      upstreamSummary: 'Supervised continuously by the Battery Management System (BMS) and cooled by the EV liquid thermal loop.',
      downstreamSummary: 'Supplies 400 V DC via HV junction box/cabling to front and/or rear traction inverters.',
      energyOrSignalFlow: 'Bidirectional electrochemical <-> HV DC electrical energy.',
    },
    limitations: [
      'Uses an equivalent Thevenin V_oc(SOC) - I*R_int model rather than multi-RC diffusion networks, cell-to-cell balancing imbalance, or cold-weather internal resistance spikes.',
    ],
    relatedInsightIds: ['insight.ev.battery-architecture', 'insight.ev.bms', 'insight.ev.energy-efficiency'],
    relatedLibraryIds: ['library.module.ev-powertrain'],
    simulatorLink: { tab: 'powertrain', label: 'Test SOC & Battery Current in Sim', configId: 'vehicle.config.ev-rwd' },
  },

  'ev.battery.enclosure': {
    componentId: 'ev.battery.enclosure',
    aliases: ['Structural Battery Tray', 'Underbody Armor Shield'],
    classification: 'Structural Crash & Thermal Protection Housing',
    overview:
      'The structural battery tray seals the lithium-ion cell modules against road water, gravel impact, and side collisions while doubling as a stressed floor member. By anchoring several hundred kilograms of battery mass at floor level, it drops vehicle CG height h to ~0.48 m—dramatically reducing weight transfer and rollover propensity.',
    internalAnatomy: {
      summary: 'Extruded aluminum perimeter crush frame, ribbed ballistic bottom skid plate, and bolted upper seal cover.',
      parts: [
        { name: 'Extruded Side Impact Crush Rails', role: 'Absorb lateral pole-impact energy before intrusion reaches cell modules.', construction: 'Multi-chamber 6000-series aluminum extrusions.' },
        { name: 'Bottom Skid Shield & Crossbeams', role: 'Deflect underbody road debris and stiffen floorpan torsion.', construction: 'High-strength steel or multi-layer aluminum honeycomb.' },
      ],
      representation3dNote: 'Rendered as the metallic underfloor tray framing the glowing battery pack between the front and rear axles.',
    },
    workingPrincipleSteps: [
      'Bolted directly to the unibody rocker sills, the tray adds torsional rigidity across the central floorpan.',
      'Concentrated mass near y = 0.21–0.48 m lowers overall vehicle CG height h compared to high-mounted ICE blocks.',
      'Lower h reduces both longitudinal weight transfer m*a_x*h/L and lateral weight transfer m*a_y*h/t, raising Static Stability Factor t/(2h).',
    ],
    parameters: [
      { name: 'Vehicle CG Height (EV)', symbol: 'h', unit: 'm', meaning: 'Height of vehicle center of gravity lowered by the underfloor battery enclosure.', effectOnSystem: 'Improves cornering stability, reduces braking dive load shift, and raises rollover threshold.', typicalRange: '0.48 m (KINERA EV platforms vs 0.54–0.65 m ICE)', role: 'vehicle_spec' },
    ],
    equationIds: ['eq.dynamics.weight-transfer-longitudinal', 'eq.dynamics.weight-transfer-lateral'],
    systemRelationships: {
      upstreamSummary: 'Houses and protects battery cell modules and cold plate.',
      downstreamSummary: 'Bolts structurally into the unibody monocoque floor rails.',
      energyOrSignalFlow: 'Mechanical crash/impact protection and CG lowering.',
    },
    limitations: [
      '3D geometry renders an outer rectangular housing rather than internal crush extrusions or thermal runaway venting valves.',
    ],
    relatedInsightIds: ['insight.ev.battery-architecture', 'insight.architecture.chassis-subframes', 'insight.dynamics.weight-transfer'],
    relatedLibraryIds: ['library.module.ev-powertrain', 'library.module.vehicle-dynamics'],
  },

  'ev.battery.cell-module': {
    componentId: 'ev.battery.cell-module',
    aliases: ['Lithium-Ion Cell Banks', 'Battery Modules'],
    classification: 'Electrochemical Cell Building Block',
    overview:
      'Battery cell modules group dozens of individual ~3.7 V lithium-ion cells in series and parallel inside rigid compression frames. Series connections add cell voltages up to the 400 V pack bus, while parallel groupings multiply Ampere-hour charge capacity and continuous discharge current capability.',
    internalAnatomy: {
      summary: 'Stacked pouch/prismatic cells, laser-welded interconnect busbars, voltage/temperature sense harnesses, and aluminum end-plates.',
      parts: [
        { name: 'Intercalation Electrodes & Separator', role: 'Shuttle Li+ ions between graphite/silicon anode and layered oxide cathode during charge/discharge.', construction: 'Lithium-ion electrolyte cell chemistry.' },
        { name: 'Series-Parallel Weld Tabs', role: 'Sum individual ~3.7 V cells to 400 V nominal and share current evenly.', construction: 'Ultrasonic/laser-welded copper and aluminum busbars.' },
      ],
      representation3dNote: 'Conceptually packaged inside the glowing underfloor battery pack assembly (individual cells are not discretized into hundreds of separate pickable meshes).',
    },
    workingPrincipleSteps: [
      'During discharge, lithium ions de-intercalate from the anode through electrolyte to the cathode while electrons flow through the external HV DC circuit.',
      'During regenerative braking, reverse inverter current forces lithium ions back into the anode.',
      'Series strings build pack voltage V_oc (~400 V); parallel cells divide current and reduce effective internal resistance R_int.',
    ],
    parameters: [
      { name: 'Nominal Pack Voltage', symbol: 'V_{\\mathrm{nom}}', unit: 'V', meaning: 'Series-stacked open-circuit voltage near mid-SOC.', effectOnSystem: 'Higher pack voltage delivers the same kW power at lower current I = P/V, cutting I^2*R heat.', typicalRange: '400 V nominal (KINERA EVs)', role: 'vehicle_spec' },
    ],
    equationIds: ['eq.ev.electrical-power', 'eq.ev.energy-consumption'],
    systemRelationships: {
      upstreamSummary: 'Monitored per cell group by BMS voltage/temperature sense lines.',
      downstreamSummary: 'Combined in series/parallel to form the HV Traction Battery Pack.',
      energyOrSignalFlow: 'Electrochemical ion transport <-> DC electrical potential.',
    },
    limitations: [
      'Cell-level degradation (SEI growth, lithium plating) and per-module thermal gradients are omitted in V1.',
    ],
    relatedInsightIds: ['insight.ev.battery-architecture', 'insight.ev.bms'],
    relatedLibraryIds: ['library.module.ev-powertrain'],
  },

  'ev.bms.controller': {
    componentId: 'ev.bms.controller',
    aliases: ['Battery Management System', 'BMS Supervisory ECU'],
    classification: 'Safety & Power-Envelope Control Subsystem',
    overview:
      'The Battery Management System (BMS) acts as the protective electronic brain of the EV battery pack. It continuously estimates State of Charge (SOC), prevents catastrophic over-discharge or over-charge, enforces discharge/charge power ceilings (165 kW single / 240 kW dual), and coordinates regenerative braking tapering with the hydraulic brake system.',
    internalAnatomy: {
      summary: 'Master microcontroller ECU communicating over isolated daisy-chain links with cell monitoring ASICs and current shunts.',
      parts: [
        { name: 'Cell Monitoring ICs & Shunt Sensor', role: 'Sample pack current, bus voltage, and cell temperatures every few milliseconds.', construction: 'Automotive-grade isolated sense electronics.' },
        { name: 'Contactor & Isolation Logic', role: 'Opens main HV contactors safely during faults or park states.', construction: 'High-voltage relay drivers and insulation monitor.' },
      ],
      representation3dNote: 'Rendered as a dedicated controller module mounted at the front bulkhead of the underfloor battery pack.',
    },
    workingPrincipleSteps: [
      'Tracks instantaneous SOC via Coulomb/energy integration Delta SOC = -(V_oc * I_batt * Delta t) / E_pack.',
      'Caps peak battery discharge at 165 kW (EV-FWD/EV-RWD) or 240 kW (EV-DUAL-AWD) and clamps propulsion cleanly at SOC <= 2%.',
      'Above 95% SOC, tapers allowable regenerative charging current smoothly to zero at 100% SOC so cells never over-voltage, handing deceleration demand to friction calipers.',
    ],
    parameters: [
      { name: 'Discharge Power Ceiling', symbol: 'P_{\\mathrm{bms,max}}', unit: 'W', meaning: 'Maximum DC power allowed by BMS.', effectOnSystem: 'Caps dual-motor combined draw at 240 kW even though 110 kW + 150 kW motors sum to 260 kW.', typicalRange: '165,000 W (single) / 240,000 W (dual)', role: 'vehicle_spec' },
      { name: 'Low-SOC Cutoff', symbol: '\\mathrm{SOC}_{\\min}', unit: '[0, 1]', meaning: 'Reserve floor preventing deep cell damage.', effectOnSystem: 'Cuts propulsion torque when SOC <= 0.02 and emits warning.', typicalRange: '0.02 (2% SOC)', role: 'vehicle_spec' },
    ],
    equationIds: ['eq.ev.energy-consumption', 'eq.ev.electrical-power'],
    systemRelationships: {
      upstreamSummary: 'Reads pack voltage, current, SOC, and thermal sensors.',
      downstreamSummary: 'Sends real-time torque/power limits to front and rear traction inverters and brake controller.',
      energyOrSignalFlow: 'Bidirectional CAN/control telemetry governing HV power limits.',
    },
    limitations: [
      'SOC tracking in V1 is deterministic energy integration without Kalman-filter OCV drift estimation or cold-soak power derating.',
    ],
    relatedInsightIds: ['insight.ev.bms', 'insight.ev.regenerative-braking'],
    relatedLibraryIds: ['library.module.ev-powertrain'],
    simulatorLink: { tab: 'powertrain', label: 'Test Low-SOC Cutoff in Sim', configId: 'vehicle.config.ev-rwd' },
  },

  'ev.hv.pdu-cabling': {
    componentId: 'ev.hv.pdu-cabling',
    aliases: ['HV Power Distribution Unit', 'High-Voltage DC Bus'],
    classification: 'High-Voltage DC Power Routing Assembly',
    overview:
      'The High-Voltage Junction Box (PDU) and orange-sheathed shielded DC bus cables safely route 400 V DC current between the underfloor battery pack and one or two traction inverters. In EV-DUAL-AWD, it splits DC power in parallel to both front and rear e-axles—eliminating any mechanical center differential or longitudinal driveshaft.',
    internalAnatomy: {
      summary: 'Contactor-equipped junction enclosure, pre-charge resistor circuit, pyro-fuse, and EMI-shielded orange copper/aluminum cables.',
      parts: [
        { name: 'Main & Pre-Charge Contactors', role: 'Connect battery to inverter DC-link capacitors gently via pre-charge resistor to prevent arc welding.', construction: 'Hermetically sealed gas-filled HV relays.' },
        { name: 'Shielded Orange HV Bus Cables', role: 'Carry high DC current with braided EMI shielding and high-temperature silicone insulation.', construction: 'Heavy-gauge stranded copper with orange safety jacket.' },
      ],
      representation3dNote: 'Rendered as orange high-voltage DC conduits routing from the battery pack forward and/or rearward to the active inverter(s).',
    },
    workingPrincipleSteps: [
      'On vehicle start, pre-charge relay charges inverter DC-link capacitors safely before main contactors close.',
      'Under propulsion, 400 V DC current flows from battery terminals through PDU busbars to active inverter DC inputs.',
      'During regenerative braking, rectified DC current flows in reverse back through the same bus into the battery.',
    ],
    parameters: [
      { name: 'Battery Bus Current', symbol: 'I_{\\mathrm{batt}}', unit: 'A', meaning: 'Total DC bus current routed through the PDU.', effectOnSystem: 'Positive during discharge, negative during regeneration.', typicalRange: '-200 A (regen) to +600 A (dual-motor peak)', role: 'derived_output' },
    ],
    equationIds: ['eq.ev.electrical-power'],
    systemRelationships: {
      upstreamSummary: 'Connects directly to HV Traction Battery Pack terminals.',
      downstreamSummary: 'Feeds Front Traction Inverter (EV-FWD/EV-DUAL) and/or Rear Traction Inverter (EV-RWD/EV-DUAL).',
      energyOrSignalFlow: 'Bidirectional 400 V HV DC electrical bus.',
    },
    limitations: [
      'Cable ohmic drop and parasitic auxiliary 12 V DC-DC converter loads are neglected in V1.',
    ],
    relatedInsightIds: ['insight.ev.inverter', 'insight.ev.energy-efficiency'],
    relatedLibraryIds: ['library.module.ev-powertrain', 'library.module.ev-motors-electronics'],
  },

  'ev.thermal.battery-motor-loop': {
    componentId: 'ev.thermal.battery-motor-loop',
    aliases: ['EV Thermal Management Circuit', 'Battery Chiller & Inverter Cooling Loop'],
    classification: 'Multi-Zone Liquid Thermal Conditioning Loop',
    overview:
      'Although EV powertrains convert ~85–92% of electrical energy into shaft work (far less waste heat than an ICE), lithium-ion batteries require a narrow 20–40 °C window, and inverter IGBTs/motor stator windings generate intense localized heat flux at peak power. The EV liquid thermal loop cools (or heats) all three subsystems cleanly.',
    internalAnatomy: {
      summary: 'Electric coolant pump, multi-way proportional valves, front heat exchanger, AC refrigerant battery chiller, and inverter/motor jackets.',
      parts: [
        { name: 'Inverter & Stator Water Jackets', role: 'Remove switching losses (~4% of power) and stator copper/iron losses (~4–22%).', construction: 'Cast aluminum cold plates and stator housing channels.' },
        { name: 'Battery Cold Plate & Chiller', role: 'Dissipates I^2*R_int cell heating during repeated launches or fast charging.', construction: 'Aluminum plate coupled to HVAC refrigerant loop.' },
      ],
      representation3dNote: 'Conceptually represented within the EV power electronics subsystem (omitted as separate small coolant hoses to keep HV bus routing unobstructed).',
    },
    workingPrincipleSteps: [
      'Electric pump circulates 50/50 water-glycol coolant sequentially past the inverter cold plate and motor stator jacket.',
      'Multi-way valves blend battery pack loop flow either to the front radiator or active refrigerant chiller when cell temperature rises.',
      'Consistent thermal control sustains continuous 150/240 kW motor/inverter availability without thermal derating.',
    ],
    parameters: [
      { name: 'Pack Joule Heat Rate', symbol: 'P_{\\mathrm{heat,int}}', unit: 'W', meaning: 'Internal battery resistive heating I_batt^2 * R_int.', effectOnSystem: 'Extracted by the thermal loop; included in V_oc*I_batt energy accounting.', typicalRange: '0 to ~20 kW at extreme peak current', role: 'conceptual' },
    ],
    equationIds: ['eq.ev.electrical-power', 'eq.ev.motor-efficiency'],
    systemRelationships: {
      upstreamSummary: 'Absorbs heat from battery cells, inverter semiconductors, and motor stator.',
      downstreamSummary: 'Rejects heat to ambient radiator air or HVAC heat pump.',
      energyOrSignalFlow: 'Closed-loop liquid thermal stabilization.',
    },
    limitations: [
      'Transient thermal derating and HVAC cabin-heating range penalty are not modeled in V1.',
    ],
    relatedInsightIds: ['insight.ev.battery-architecture', 'insight.ev.inverter'],
    relatedLibraryIds: ['library.module.ev-powertrain', 'library.module.ev-motors-electronics'],
  },

  'ev.inverter.front': {
    componentId: 'ev.inverter.front',
    aliases: ['Front 3-Phase Traction Inverter', 'Front DC-AC Power Stage'],
    classification: 'Bidirectional Power Electronics Converter',
    overview:
      'Mounted above the front e-axle in EV-FWD and EV-DUAL-AWD, the front traction inverter converts 400 V DC battery power into precisely modulated 3-phase variable-frequency AC currents for the front motor. In milliseconds, it adjusts electrical frequency to match rotor speed and current phase/amplitude to deliver exact forward or regenerative braking torque.',
    internalAnatomy: {
      summary: 'DC-link film capacitor bank, six SiC MOSFET / IGBT half-bridge power switches, gate-driver board, and liquid cold plate.',
      parts: [
        { name: '3-Phase IGBT / SiC Bridge', role: 'Synthesizes PWM sinusoidal phase currents at 8–20 kHz switching frequency.', construction: 'Six semiconductor switch modules bonded to ceramic DBC substrates.' },
        { name: 'DC-Link Capacitor & FOC Controller', role: 'Smooths DC bus ripple and executes Field-Oriented Control (FOC) of d-q stator currents.', construction: 'Polypropylene film capacitor + DSP/MCU control board.' },
      ],
      representation3dNote: 'Rendered as a metallic power-electronics box mounted atop the front electric motor housing.',
    },
    workingPrincipleSteps: [
      'Receives 400 V DC from the HV PDU cabling.',
      'Field-Oriented Control (FOC) measures rotor angle and commands PWM duty cycles across phases U, V, W.',
      'At ~96% nominal efficiency, delivers AC electrical power P_ac = eta_inv * P_dc to the front motor (or rectifies AC back to DC during regen).',
    ],
    parameters: [
      { name: 'Inverter Efficiency', symbol: '\\eta_{\\mathrm{inv}}', unit: '-', meaning: 'DC-to-AC (and AC-to-DC regen) conversion efficiency.', effectOnSystem: 'Accounts for ~4% switching and conduction losses.', typicalRange: '0.96 (96% nominal)', role: 'vehicle_spec' },
      { name: 'Front Torque Split (Dual)', symbol: 's_F', unit: '[0, 1]', meaning: 'Software fraction of total torque demand routed to front inverter in EV-DUAL-AWD.', effectOnSystem: 'Dynamically shifts drive and regen between front and rear axles without mechanical linkages.', typicalRange: '0.0–1.0 (default 0.40)', role: 'simulator_input' },
    ],
    equationIds: ['eq.ev.electrical-power', 'eq.ev.motor-efficiency'],
    systemRelationships: {
      upstreamSummary: 'Connected bidirectionally to HV Junction Box & Bus Cabling.',
      downstreamSummary: 'Drives Front E-Axle Traction Motor via 3-phase AC busbars.',
      energyOrSignalFlow: 'Bidirectional 400 V HV DC <-> variable-frequency 3-phase AC.',
    },
    limitations: [
      'Switching harmonics, dead-time distortion, and DC-bus voltage ripple are lumped into constant eta_inv = 0.96.',
    ],
    relatedInsightIds: ['insight.ev.inverter', 'insight.ev.energy-efficiency'],
    relatedLibraryIds: ['library.module.ev-motors-electronics'],
    simulatorLink: { tab: 'powertrain', label: 'Vary EV Dual F/R Split', configId: 'vehicle.config.ev-dual-awd' },
  },

  'ev.inverter.rear': {
    componentId: 'ev.inverter.rear',
    aliases: ['Rear 3-Phase Traction Inverter', 'Rear DC-AC Power Stage'],
    classification: 'Bidirectional Power Electronics Converter',
    overview:
      'Used in EV-RWD and EV-DUAL-AWD, the rear traction inverter converts 400 V DC from the battery bus into controlled 3-phase AC power for the rear 150 kW / 310 N·m e-axle motor. During regenerative braking, it seamlessly reverses phase torque command to act as a synchronous active rectifier, returning kinetic energy back to the battery.',
    internalAnatomy: {
      summary: 'High-current DC-link capacitor, 3-phase IGBT/SiC power module, current transducers, and FOC control board.',
      parts: [
        { name: '3-Phase Switching Stage', role: 'Controls stator frequency (0–14,000 RPM) and field-weakening d-axis current above base speed.', construction: 'Liquid-cooled SiC/IGBT power modules.' },
        { name: 'Phase Current Sensors', role: 'Feed real-time feedback for instantaneous torque control.', construction: 'Hall-effect closed-loop current sensors.' },
      ],
      representation3dNote: 'Rendered mounted above the rear e-axle traction motor in EV-RWD and EV-DUAL-AWD.',
    },
    workingPrincipleSteps: [
      'Converts 400 V DC into 3-phase AC waveforms synchronized to rotor magnetic position.',
      'Below base speed (~4,620 RPM), maximizes q-axis torque current for full 310 N·m output.',
      'Above base speed, injects negative d-axis current to weaken stator flux and sustain constant 150 kW power up to 14,000 RPM.',
    ],
    parameters: [
      { name: 'Inverter Efficiency', symbol: '\\eta_{\\mathrm{inv}}', unit: '-', meaning: 'Conversion ratio between DC bus power and AC stator power.', effectOnSystem: 'Applies ~4% power loss cleanly at the electronics stage.', typicalRange: '0.96 (96% nominal)', role: 'vehicle_spec' },
    ],
    equationIds: ['eq.ev.electrical-power', 'eq.ev.motor-envelope', 'eq.ev.motor-efficiency'],
    systemRelationships: {
      upstreamSummary: 'Connected bidirectionally to HV Junction Box & Bus Cabling.',
      downstreamSummary: 'Connected to Rear E-Axle Traction Motor via 3-phase AC conductors.',
      energyOrSignalFlow: 'Bidirectional HV DC <-> 3-phase AC excitation.',
    },
    limitations: [
      'Constant 96% inverter efficiency assumed across all switching loads and speeds.',
    ],
    relatedInsightIds: ['insight.ev.inverter', 'insight.ev.pmsm', 'insight.ev.regenerative-braking'],
    relatedLibraryIds: ['library.module.ev-motors-electronics'],
    simulatorLink: { tab: 'powertrain', label: 'Inspect Rear Inverter & Motor Power', configId: 'vehicle.config.ev-rwd' },
  },

  'ev.motor.front': {
    componentId: 'ev.motor.front',
    aliases: ['Front Electric Traction Motor', 'Front E-Drive Motor'],
    classification: 'Electromagnetic-to-Mechanical Prime Mover',
    overview:
      'Mounted coaxially on the front e-axle in EV-FWD (310 N·m / 150 kW) and EV-DUAL-AWD (200 N·m / 110 kW), the front traction motor converts 3-phase AC excitation into instantaneous shaft torque from 0 RPM. Its wide 0–14,000 RPM speed range eliminates multi-gear transmissions, pairing directly with a single-speed helical reducer.',
    internalAnatomy: {
      summary: 'Laminated silicon-steel stator with copper hairpin windings, permanent-magnet (or induction) rotor, and resolver position sensor.',
      parts: [
        { name: '3-Phase Copper Stator', role: 'Generates a rotating magnetic field whose frequency tracks rotor speed synchronously.', construction: 'Laminated electrical steel core with hairpin copper windings.' },
        { name: 'High-Speed Rotor & Shaft', role: 'Locks magnetically with stator flux to produce smooth electromagnetic torque up to 14,000 RPM.', construction: 'Interior permanent-magnet rotor on high-speed ceramic/steel bearings.' },
      ],
      representation3dNote: 'Rendered as a cylindrical electric machine coupled directly to the front single-speed reduction gearbox.',
    },
    workingPrincipleSteps: [
      '3-phase stator currents establish a smoothly rotating magnetic field inside the air gap.',
      'Lorentz and reluctance forces pull the rotor poles, producing constant peak torque below omega_base = P_peak / T_peak.',
      'Above omega_base, field weakening tapers torque hyperbolically T_max = P_peak / omega up to 14,000 RPM.',
      'Under braking, the rotor drives the magnetic field ahead, operating as a generator returning electrical power through the front inverter.',
    ],
    parameters: [
      { name: 'Motor Speed', symbol: '\\mathrm{RPM}', unit: 'rev/min', meaning: 'Rotor rotational speed up to 14,000 RPM.', effectOnSystem: 'Determines transition from constant-torque to constant-power field weakening.', typicalRange: '0–14,000 RPM', role: 'simulator_input' },
      { name: 'Peak Torque / Power', symbol: 'T_{\\mathrm{peak}}, P_{\\mathrm{peak}}', unit: 'N·m / W', meaning: 'Front motor envelope ceilings.', effectOnSystem: '310 N·m / 150 kW in EV-FWD; 200 N·m / 110 kW in EV-DUAL-AWD.', typicalRange: '200–310 N·m / 110–150 kW', role: 'vehicle_spec' },
    ],
    equationIds: ['eq.ev.motor-envelope', 'eq.ev.motor-efficiency', 'eq.powertrain.mechanical-power'],
    systemRelationships: {
      upstreamSummary: 'Excited by Front Traction Inverter 3-phase AC currents.',
      downstreamSummary: 'Drives Front Single-Speed Reduction Gearbox.',
      energyOrSignalFlow: 'Bidirectional 3-phase AC <-> mechanical shaft torque.',
    },
    limitations: [
      'Uses parameterized analytical envelope min(T_peak, P_peak/omega) and 2D efficiency map (0.78–0.96) rather than electromagnetic finite-element analysis (FEA).',
    ],
    relatedInsightIds: ['insight.ev.pmsm', 'insight.ev.reduction-gearbox', 'insight.ev.energy-efficiency'],
    relatedLibraryIds: ['library.module.ev-motors-electronics'],
    simulatorLink: { tab: 'powertrain', label: 'Plot Front Motor Envelope', configId: 'vehicle.config.ev-fwd' },
  },

  'ev.motor.rear': {
    componentId: 'ev.motor.rear',
    aliases: ['Rear Electric Traction Motor', 'Rear E-Drive Motor'],
    classification: 'Electromagnetic-to-Mechanical Prime Mover',
    overview:
      'Mounted coaxially on the rear e-axle in EV-RWD and EV-DUAL-AWD, this 310 N·m / 150 kW Permanent Magnet Synchronous Motor delivers instantaneous zero-RPM launch torque directly to the rear wheels while recovering kinetic energy efficiently under regenerative braking.',
    internalAnatomy: {
      summary: 'Liquid-cooled copper stator, interior permanent-magnet (IPM) laminated rotor, and hollow/splined output shaft.',
      parts: [
        { name: 'Stator Windings & Cooling Jacket', role: 'Produces rotating electromagnetic flux while shedding copper I^2*R and core eddy losses.', construction: 'Laminated electrical steel + copper windings.' },
        { name: 'V-Shaped Interior Magnet Rotor', role: 'Combines permanent-magnet torque and magnetic reluctance torque for high efficiency.', construction: 'NdFeB rare-earth magnets embedded inside silicon-steel laminations.' },
      ],
      representation3dNote: 'Rendered at the rear axle centerline coupled to the rear reduction gearbox and rear e-axle differential.',
    },
    workingPrincipleSteps: [
      'Delivers up to 310 N·m constant torque from 0 RPM to base speed (~4,620 RPM; omega_base = 483.9 rad/s).',
      'Transitions smoothly to 150 kW constant-power field weakening from 4,620 RPM up to 14,000 RPM.',
      'Parameterized 2D efficiency map achieves up to 96% conversion efficiency in mid-speed, moderate-load cruising.',
    ],
    parameters: [
      { name: 'Peak Motor Torque', symbol: 'T_{\\mathrm{peak}}', unit: 'N·m', meaning: 'Constant-torque ceiling below base speed.', effectOnSystem: 'Multiplied by 8.65:1 reducer gives ~2,523 N·m rear axle torque right from 0 RPM.', typicalRange: '310 N·m (KINERA Rear PMSM)', role: 'vehicle_spec' },
      { name: 'Motor Efficiency', symbol: '\\eta_{\\mathrm{motor}}', unit: '-', meaning: 'Shaft mechanical power divided by 3-phase AC input power.', effectOnSystem: 'Governs DC battery draw and Wh/km consumption.', typicalRange: '0.78–0.96 across speed/load map', role: 'derived_output' },
    ],
    equationIds: ['eq.ev.motor-envelope', 'eq.ev.motor-efficiency', 'eq.powertrain.mechanical-power'],
    systemRelationships: {
      upstreamSummary: 'Excited by Rear Traction Inverter.',
      downstreamSummary: 'Drives Rear Single-Speed Reduction Gearbox.',
      energyOrSignalFlow: 'Bidirectional 3-phase AC <-> mechanical shaft power.',
    },
    limitations: [
      'Thermal saturation (continuous vs. 30-second peak power derating) is not modeled in V1.',
    ],
    relatedInsightIds: ['insight.ev.pmsm', 'insight.ev.regenerative-braking', 'insight.ev.reduction-gearbox'],
    relatedLibraryIds: ['library.module.ev-motors-electronics'],
    simulatorLink: { tab: 'powertrain', label: 'Sweep Rear Motor Curve', configId: 'vehicle.config.ev-rwd' },
  },

  'ev.motor.pmsm': {
    componentId: 'ev.motor.pmsm',
    aliases: ['Interior Permanent Magnet Synchronous Motor (IPM)', 'PMSM Reference Architecture'],
    classification: 'Logical Electric Machine Architecture Reference',
    overview:
      'The Permanent Magnet Synchronous Motor (PMSM) is KINERA’s primary electric traction motor architecture. Because rotor magnetic flux comes from embedded rare-earth permanent magnets rather than induced rotor current, it avoids rotor I^2*R copper heating losses—achieving 94–96% peak efficiency and superior torque density across urban and highway driving.',
    internalAnatomy: {
      summary: 'Architectural model comparing synchronous permanent-magnet rotor topology against asynchronous induction machines.',
      parts: [
        { name: 'Embedded Permanent Magnet Rotor', role: 'Supplies lossless rotor magnetic excitation at zero slip speed.', construction: 'Sintered NdFeB magnets inside laminated rotor flux barriers.' },
      ],
      representation3dNote: 'Logical architecture reference represented physically by the Front/Rear E-Axle Traction Motors.',
    },
    workingPrincipleSteps: [
      'Rotor turns strictly synchronously with the stator’s rotating magnetic field (zero electrical slip).',
      'Total torque combines magnetic alignment torque plus reluctance torque from rotor saliency.',
      'Because rotor magnets stay magnetized even when unpowered, spinning an unexcited PMSM induces back-EMF drag unless mechanically disconnected.',
    ],
    parameters: [
      { name: 'Base Angular Speed', symbol: '\\omega_{\\mathrm{base}}', unit: 'rad/s', meaning: 'Transition speed P_peak / T_peak between constant-torque and field-weakening zones.', effectOnSystem: 'Above omega_base, back-EMF equals bus voltage ceiling and torque falls as 1/omega.', typicalRange: '483.9 rad/s (~4,620 RPM for 150 kW / 310 N·m)', role: 'derived_output' },
    ],
    equationIds: ['eq.ev.motor-envelope', 'eq.ev.motor-efficiency'],
    systemRelationships: {
      upstreamSummary: 'Defines electromagnetic topology for Front and Rear E-Axle Traction Motors.',
      downstreamSummary: 'Couples to single-speed helical reduction gearsets.',
      energyOrSignalFlow: 'Reference synchronous electromagnetic conversion model.',
    },
    limitations: [
      'Logical architectural entry; no separate 2D FEM flux-linkage map is solved.',
    ],
    relatedInsightIds: ['insight.ev.pmsm', 'insight.ev.induction-motor'],
    relatedLibraryIds: ['library.module.ev-motors-electronics'],
  },

  'ev.motor.induction': {
    componentId: 'ev.motor.induction',
    aliases: ['Asynchronous Squirrel-Cage Motor', 'ACIM Variant Reference'],
    classification: 'Logical Alternative Motor Variant Reference',
    overview:
      'An AC Induction Motor (ACIM) replaces permanent magnets with conductive copper or aluminum rotor bars shorted into a "squirrel cage." Stator currents induce rotor magnetic flux via slip speed—meaning when the inverter turns excitation off during highway cruising, rotor flux vanishes completely and the motor coasts with zero permanent-magnet back-EMF drag.',
    internalAnatomy: {
      summary: 'Architectural concept reference featuring a magnet-free laminated rotor with die-cast aluminum or brazed copper shorting bars.',
      parts: [
        { name: 'Squirrel-Cage Rotor', role: 'Carries induced currents only when stator excitation creates slip; freewheels effortlessly when unpowered.', construction: 'Cast aluminum/copper bars in laminated silicon steel.' },
      ],
      representation3dNote: 'Conceptual dual-motor variant entry; the 3D scene renders the primary PMSM e-axle hardware.',
    },
    workingPrincipleSteps: [
      'Stator 3-phase currents create a magnetic field spinning slightly faster than the rotor (positive slip).',
      'Relative magnetic motion induces rotor bar currents, producing Lorentz torque.',
      'In a dual-motor EV, turning off the induction inverter eliminates magnetic drag during steady highway cruise.',
    ],
    parameters: [
      { name: 'Coast Back-EMF Drag', symbol: 'T_{\\mathrm{drag,unpowered}}', unit: 'N·m', meaning: 'Electromagnetic drag when inverter switches are open.', effectOnSystem: 'Near zero for an induction machine vs non-zero eddy/cogging drag on an un-disconnected PMSM.', typicalRange: '~0 N·m electromagnetic drag when unexcited', role: 'conceptual' },
    ],
    equationIds: ['eq.ev.motor-efficiency'],
    systemRelationships: {
      upstreamSummary: 'Excited only on demand by traction inverter.',
      downstreamSummary: 'Optional secondary front axle architecture in dual-motor EV concepts.',
      energyOrSignalFlow: 'Magnet-free asynchronous electromagnetic conversion concept.',
    },
    limitations: [
      'Conceptual variant in V1: EV-DUAL-AWD simulator uses the parameterized dual-PMSM envelope and 2D efficiency map rather than a separate slip-dependent induction equivalent circuit.',
    ],
    relatedInsightIds: ['insight.ev.induction-motor', 'insight.ev.pmsm', 'insight.ev.energy-efficiency'],
    relatedLibraryIds: ['library.module.ev-motors-electronics'],
  },

  'ev.transmission.reduction-gearbox-front': {
    componentId: 'ev.transmission.reduction-gearbox-front',
    aliases: ['Front E-Axle Helical Reducer', 'Front Single-Speed Gearbox'],
    classification: 'Fixed-Ratio Mechanical Speed Reducer',
    overview:
      'Because electric motors spin smoothly up to 14,000 RPM, a single compact two-stage helical reduction gearbox (8.65:1 in EV-FWD, 8.90:1 front in EV-DUAL-AWD) replaces the entire clutch and 6-speed manual transmission. It steps motor speed down to wheel RPM while multiplying shaft torque cleanly in both forward drive and reverse regeneration.',
    internalAnatomy: {
      summary: 'Two-stage precision-ground helical gearset inside a compact aluminum e-axle housing.',
      parts: [
        { name: 'Motor Pinion & Intermediate Shaft', role: 'Performs first speed-reduction stage quietly at up to 14,000 RPM.', construction: 'Precision-ground helical alloy steel gears.' },
        { name: 'Output Bull Gear', role: 'Completes total 8.65:1 / 8.90:1 reduction onto the front EV differential carrier.', construction: 'Hardened helical ring gear.' },
      ],
      representation3dNote: 'Rendered directly coupled between the front electric motor and the front e-axle differential.',
    },
    workingPrincipleSteps: [
      'Front motor rotor shaft drives the input helical pinion.',
      'Two helical gear meshes divide speed by G_red (8.65 or 8.90) and multiply torque by G_red * eta.',
      'Eliminates shifting torque interruptions and clutch wear entirely; reversing direction simply reverses inverter phase sequence.',
    ],
    parameters: [
      { name: 'Single-Speed Reduction Ratio', symbol: 'G_{\\mathrm{red}}', unit: '-', meaning: 'Fixed motor-to-wheel speed reduction ratio.', effectOnSystem: '8.65:1 lets 14,000 RPM equal ~192 km/h on r_eff=0.315 m tires while yielding 2,500+ N·m axle launch torque.', typicalRange: '8.65:1 (EV-FWD) / 8.90:1 (EV-DUAL front)', role: 'vehicle_spec' },
    ],
    equationIds: ['eq.powertrain.gearbox-torque', 'eq.powertrain.wheel-rpm'],
    systemRelationships: {
      upstreamSummary: 'Driven by Front E-Axle Traction Motor.',
      downstreamSummary: 'Drives EV Front Differential.',
      energyOrSignalFlow: 'Bidirectional fixed-ratio helical torque multiplication.',
    },
    limitations: [
      'High-RPM gear whine NVH and oil splash losses at >150 km/h are lumped into constant ~95–96.5% mechanical efficiency.',
    ],
    relatedInsightIds: ['insight.ev.reduction-gearbox', 'insight.powertrain.gear-ratios'],
    relatedLibraryIds: ['library.module.transmission-systems', 'library.module.ev-powertrain'],
    simulatorLink: { tab: 'powertrain', label: 'Inspect EV Single-Speed Reduction', configId: 'vehicle.config.ev-fwd' },
  },

  'ev.transmission.reduction-gearbox-rear': {
    componentId: 'ev.transmission.reduction-gearbox-rear',
    aliases: ['Rear E-Axle Helical Reducer', 'Rear Single-Speed Gearbox'],
    classification: 'Fixed-Ratio Mechanical Speed Reducer',
    overview:
      'Integrated into the rear electric drive unit of EV-RWD and EV-DUAL-AWD, this fixed 8.65:1 two-stage helical gearset steps high-speed rear motor rotation (0–14,000 RPM) down to rear wheel RPM. With ~95–96.5% stage efficiency and zero shift pauses, it delivers instantaneous launch thrust and smooth bidirectional regenerative braking.',
    internalAnatomy: {
      summary: 'Two-stage coaxial/parallel helical gearset bolted directly between rear motor housing and rear EV differential.',
      parts: [
        { name: 'High-Speed Input Pinion', role: 'Engages rear motor splined rotor shaft up to 14,000 RPM.', construction: 'Micro-finished helical steel pinion.' },
        { name: 'Secondary Countershaft & Differential Ring Gear', role: 'Completes 8.65:1 reduction around the coaxial rear differential.', construction: 'Case-hardened helical gearset.' },
      ],
      representation3dNote: 'Rendered coaxially between the rear traction motor and rear EV differential.',
    },
    workingPrincipleSteps: [
      'Rear motor torque enters the first helical mesh.',
      'Second mesh drives the differential carrier at 1 / 8.65th of motor RPM.',
      'During deceleration, rear wheel torque spins the reducer backward to drive the motor as a generator.',
    ],
    parameters: [
      { name: 'Rear Reduction Ratio', symbol: 'G_{\\mathrm{red}}', unit: '-', meaning: 'Fixed motor-to-axle ratio.', effectOnSystem: 'Multiplies 310 N·m motor peak torque to ~2,523 N·m axle torque from standstill.', typicalRange: '8.65:1 (KINERA EV-RWD / EV-DUAL rear)', role: 'vehicle_spec' },
    ],
    equationIds: ['eq.powertrain.gearbox-torque', 'eq.powertrain.wheel-rpm'],
    systemRelationships: {
      upstreamSummary: 'Driven by Rear E-Axle Traction Motor.',
      downstreamSummary: 'Drives EV Rear Differential.',
      energyOrSignalFlow: 'Bidirectional fixed-ratio speed reduction / torque multiplication.',
    },
    limitations: [
      'Constant mechanical efficiency assumed across forward drive and reverse regeneration.',
    ],
    relatedInsightIds: ['insight.ev.reduction-gearbox', 'insight.ev.regenerative-braking'],
    relatedLibraryIds: ['library.module.transmission-systems', 'library.module.ev-powertrain'],
    simulatorLink: { tab: 'powertrain', label: 'Explore Rear E-Axle Output', configId: 'vehicle.config.ev-rwd' },
  },
};
