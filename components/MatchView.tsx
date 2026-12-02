export default function MatchView({ m }: { m: any }) {
  const pct = Math.round((m.total / m.max) * 100);
  return (
    <div className="mt-6 text-stone-800">
      <div className="mb-4 rounded-2xl border border-amber-200 bg-white p-6 text-center shadow-sm">
        <div className="text-5xl font-bold tracking-tight text-maroon-700">{m.total} / {m.max}</div>
        <div className="mt-1 text-sm font-medium text-stone-600">{pct}% · {m.verdict}</div>
        <div className="mt-2 text-xs text-stone-500">Bride Moon: {m.bride_moon.sign}, {m.bride_moon.nakshatra} · Groom Moon: {m.groom_moon.sign}, {m.groom_moon.nakshatra}</div>
      </div>
      <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white shadow-sm">
      <table className="w-full text-sm [&_td]:px-3 [&_th]:px-3 [&_th]:py-2 [&_th]:font-medium">
        <thead><tr className="border-b border-stone-200 bg-stone-50 text-left text-stone-500"><th>Koota</th><th>Groom / Bride</th><th className="text-right">Score</th></tr></thead>
        <tbody>
          {m.kootas.map((k: any) => (
            <tr key={k.name} className="border-b border-stone-100 last:border-0 hover:bg-amber-50/50">
              <td className="py-2 font-medium">{k.name}</td><td>{k.detail}</td><td className="text-right">{k.score} / {k.max}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      {(m.doshas.nadi_dosha || m.doshas.bhakoot_dosha || m.doshas.gana_dosha) && (
        <p className="mt-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">
          Doshas present: {[m.doshas.nadi_dosha && "Nadi", m.doshas.bhakoot_dosha && "Bhakoot", m.doshas.gana_dosha && "Gana"].filter(Boolean).join(", ")}.
          These have traditional exceptions; see the detailed report.
        </p>
      )}
    </div>
  );
}
