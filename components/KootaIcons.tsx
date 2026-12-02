// Simple line/solid icons for the eight kootas, drawn in currentColor.
const base = { viewBox: "0 0 24 24", width: 36, height: 36, "aria-hidden": true } as const;

// Rounded so server and client render identical SVG coordinates (avoids hydration mismatches).
const pt = (r: number, a: number) => [+(12 + r * Math.cos(a)).toFixed(2), +(12 + r * Math.sin(a)).toFixed(2)];

const icons: Record<string, React.ReactNode> = {
  Varna: (
    <svg {...base} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <circle cx="12" cy="12" r="3.2" fill="currentColor" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6, r1 = i % 2 ? 6.2 : 5.6, r2 = i % 2 ? 8.4 : 10.4;
        const [x1, y1] = pt(r1, a), [x2, y2] = pt(r2, a);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
      })}
    </svg>
  ),
  Vashya: (
    <svg {...base} fill="currentColor"><path d="M12 21s-7.5-4.8-9.6-9.6A5.4 5.4 0 0 1 12 6.4a5.4 5.4 0 0 1 9.6 5C19.5 16.2 12 21 12 21Z" /></svg>
  ),
  Tara: (
    <svg {...base} fill="currentColor"><path d="m12 2.6 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.2 1.2-6.5L2.5 9.5l6.6-.9Z" /></svg>
  ),
  Yoni: (
    <svg {...base} fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="8.8" cy="12" r="5.2" /><circle cx="15.2" cy="12" r="5.2" /></svg>
  ),
  "Graha Maitri": (
    <svg {...base} fill="currentColor">
      <circle cx="12" cy="7.2" r="2.8" /><circle cx="5.6" cy="9.4" r="2.2" /><circle cx="18.4" cy="9.4" r="2.2" />
      <path d="M12 11.2c-3 0-5.2 1.9-5.2 4.6V18h10.4v-2.2c0-2.7-2.2-4.6-5.2-4.6ZM5.6 12.2C3.6 12.3 2 13.7 2 15.6V17h3.6v-1.2c0-1.4.4-2.6 1.2-3.6-.4-.1-.8-.1-1.2 0ZM18.4 12.2c2 .1 3.6 1.5 3.6 3.4V17h-3.6v-1.2c0-1.4-.4-2.6-1.2-3.6.4-.1.8-.1 1.2 0Z" />
    </svg>
  ),
  Gana: (
    <svg {...base} fill="currentColor"><path d="M20.5 14.6A8.6 8.6 0 1 1 9.4 3.5a7.1 7.1 0 0 0 11.1 11.1Z" /></svg>
  ),
  Bhakoot: (
    <svg {...base} fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="6.8" r="3.6" /><circle cx="12" cy="17.2" r="3.6" /><circle cx="6.8" cy="12" r="3.6" /><circle cx="17.2" cy="12" r="3.6" /></svg>
  ),
  Nadi: (
    <svg {...base} fill="currentColor"><path d="M20.5 3.5C10 3.5 4.5 8.4 4.5 14.8c0 1.8.6 3.4 1.7 4.6l-2.7 2.1 1.3 1.1 2.7-2.1c1.2.7 2.5 1 3.9 1 5.6 0 9.1-5 9.1-14.4v-3.6Z" /></svg>
  ),
};

export default function KootaIcon({ name }: { name: string }) {
  return <>{icons[name]}</>;
}
