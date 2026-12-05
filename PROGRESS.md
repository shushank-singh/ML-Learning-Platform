# IIT-JEE Physics Chapterwise Notes — Project Plan & Progress

## Project Plan
- **Destination**: `public/iit/physics-notes/` (served at `/iit/physics-notes/` and integrated into `/iit/notes`)
- **Shared Foundation**:
  - `public/iit/physics-notes/assets/style.css` — Design system, color-coded boxes (Definition/Formula/Tip/Warning/Example), dark/light mode, responsive layout, A4 print CSS
  - `public/iit/physics-notes/assets/script.js` — Sticky sidebar TOC with scrollspy, localStorage progress tracking, collapsible solutions/hints, theme toggle, KaTeX auto-render, interactive Canvas animation helpers
  - `public/iit/physics-notes/index.html` — Master index with Class 11 & Class 12 sections, live search, chapter progress badges, overall mastery bar
- **Per-Chapter Architecture** (`chapters/01-units-and-measurements.html` ... `chapters/30-experimental-physics.html`):
  1. 🎯 Chapter Overview (Weightage, Difficulty, Prerequisites, Roadmap)
  2. 🧠 Concept Map (Inline SVG Flowchart)
  3. 📖 Topic-wise Theory (6–10 subtopics with analogies, Definition/Formula boxes, full derivations, inline SVG diagrams, Tricks, Common Mistakes, Special Cases, + 5–8 interactive Canvas/JS simulations)
  4. ✍️ Solved Examples (4+ per subtopic: Easy → JEE Main → JEE Advanced, collapsible solutions)
  5. 🔥 JEE Special (PYQ patterns, examiner traps, 10 must-remember results)
  6. 📝 Practice Questions (25+ across Single Correct, Multiple Correct, Integer, Numerical with collapsible answers & hints)
  7. ⚡ One-Page Quick Revision Sheet
  8. 🔗 Links to Other Chapters & Advanced Extensions

---

## Chapter Checklist

### Class 11
- [x] 01. Units & Measurements, Dimensions, Errors (`chapters/01-units-and-measurements.html`) — Completed: 6 subtopics, 5 interactive simulations (Pendulum, Error Propagation, Vernier, Screw Gauge, Error Interval), 20 solved examples, 25 practice Qs, revision sheet.
- [x] 02. Vectors & Basic Maths for Physics (`chapters/02-vectors-and-basic-maths.html`) — Completed: 6 subtopics, 5 interactive simulations (Vector Addition, Dot Projection, Tangent Slope, Riemann Integration, Small Angle), 8+ solved examples, 25 practice Qs, revision sheet.
- [x] 03. Kinematics (1D & 2D, Projectile, Relative Motion) (`chapters/03-kinematics.html`) — Completed: 6 subtopics, 5 interactive simulations (1D Motion, Projectile, River-Boat, Circular Motion, Relative Projectile), 6 solved examples, 25 practice Qs, revision sheet.
- [x] 04. Laws of Motion & Friction (`chapters/04-laws-of-motion.html`) — Completed: 5 subtopics, 5 interactive simulations (Atwood, Lift Scale, Incline Friction, Two-Block, Banked Road), solved examples, 25 practice Qs, revision sheet.
- [x] 05. Work, Energy & Power (`chapters/05-work-energy-power.html`) — Completed: 5 subtopics, 5 interactive simulations (Roller Coaster KE/PE, U(x) Curve, Spring Compression, Vertical Circle, Constant Power), solved examples, 25 practice Qs, revision sheet.
- [x] 06. Centre of Mass, Momentum & Collisions (`chapters/06-centre-of-mass-collisions.html`) — Completed: 4 subtopics, 5 interactive simulations (2-Body COM, Man-Boat, 1D Collision, Bouncing Ball, Rocket), solved examples, 25 practice Qs, revision sheet.
- [x] 07. Rotational Motion (`chapters/07-rotational-motion.html`) — Completed: 4 subtopics, 5 interactive simulations (Torque Seesaw, Ice Skater L Conservation, Rolling Race, Pure Rolling Wheel, Toppling vs Sliding), solved examples, 25 practice Qs, revision sheet.
- [x] 08. Gravitation (`chapters/08-gravitation.html`) — Completed: 4 subtopics, 5 interactive simulations (g(r) Profile, Shell vs Solid V(r), Satellite Orbit, Kepler Ellipse, Gravity Tunnel), solved examples, 25 practice Qs, revision sheet.
- [x] 09. Properties of Solids (Elasticity) (`chapters/09-properties-of-solids.html`) — Completed: 3 subtopics, 5 interactive simulations (Wire Stretch, Energy Density, Thermal Stress, Deep Sea Bulk Compression, Shear), solved examples, 25 practice Qs, revision sheet.
- [x] 10. Fluid Mechanics (Statics, Dynamics, Viscosity, Surface Tension) (`chapters/10-fluid-mechanics.html`) — Completed: 4 subtopics, 5 interactive simulations (Buoyancy, Venturi Tube, Torricelli Efflux, Terminal Velocity, Capillary Rise), solved examples, 25 practice Qs, revision sheet.
- [x] 11. Thermal Properties & Calorimetry (`chapters/11-thermal-properties.html`) — Completed: 4 subtopics, 5 interactive simulations (Bimetallic Strip, Heating Curve, Conduction Junction, Wien's Law, Newton's Cooling), solved examples, 25 practice Qs, revision sheet.
- [x] 12. Kinetic Theory of Gases (`chapters/12-kinetic-theory-of-gases.html`) — Completed: 4 subtopics, 5 interactive simulations (Gas Box, Maxwell Speed Curve, Gas Mixture Gamma, Mean Free Path, Equipartition), solved examples, 25 practice Qs, revision sheet.
- [x] 13. Thermodynamics (`chapters/13-thermodynamics.html`) — Completed: 3 subtopics, 5 interactive simulations (Isothermal vs Adiabatic, PV Cycle, Polytropic C, Carnot Efficiency, Free Expansion), solved examples, 25 practice Qs, revision sheet.
- [x] 14. Simple Harmonic Motion (`chapters/14-simple-harmonic-motion.html`) — Completed: 4 subtopics, 5 interactive simulations (Phasor Projection, KE/PE Parabolas, Spring-Block, Physical Pendulum, Lissajous), solved examples, 25 practice Qs, revision sheet.
- [x] 15. Waves & Sound (String Waves, Sound Waves, Doppler, Beats) (`chapters/15-waves-and-sound.html`) — Completed: 4 subtopics, 5 interactive simulations (Travelling Wave, Standing Wave Harmonics, Beats, Doppler Wavefronts, Resonance Tube), solved examples, 25 practice Qs, revision sheet.

### Class 12
- [x] 16. Electrostatics (Charges, Field, Potential, Gauss Law) (`chapters/16-electrostatics.html`) — Completed: 4 subtopics, 5 interactive simulations (Null Point, Gauss Disc Flux, Dipole Torque/PE, Concentric Shells, Charged Pendulum), solved examples, 25 practice Qs, revision sheet.
- [x] 17. Capacitors & Dielectrics (`chapters/17-capacitors-and-dielectrics.html`) — Completed: 3 subtopics, 5 interactive simulations (Dielectric Slab, Charge Sharing, RC Charging, Series/Parallel, 50% Heat Split), solved examples, 25 practice Qs, revision sheet.
- [x] 18. Current Electricity (`chapters/18-current-electricity.html`) — Completed: 3 subtopics, 5 interactive simulations (Wire Stretching, Max Power Transfer, Meter Bridge, Ammeter Shunt, Bulb Brightness), solved examples, 25 practice Qs, revision sheet.
- [x] 19. Moving Charges & Magnetism (`chapters/19-moving-charges-magnetism.html`) — Completed: 4 subtopics, 5 interactive simulations (Wire B-field, Cyclotron Circle, Velocity Selector, Parallel Wires, Helical Path), solved examples, 25 practice Qs, revision sheet.
- [x] 20. Magnetism & Matter (`chapters/20-magnetism-and-matter.html`) — Completed: 3 subtopics, 5 interactive simulations (Earth Dip Needle, Curie Law, Hysteresis, Bar Magnet Oscillation, Bent Magnet), solved examples, 25 practice Qs, revision sheet.
- [x] 21. Electromagnetic Induction (`chapters/21-electromagnetic-induction.html`) — Completed: 4 subtopics, 5 interactive simulations (Sliding Rails, Rotating Rod, Induced E(r), LR Growth, Lenz Ring), solved examples, 25 practice Qs, revision sheet.
- [x] 22. Alternating Current (`chapters/22-alternating-current.html`) — Completed: 3 subtopics, 5 interactive simulations (Phasor, Resonance Curve, Power Factor, LC Tank, Transformer), solved examples, 25 practice Qs, revision sheet.
- [x] 23. Electromagnetic Waves (`chapters/23-electromagnetic-waves.html`) — Completed: 2 subtopics, 5 interactive simulations (3D EM Wave, Spectrum Explorer, Radiation Pressure, Displacement Current, Medium Speed), solved examples, 25 practice Qs, revision sheet.
- [x] 24. Ray Optics & Optical Instruments (`chapters/24-ray-optics.html`) — Completed: 4 subtopics, 5 interactive simulations (Concave Mirror, Snell & TIR, Prism Deviation, Convex Lens, Telescope), solved examples, 25 practice Qs, revision sheet.
- [x] 25. Wave Optics (`chapters/25-wave-optics.html`) — Completed: 3 subtopics, 5 interactive simulations (YDSE Fringes, Single-Slit Diffraction, Malus Law, 3-Polarizer Paradox, Slab Shift), solved examples, 25 practice Qs, revision sheet.
- [x] 26. Dual Nature of Matter & Radiation (`chapters/26-dual-nature.html`) — Completed: 2 subtopics, 5 interactive simulations (Photoelectric Lab, Vs vs Freq, de Broglie Electron, I-V Curve, Photon Force), solved examples, 25 practice Qs, revision sheet.
- [x] 27. Atoms & Nuclei (`chapters/27-atoms-and-nuclei.html`) — Completed: 3 subtopics, 5 interactive simulations (Bohr Transitions, X-Ray Spectrum, Radioactive Decay, Nuclear Radius, BE Curve), solved examples, 25 practice Qs, revision sheet.
- [x] 28. Semiconductors & Electronic Devices (`chapters/28-semiconductors.html`) — Completed: 3 subtopics, 5 interactive simulations (Diode Bias, Rectifier Waveform, Zener Regulator, Logic Gate Tester, Band Gap), solved examples, 25 practice Qs, revision sheet.
- [x] 29. Communication Systems (`chapters/29-communication-systems.html`) — Completed: 2 subtopics, 5 interactive simulations (LOS Tower, AM Wave, AM Power Split, Antenna Size, Frequency Spectrum), solved examples, 25 practice Qs, revision sheet.
- [ ] 30. Experimental Physics & Error Analysis (`chapters/30-experimental-physics.html`)
