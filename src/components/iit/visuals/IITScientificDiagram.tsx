'use client';

import React from 'react';
import { IITSubjectId } from '@/types/iit';

export type IITDiagramKind =
  | 'phy-fbd-incline'
  | 'phy-projectile'
  | 'phy-ray-lens'
  | 'phy-circuit-rc'
  | 'phy-thermo-pv'
  | 'phy-wave-standing'
  | 'phy-rotation-rolling'
  | 'phy-electric-field'
  | 'chem-orbitals'
  | 'chem-vsepr'
  | 'chem-energy-profile'
  | 'chem-electrochem-cell'
  | 'chem-cft-splitting'
  | 'chem-periodic-trends'
  | 'math-conics'
  | 'math-calculus-area'
  | 'math-vectors-3d'
  | 'math-probability-tree'
  | 'math-trig-unit';

export function pickDiagramForChapter(chapterId: string, subject: IITSubjectId): IITDiagramKind {
  const id = chapterId.toLowerCase();
  if (subject === 'physics') {
    if (id.includes('motion-plane') || id.includes('kinematics')) return 'phy-projectile';
    if (id.includes('laws') || id.includes('work') || id.includes('friction')) return 'phy-fbd-incline';
    if (id.includes('rotational') || id.includes('centre')) return 'phy-rotation-rolling';
    if (id.includes('optics')) return 'phy-ray-lens';
    if (id.includes('current') || id.includes('alternating') || id.includes('induction') || id.includes('semiconductor')) return 'phy-circuit-rc';
    if (id.includes('thermo') || id.includes('kinetic') || id.includes('thermal')) return 'phy-thermo-pv';
    if (id.includes('wave') || id.includes('oscillation')) return 'phy-wave-standing';
    if (id.includes('electric') || id.includes('electrostatic') || id.includes('magnet')) return 'phy-electric-field';
    return 'phy-fbd-incline';
  }
  if (subject === 'chemistry') {
    if (id.includes('atomic')) return 'chem-orbitals';
    if (id.includes('bonding')) return 'chem-vsepr';
    if (id.includes('kinetics') || id.includes('haloalkane') || id.includes('alcohol') || id.includes('aldehyde') || id.includes('hydrocarbon') || id.includes('organic')) return 'chem-energy-profile';
    if (id.includes('electrochem') || id.includes('redox')) return 'chem-electrochem-cell';
    if (id.includes('coordination') || id.includes('d-f-block')) return 'chem-cft-splitting';
    if (id.includes('periodicity') || id.includes('p-block')) return 'chem-periodic-trends';
    return 'chem-energy-profile';
  }
  if (id.includes('parabola') || id.includes('ellipse') || id.includes('hyperbola') || id.includes('circle') || id.includes('conic') || id.includes('straight')) return 'math-conics';
  if (id.includes('integral') || id.includes('area') || id.includes('differential') || id.includes('limit') || id.includes('continuity') || id.includes('application')) return 'math-calculus-area';
  if (id.includes('vector') || id.includes('3d')) return 'math-vectors-3d';
  if (id.includes('probab') || id.includes('permutation') || id.includes('binomial')) return 'math-probability-tree';
  return 'math-trig-unit';
}

interface IITScientificDiagramProps {
  kind: IITDiagramKind;
  caption?: string;
}

const DIAGRAM_META: Record<IITDiagramKind, { title: string; defaultCaption: string }> = {
  'phy-fbd-incline': {
    title: 'Free-Body Diagram on an Inclined Plane',
    defaultCaption: 'Resolving weight mg along and perpendicular to an incline of angle θ, with Normal N = mg cos θ and kinetic friction f_k = μ_k N opposing motion.',
  },
  'phy-projectile': {
    title: '2D Projectile Motion & Velocity Components',
    defaultCaption: 'Horizontal velocity u cos θ remains constant while vertical velocity u sin θ − gt reverses at peak height H = u² sin²θ / 2g.',
  },
  'phy-ray-lens': {
    title: 'Convex Lens Principal Ray Diagram',
    defaultCaption: 'Parallel ray refracts through focus F₂, optical-centre ray goes undeviated, forming an inverted real image when u > f (1/v − 1/u = 1/f).',
  },
  'phy-circuit-rc': {
    title: 'Series RC Charging & Phasor Representation',
    defaultCaption: 'Capacitor voltage grows exponentially V_C(t) = ε(1 − e^(−t/RC)) with time constant τ = RC.',
  },
  'phy-thermo-pv': {
    title: 'P–V Indicator Diagram: Isothermal vs Adiabatic',
    defaultCaption: 'Adiabatic expansion (PV^γ = const) is steeper than isothermal expansion (PV = const) by factor γ = C_p / C_v; area under curve gives work W.',
  },
  'phy-wave-standing': {
    title: 'Standing Wave Harmonics (String Fixed at Both Ends)',
    defaultCaption: 'Nodes (N) have zero amplitude and antinodes (A) oscillate maximally; n-th harmonic wavelength λ_n = 2L/n.',
  },
  'phy-rotation-rolling': {
    title: 'Pure Rolling Without Slipping (v_cm = ωR)',
    defaultCaption: 'Translational velocity v_cm + rotational velocity ωR yields 2v_cm at the top and instantaneous zero velocity at the point of contact.',
  },
  'phy-electric-field': {
    title: 'Electric Dipole Field Lines & Equipotential Surfaces',
    defaultCaption: 'Field lines originate on +q and terminate on −q, always intersecting equipotential surfaces orthogonally.',
  },
  'chem-orbitals': {
    title: 'Atomic Orbital Nodal Geometry (1s, 2p_z, 3d_z²)',
    defaultCaption: 'Angular nodes equal azimuthal quantum number l: s (l=0), p (l=1, nodal plane), d_z² (l=2, two nodal cones).',
  },
  'chem-vsepr': {
    title: 'VSEPR Hybridization & Bond Angles',
    defaultCaption: 'Lone-pair–bond-pair repulsion compresses bond angles: CH₄ (109.5°) > NH₃ (107°) > H₂O (104.5°).',
  },
  'chem-energy-profile': {
    title: 'Reaction Coordinate & Activation Energy Profile',
    defaultCaption: 'A catalyst lowers activation energy E_a via an alternate pathway without altering overall enthalpy ΔH.',
  },
  'chem-electrochem-cell': {
    title: 'Daniell Galvanic Cell (Zn | Zn²⁺ || Cu²⁺ | Cu)',
    defaultCaption: 'Oxidation occurs at Zn anode (−), reduction at Cu cathode (+), and salt bridge maintains electrical neutrality.',
  },
  'chem-cft-splitting': {
    title: 'Octahedral Crystal Field Splitting (Δ_o)',
    defaultCaption: 'd_{x²−y²} and d_{z²} (e_g) rise by +0.6Δ_o while d_{xy}, d_{yz}, d_{xz} (t_{2g}) drop by −0.4Δ_o.',
  },
  'chem-periodic-trends': {
    title: 'Periodic Table Directional Trends',
    defaultCaption: 'Effective nuclear charge Z_eff increases across a period (smaller radius, higher IE), while added shells increase radius down a group.',
  },
  'math-conics': {
    title: 'Conic Sections: Focus, Directrix & Eccentricity',
    defaultCaption: 'By focus-directrix property SP = e·PM: e < 1 (ellipse), e = 1 (parabola), e > 1 (hyperbola).',
  },
  'math-calculus-area': {
    title: 'Tangent Slope (Derivative) & Area Under Curve (Integral)',
    defaultCaption: 'Derivative f′(x₀) gives local tangent slope, while definite integral ∫_a^b f(x) dx equals signed area under the curve.',
  },
  'math-vectors-3d': {
    title: '3D Vector Projection & Cross Product Normal',
    defaultCaption: 'Dot product a·b = |a||b|cosθ gives projection; cross product a × b is perpendicular to both vectors with magnitude |a||b|sinθ.',
  },
  'math-probability-tree': {
    title: 'Conditional Probability & Bayes Theorem Tree',
    defaultCaption: 'Total probability P(B) = P(A)P(B|A) + P(A′)P(B|A′); Bayes theorem updates posterior P(A|B).',
  },
  'math-trig-unit': {
    title: 'Unit Circle & Trigonometric Identities',
    defaultCaption: 'Point (cos θ, sin θ) on unit circle x² + y² = 1 immediately yields sin²θ + cos²θ = 1 and quadrant signs (ASTC).',
  },
};

export const IITScientificDiagram: React.FC<IITScientificDiagramProps> = ({ kind, caption }) => {
  const meta = DIAGRAM_META[kind];

  return (
    <figure className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
          🔬 {meta.title}
        </span>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500">
          SVG Diagram
        </span>
      </div>

      <div className="w-full overflow-x-auto flex justify-center bg-slate-50/70 dark:bg-slate-900/60 rounded-xl p-3 border border-slate-200/70 dark:border-slate-800/80">
        {renderDiagramSvg(kind)}
      </div>

      <figcaption className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
        {caption || meta.defaultCaption}
      </figcaption>
    </figure>
  );
};

function renderDiagramSvg(kind: IITDiagramKind): React.ReactNode {
  switch (kind) {
    case 'phy-fbd-incline':
      return (
        <svg viewBox="0 0 420 220" className="w-full max-w-md h-auto" role="img" aria-label="Free body diagram on inclined plane">
          <defs>
            <marker id="arr-amber" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" fill="#d97706" />
            </marker>
            <marker id="arr-indigo" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" fill="#4f46e5" />
            </marker>
            <marker id="arr-rose" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" fill="#e11d48" />
            </marker>
          </defs>
          {/* Incline */}
          <polygon points="50,185 360,185 360,55" fill="#e2e8f0" fillOpacity="0.35" stroke="#64748b" strokeWidth="2" />
          <text x="108" y="176" className="fill-slate-600 dark:fill-slate-300 text-[12px] font-bold">θ</text>
          {/* Block */}
          <g transform="translate(225,112) rotate(-22.7)">
            <rect x="-24" y="-28" width="48" height="28" rx="4" fill="#f59e0b" fillOpacity="0.25" stroke="#d97706" strokeWidth="2" />
            {/* Normal Force N */}
            <line x1="0" y1="-28" x2="0" y2="-75" stroke="#4f46e5" strokeWidth="2.5" markerEnd="url(#arr-indigo)" />
            <text x="6" y="-66" fill="#4f46e5" fontSize="11" fontWeight="bold">N = mg cos θ</text>
            {/* Friction f_k */}
            <line x1="24" y1="-14" x2="78" y2="-14" stroke="#e11d48" strokeWidth="2.5" markerEnd="url(#arr-rose)" />
            <text x="52" y="-22" fill="#e11d48" fontSize="11" fontWeight="bold">f = μN</text>
            {/* mg sin θ */}
            <line x1="-24" y1="-14" x2="-82" y2="-14" stroke="#d97706" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#arr-amber)" />
            <text x="-95" y="-22" fill="#d97706" fontSize="11" fontWeight="bold">mg sin θ</text>
          </g>
          {/* Vertical Weight mg */}
          <line x1="225" y1="100" x2="225" y2="178" stroke="#d97706" strokeWidth="2.5" markerEnd="url(#arr-amber)" />
          <text x="233" y="170" fill="#d97706" fontSize="12" fontWeight="bold">mg</text>
        </svg>
      );

    case 'phy-projectile':
      return (
        <svg viewBox="0 0 420 210" className="w-full max-w-md h-auto" role="img" aria-label="Projectile trajectory diagram">
          <line x1="35" y1="175" x2="390" y2="175" stroke="#64748b" strokeWidth="2" />
          <line x1="35" y1="175" x2="35" y2="20" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M 35 175 Q 200 10 365 175" fill="none" stroke="#d97706" strokeWidth="2.8" />
          <line x1="35" y1="175" x2="95" y2="105" stroke="#4f46e5" strokeWidth="2.5" />
          <circle cx="200" cy="92" r="4.5" fill="#10b981" />
          <line x1="200" y1="92" x2="255" y2="92" stroke="#10b981" strokeWidth="2" />
          <line x1="200" y1="92" x2="200" y2="175" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="85" y="102" fill="#4f46e5" fontSize="11" fontWeight="bold">u</text>
          <text x="64" y="167" fill="#64748b" fontSize="11" fontWeight="bold">θ</text>
          <text x="206" y="84" fill="#10b981" fontSize="11" fontWeight="bold">v_y = 0, v_x = u cos θ</text>
          <text x="206" y="140" fill="#64748b" fontSize="11">H_max</text>
          <text x="190" y="195" fill="#64748b" fontSize="11" fontWeight="bold">Range R = u² sin 2θ / g</text>
        </svg>
      );

    case 'phy-ray-lens':
      return (
        <svg viewBox="0 0 420 200" className="w-full max-w-md h-auto" role="img" aria-label="Convex lens ray diagram">
          <line x1="20" y1="100" x2="400" y2="100" stroke="#64748b" strokeWidth="1.5" />
          <ellipse cx="210" cy="100" rx="9" ry="72" fill="#38bdf8" fillOpacity="0.2" stroke="#0284c7" strokeWidth="2" />
          {/* Object */}
          <line x1="80" y1="100" x2="80" y2="52" stroke="#d97706" strokeWidth="3" />
          <polygon points="80,46 75,55 85,55" fill="#d97706" />
          {/* Rays */}
          <line x1="80" y1="52" x2="210" y2="52" stroke="#e11d48" strokeWidth="1.8" />
          <line x1="210" y1="52" x2="355" y2="154" stroke="#e11d48" strokeWidth="1.8" />
          <line x1="80" y1="52" x2="355" y2="154" stroke="#4f46e5" strokeWidth="1.8" />
          {/* Image */}
          <line x1="322" y1="100" x2="322" y2="142" stroke="#10b981" strokeWidth="3" />
          <circle cx="145" cy="100" r="3" fill="#0284c7" />
          <circle cx="275" cy="100" r="3" fill="#0284c7" />
          <text x="140" y="116" fill="#0284c7" fontSize="11" fontWeight="bold">F₁</text>
          <text x="271" y="116" fill="#0284c7" fontSize="11" fontWeight="bold">F₂</text>
          <text x="65" y="42" fill="#d97706" fontSize="11" fontWeight="bold">Object</text>
          <text x="305" y="160" fill="#10b981" fontSize="11" fontWeight="bold">Real Image</text>
        </svg>
      );

    case 'phy-thermo-pv':
      return (
        <svg viewBox="0 0 420 200" className="w-full max-w-md h-auto" role="img" aria-label="Thermodynamic PV diagram">
          <line x1="55" y1="170" x2="380" y2="170" stroke="#64748b" strokeWidth="2" />
          <line x1="55" y1="170" x2="55" y2="20" stroke="#64748b" strokeWidth="2" />
          <path d="M 85 45 Q 175 110 340 125" fill="none" stroke="#4f46e5" strokeWidth="2.5" />
          <path d="M 85 45 Q 150 130 340 158" fill="none" stroke="#e11d48" strokeWidth="2.5" strokeDasharray="5 3" />
          <text x="38" y="30" fill="#64748b" fontSize="12" fontWeight="bold">P</text>
          <text x="372" y="186" fill="#64748b" fontSize="12" fontWeight="bold">V</text>
          <text x="220" y="96" fill="#4f46e5" fontSize="11" fontWeight="bold">Isothermal (PV = c)</text>
          <text x="200" y="150" fill="#e11d48" fontSize="11" fontWeight="bold">Adiabatic (PV^γ = c)</text>
        </svg>
      );

    case 'phy-circuit-rc':
      return (
        <svg viewBox="0 0 420 190" className="w-full max-w-md h-auto" role="img" aria-label="Series RC circuit diagram">
          <rect x="75" y="40" width="270" height="110" fill="none" stroke="#64748b" strokeWidth="2" />
          {/* Battery */}
          <rect x="65" y="82" width="20" height="26" fill="#f8fafc" />
          <line x1="60" y1="88" x2="90" y2="88" stroke="#d97706" strokeWidth="3" />
          <line x1="68" y1="100" x2="82" y2="100" stroke="#d97706" strokeWidth="2" />
          <text x="45" y="98" fill="#d97706" fontSize="12" fontWeight="bold">ε</text>
          {/* Resistor */}
          <rect x="165" y="28" width="75" height="24" fill="#fff" stroke="#4f46e5" strokeWidth="2" rx="4" />
          <text x="197" y="44" fill="#4f46e5" fontSize="12" fontWeight="bold">R</text>
          {/* Capacitor */}
          <rect x="335" y="80" width="20" height="30" fill="#f8fafc" />
          <line x1="330" y1="88" x2="360" y2="88" stroke="#10b981" strokeWidth="3" />
          <line x1="330" y1="102" x2="360" y2="102" stroke="#10b981" strokeWidth="3" />
          <text x="366" y="98" fill="#10b981" fontSize="12" fontWeight="bold">C</text>
          <text x="150" y="138" fill="#64748b" fontSize="11" fontWeight="bold">τ = RC · q(t) = Cε(1 − e^(−t/RC))</text>
        </svg>
      );

    case 'phy-wave-standing':
      return (
        <svg viewBox="0 0 420 180" className="w-full max-w-md h-auto" role="img" aria-label="Standing wave harmonics">
          <line x1="40" y1="90" x2="380" y2="90" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 3" />
          <path d="M 40 90 Q 125 20 210 90 T 380 90" fill="none" stroke="#4f46e5" strokeWidth="2.5" />
          <path d="M 40 90 Q 125 160 210 90 T 380 90" fill="none" stroke="#4f46e5" strokeWidth="2" strokeDasharray="5 3" />
          <circle cx="40" cy="90" r="4" fill="#e11d48" />
          <circle cx="210" cy="90" r="4" fill="#e11d48" />
          <circle cx="380" cy="90" r="4" fill="#e11d48" />
          <text x="35" y="112" fill="#e11d48" fontSize="11" fontWeight="bold">N</text>
          <text x="206" y="112" fill="#e11d48" fontSize="11" fontWeight="bold">N</text>
          <text x="376" y="112" fill="#e11d48" fontSize="11" fontWeight="bold">N</text>
          <text x="120" y="42" fill="#4f46e5" fontSize="11" fontWeight="bold">A (Antinode)</text>
        </svg>
      );

    case 'phy-rotation-rolling':
      return (
        <svg viewBox="0 0 420 190" className="w-full max-w-md h-auto" role="img" aria-label="Pure rolling wheel velocities">
          <line x1="40" y1="155" x2="380" y2="155" stroke="#64748b" strokeWidth="2" />
          <circle cx="200" cy="95" r="60" fill="#f59e0b" fillOpacity="0.12" stroke="#d97706" strokeWidth="2.5" />
          <circle cx="200" cy="95" r="3.5" fill="#d97706" />
          <line x1="200" y1="35" x2="310" y2="35" stroke="#10b981" strokeWidth="2.5" />
          <line x1="200" y1="95" x2="260" y2="95" stroke="#4f46e5" strokeWidth="2.5" />
          <circle cx="200" cy="155" r="4" fill="#e11d48" />
          <text x="315" y="39" fill="#10b981" fontSize="11" fontWeight="bold">v_top = 2v_cm</text>
          <text x="265" y="99" fill="#4f46e5" fontSize="11" fontWeight="bold">v_cm = ωR</text>
          <text x="210" y="172" fill="#e11d48" fontSize="11" fontWeight="bold">v_contact = 0 (IAOR)</text>
        </svg>
      );

    case 'phy-electric-field':
      return (
        <svg viewBox="0 0 420 190" className="w-full max-w-md h-auto" role="img" aria-label="Electric dipole field lines">
          <circle cx="130" cy="95" r="14" fill="#e11d48" fillOpacity="0.2" stroke="#e11d48" strokeWidth="2" />
          <text x="125" y="100" fill="#e11d48" fontSize="14" fontWeight="bold">+</text>
          <circle cx="290" cy="95" r="14" fill="#2563eb" fillOpacity="0.2" stroke="#2563eb" strokeWidth="2" />
          <text x="286" y="100" fill="#2563eb" fontSize="14" fontWeight="bold">−</text>
          <line x1="144" y1="95" x2="276" y2="95" stroke="#d97706" strokeWidth="2" />
          <path d="M 138 83 Q 210 25 282 83" fill="none" stroke="#d97706" strokeWidth="1.8" />
          <path d="M 138 107 Q 210 165 282 107" fill="none" stroke="#d97706" strokeWidth="1.8" />
          <line x1="210" y1="20" x2="210" y2="170" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="216" y="34" fill="#10b981" fontSize="11" fontWeight="bold">V = 0 Equipotential</text>
        </svg>
      );

    case 'chem-energy-profile':
      return (
        <svg viewBox="0 0 420 200" className="w-full max-w-md h-auto" role="img" aria-label="Reaction coordinate energy profile">
          <line x1="45" y1="175" x2="385" y2="175" stroke="#64748b" strokeWidth="2" />
          <line x1="45" y1="175" x2="45" y2="20" stroke="#64748b" strokeWidth="2" />
          <path d="M 60 110 C 130 110, 155 30, 200 30 C 245 30, 270 145, 360 145" fill="none" stroke="#e11d48" strokeWidth="2.5" />
          <path d="M 60 110 C 135 110, 155 68, 200 68 C 245 68, 270 145, 360 145" fill="none" stroke="#10b981" strokeWidth="2.5" strokeDasharray="5 3" />
          <text x="65" y="102" fill="#4f46e5" fontSize="11" fontWeight="bold">Reactants</text>
          <text x="305" y="137" fill="#4f46e5" fontSize="11" fontWeight="bold">Products (ΔH &lt; 0)</text>
          <text x="155" y="24" fill="#e11d48" fontSize="11" fontWeight="bold">Uncatalyzed E_a</text>
          <text x="165" y="62" fill="#10b981" fontSize="11" fontWeight="bold">Catalyzed E_a′</text>
        </svg>
      );

    case 'chem-electrochem-cell':
      return (
        <svg viewBox="0 0 420 190" className="w-full max-w-md h-auto" role="img" aria-label="Galvanic cell schematic">
          <rect x="65" y="75" width="90" height="85" fill="#38bdf8" fillOpacity="0.15" stroke="#0284c7" strokeWidth="2" rx="4" />
          <rect x="265" y="75" width="90" height="85" fill="#38bdf8" fillOpacity="0.15" stroke="#0284c7" strokeWidth="2" rx="4" />
          <rect x="95" y="55" width="16" height="75" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />
          <rect x="309" y="55" width="16" height="75" fill="#d97706" stroke="#b45309" strokeWidth="1.5" />
          <path d="M 103 55 L 103 25 L 317 25 L 317 55" fill="none" stroke="#4f46e5" strokeWidth="2" />
          <path d="M 135 95 L 135 55 L 285 55 L 285 95" fill="none" stroke="#10b981" strokeWidth="8" strokeLinecap="round" strokeOpacity="0.45" />
          <text x="175" y="20" fill="#4f46e5" fontSize="11" fontWeight="bold">e⁻ flow → (1.10 V)</text>
          <text x="175" y="50" fill="#059669" fontSize="10" fontWeight="bold">Salt Bridge (KCl)</text>
          <text x="72" y="175" fill="#64748b" fontSize="11" fontWeight="bold">Zn Anode (−)</text>
          <text x="272" y="175" fill="#d97706" fontSize="11" fontWeight="bold">Cu Cathode (+)</text>
        </svg>
      );

    case 'chem-cft-splitting':
      return (
        <svg viewBox="0 0 420 190" className="w-full max-w-md h-auto" role="img" aria-label="Octahedral crystal field splitting">
          <line x1="60" y1="95" x2="155" y2="95" stroke="#64748b" strokeWidth="2" />
          <line x1="155" y1="95" x2="245" y2="48" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="4 3" />
          <line x1="155" y1="95" x2="245" y2="142" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="4 3" />
          <line x1="245" y1="48" x2="340" y2="48" stroke="#e11d48" strokeWidth="3" />
          <line x1="245" y1="142" x2="340" y2="142" stroke="#10b981" strokeWidth="3" />
          <text x="55" y="114" fill="#64748b" fontSize="11" fontWeight="bold">5 degenerate d</text>
          <text x="245" y="36" fill="#e11d48" fontSize="11" fontWeight="bold">e_g (+0.6 Δ_o)</text>
          <text x="245" y="162" fill="#10b981" fontSize="11" fontWeight="bold">t_2g (−0.4 Δ_o)</text>
        </svg>
      );

    case 'chem-orbitals':
    case 'chem-vsepr':
    case 'chem-periodic-trends':
      return (
        <svg viewBox="0 0 420 180" className="w-full max-w-md h-auto" role="img" aria-label="Molecular geometry and orbital diagram">
          <circle cx="110" cy="90" r="34" fill="#38bdf8" fillOpacity="0.2" stroke="#0284c7" strokeWidth="2" />
          <text x="98" y="142" fill="#0284c7" fontSize="11" fontWeight="bold">s orbital (l=0)</text>
          <ellipse cx="270" cy="65" rx="18" ry="30" fill="#f59e0b" fillOpacity="0.25" stroke="#d97706" strokeWidth="2" />
          <ellipse cx="270" cy="115" rx="18" ry="30" fill="#4f46e5" fillOpacity="0.2" stroke="#4f46e5" strokeWidth="2" />
          <line x1="230" y1="90" x2="310" y2="90" stroke="#e11d48" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="240" y="162" fill="#64748b" fontSize="11" fontWeight="bold">p_z orbital (1 nodal plane)</text>
        </svg>
      );

    case 'math-conics':
      return (
        <svg viewBox="0 0 420 200" className="w-full max-w-md h-auto" role="img" aria-label="Parabola focus and directrix">
          <line x1="95" y1="20" x2="95" y2="180" stroke="#e11d48" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="40" y1="100" x2="380" y2="100" stroke="#94a3b8" strokeWidth="1.5" />
          <path d="M 300 25 Q 40 100 300 175" fill="none" stroke="#4f46e5" strokeWidth="2.8" />
          <circle cx="235" cy="100" r="4.5" fill="#d97706" />
          <circle cx="170" cy="100" r="3.5" fill="#10b981" />
          <text x="65" y="34" fill="#e11d48" fontSize="11" fontWeight="bold">x = −a</text>
          <text x="230" y="118" fill="#d97706" fontSize="11" fontWeight="bold">S(a, 0)</text>
          <text x="155" y="118" fill="#10b981" fontSize="11" fontWeight="bold">V(0, 0)</text>
          <text x="260" y="165" fill="#4f46e5" fontSize="11" fontWeight="bold">y² = 4ax (e = 1)</text>
        </svg>
      );

    case 'math-calculus-area':
      return (
        <svg viewBox="0 0 420 190" className="w-full max-w-md h-auto" role="img" aria-label="Definite integral area and tangent line">
          <line x1="45" y1="160" x2="380" y2="160" stroke="#64748b" strokeWidth="2" />
          <line x1="45" y1="160" x2="45" y2="20" stroke="#64748b" strokeWidth="2" />
          <path d="M 105 160 L 105 125 Q 200 60 315 38 L 315 160 Z" fill="#4f46e5" fillOpacity="0.16" />
          <path d="M 65 142 Q 200 60 350 30" fill="none" stroke="#4f46e5" strokeWidth="2.5" />
          <line x1="125" y1="122" x2="295" y2="48" stroke="#d97706" strokeWidth="2" />
          <circle cx="210" cy="85" r="4" fill="#d97706" />
          <text x="185" y="142" fill="#4f46e5" fontSize="11" fontWeight="bold">∫_a^b f(x) dx</text>
          <text x="220" y="78" fill="#d97706" fontSize="11" fontWeight="bold">Tangent m = f′(x₀)</text>
        </svg>
      );

    case 'math-vectors-3d':
    case 'math-probability-tree':
    case 'math-trig-unit':
    default:
      return (
        <svg viewBox="0 0 420 190" className="w-full max-w-md h-auto" role="img" aria-label="Unit circle and vector projection">
          <line x1="100" y1="95" x2="320" y2="95" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="210" y1="15" x2="210" y2="175" stroke="#94a3b8" strokeWidth="1.5" />
          <circle cx="210" cy="95" r="62" fill="none" stroke="#4f46e5" strokeWidth="2" />
          <line x1="210" y1="95" x2="254" y2="51" stroke="#d97706" strokeWidth="2.5" />
          <line x1="254" y1="51" x2="254" y2="95" stroke="#10b981" strokeWidth="2" strokeDasharray="3 3" />
          <circle cx="254" cy="51" r="4" fill="#d97706" />
          <text x="260" y="48" fill="#d97706" fontSize="11" fontWeight="bold">(cos θ, sin θ)</text>
          <text x="225" y="88" fill="#64748b" fontSize="11" fontWeight="bold">θ</text>
        </svg>
      );
  }
}
