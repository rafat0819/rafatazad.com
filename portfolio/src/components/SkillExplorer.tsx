"use client";

import Link from "next/link";
import { useState } from "react";

type Group = { name: string; skills: string[] };
type Ref = { label: string; href?: string; tags: string[] };

export default function SkillExplorer({ groups, items }: { groups: Group[]; items: Ref[] }) {
  const [selected, setSelected] = useState<string | null>(null);
  const matches = selected ? items.filter((i) => i.tags.includes(selected)) : [];

  return (
    <div>
      {groups.map((g) => (
        <div className="skill-group" key={g.name}>
          <h3>{g.name}</h3>
          <div>
            {g.skills.map((s) => (
              <button
                key={s}
                className="skill"
                aria-pressed={selected === s}
                onClick={() => setSelected(selected === s ? null : s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      ))}
      <div className="skill-result" aria-live="polite">
        {!selected && <p className="muted">Select a skill to see where I have used it.</p>}
        {selected && matches.length === 0 && (
          <p className="muted">
            <strong>{selected}</strong> isn’t tied to a project or role listed on this site yet.
          </p>
        )}
        {selected && matches.length > 0 && (
          <p>
            <strong>{selected}</strong> appears in:{" "}
            {matches.map((m, i) => (
              <span key={m.label}>
                {i > 0 && ", "}
                {m.href ? <Link href={m.href}>{m.label}</Link> : m.label}
              </span>
            ))}
          </p>
        )}
      </div>
    </div>
  );
}
