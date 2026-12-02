"use client";

import { useState } from "react";
import type { Role } from "@/lib/data";

export default function Timeline({ roles }: { roles: Role[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ol className="timeline">
      {roles.map((r, i) => {
        const isOpen = open === i;
        return (
          <li key={r.org}>
            <button className="tl-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
              <span>
                <strong>{r.title}</strong> · {r.org}{" "}
                {r.current && <span className="chip">Current</span>}
                {r.period && <span className="muted"> · {r.period}</span>}
              </span>
              <span className="tl-chev" aria-hidden="true">{isOpen ? "−" : "+"}</span>
            </button>
            {isOpen && (
              <div className="tl-body">
                <p>{r.summary}</p>
                {r.points && (
                  <ul>
                    {r.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                )}
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
