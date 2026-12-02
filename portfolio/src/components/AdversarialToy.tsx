"use client";

import { useMemo, useState } from "react";

// A deliberately simple illustration of adversarial perturbation.
// Model: linear classifier  f(x, y) = x + y  (class +1 if f > 0).
// For a linear model the worst-case L-infinity perturbation (FGSM) is exact:
// move every coordinate by eps against the true class.

type Pt = { x: number; y: number; label: 1 | -1 };

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gauss(r: () => number) {
  const u = 1 - r();
  const v = r();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

function makePoints(): Pt[] {
  const r = mulberry32(7);
  const pts: Pt[] = [];
  for (const label of [1, -1] as const) {
    let n = 0;
    while (n < 14) {
      const x = label * 1.1 + gauss(r) * 0.7;
      const y = label * 1.1 + gauss(r) * 0.7;
      if (Math.abs(x) > 2.8 || Math.abs(y) > 2.8) continue;
      if (label * (x + y) < 0.5) continue; // keep a clean margin so clean accuracy is 100%
      pts.push({ x, y, label });
      n++;
    }
  }
  return pts;
}

const SIZE = 360;
const RANGE = 3;
const sx = (x: number) => ((Math.max(-RANGE, Math.min(RANGE, x)) + RANGE) / (2 * RANGE)) * SIZE;
const sy = (y: number) => ((RANGE - Math.max(-RANGE, Math.min(RANGE, y))) / (2 * RANGE)) * SIZE;

const attack = (p: Pt, eps: number) => ({ x: p.x - p.label * eps, y: p.y - p.label * eps });
const correct = (p: Pt, eps: number) => {
  const a = attack(p, eps);
  return p.label * (a.x + a.y) > 0;
};

export default function AdversarialToy() {
  const pts = useMemo(makePoints, []);
  const [eps, setEps] = useState(0.4);

  const acc = (e: number) => pts.filter((p) => correct(p, e)).length / pts.length;
  const curve = useMemo(() => {
    const out: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const e = (i / 60) * 1.5;
      out.push(`${(e / 1.5) * 360},${90 - acc(e) * 80}`);
    }
    return out.join(" ");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pts]);

  const accuracy = Math.round(acc(eps) * 100);

  return (
    <div className="toy">
      <div>
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label={`Scatter plot of two classes of points and a linear decision boundary. At perturbation size ${eps.toFixed(2)}, accuracy is ${accuracy} percent.`}>
          <polygon className="toy-region-pos" points={`0,0 ${SIZE},0 ${SIZE},${SIZE}`} />
          <polygon className="toy-region-neg" points={`0,0 0,${SIZE} ${SIZE},${SIZE}`} />
          <line className="toy-line" x1="0" y1="0" x2={SIZE} y2={SIZE} />
          {pts.map((p, i) => {
            const a = attack(p, eps);
            const ok = correct(p, eps);
            const cls = p.label === 1 ? "toy-pos" : "toy-neg";
            return (
              <g key={i}>
                {eps > 0 && <line x1={sx(p.x)} y1={sy(p.y)} x2={sx(a.x)} y2={sy(a.y)} stroke="currentColor" strokeOpacity="0.25" />}
                {eps > 0 && <circle cx={sx(p.x)} cy={sy(p.y)} r="3" className={cls} opacity="0.3" />}
                <circle cx={sx(a.x)} cy={sy(a.y)} r={ok ? 5 : 6.5} className={`${cls}${ok ? "" : " toy-bad"}`} />
              </g>
            );
          })}
        </svg>
      </div>
      <div>
        <label htmlFor="eps"><strong>Perturbation size (ε)</strong>: {eps.toFixed(2)}</label>
        <input id="eps" className="slider" type="range" min="0" max="1.5" step="0.05" value={eps} onChange={(e) => setEps(Number(e.target.value))} />
        <div className="stats" aria-live="polite">
          <div><span className="stat">100%</span><small>accuracy on clean data</small></div>
          <div><span className="stat">{accuracy}%</span><small>accuracy under attack</small></div>
        </div>
        <svg viewBox="0 0 360 100" role="img" aria-label="Accuracy as perturbation size grows">
          <line x1="0" y1="90" x2="360" y2="90" stroke="currentColor" strokeOpacity=".2" />
          <polyline className="toy-curve" points={curve} />
          <circle cx={(eps / 1.5) * 360} cy={90 - acc(eps) * 80} r="5" fill="var(--accent)" stroke="var(--text)" />
        </svg>
        <p className="muted" style={{ marginTop: 12 }}>
          Faint dots are the original points; solid dots are after the attack, and a red ring marks a misclassification.
          This is a toy: a linear model, where the worst-case perturbation can be computed exactly.
          Deep networks are non-linear, so attacks like PGD search for the perturbation instead, and that is what my research evaluates.
        </p>
      </div>
    </div>
  );
}
