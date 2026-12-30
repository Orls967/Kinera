interface Props {
  diagramId?: string;
}

export function LibraryDiagram({ diagramId }: Props) {
  if (!diagramId) return null;

  return (
    <div
      style={{
        background: '#0b0e13',
        border: '1px solid var(--border-hairline)',
        borderRadius: 8,
        padding: '0.75rem',
        margin: '0.35rem 0',
      }}
    >
      {diagramId === 'diag.fundamentals.iso8855' && (
        <svg viewBox="0 0 640 190" style={{ width: '100%', maxWidth: 640, height: 'auto', display: 'block', margin: '0 auto' }} role="img" aria-label="ISO 8855 vs Three.js Coordinate Transform">
          <text x="16" y="22" fill="#00E5FF" fontSize="12" fontWeight="700">ISO 8855 Vehicle Frame (+X Forward, +Y Left, +Z Up)</text>
          <rect x="35" y="75" width="150" height="60" rx="10" fill="#151a22" stroke="#374357" />
          <line x1="110" y1="105" x2="230" y2="105" stroke="#10B981" strokeWidth="2.5" />
          <polygon points="230,105 220,100 220,110" fill="#10B981" />
          <text x="236" y="109" fill="#10B981" fontSize="11">+X Forward (v_x)</text>
          <line x1="110" y1="105" x2="110" y2="38" stroke="#00E5FF" strokeWidth="2.5" />
          <polygon points="110,38 105,48 115,48" fill="#00E5FF" />
          <text x="118" y="46" fill="#00E5FF" fontSize="11">+Z Up (F_z)</text>
          <line x1="110" y1="105" x2="65" y2="150" stroke="#F59E0B" strokeWidth="2.5" />
          <text x="20" y="165" fill="#F59E0B" fontSize="11">+Y Left (v_y, +r CCW)</text>

          <line x1="335" y1="30" x2="335" y2="170" stroke="#262f3d" strokeDasharray="4 4" />
          <text x="360" y="22" fill="#C8D0DC" fontSize="12" fontWeight="700">Cyclic Permutation (det = +1)</text>
          <text x="360" y="58" fill="#a8b3c5" fontSize="11">X_three = Y_iso  (Left)</text>
          <text x="360" y="82" fill="#a8b3c5" fontSize="11">Y_three = Z_iso  (Up)</text>
          <text x="360" y="106" fill="#a8b3c5" fontSize="11">Z_three = X_iso  (Forward)</text>
          <rect x="360" y="122" width="255" height="44" rx="6" fill="#151a22" stroke="#00E5FF" strokeOpacity="0.4" />
          <text x="372" y="141" fill="#00E5FF" fontSize="10.5">Preserves right-handedness without mirroring.</text>
          <text x="372" y="157" fill="#7b879b" fontSize="10">Strict SI inside Rust/WASM; UI converts units only at display.</text>
        </svg>
      )}

      {diagramId === 'diag.ice.four-stroke' && (
        <svg viewBox="0 0 640 175" style={{ width: '100%', maxWidth: 640, height: 'auto', display: 'block', margin: '0 auto' }} role="img" aria-label="720-degree 4-Stroke Cycle and 1-3-4-2 Firing Overlap">
          <text x="16" y="20" fill="#00E5FF" fontSize="12" fontWeight="700">4-Stroke Cycle (720° Crank) &amp; Inline-4 1-3-4-2 Power Stroke Phasing</text>
          <rect x="20" y="38" width="145" height="32" rx="4" fill="#1c232e" stroke="#3B82F6" />
          <text x="32" y="58" fill="#93c5fd" fontSize="11">1. Intake (0°–180°)</text>
          <rect x="172" y="38" width="145" height="32" rx="4" fill="#1c232e" stroke="#F59E0B" />
          <text x="182" y="58" fill="#fcd34d" fontSize="11">2. Compression (180°–360°)</text>
          <rect x="324" y="38" width="145" height="32" rx="4" fill="rgba(16,185,129,0.2)" stroke="#10B981" />
          <text x="336" y="58" fill="#6ee7b7" fontSize="11" fontWeight="700">3. Power (360°–540°)</text>
          <rect x="476" y="38" width="145" height="32" rx="4" fill="#1c232e" stroke="#64748B" />
          <text x="490" y="58" fill="#cbd5e1" fontSize="11">4. Exhaust (540°–720°)</text>

          <text x="20" y="96" fill="#a8b3c5" fontSize="11">Cyl 1: [Power 0–180°]    | Cyl 3: [Power 180–360°] | Cyl 4: [Power 360–540°] | Cyl 2: [Power 540–720°]</text>
          <line x1="20" y1="110" x2="620" y2="110" stroke="#374357" />
          <text x="20" y="132" fill="#00E5FF" fontSize="11">B = 86 mm, S = 86 mm, r_c = 43 mm -&gt; V_d = 1,998 cc | Peak Torque 205 N·m @ 4,400 RPM | Peak Power 118 kW @ 6,400 RPM</text>
          <text x="20" y="154" fill="#7b879b" fontSize="10.5">Camshafts spin at 0.5x crankshaft RPM (360° cam = 720° crank). Rev limiter cuts fuel above 6,800 RPM.</text>
        </svg>
      )}

      {diagramId === 'diag.transmission.cascade' && (
        <svg viewBox="0 0 640 165" style={{ width: '100%', maxWidth: 640, height: 'auto', display: 'block', margin: '0 auto' }} role="img" aria-label="Torque Multiplication and Speed Reduction Cascade">
          <text x="16" y="20" fill="#00E5FF" fontSize="12" fontWeight="700">Torque Multiplication &amp; Speed Scaling Cascade (T_out = T_in · G · η)</text>
          <rect x="20" y="42" width="130" height="54" rx="6" fill="#151a22" stroke="#F59E0B" />
          <text x="32" y="64" fill="#fcd34d" fontSize="11" fontWeight="700">Prime Mover</text>
          <text x="32" y="82" fill="#a8b3c5" fontSize="10">T_in, RPM_in</text>
          <line x1="150" y1="69" x2="180" y2="69" stroke="#00E5FF" strokeWidth="2" />
          <rect x="180" y="42" width="145" height="54" rx="6" fill="#151a22" stroke="#00E5FF" />
          <text x="192" y="64" fill="#00E5FF" fontSize="11" fontWeight="700">Gearbox G_k (η_g)</text>
          <text x="192" y="82" fill="#a8b3c5" fontSize="10">ICE 3.62..0.69 | EV 8.65</text>
          <line x1="325" y1="69" x2="355" y2="69" stroke="#00E5FF" strokeWidth="2" />
          <rect x="355" y="42" width="130" height="54" rx="6" fill="#151a22" stroke="#3B82F6" />
          <text x="367" y="64" fill="#93c5fd" fontSize="11" fontWeight="700">Final Drive F</text>
          <text x="367" y="82" fill="#a8b3c5" fontSize="10">3.94 (4WD: 4.10)</text>
          <line x1="485" y1="69" x2="515" y2="69" stroke="#10B981" strokeWidth="2" />
          <rect x="515" y="42" width="105" height="54" rx="6" fill="#151a22" stroke="#10B981" />
          <text x="526" y="64" fill="#6ee7b7" fontSize="11" fontWeight="700">Wheel Hub</text>
          <text x="526" y="82" fill="#a8b3c5" fontSize="10">F_x = T_w / r_eff</text>
          <text x="20" y="128" fill="#a8b3c5" fontSize="11">Example: ICE 1st (3.62) × Final (3.94) = 14.26:1 (4L adds ×2.48 = 36.81:1) | EV Fixed 8.65:1 covers 0–192 km/h</text>
          <text x="20" y="148" fill="#7b879b" fontSize="10.5">Neutral (G = 0) decouples input from output cleanly (T_out = 0 N·m).</text>
        </svg>
      )}

      {diagramId === 'diag.diff.modes' && (
        <svg viewBox="0 0 640 165" style={{ width: '100%', maxWidth: 640, height: 'auto', display: 'block', margin: '0 auto' }} role="img" aria-label="Split-mu Differential Behavior: Open vs LSD vs Locked">
          <text x="16" y="20" fill="#00E5FF" fontSize="12" fontWeight="700">Split-μ Axle Torque Allocation (Left Ice μ=0.15 vs Right Asphalt μ=0.90)</text>
          <rect x="20" y="38" width="190" height="82" rx="6" fill="#151a22" stroke="#EF4444" />
          <text x="32" y="58" fill="#fca5a5" fontSize="11" fontWeight="700">OPEN Differential</text>
          <text x="32" y="76" fill="#a8b3c5" fontSize="10.5">T_L = T_R ≤ min(T_cap,L, T_cap,R)</text>
          <text x="32" y="94" fill="#a8b3c5" fontSize="10">Both sides capped by icy wheel!</text>
          <text x="32" y="110" fill="#fca5a5" fontSize="10">Total thrust collapses to 2×T_low.</text>

          <rect x="225" y="38" width="190" height="82" rx="6" fill="#151a22" stroke="#F59E0B" />
          <text x="237" y="58" fill="#fcd34d" fontSize="11" fontWeight="700">Simplified LSD</text>
          <text x="237" y="76" fill="#a8b3c5" fontSize="10.5">T_high ≤ TBR · T_low + T_preload</text>
          <text x="237" y="94" fill="#a8b3c5" fontSize="10">TBR = 2.5, Preload = 40 N·m</text>
          <text x="237" y="110" fill="#fcd34d" fontSize="10">Biases extra torque to dry tire.</text>

          <rect x="430" y="38" width="190" height="82" rx="6" fill="#151a22" stroke="#10B981" />
          <text x="442" y="58" fill="#6ee7b7" fontSize="11" fontWeight="700">LOCKED Spool</text>
          <text x="442" y="76" fill="#a8b3c5" fontSize="10.5">ω_L = ω_R,  T_i ≤ T_cap,i</text>
          <text x="442" y="94" fill="#a8b3c5" fontSize="10">Dry wheel pulls up to full cap.</text>
          <text x="442" y="110" fill="#6ee7b7" fontSize="10">Trade-off: tire scrub in tight turns.</text>
          <text x="20" y="146" fill="#7b879b" fontSize="10.5">Stage efficiencies are applied strictly once per active drivetrain element to satisfy P_in = P_out + P_loss.</text>
        </svg>
      )}

      {diagramId === 'diag.arch.topologies' && (
        <svg viewBox="0 0 640 165" style={{ width: '100%', maxWidth: 640, height: 'auto', display: 'block', margin: '0 auto' }} role="img" aria-label="Seven Canonical KINERA Drivetrain Topologies">
          <text x="16" y="20" fill="#00E5FF" fontSize="12" fontWeight="700">Seven Canonical Topologies Unified by Single Physics &amp; CAD Architecture</text>
          <rect x="20" y="36" width="140" height="50" rx="5" fill="#151a22" stroke="#F59E0B" />
          <text x="30" y="56" fill="#fcd34d" fontSize="10.5" fontWeight="700">ICE-FWD (91.7% η)</text>
          <text x="30" y="74" fill="#a8b3c5" fontSize="9.5">Transverse Transaxle</text>
          <rect x="172" y="36" width="140" height="50" rx="5" fill="#151a22" stroke="#F59E0B" />
          <text x="182" y="56" fill="#fcd34d" fontSize="10.5" fontWeight="700">ICE-RWD (88.5% η)</text>
          <text x="182" y="74" fill="#a8b3c5" fontSize="9.5">Propshaft + Rear Hypoid</text>
          <rect x="324" y="36" width="140" height="50" rx="5" fill="#151a22" stroke="#F59E0B" />
          <text x="334" y="56" fill="#fcd34d" fontSize="10.5" fontWeight="700">ICE-AWD (84.9% η)</text>
          <text x="334" y="74" fill="#a8b3c5" fontSize="9.5">Center Diff + F/R Shafts</text>
          <rect x="476" y="36" width="144" height="50" rx="5" fill="#151a22" stroke="#F59E0B" />
          <text x="486" y="56" fill="#fcd34d" fontSize="10.5" fontWeight="700">ICE-4WD (2H/4H/4L)</text>
          <text x="486" y="74" fill="#a8b3c5" fontSize="9.5">Ladder Frame + 2.48:1 4L</text>

          <rect x="20" y="98" width="190" height="50" rx="5" fill="#151a22" stroke="#00E5FF" />
          <text x="30" y="118" fill="#00E5FF" fontSize="10.5" fontWeight="700">EV-FWD (150 kW / 64 kWh)</text>
          <text x="30" y="136" fill="#a8b3c5" fontSize="9.5">Front E-Axle, h = 0.48 m</text>
          <rect x="225" y="98" width="190" height="50" rx="5" fill="#151a22" stroke="#00E5FF" />
          <text x="235" y="118" fill="#00E5FF" fontSize="10.5" fontWeight="700">EV-RWD (150 kW / 64 kWh)</text>
          <text x="235" y="136" fill="#a8b3c5" fontSize="9.5">Rear E-Axle + Launch ΔFz Bonus</text>
          <rect x="430" y="98" width="190" height="50" rx="5" fill="#151a22" stroke="#00E5FF" />
          <text x="440" y="118" fill="#00E5FF" fontSize="10.5" fontWeight="700">EV-DUAL-AWD (240 kW BMS)</text>
          <text x="440" y="136" fill="#a8b3c5" fontSize="9.5">Software F/R Split (No Shaft)</text>
        </svg>
      )}

      {diagramId === 'diag.ev.battery-bus' && (
        <svg viewBox="0 0 640 165" style={{ width: '100%', maxWidth: 640, height: 'auto', display: 'block', margin: '0 auto' }} role="img" aria-label="EV Battery Thevenin Circuit and HV Bus">
          <text x="16" y="20" fill="#00E5FF" fontSize="12" fontWeight="700">EV Thevenin Pack Model &amp; Bidirectional HV Bus (400 V Nominal)</text>
          <rect x="20" y="42" width="175" height="68" rx="6" fill="#151a22" stroke="#00E5FF" />
          <text x="32" y="62" fill="#00E5FF" fontSize="11" fontWeight="700">Battery (V_oc, R_int)</text>
          <text x="32" y="80" fill="#a8b3c5" fontSize="10">V_term = V_oc(SOC) - I·R_int</text>
          <text x="32" y="98" fill="#fcd34d" fontSize="10">64 kWh=230.4 MJ | 77.4=278.6</text>
          <line x1="195" y1="76" x2="245" y2="76" stroke="#F59E0B" strokeWidth="2.5" />
          <rect x="245" y="42" width="150" height="68" rx="6" fill="#151a22" stroke="#F59E0B" />
          <text x="257" y="62" fill="#fcd34d" fontSize="11" fontWeight="700">BMS &amp; HV PDU</text>
          <text x="257" y="80" fill="#a8b3c5" fontSize="10">165 / 240 kW Discharge Cap</text>
          <text x="257" y="98" fill="#a8b3c5" fontSize="10">SOC≤2% Cut | &gt;95% Regen Taper</text>
          <line x1="395" y1="76" x2="445" y2="76" stroke="#10B981" strokeWidth="2.5" />
          <rect x="445" y="42" width="175" height="68" rx="6" fill="#151a22" stroke="#10B981" />
          <text x="457" y="62" fill="#6ee7b7" fontSize="11" fontWeight="700">Inverter(s) ↔ E-Axle</text>
          <text x="457" y="80" fill="#a8b3c5" fontSize="10">η_inv = 96% | η_motor 78–96%</text>
          <text x="457" y="98" fill="#a8b3c5" fontSize="10">Bidirectional Drive &amp; Regen</text>
          <text x="20" y="138" fill="#7b879b" fontSize="10.5">ΔSOC integrates V_oc · I_batt · Δt / E_pack, capturing both terminal output and internal I²·R_int Joule heat.</text>
        </svg>
      )}

      {diagramId === 'diag.ev.motor-envelope' && (
        <svg viewBox="0 0 640 180" style={{ width: '100%', maxWidth: 640, height: 'auto', display: 'block', margin: '0 auto' }} role="img" aria-label="EV PMSM Torque-Speed Envelope">
          <text x="16" y="20" fill="#00E5FF" fontSize="12" fontWeight="700">PMSM Torque-Speed Characteristic (Constant Torque → Field Weakening)</text>
          <line x1="60" y1="145" x2="580" y2="145" stroke="#475569" strokeWidth="1.5" />
          <line x1="60" y1="35" x2="60" y2="145" stroke="#475569" strokeWidth="1.5" />
          <path d="M 60 55 L 220 55 Q 340 85 550 112" fill="none" stroke="#00E5FF" strokeWidth="2.8" />
          <path d="M 60 145 L 220 55 L 550 55" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="5 4" />
          <line x1="220" y1="35" x2="220" y2="145" stroke="#374357" strokeDasharray="3 3" />
          <text x="68" y="49" fill="#00E5FF" fontSize="10.5">T_peak = 310 N·m</text>
          <text x="228" y="49" fill="#fcd34d" fontSize="10.5">P_peak = 150 kW (Constant Power)</text>
          <text x="168" y="162" fill="#a8b3c5" fontSize="10.5">ω_base (~4,620 RPM)</text>
          <text x="515" y="162" fill="#a8b3c5" fontSize="10.5">14,000 RPM</text>
          <text x="275" y="130" fill="#a8b3c5" fontSize="10">T_max(ω) = P_peak / ω</text>
        </svg>
      )}

      {diagramId === 'diag.dynamics.bicycle' && (
        <svg viewBox="0 0 640 175" style={{ width: '100%', maxWidth: 640, height: 'auto', display: 'block', margin: '0 auto' }} role="img" aria-label="2-DOF Linear Bicycle Model Geometry">
          <text x="16" y="20" fill="#00E5FF" fontSize="12" fontWeight="700">2-DOF Planar Bicycle Model (v_y, r) &amp; Slip Angles (α_f, α_r)</text>
          <line x1="110" y1="100" x2="490" y2="100" stroke="#64748B" strokeWidth="3" />
          <rect x="85" y="90" width="52" height="20" rx="4" fill="#151a22" stroke="#3B82F6" strokeWidth="2" />
          <g transform="translate(490, 100) rotate(-18)">
            <rect x="-26" y="-10" width="52" height="20" rx="4" fill="#151a22" stroke="#00E5FF" strokeWidth="2" />
          </g>
          <circle cx="315" cy="100" r="7" fill="#F59E0B" />
          <text x="307" y="122" fill="#fcd34d" fontSize="11">CG</text>
          <text x="195" y="92" fill="#a8b3c5" fontSize="10.5">b (CG to Rear)</text>
          <text x="370" y="92" fill="#a8b3c5" fontSize="10.5">a (CG to Front)</text>
          <text x="80" y="132" fill="#93c5fd" fontSize="10">F_yr = C_αr · α_r</text>
          <text x="445" y="68" fill="#00E5FF" fontSize="10">δ (Steer), F_yf = C_αf · α_f</text>
          <text x="20" y="158" fill="#7b879b" fontSize="10.5">Linear validity: |α| ≤ 6°, |a_y| ≤ 0.4 g | Below v_x = 1.0 m/s transitions smoothly to kinematic Ackermann steering.</text>
        </svg>
      )}

      {diagramId === 'diag.dynamics.friction-circle' && (
        <svg viewBox="0 0 640 180" style={{ width: '100%', maxWidth: 640, height: 'auto', display: 'block', margin: '0 auto' }} role="img" aria-label="Simplified Tire Friction Circle">
          <text x="16" y="20" fill="#00E5FF" fontSize="12" fontWeight="700">Simplified Isotropic Friction Circle: (F_x / μF_z)² + (F_y / μF_z)² ≤ 1</text>
          <circle cx="150" cy="100" r="60" fill="rgba(0,229,255,0.08)" stroke="#00E5FF" strokeWidth="2" />
          <line x1="80" y1="100" x2="220" y2="100" stroke="#374357" />
          <line x1="150" y1="30" x2="150" y2="170" stroke="#374357" />
          <line x1="150" y1="100" x2="192" y2="62" stroke="#F59E0B" strokeWidth="2.5" />
          <circle cx="192" cy="62" r="4" fill="#F59E0B" />
          <text x="155" y="44" fill="#a8b3c5" fontSize="10">+F_x (Drive)</text>
          <text x="225" y="104" fill="#a8b3c5" fontSize="10">+F_y (Turn)</text>
          <text x="280" y="72" fill="#f1f5f9" fontSize="11">Radius = μ · F_z (instantaneous normal load)</text>
          <text x="280" y="96" fill="#fcd34d" fontSize="10.5">Example: Spending 80% grip on acceleration/braking</text>
          <text x="280" y="114" fill="#fcd34d" fontSize="10.5">leaves √(1 - 0.8²) = 60% lateral cornering margin.</text>
          <text x="280" y="142" fill="#7b879b" fontSize="10">Isotropic V1 educational circle (not Pacejka combined-slip ellipse).</text>
        </svg>
      )}

      {diagramId === 'diag.braking.transfer' && (
        <svg viewBox="0 0 640 170" style={{ width: '100%', maxWidth: 640, height: 'auto', display: 'block', margin: '0 auto' }} role="img" aria-label="Braking Forward Weight Transfer and Conceptual ABS">
          <text x="16" y="20" fill="#00E5FF" fontSize="12" fontWeight="700">Braking Forward Load Shift (ΔF_z = m·|a_x|·h/L), Brake Bias &amp; Regen Blending</text>
          <rect x="40" y="45" width="240" height="58" rx="8" fill="#151a22" stroke="#374357" />
          <line x1="160" y1="74" x2="90" y2="74" stroke="#EF4444" strokeWidth="2.5" />
          <text x="50" y="64" fill="#fca5a5" fontSize="10.5">Decel a_x &lt; 0</text>
          <text x="55" y="124" fill="#93c5fd" fontSize="10.5">Rear F_z = F_z,R0 - ΔF_z (~30%)</text>
          <text x="215" y="124" fill="#6ee7b7" fontSize="10.5">Front F_z = F_z,F0 + ΔF_z (~70%)</text>

          <rect x="330" y="40" width="285" height="90" rx="6" fill="#151a22" stroke="#10B981" />
          <text x="342" y="60" fill="#6ee7b7" fontSize="11" fontWeight="700">Conceptual ABS &amp; EV Blended Stopping</text>
          <text x="342" y="79" fill="#a8b3c5" fontSize="10">• ABS ON: Clamps saturated axle at 0.95 · μ · F_z</text>
          <text x="342" y="97" fill="#fca5a5" fontSize="10">• ABS OFF: Locked wheel slides at 0.80 · μ · F_z</text>
          <text x="342" y="115" fill="#00E5FF" fontSize="10">• EV Regen: Motor recovers kinetic E first; friction blends</text>
          <text x="40" y="152" fill="#7b879b" fontSize="10.5">d = v₀² / (2|a|) explains quadratic stopping distance growth with initial speed v₀.</text>
        </svg>
      )}
    </div>
  );
}
