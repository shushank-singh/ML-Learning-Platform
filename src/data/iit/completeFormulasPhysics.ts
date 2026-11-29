import { IITFormula } from '@/types/iit';

/**
 * Comprehensive JEE Main & Advanced Formula Sheets covering all 31 Physics chapters.
 */
export const COMPLETE_PHYSICS_FORMULAS: IITFormula[] = [
  // 1. Units & Measurements
  {
    id: 'cf-phy-um-1',
    chapterId: 'phy-units-measurements',
    subject: 'physics',
    classLevel: '11',
    title: 'Relative & Percentage Error Propagation',
    latex: '\\text{If } Z = \\frac{A^a B^b}{C^c}, \\quad \\frac{\\Delta Z}{Z} = a\\frac{\\Delta A}{A} + b\\frac{\\Delta B}{B} + c\\frac{\\Delta C}{C}',
    variables: '$A, B, C$: measured quantities; $\\Delta A, \\Delta B, \\Delta C$: absolute errors; $a, b, c$: exponents.',
    conditions: 'Maximum fractional errors always add regardless of multiplication or division.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },
  {
    id: 'cf-phy-um-2',
    chapterId: 'phy-units-measurements',
    subject: 'physics',
    classLevel: '11',
    title: 'Vernier Calipers & Screw Gauge Least Count',
    latex: '\\text{LC}_{\\text{VC}} = 1\\,\\text{MSD} - 1\\,\\text{VSD}, \\qquad \\text{LC}_{\\text{SG}} = \\frac{\\text{Pitch}}{\\text{Total CSD}}',
    variables: 'MSD: Main Scale Division; VSD: Vernier Scale Division; CSD: Circular Scale Divisions.',
    conditions: 'Subtract signed zero error from observed reading.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },
  {
    id: 'cf-phy-um-3',
    chapterId: 'phy-units-measurements',
    subject: 'physics',
    classLevel: '11',
    title: 'Planck Constant & Gravitational Constant Dimensions',
    latex: '[h] = [M L^2 T^{-1}], \\qquad [G] = [M^{-1} L^3 T^{-2}]',
    variables: '$h$: Planck constant ($E=h\\nu$); $G$: Universal gravitational constant ($F=Gm_1m_2/r^2$).',
    examTags: ['JEE Main'],
  },

  // 2. Vectors & Calculus
  {
    id: 'cf-phy-vec-1',
    chapterId: 'phy-vectors-calculus',
    subject: 'physics',
    classLevel: '11',
    title: 'Resultant of Two Vectors',
    latex: 'R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}, \\qquad \\tan\\alpha = \\frac{B\\sin\\theta}{A + B\\cos\\theta}',
    variables: '$A, B$: magnitudes; $\\theta$: angle between $\\vec{A}$ and $\\vec{B}$; $\\alpha$: angle of $\\vec{R}$ with $\\vec{A}$.',
    examTags: ['JEE Main'],
  },
  {
    id: 'cf-phy-vec-2',
    chapterId: 'phy-vectors-calculus',
    subject: 'physics',
    classLevel: '11',
    title: 'Dot & Cross Product Magnitudes',
    latex: '\\vec{A}\\cdot\\vec{B} = AB\\cos\\theta, \\qquad |\\vec{A}\\times\\vec{B}| = AB\\sin\\theta',
    variables: 'Dot product gives scalar projection/work; cross product gives area of parallelogram and torque direction.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },

  // 3. Motion in a Straight Line
  {
    id: 'cf-phy-1d-1',
    chapterId: 'phy-motion-straight-line',
    subject: 'physics',
    classLevel: '11',
    title: 'Uniformly Accelerated Motion (Kinematic Equations)',
    latex: 'v = u + at, \\quad s = ut + \\frac{1}{2}at^2, \\quad v^2 - u^2 = 2as, \\quad s_n = u + \\frac{a}{2}(2n-1)',
    variables: '$u$: initial velocity; $v$: final velocity; $a$: constant acceleration; $s_n$: displacement in $n$-th second.',
    conditions: 'Valid only when acceleration $\\vec{a}$ is constant in magnitude and direction.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },
  {
    id: 'cf-phy-1d-2',
    chapterId: 'phy-motion-straight-line',
    subject: 'physics',
    classLevel: '11',
    title: 'Instantaneous Calculus Relations',
    latex: 'v = \\frac{dx}{dt}, \\qquad a = \\frac{dv}{dt} = v\\frac{dv}{dx} = \\frac{d^2x}{dt^2}',
    variables: '$x$: position; $v$: velocity; $a$: acceleration. Area under $a$-$t$ graph gives $\\Delta v$.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },

  // 4. Motion in a Plane
  {
    id: 'cf-phy-2d-1',
    chapterId: 'phy-motion-plane',
    subject: 'physics',
    classLevel: '11',
    title: 'Ground Projectile Trajectory & Range',
    latex: 'y = x\\tan\\theta - \\frac{g x^2}{2u^2\\cos^2\\theta}, \\quad T = \\frac{2u\\sin\\theta}{g}, \\quad H = \\frac{u^2\\sin^2\\theta}{2g}, \\quad R = \\frac{u^2\\sin 2\\theta}{g}',
    variables: '$u$: launch speed; $\\theta$: angle with horizontal; $R_{\\max} = u^2/g$ at $\\theta = 45^\\circ$.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },
  {
    id: 'cf-phy-2d-2',
    chapterId: 'phy-motion-plane',
    subject: 'physics',
    classLevel: '11',
    title: 'Centripetal Acceleration & Inclined Projectile',
    latex: 'a_c = \\frac{v^2}{R} = \\omega^2 R, \\qquad R_{\\text{incline}} = \\frac{u^2}{g\\cos^2\\beta}[\\sin(2\\alpha+\\beta) - \\sin\\beta]',
    variables: '$\\alpha$: launch angle above incline; $\\beta$: incline angle.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },

  // 5. Laws of Motion
  {
    id: 'cf-phy-nlm-1',
    chapterId: 'phy-laws-of-motion',
    subject: 'physics',
    classLevel: '11',
    title: 'Newton’s Second Law & Limiting Friction',
    latex: '\\vec{F}_{\\text{net}} = \\frac{d\\vec{p}}{dt} = m\\vec{a}, \\qquad f_{s,\\max} = \\mu_s N, \\qquad f_k = \\mu_k N',
    variables: '$N$: normal reaction; $\\mu_s \\ge \\mu_k$: static/kinetic friction coefficients.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },
  {
    id: 'cf-phy-nlm-2',
    chapterId: 'phy-laws-of-motion',
    subject: 'physics',
    classLevel: '11',
    title: 'Banking of Roads & Pseudo Force',
    latex: 'v_{\\text{safe}} = \\sqrt{Rg\\frac{\\mu_s + \\tan\\theta}{1 - \\mu_s\\tan\\theta}}, \\qquad \\vec{F}_{\\text{pseudo}} = -m\\vec{a}_{\\text{frame}}',
    variables: '$R$: turn radius; $\\theta$: banking angle; $\\vec{a}_{\\text{frame}}$: acceleration of non-inertial frame.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },

  // 6. Work, Energy & Power
  {
    id: 'cf-phy-wep-1',
    chapterId: 'phy-work-energy-power',
    subject: 'physics',
    classLevel: '11',
    title: 'Work-Energy Theorem & Conservative Force',
    latex: 'W_{\\text{all}} = \\Delta K = K_f - K_i, \\qquad F_x = -\\frac{\\partial U}{\\partial x}, \\qquad P = \\vec{F}\\cdot\\vec{v}',
    variables: '$K$: kinetic energy; $U$: potential energy; $P$: instantaneous power.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },
  {
    id: 'cf-phy-wep-2',
    chapterId: 'phy-work-energy-power',
    subject: 'physics',
    classLevel: '11',
    title: 'Vertical Circular Motion Critical Speeds',
    latex: 'v_{\\text{bottom, min}} = \\sqrt{5gR} \\text{ (string)}, \\qquad v_{\\text{bottom, min}} = \\sqrt{4gR} \\text{ (rod)}',
    variables: '$R$: radius of vertical circle; $v_{\\text{top, min}} = \\sqrt{gR}$ for string.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },

  // 7. Centre of Mass
  {
    id: 'cf-phy-com-1',
    chapterId: 'phy-centre-of-mass',
    subject: 'physics',
    classLevel: '11',
    title: 'Centre of Mass & Coefficient of Restitution',
    latex: '\\vec{r}_{\\text{cm}} = \\frac{\\sum m_i\\vec{r}_i}{\\sum m_i}, \\qquad e = \\frac{v_2 - v_1}{u_1 - u_2}',
    variables: '$e=1$ elastic collision; $e=0$ perfectly inelastic collision.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },
  {
    id: 'cf-phy-com-2',
    chapterId: 'phy-centre-of-mass',
    subject: 'physics',
    classLevel: '11',
    title: 'Kinetic Energy Loss in Inelastic Collision',
    latex: '\\Delta K_{\\text{loss}} = \\frac{1}{2}\\left(\\frac{m_1 m_2}{m_1 + m_2}\\right)(u_1 - u_2)^2(1 - e^2)',
    variables: '$\\mu = \\frac{m_1 m_2}{m_1 + m_2}$: reduced mass; $u_1 - u_2$: relative speed of approach.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },

  // 8. Rotational Motion
  {
    id: 'cf-phy-rot-1',
    chapterId: 'phy-rotational-motion',
    subject: 'physics',
    classLevel: '11',
    title: 'Parallel & Perpendicular Axis Theorems',
    latex: 'I = I_{\\text{cm}} + Md^2, \\qquad I_z = I_x + I_y',
    variables: '$d$: perpendicular distance between parallel axes; $I_z = I_x + I_y$ holds for planar lamina only.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },
  {
    id: 'cf-phy-rot-2',
    chapterId: 'phy-rotational-motion',
    subject: 'physics',
    classLevel: '11',
    title: 'Rolling Acceleration & Angular Momentum',
    latex: 'a_{\\text{cm}} = \\frac{g\\sin\\theta}{1 + k^2/R^2}, \\qquad \\vec{L} = \\vec{r}\\times\\vec{p}_{\\text{cm}} + I_{\\text{cm}}\\vec{\\omega}',
    variables: '$k$: radius of gyration ($I = Mk^2$); pure rolling condition $v_{\\text{cm}} = \\omega R$.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },

  // 9. Gravitation
  {
    id: 'cf-phy-grav-1',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    classLevel: '11',
    title: 'Gravitational Potential & Variation of g',
    latex: 'V = -\\frac{GM}{r}, \\qquad g(h) = \\frac{gR^2}{(R+h)^2}, \\qquad g(d) = g\\left(1 - \\frac{d}{R}\\right)',
    variables: '$R$: Earth radius; $h$: altitude; $d$: depth below surface.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },
  {
    id: 'cf-phy-grav-2',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    classLevel: '11',
    title: 'Escape & Orbital Velocity',
    latex: 'v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR}, \\qquad v_o = \\sqrt{\\frac{GM}{r}}, \\qquad T^2 = \\frac{4\\pi^2}{GM}a^3',
    variables: '$a$: semi-major axis; $T$: orbital period.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },

  // 10. Mechanical Properties of Solids
  {
    id: 'cf-phy-sol-1',
    chapterId: 'phy-mechanical-solids',
    subject: 'physics',
    classLevel: '11',
    title: 'Young’s Modulus & Elastic Energy Density',
    latex: 'Y = \\frac{FL}{A\\Delta L}, \\qquad u = \\frac{1}{2}(\\text{stress})(\\text{strain}) = \\frac{\\sigma^2}{2Y} = \\frac{1}{2}Y\\varepsilon^2',
    variables: '$F$: tensile force; $A$: area; $\\Delta L$: elongation; $u$: elastic energy per unit volume.',
    examTags: ['JEE Main'],
  },

  // 11. Mechanical Properties of Fluids
  {
    id: 'cf-phy-flu-1',
    chapterId: 'phy-mechanical-fluids',
    subject: 'physics',
    classLevel: '11',
    title: 'Bernoulli’s Equation & Torricelli Efflux',
    latex: 'P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{const}, \\qquad v_{\\text{efflux}} = \\sqrt{2gh}',
    variables: '$P$: static pressure; $\\rho$: incompressible fluid density; $h$: height.',
    conditions: 'Steady, incompressible, non-viscous, irrotational flow along a streamline.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },
  {
    id: 'cf-phy-flu-2',
    chapterId: 'phy-mechanical-fluids',
    subject: 'physics',
    classLevel: '11',
    title: 'Stokes’ Law, Terminal Velocity & Capillary Rise',
    latex: 'v_T = \\frac{2r^2(\\rho - \\sigma)g}{9\\eta}, \\qquad h = \\frac{2T\\cos\\theta}{\\rho g r}',
    variables: '$\\eta$: viscosity; $T$: surface tension; $\\theta$: angle of contact; $r$: radius.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },

  // 12. Thermal Properties of Matter
  {
    id: 'cf-phy-thm-1',
    chapterId: 'phy-thermal-properties',
    subject: 'physics',
    classLevel: '11',
    title: 'Thermal Conduction & Stefan–Boltzmann Law',
    latex: '\\frac{dQ}{dt} = -kA\\frac{dT}{dx}, \\qquad P_{\\text{rad}} = e\\sigma A T^4, \\qquad \\lambda_m T = b',
    variables: '$k$: thermal conductivity; $\\sigma = 5.67\\times 10^{-8}\\,\\text{W m}^{-2}\\text{K}^{-4}$; $b = 2.898\\times 10^{-3}\\,\\text{m}\\cdot\\text{K}$.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },

  // 13. Thermodynamics
  {
    id: 'cf-phy-th-1',
    chapterId: 'phy-thermodynamics',
    subject: 'physics',
    classLevel: '11',
    title: 'First Law, Mayer Relation & Adiabatic Work',
    latex: 'dQ = dU + P\\,dV, \\qquad C_P - C_V = R, \\qquad W_{\\text{adia}} = \\frac{nR(T_i - T_f)}{\\gamma - 1}',
    variables: '$\\gamma = C_P/C_V$; $dU = nC_V dT$ for any ideal gas process.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },
  {
    id: 'cf-phy-th-2',
    chapterId: 'phy-thermodynamics',
    subject: 'physics',
    classLevel: '11',
    title: 'Carnot Engine & Refrigerator COP',
    latex: '\\eta = 1 - \\frac{T_C}{T_H} = \\frac{W}{Q_H}, \\qquad \\text{COP} = \\frac{Q_C}{W} = \\frac{T_C}{T_H - T_C}',
    variables: '$T_H, T_C$ strictly in Kelvin.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },

  // 14. Kinetic Theory of Gases
  {
    id: 'cf-phy-ktg-1',
    chapterId: 'phy-ktg',
    subject: 'physics',
    classLevel: '11',
    title: 'Ideal Gas Pressure, RMS Speed & Equipartition',
    latex: 'P = \\frac{1}{3}\\rho v_{\\text{rms}}^2, \\qquad v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}, \\qquad U = \\frac{f}{2}nRT',
    variables: '$f$: degrees of freedom (3 monoatomic, 5 diatomic rigid, 6 nonlinear polyatomic).',
    examTags: ['JEE Main', 'JEE Advanced'],
  },

  // 15. Oscillations
  {
    id: 'cf-phy-shm-1',
    chapterId: 'phy-oscillations',
    subject: 'physics',
    classLevel: '11',
    title: 'SHM Kinematics & Time Periods',
    latex: 'x = A\\sin(\\omega t + \\phi), \\quad v = \\omega\\sqrt{A^2 - x^2}, \\quad T_{\\text{spring}} = 2\\pi\\sqrt{\\frac{m}{k}}, \\quad T_{\\text{pend}} = 2\\pi\\sqrt{\\frac{L}{g}}',
    variables: '$A$: amplitude; $\\omega$: angular frequency; $k$: spring constant.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },

  // 16. Waves
  {
    id: 'cf-phy-wav-1',
    chapterId: 'phy-waves',
    subject: 'physics',
    classLevel: '11',
    title: 'Wave Speed, Organ Pipes & Doppler Effect',
    latex: 'v = \\sqrt{\\frac{T}{\\mu}}, \\quad f_{\\text{closed}} = \\frac{(2n-1)v}{4L}, \\quad f_{\\text{open}} = \\frac{nv}{2L}, \\quad f^{\\prime} = f\\left(\\frac{v \\pm v_o}{v \\mp v_s}\\right)',
    variables: '$T$: string tension; $\\mu$: linear mass density; $v$: speed of sound.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },

  // 17. Electric Charges & Fields
  {
    id: 'cf-phy-elec-1',
    chapterId: 'phy-electrostatics-fields',
    subject: 'physics',
    classLevel: '12',
    title: 'Coulomb’s Law, Gauss’s Law & Dipole Field',
    latex: '\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{in}}}{\\varepsilon_0}, \\qquad E_{\\text{axial}} = \\frac{2kp}{r^3}, \\qquad E_{\\text{eq}} = \\frac{kp}{r^3}',
    variables: '$p = qd$: electric dipole moment; $r \\gg d$; $k = \\frac{1}{4\\pi\\varepsilon_0}$.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },

  // 18. Electrostatic Potential & Capacitance
  {
    id: 'cf-phy-cap-1',
    chapterId: 'phy-potential-capacitance',
    subject: 'physics',
    classLevel: '12',
    title: 'Capacitor Energy & Dielectric Slab Insertion',
    latex: 'C = \\frac{\\varepsilon_0 A}{d - t + t/K}, \\qquad U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C}, \\qquad u_E = \\frac{1}{2}\\varepsilon_0 E^2',
    variables: '$t$: slab thickness; $K$: dielectric constant.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },

  // 19. Current Electricity
  {
    id: 'cf-phy-cur-1',
    chapterId: 'phy-current-electricity',
    subject: 'physics',
    classLevel: '12',
    title: 'Drift Velocity, Ohm’s Law & RC Time Constant',
    latex: 'I = n e A v_d, \\qquad R = \\rho\\frac{L}{A}, \\qquad \\tau = R_{\\text{eq}} C, \\qquad q(t) = C\\varepsilon(1 - e^{-t/\\tau})',
    variables: '$n$: free electron density; $v_d$: drift speed; $\\tau$: RC time constant.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },

  // 20. Moving Charges & Magnetism
  {
    id: 'cf-phy-mag-1',
    chapterId: 'phy-moving-charges-magnetism',
    subject: 'physics',
    classLevel: '12',
    title: 'Biot–Savart, Solenoid & Cyclotron Radius',
    latex: 'B_{\\text{ring, axis}} = \\frac{\\mu_0 I R^2}{2(R^2 + x^2)^{3/2}}, \\qquad B_{\\text{sol}} = \\mu_0 n I, \\qquad r = \\frac{mv}{qB}',
    variables: '$n = N/L$: turns per unit length; $q$: charge.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },

  // 21. Magnetism & Matter
  {
    id: 'cf-phy-mm-1',
    chapterId: 'phy-magnetism-matter',
    subject: 'physics',
    classLevel: '12',
    title: 'Magnetic Susceptibility & Curie’s Law',
    latex: 'B = \\mu_0(H + I) = \\mu_0(1 + \\chi)H, \\qquad \\chi_{\\text{para}} = \\frac{C}{T}',
    variables: '$\\chi$: magnetic susceptibility; $H$: magnetizing field; $T$: absolute temperature.',
    examTags: ['JEE Main'],
  },

  // 22. Electromagnetic Induction
  {
    id: 'cf-phy-emi-1',
    chapterId: 'phy-emi',
    subject: 'physics',
    classLevel: '12',
    title: 'Faraday’s Law, Motional EMF & LR Circuit',
    latex: '\\varepsilon = -\\frac{d\\Phi}{dt}, \\qquad \\varepsilon_{\\text{rod}} = B\\ell v, \\qquad U_L = \\frac{1}{2}LI^2, \\qquad \\tau = \\frac{L}{R}',
    variables: '$\\Phi$: magnetic flux; $L$: self-inductance.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },

  // 23. Alternating Current
  {
    id: 'cf-phy-ac-1',
    chapterId: 'phy-alternating-current',
    subject: 'physics',
    classLevel: '12',
    title: 'Series LCR Impedance, Resonance & Power Factor',
    latex: 'Z = \\sqrt{R^2 + (X_L - X_C)^2}, \\qquad f_0 = \\frac{1}{2\\pi\\sqrt{LC}}, \\qquad P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi',
    variables: '$X_L = \\omega L$, $X_C = 1/(\\omega C)$, $\\cos\\phi = R/Z$ (power factor).',
    examTags: ['JEE Main', 'JEE Advanced'],
  },

  // 24. Electromagnetic Waves
  {
    id: 'cf-phy-emw-1',
    chapterId: 'phy-em-waves',
    subject: 'physics',
    classLevel: '12',
    title: 'EM Wave Speed, Field Ratio & Radiation Pressure',
    latex: 'c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = \\frac{E_0}{B_0}, \\qquad P_{\\text{abs}} = \\frac{I}{c}, \\qquad P_{\\text{refl}} = \\frac{2I}{c}',
    variables: '$I = \\frac{1}{2}\\varepsilon_0 E_0^2 c$: intensity; $\\vec{E}\\times\\vec{B}$ gives propagation direction.',
    examTags: ['JEE Main'],
  },

  // 25. Ray Optics
  {
    id: 'cf-phy-ray-1',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    classLevel: '12',
    title: 'Mirror, Lensmaker & Prism Minimum Deviation',
    latex: '\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right), \\qquad \\mu = \\frac{\\sin\\left(\\frac{A+\\delta_m}{2}\\right)}{\\sin(A/2)}',
    variables: 'Use Cartesian sign convention from pole/optical centre.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },

  // 26. Wave Optics
  {
    id: 'cf-phy-wo-1',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    classLevel: '12',
    title: 'YDSE Fringe Width & Brewster’s Law',
    latex: '\\beta = \\frac{\\lambda D}{d}, \\qquad I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi, \\qquad \\tan\\theta_B = \\mu',
    variables: '$d$: slit separation; $D$: screen distance; $\\theta_B$: polarizing angle.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },

  // 27. Dual Nature
  {
    id: 'cf-phy-dn-1',
    chapterId: 'phy-dual-nature',
    subject: 'physics',
    classLevel: '12',
    title: 'Einstein Photoelectric Equation & de Broglie',
    latex: 'K_{\\max} = eV_0 = h\\nu - \\phi_0, \\qquad \\lambda = \\frac{h}{p} = \\frac{h}{\\sqrt{2mK}}',
    variables: '$V_0$: stopping potential; $\\phi_0$: work function.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },

  // 28. Atoms
  {
    id: 'cf-phy-atm-1',
    chapterId: 'phy-atoms',
    subject: 'physics',
    classLevel: '12',
    title: 'Bohr Orbit Radius, Energy & Rydberg Formula',
    latex: 'r_n = 0.529\\frac{n^2}{Z}\\,\\text{\\AA}, \\qquad E_n = -13.6\\frac{Z^2}{n^2}\\,\\text{eV}, \\qquad \\frac{1}{\\lambda} = R_H Z^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)',
    variables: '$R_H \\approx 1.097\\times 10^7\\,\\text{m}^{-1}$; valid for hydrogen-like single-electron species.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },

  // 29. Nuclei
  {
    id: 'cf-phy-nuc-1',
    chapterId: 'phy-nuclei',
    subject: 'physics',
    classLevel: '12',
    title: 'Nuclear Radius & Radioactive Decay Law',
    latex: 'R = R_0 A^{1/3}, \\qquad N = N_0 e^{-\\lambda t}, \\qquad t_{1/2} = \\frac{\\ln 2}{\\lambda}, \\qquad Q = (\\Delta m)c^2',
    variables: '$R_0 \\approx 1.2\\,\\text{fm}$; $1\\,\\text{u} \\approx 931.5\\,\\text{MeV}/c^2$.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },

  // 30. Semiconductor Electronics
  {
    id: 'cf-phy-semi-1',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    classLevel: '12',
    title: 'Mass Action Law & Logic Gate Identities',
    latex: 'n_e n_h = n_i^2, \\qquad \\overline{A + B} = \\bar{A}\\cdot\\bar{B}, \\qquad \\overline{A\\cdot B} = \\bar{A} + \\bar{B}',
    variables: '$n_i$: intrinsic carrier concentration; De Morgan theorems for NAND/NOR synthesis.',
    examTags: ['JEE Main'],
  },

  // 31. Experimental Skills
  {
    id: 'cf-phy-exp-1',
    chapterId: 'phy-experimental-skills',
    subject: 'physics',
    classLevel: '12',
    title: 'Meter Bridge & Resonance Column End Correction',
    latex: '\\frac{R_1}{R_2} = \\frac{\\ell}{100 - \\ell}, \\qquad \\lambda = 2(l_2 - l_1), \\qquad e = \\frac{l_2 - 3l_1}{2}',
    variables: '$\\ell$: null point in cm; $l_1, l_2$: first and second resonance lengths.',
    examTags: ['JEE Main', 'JEE Advanced'],
  },
];
