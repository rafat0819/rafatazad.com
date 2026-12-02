"use client";

import { useEffect, useState } from "react";

type Row = 0 | 1;
type Col = 0 | 1 | 2;
type Result = "goal" | "saved" | "miss";
type Shot = { aim: { row: Row; col: Col }; keeper: { row: Row; col: Col }; result: Result };

const TOTAL = 5;
const COLS = ["left", "centre", "right"];
const ROWS = ["top", "bottom"];

export default function PenaltyGame() {
  const [results, setResults] = useState<Result[]>([]);
  const [last, setLast] = useState<Shot | null>(null);
  const [best, setBest] = useState<number | null>(null);

  useEffect(() => {
    try {
      const b = localStorage.getItem("penalty-best");
      if (b !== null) setBest(Number(b));
    } catch { /* storage unavailable */ }
  }, []);

  const done = results.length >= TOTAL;
  const goals = results.filter((r) => r === "goal").length;

  function shoot(row: Row, col: Col) {
    if (done) return;
    const kc = Math.floor(Math.random() * 3) as Col;
    const kr = (Math.random() < 0.5 ? 0 : 1) as Row;
    let result: Result;
    // Top corners are riskier: they can miss the target.
    if (row === 0 && col !== 1 && Math.random() < 0.2) result = "miss";
    else if (kc === col && (kr === row || Math.random() < 0.35)) result = "saved";
    else result = "goal";

    const next = [...results, result];
    setResults(next);
    setLast({ aim: { row, col }, keeper: { row: kr, col: kc }, result });

    if (next.length === TOTAL) {
      const score = next.filter((r) => r === "goal").length;
      if (best === null || score > best) {
        setBest(score);
        try { localStorage.setItem("penalty-best", String(score)); } catch { /* ignore */ }
      }
    }
  }

  function reset() {
    setResults([]);
    setLast(null);
  }

  const pos = (row: Row, col: Col) => ({ left: `${col * 33.333 + 16.667}%`, top: row === 0 ? "27%" : "73%" });

  return (
    <div>
      <div className="goal" role="group" aria-label="Goal. Choose where to shoot.">
        <div
          className="keeper"
          aria-hidden="true"
          style={last ? pos(last.keeper.row, last.keeper.col) : { left: "50%", top: "62%" }}
        />
        {last && (
          <div
            className={`ball ${last.result}`}
            aria-hidden="true"
            style={last.result === "miss" ? { left: pos(last.aim.row, last.aim.col).left, top: "-6%" } : pos(last.aim.row, last.aim.col)}
          />
        )}
        <div className="zones">
          {([0, 1] as Row[]).flatMap((row) =>
            ([0, 1, 2] as Col[]).map((col) => (
              <button
                key={`${row}${col}`}
                className="zone"
                disabled={done}
                onClick={() => shoot(row, col)}
                aria-label={`Shoot ${ROWS[row]} ${COLS[col]}`}
              />
            ))
          )}
        </div>
      </div>
      <div className="pitch" aria-hidden="true" />

      <div className="dots" aria-label="Shot results">
        {Array.from({ length: TOTAL }).map((_, i) => {
          const r = results[i];
          return (
            <span key={i} className={`dot ${r ?? ""}`} aria-label={r ?? "not taken"}>
              {r === "goal" ? "✓" : r === "saved" ? "✕" : r === "miss" ? "–" : ""}
            </span>
          );
        })}
      </div>

      <p className="status" aria-live="polite">
        {!last && "Pick a spot in the goal. You get five penalties."}
        {last && !done && (last.result === "goal" ? "Goal!" : last.result === "saved" ? "Saved." : "Missed the target.")}
        {done && `Full time: ${goals} out of ${TOTAL}.`}
      </p>
      <p className="muted">
        {best !== null && `Your best on this device: ${best} out of ${TOTAL}. `}
        Top corners can miss the target, so they carry some risk.
      </p>
      {done && <button className="btn primary" onClick={reset}>Play again</button>}
    </div>
  );
}
