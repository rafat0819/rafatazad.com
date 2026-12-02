"use client";

import { useEffect, useRef, useState } from "react";

const THEMES = [
  { id: "caution", label: "Caution", swatch: "#f5c24b" },
  { id: "ocean", label: "Ocean", swatch: "#4cb3ff" },
  { id: "forest", label: "Forest", swatch: "#5fd183" },
  { id: "red", label: "Red", swatch: "#ff4b53" },
  { id: "violet", label: "Violet", swatch: "#a98bff" },
];

type Mode = "system" | "light" | "dark";

function apply(color: string, mode: Mode) {
  const dark = mode === "dark" || (mode === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  const el = document.documentElement;
  el.setAttribute("data-theme", color);
  el.setAttribute("data-mode", dark ? "dark" : "light");
}

export default function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const [color, setColor] = useState("caution");
  const [mode, setMode] = useState<Mode>("system");
  const ref = useRef<HTMLDivElement>(null);

  // Read saved choice (the inline script in layout.tsx has already applied it to the page).
  useEffect(() => {
    try {
      setColor(localStorage.getItem("theme-color") || "caution");
      setMode((localStorage.getItem("theme-mode") as Mode) || "system");
    } catch {
      /* storage unavailable */
    }
  }, []);

  // Follow the OS setting while in "system" mode.
  useEffect(() => {
    if (mode !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => apply(color, mode);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [color, mode]);

  // Close on outside click or Escape.
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function chooseColor(id: string) {
    setColor(id);
    apply(id, mode);
    try { localStorage.setItem("theme-color", id); } catch { /* ignore */ }
  }

  function chooseMode(m: Mode) {
    setMode(m);
    apply(color, m);
    try { localStorage.setItem("theme-mode", m); } catch { /* ignore */ }
  }

  return (
    <div ref={ref}>
      <button className="icon-btn" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Change theme">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" /><path d="M12 3v18" /><path d="M12 3a9 9 0 0 1 0 18" fill="currentColor" />
        </svg>
      </button>
      {open && (
        <div className="theme-panel" role="dialog" aria-label="Theme settings">
          <h3>Colour</h3>
          <div className="swatches">
            {THEMES.map((t) => (
              <button
                key={t.id}
                className="swatch"
                style={{ background: t.swatch }}
                aria-pressed={color === t.id}
                aria-label={t.label}
                title={t.label}
                onClick={() => chooseColor(t.id)}
              />
            ))}
          </div>
          <h3>Mode</h3>
          <div className="seg" role="group" aria-label="Light or dark mode">
            {(["system", "light", "dark"] as Mode[]).map((m) => (
              <button key={m} aria-pressed={mode === m} onClick={() => chooseMode(m)}>
                {m[0].toUpperCase() + m.slice(1)}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
