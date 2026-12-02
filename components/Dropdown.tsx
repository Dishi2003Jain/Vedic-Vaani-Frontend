"use client";

import { useEffect, useId, useRef, useState } from "react";

export type Option = { value: string; label: string };

// A select replacement whose list is short, scrolls, and always stays inside the page.
// (The browser's native <select> list can grow taller than the window, e.g. 120 years.)
export default function Dropdown({
  label, value, options, onChange, className = "", scrollTo,
}: {
  label: string;
  value: string;
  options: Option[];
  onChange: (value: string) => void;
  className?: string;
  scrollTo?: string; // option to bring into view when nothing is selected yet
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(false);
  const [active, setActive] = useState(-1);
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: "", at: 0 });
  const fromMouse = useRef(false); // hovering must not re-scroll the list under the pointer

  const selected = options.findIndex((o) => o.value === value);

  function show() {
    const rect = root.current!.getBoundingClientRect();
    const below = window.innerHeight - rect.bottom;
    setUp(below < 260 && rect.top > below);
    const start = selected >= 0 ? selected : Math.max(0, options.findIndex((o) => o.value === scrollTo));
    setActive(start);
    setOpen(true);
  }

  function pick(i: number) {
    onChange(options[i].value);
    setOpen(false);
    root.current?.querySelector("button")?.focus();
  }

  // Keep the active option visible inside the list. Scroll the list itself only, never the page.
  useEffect(() => {
    if (!open || active < 0) return;
    if (fromMouse.current) { fromMouse.current = false; return; }
    const ul = list.current, el = ul?.children[active] as HTMLElement | undefined;
    if (ul && el) ul.scrollTop = el.offsetTop - ul.clientHeight / 2 + el.clientHeight / 2;
  }, [open, active]);

  // Close on outside click.
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  function onKeyDown(e: React.KeyboardEvent) {
    fromMouse.current = false;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) { e.preventDefault(); show(); }
      return;
    }
    if (e.key === "Escape") { e.preventDefault(); setOpen(false); }
    else if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(options.length - 1, a + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    else if (e.key === "Home") { e.preventDefault(); setActive(0); }
    else if (e.key === "End") { e.preventDefault(); setActive(options.length - 1); }
    else if ((e.key === "Enter" || e.key === " ") && active >= 0) { e.preventDefault(); pick(active); }
    else if (e.key === "Tab") setOpen(false);
    else if (e.key.length === 1) {
      // Type-ahead: typing "199" jumps to 1990.
      const now = Date.now();
      typed.current.text = (now - typed.current.at > 700 ? "" : typed.current.text) + e.key.toLowerCase();
      typed.current.at = now;
      const hit = options.findIndex((o) => o.label.toLowerCase().startsWith(typed.current.text));
      if (hit >= 0) setActive(hit);
    }
  }

  return (
    <div ref={root} className="relative" onKeyDown={onKeyDown}>
      <button
        type="button"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        onClick={() => (open ? setOpen(false) : show())}
        className={className}
      >
        {selected >= 0 ? options[selected].label : label}
      </button>
      {open && (
        <ul
          ref={list}
          id={`${id}-list`}
          role="listbox"
          aria-label={label}
          className={`absolute left-0 z-30 max-h-60 w-full min-w-[7rem] overflow-y-auto overscroll-contain rounded-xl border border-maroon-100 bg-white py-1 shadow-xl shadow-maroon-900/15 ${up ? "bottom-full mb-1" : "top-full mt-1"}`}
        >
          {options.map((o, i) => (
            <li
              key={o.value}
              role="option"
              aria-selected={i === selected}
              onMouseMove={() => { if (i !== active) { fromMouse.current = true; setActive(i); } }}
              onClick={() => pick(i)}
              className={`cursor-pointer px-4 py-2 text-base ${i === active ? "bg-maroon-50 text-maroon-900" : "text-stone-800"} ${i === selected ? "font-semibold" : ""}`}
            >
              {o.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
