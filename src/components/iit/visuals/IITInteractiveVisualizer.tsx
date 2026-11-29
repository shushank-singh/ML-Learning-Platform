'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Play, Pause, RotateCcw, StepForward, Sliders } from 'lucide-react';
import { MathInline } from '@/components/math/Math';
import { IITSubjectId } from '@/types/iit';

export type IITAnimationKind =
  | 'projectile'
  | 'shm'
  | 'lens'
  | 'reaction-energy'
  | 'calculus-tangent'
  | 'conic-eccentricity';

export function pickAnimationForChapter(chapterId: string, subject: IITSubjectId): IITAnimationKind {
  const id = chapterId.toLowerCase();
  if (subject === 'physics') {
    if (id.includes('optics')) return 'lens';
    if (id.includes('oscillation') || id.includes('wave') || id.includes('alternating')) return 'shm';
    return 'projectile';
  }
  if (subject === 'chemistry') {
    return 'reaction-energy';
  }
  if (id.includes('parabola') || id.includes('ellipse') || id.includes('hyperbola') || id.includes('circle') || id.includes('conic')) {
    return 'conic-eccentricity';
  }
  return 'calculus-tangent';
}

interface IITInteractiveVisualizerProps {
  kind: IITAnimationKind;
}

export const IITInteractiveVisualizer: React.FC<IITInteractiveVisualizerProps> = ({ kind }) => {
  const [playing, setPlaying] = useState(false);
  const [phase, setPhase] = useState(0); // 0..1 normalized
  const [reducedMotion, setReducedMotion] = useState(false);

  // Interactive parameters
  const [paramA, setParamA] = useState(
    kind === 'projectile' ? 28 : kind === 'shm' ? 50 : kind === 'lens' ? 60 : kind === 'reaction-energy' ? 65 : kind === 'conic-eccentricity' ? 1.0 : 1.5
  );
  const [paramB, setParamB] = useState(
    kind === 'projectile' ? 45 : kind === 'shm' ? 2.0 : kind === 'lens' ? 120 : kind === 'reaction-energy' ? 1 : kind === 'conic-eccentricity' ? 0 : 8
  );

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      setReducedMotion(mq.matches);
    }
  }, []);

  useEffect(() => {
    if (!playing || reducedMotion) return;
    const id = window.setInterval(() => {
      setPhase((p) => (p + 0.02 > 1 ? 0 : Number((p + 0.02).toFixed(3))));
    }, 45);
    return () => window.clearInterval(id);
  }, [playing, reducedMotion]);

  const readout = useMemo(() => {
    if (kind === 'projectile') {
      const v0 = paramA;
      const deg = paramB;
      const rad = (deg * Math.PI) / 180;
      const g = 9.8;
      const tof = (2 * v0 * Math.sin(rad)) / g;
      const hMax = (v0 * v0 * Math.sin(rad) * Math.sin(rad)) / (2 * g);
      const range = (v0 * v0 * Math.sin(2 * rad)) / g;
      return {
        title: 'Projectile Trajectory & Kinematics Lab',
        formula: 'R = \\frac{u^2 \\sin 2\\theta}{g}, \\quad H = \\frac{u^2 \\sin^2\\theta}{2g}',
        stats: `T = ${tof.toFixed(2)}s · H = ${hMax.toFixed(1)}m · R = ${range.toFixed(1)}m`,
        description: 'Adjust launch speed u and angle θ. Notice how complementary angles (e.g. 30° & 60°) yield identical range.',
      };
    }
    if (kind === 'shm') {
      const amp = paramA;
      const omega = paramB;
      const angle = phase * Math.PI * 2 * omega;
      const x = amp * Math.cos(angle);
      const v = -amp * omega * Math.sin(angle);
      return {
        title: 'Simple Harmonic Motion & Phasor Oscillator',
        formula: 'x(t) = A\\cos(\\omega t), \\quad a(t) = -\\omega^2 x',
        stats: `x = ${x.toFixed(1)} · v = ${v.toFixed(1)} · φ = ${Math.round(phase * 360)}°`,
        description: 'Observe how projection of uniform circular motion on the horizontal axis produces SHM with maximum speed at equilibrium.',
      };
    }
    if (kind === 'lens') {
      const f = paramA;
      const u = -paramB;
      const v = Math.abs(u + f) < 1 ? 9999 : (u * f) / (u + f);
      const m = v / u;
      return {
        title: 'Thin Convex Lens Ray Optics Simulator',
        formula: '\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}, \\quad m = \\frac{v}{u}',
        stats: `f = +${f} · u = ${u} · v = ${v.toFixed(1)} · m = ${m.toFixed(2)}×`,
        description: 'Move the object distance |u| relative to f and 2f to watch the real/virtual image invert and scale.',
      };
    }
    if (kind === 'reaction-energy') {
      const ea = paramA;
      const catalyzed = paramB > 0;
      const effectiveEa = catalyzed ? Math.round(ea * 0.62) : ea;
      return {
        title: 'Activation Energy & Catalyst Reaction Profile',
        formula: 'k = A e^{-E_a / RT}',
        stats: `Uncatalyzed E_a = ${ea} kJ/mol · Active E_a = ${effectiveEa} kJ/mol`,
        description: 'Toggle catalyst ON/OFF and vary E_a. A catalyst lowers the transition-state barrier without changing ΔH.',
      };
    }
    if (kind === 'conic-eccentricity') {
      const e = Number(paramA);
      const conicType =
        e === 0 ? 'Circle (e = 0)' : e < 1 ? 'Ellipse (0 < e < 1)' : Math.abs(e - 1) < 0.05 ? 'Parabola (e = 1)' : 'Hyperbola (e > 1)';
      return {
        title: 'Conic Section Eccentricity Explorer',
        formula: '\\frac{SP}{PM} = e',
        stats: `e = ${e.toFixed(2)} → ${conicType}`,
        description: 'Sweep eccentricity e from 0 to 1.8 to smoothly morph a Circle → Ellipse → Parabola → Hyperbola.',
      };
    }
    const x0 = paramA;
    const nRect = Math.round(paramB);
    const slope = 2 * x0;
    return {
      title: 'Calculus: Tangent Slope & Riemann Area Explorer',
      formula: "f'(x_0) = 2x_0, \\quad \\int_0^2 x^2\\,dx = \\frac{8}{3} \\approx 2.67",
      stats: `x₀ = ${x0.toFixed(2)} · f'(x₀) = ${slope.toFixed(2)} · Rectangles n = ${nRect}`,
      description: 'Slide x₀ to inspect the instantaneous tangent line and increase n to see Riemann rectangles converge to the exact definite integral.',
    };
  }, [kind, paramA, paramB, phase]);

  return (
    <div className="rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-gradient-to-br from-white to-indigo-50/40 dark:from-slate-950 dark:to-indigo-950/20 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
            <Sliders className="w-3 h-3" /> Interactive Concept Lab
          </span>
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">{readout.title}</h3>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={reducedMotion}
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-xs font-bold"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>
          <button
            type="button"
            onClick={() => setPhase((p) => (p + 0.1 > 1 ? 0 : Number((p + 0.1).toFixed(2))))}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold"
            title="Step forward"
          >
            <StepForward className="w-3.5 h-3.5" />
            <span>Step</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setPhase(0);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold"
            title="Reset animation"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive SVG Canvas */}
      <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 flex justify-center">
        {renderInteractiveSvg(kind, paramA, paramB, phase)}
      </div>

      {/* Live Equation & Readout */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-100/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs">
        <span className="text-slate-800 dark:text-slate-200">
          <MathInline math={readout.formula} />
        </span>
        <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300">
          {readout.stats}
        </span>
      </div>

      {/* Variable Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        {kind === 'projectile' && (
          <>
            <label className="space-y-1 block">
              <span className="font-semibold text-slate-700 dark:text-slate-300">Initial Speed u: {paramA} m/s</span>
              <input type="range" min={10} max={40} step={1} value={paramA} onChange={(e) => setParamA(Number(e.target.value))} className="w-full accent-amber-600" />
            </label>
            <label className="space-y-1 block">
              <span className="font-semibold text-slate-700 dark:text-slate-300">Launch Angle θ: {paramB}°</span>
              <input type="range" min={15} max={75} step={5} value={paramB} onChange={(e) => setParamB(Number(e.target.value))} className="w-full accent-indigo-600" />
            </label>
          </>
        )}
        {kind === 'shm' && (
          <>
            <label className="space-y-1 block">
              <span className="font-semibold text-slate-700 dark:text-slate-300">Amplitude A: {paramA}</span>
              <input type="range" min={20} max={75} step={5} value={paramA} onChange={(e) => setParamA(Number(e.target.value))} className="w-full accent-amber-600" />
            </label>
            <label className="space-y-1 block">
              <span className="font-semibold text-slate-700 dark:text-slate-300">Angular Freq ω: {paramB} rad/s</span>
              <input type="range" min={1} max={4} step={0.5} value={paramB} onChange={(e) => setParamB(Number(e.target.value))} className="w-full accent-indigo-600" />
            </label>
          </>
        )}
        {kind === 'lens' && (
          <>
            <label className="space-y-1 block">
              <span className="font-semibold text-slate-700 dark:text-slate-300">Focal Length f: {paramA}</span>
              <input type="range" min={35} max={85} step={5} value={paramA} onChange={(e) => setParamA(Number(e.target.value))} className="w-full accent-amber-600" />
            </label>
            <label className="space-y-1 block">
              <span className="font-semibold text-slate-700 dark:text-slate-300">Object Distance |u|: {paramB}</span>
              <input type="range" min={45} max={165} step={5} value={paramB} onChange={(e) => setParamB(Number(e.target.value))} className="w-full accent-indigo-600" />
            </label>
          </>
        )}
        {kind === 'reaction-energy' && (
          <>
            <label className="space-y-1 block">
              <span className="font-semibold text-slate-700 dark:text-slate-300">Activation Energy E_a: {paramA} kJ/mol</span>
              <input type="range" min={30} max={100} step={5} value={paramA} onChange={(e) => setParamA(Number(e.target.value))} className="w-full accent-rose-600" />
            </label>
            <label className="flex items-center gap-2 pt-4 cursor-pointer font-semibold text-slate-700 dark:text-slate-300">
              <input type="checkbox" checked={paramB > 0} onChange={(e) => setParamB(e.target.checked ? 1 : 0)} className="rounded accent-emerald-600" />
              <span>Enable Catalyst Pathway</span>
            </label>
          </>
        )}
        {kind === 'conic-eccentricity' && (
          <label className="space-y-1 block sm:col-span-2">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Eccentricity e: {Number(paramA).toFixed(2)}</span>
            <input type="range" min={0} max={1.6} step={0.05} value={paramA} onChange={(e) => setParamA(Number(e.target.value))} className="w-full accent-indigo-600" />
          </label>
        )}
        {kind === 'calculus-tangent' && (
          <>
            <label className="space-y-1 block">
              <span className="font-semibold text-slate-700 dark:text-slate-300">Tangent Point x₀: {Number(paramA).toFixed(2)}</span>
              <input type="range" min={0.2} max={1.9} step={0.1} value={paramA} onChange={(e) => setParamA(Number(e.target.value))} className="w-full accent-amber-600" />
            </label>
            <label className="space-y-1 block">
              <span className="font-semibold text-slate-700 dark:text-slate-300">Riemann Rectangles n: {Math.round(paramB)}</span>
              <input type="range" min={2} max={24} step={2} value={paramB} onChange={(e) => setParamB(Number(e.target.value))} className="w-full accent-indigo-600" />
            </label>
          </>
        )}
      </div>

      <p className="text-[11px] text-slate-600 dark:text-slate-400">
        {readout.description}
        {reducedMotion && ' (Reduced-motion preference detected — use Step or sliders to inspect states.)'}
      </p>
    </div>
  );
};

function renderInteractiveSvg(kind: IITAnimationKind, paramA: number, paramB: number, phase: number) {
  if (kind === 'projectile') {
    const rad = (paramB * Math.PI) / 180;
    const scale = 2.1;
    const v0 = paramA;
    const g = 9.8;
    const tof = (2 * v0 * Math.sin(rad)) / g;
    const pts: string[] = [];
    for (let i = 0; i <= 24; i++) {
      const t = (i / 24) * tof;
      const x = 30 + v0 * Math.cos(rad) * t * scale;
      const y = 160 - (v0 * Math.sin(rad) * t - 0.5 * g * t * t) * scale;
      pts.push(`${x.toFixed(1)},${Math.max(12, y).toFixed(1)}`);
    }
    const curT = phase * tof;
    const cx = 30 + v0 * Math.cos(rad) * curT * scale;
    const cy = Math.max(12, 160 - (v0 * Math.sin(rad) * curT - 0.5 * g * curT * curT) * scale);
    return (
      <svg viewBox="0 0 420 180" className="w-full max-w-md h-auto">
        <line x1="20" y1="160" x2="400" y2="160" stroke="#64748b" strokeWidth="2" />
        <polyline points={pts.join(' ')} fill="none" stroke="#d97706" strokeWidth="2.5" />
        <circle cx={Math.min(395, cx)} cy={cy} r="6" fill="#4f46e5" />
      </svg>
    );
  }

  if (kind === 'shm') {
    const amp = paramA;
    const ang = phase * Math.PI * 2 * paramB;
    const x = amp * Math.cos(ang);
    return (
      <svg viewBox="0 0 420 150" className="w-full max-w-md h-auto">
        <line x1="40" y1="75" x2="380" y2="75" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 3" />
        <line x1="210" y1="25" x2="210" y2="125" stroke="#cbd5e1" strokeWidth="1.5" />
        <rect x={210 + x - 14} y="59" width="28" height="32" rx="5" fill="#4f46e5" />
        <circle cx={90 + 35 * Math.cos(ang)} cy={75 - 35 * Math.sin(ang)} r="4" fill="#d97706" />
        <circle cx="90" cy="75" r="35" fill="none" stroke="#d97706" strokeWidth="1.5" strokeDasharray="3 3" />
      </svg>
    );
  }

  if (kind === 'lens') {
    const f = paramA;
    const u = -paramB;
    const v = Math.abs(u + f) < 1 ? 300 : (u * f) / (u + f);
    const ux = Math.max(25, 210 + u);
    const vx = Math.min(395, Math.max(25, 210 + v));
    const m = v / u;
    const imgH = Math.max(-65, Math.min(65, 36 * m));
    return (
      <svg viewBox="0 0 420 170" className="w-full max-w-md h-auto">
        <line x1="15" y1="85" x2="405" y2="85" stroke="#64748b" strokeWidth="1.5" />
        <ellipse cx="210" cy="85" rx="7" ry="60" fill="#38bdf8" fillOpacity="0.25" stroke="#0284c7" strokeWidth="2" />
        <line x1={ux} y1="85" x2={ux} y2="49" stroke="#d97706" strokeWidth="3" />
        <line x1={ux} y1="49" x2="210" y2="49" stroke="#e11d48" strokeWidth="1.5" />
        <line x1="210" y1="49" x2={vx} y2={85 - imgH} stroke="#e11d48" strokeWidth="1.5" />
        <line x1={ux} y1="49" x2={vx} y2={85 - imgH} stroke="#4f46e5" strokeWidth="1.5" />
        <line x1={vx} y1="85" x2={vx} y2={85 - imgH} stroke="#10b981" strokeWidth="3" />
      </svg>
    );
  }

  if (kind === 'reaction-energy') {
    const peakY = Math.max(22, 130 - paramA * 1.05);
    const catY = Math.min(115, peakY + 38);
    const px = 60 + phase * 290;
    const py = phase < 0.45 ? 115 - (phase / 0.45) * (115 - (paramB > 0 ? catY : peakY)) : (paramB > 0 ? catY : peakY) + ((phase - 0.45) / 0.55) * (140 - (paramB > 0 ? catY : peakY));
    return (
      <svg viewBox="0 0 420 170" className="w-full max-w-md h-auto">
        <line x1="40" y1="150" x2="380" y2="150" stroke="#64748b" strokeWidth="2" />
        <path d={`M 60 115 Q 190 ${peakY - 25} 350 140`} fill="none" stroke="#e11d48" strokeWidth="2.5" />
        {paramB > 0 && (
          <path d={`M 60 115 Q 190 ${catY - 10} 350 140`} fill="none" stroke="#10b981" strokeWidth="2.5" strokeDasharray="5 3" />
        )}
        <circle cx={px} cy={Math.max(15, Math.min(148, py))} r="5" fill="#4f46e5" />
      </svg>
    );
  }

  if (kind === 'conic-eccentricity') {
    const e = paramA;
    if (e < 1) {
      const rx = 55;
      const ry = Math.max(18, rx * Math.sqrt(1 - e * e));
      return (
        <svg viewBox="0 0 420 170" className="w-full max-w-md h-auto">
          <line x1="60" y1="85" x2="360" y2="85" stroke="#94a3b8" strokeWidth="1.5" />
          <ellipse cx="210" cy="85" rx={rx} ry={ry} fill="#4f46e5" fillOpacity="0.12" stroke="#4f46e5" strokeWidth="2.5" />
          <circle cx={210 + rx * e} cy="85" r="4" fill="#d97706" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 420 170" className="w-full max-w-md h-auto">
        <line x1="60" y1="85" x2="360" y2="85" stroke="#94a3b8" strokeWidth="1.5" />
        <path d={`M ${290 - e * 20} 20 Q 120 85 ${290 - e * 20} 150`} fill="none" stroke="#4f46e5" strokeWidth="2.5" />
        <circle cx={210 + e * 18} cy="85" r="4" fill="#d97706" />
      </svg>
    );
  }

  // calculus-tangent
  const n = Math.max(2, Math.round(paramB));
  const rects = Array.from({ length: n }, (_, i) => {
    const x1 = (i / n) * 2;
    const h = x1 * x1 * 28;
    const w = 220 / n;
    return <rect key={i} x={80 + i * w} y={150 - h} width={w} height={h} fill="#4f46e5" fillOpacity="0.2" stroke="#4f46e5" strokeWidth="0.8" />;
  });
  const x0 = paramA;
  const px = 80 + (x0 / 2) * 220;
  const py = 150 - x0 * x0 * 28;
  return (
    <svg viewBox="0 0 420 170" className="w-full max-w-md h-auto">
      <line x1="50" y1="150" x2="360" y2="150" stroke="#64748b" strokeWidth="2" />
      <line x1="80" y1="150" x2="80" y2="20" stroke="#64748b" strokeWidth="2" />
      {rects}
      <path d="M 80 150 Q 190 122 300 38" fill="none" stroke="#1e293b" strokeWidth="2.2" />
      <circle cx={px} cy={py} r="4.5" fill="#d97706" />
    </svg>
  );
}
