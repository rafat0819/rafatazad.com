"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

type Item = { title: string; description: string; url: string; type: string };

export default function SearchPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [items, setItems] = useState<Item[]>([]);
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!open) return;
    setQ("");
    setIdx(0);
    inputRef.current?.focus();
    if (items.length === 0) {
      fetch("/search.json")
        .then((r) => r.json())
        .then((d: Item[]) => setItems(d))
        .catch(() => {});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const results = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return items.slice(0, 8);
    return items
      .filter((i) => {
        const hay = `${i.title} ${i.description} ${i.type}`.toLowerCase();
        return terms.every((t) => hay.includes(t));
      })
      .slice(0, 8);
  }, [q, items]);

  useEffect(() => setIdx(0), [q]);

  if (!open) return null;

  function go(item: Item) {
    onClose();
    router.push(item.url);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowDown") { e.preventDefault(); setIdx((i) => Math.min(i + 1, results.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setIdx((i) => Math.max(i - 1, 0)); }
    else if (e.key === "Enter" && results[idx]) go(results[idx]);
  }

  return (
    <div className="palette-backdrop" onClick={onClose}>
      <div className="palette" role="dialog" aria-modal="true" aria-label="Search the site" onClick={(e) => e.stopPropagation()} onKeyDown={onKeyDown}>
        <input
          ref={inputRef}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search pages, projects and posts"
          aria-label="Search"
        />
        {results.length ? (
          <ul role="listbox">
            {results.map((r, i) => (
              <li key={r.url} role="option" aria-selected={i === idx}>
                <button onClick={() => go(r)} onMouseEnter={() => setIdx(i)}>
                  <strong>{r.title}</strong>
                  <small>{r.type}{r.description ? ` · ${r.description}` : ""}</small>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="empty">No matches for “{q}”.</div>
        )}
      </div>
    </div>
  );
}
