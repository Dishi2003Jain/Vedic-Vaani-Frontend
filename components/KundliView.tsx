export default function KundliView({ k }: { k: any }) {
  const planets = Object.entries<any>(k.planets);
  const today = new Date().toISOString().slice(0, 10);
  const current = k.dasha.find((d: any) => d.start <= today && d.end >= today);
  return (
    <div className="mt-6 space-y-6 text-stone-800">
      <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed">
        <b>Lagna (Ascendant):</b> {k.ascendant.sign} · {k.ascendant.nakshatra} pada {k.ascendant.pada} &nbsp;|&nbsp;
        <b>Moon:</b> {k.planets.Moon.sign}, {k.planets.Moon.nakshatra} &nbsp;|&nbsp; <b>Ayanamsa:</b> {k.ayanamsa}° (Lahiri)
      </p>

      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {k.houses.map((h: any) => (
          <div key={h.house} className="rounded-xl border border-stone-200 bg-white p-3 text-sm shadow-sm">
            <div className="text-xs text-stone-500">House {h.house} · {h.sign}</div>
            <div className="font-medium">{h.planets.join(", ") || "—"}</div>
          </div>
        ))}
      </div>

      <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white shadow-sm">
      <table className="w-full text-sm [&_td]:px-3 [&_th]:px-3 [&_th]:py-2 [&_th]:font-medium">
        <thead><tr className="border-b border-stone-200 bg-stone-50 text-left text-stone-500"><th>Planet</th><th>Sign</th><th>Degree</th><th>Nakshatra</th><th>House</th></tr></thead>
        <tbody>
          {planets.map(([n, p]) => (
            <tr key={n} className="border-b border-stone-100 last:border-0 hover:bg-amber-50/50">
              <td className="py-2 font-medium">{n}{p.retrograde ? " (R)" : ""}</td>
              <td>{p.sign}</td><td>{p.degree_in_sign.toFixed(2)}°</td><td>{p.nakshatra} {p.pada}</td><td>{p.house}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>

      <div>
        <h3 className="mb-2 text-lg font-semibold text-maroon-800">Vimshottari Dasha</h3>
        <ul className="space-y-1 text-sm">
          {k.dasha.slice(0, 9).map((d: any) => (
            <li key={d.start} className={d === current ? "rounded-lg bg-amber-100 px-3 py-1.5 font-semibold text-maroon-900" : "px-3 py-1 text-stone-700"}>
              {d.lord}: {d.start} → {d.end}{d === current ? "  ← running now" : ""}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
