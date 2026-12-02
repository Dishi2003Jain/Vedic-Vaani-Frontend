import {
  DASHA_FOCUS, ELEMENT_NOTE, KOOTA_INFO, MOON_TRAIT, currentPeriod, elementOf, fmtDate, kootaNote, manglik,
} from "@/lib/astro";

const card = "rounded-3xl border border-maroon-100 bg-white/85 shadow-lg shadow-maroon-900/5 backdrop-blur";
const h2 = "font-serif text-3xl font-bold tracking-tight text-maroon-900 sm:text-4xl";

export function SectionTitle({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="mb-6 text-center">
      <h2 className={h2}>{children}</h2>
      {sub && <p className="mx-auto mt-2 max-w-2xl text-sm text-stone-600">{sub}</p>}
    </div>
  );
}

// ---------------------------------------------------------------- score ----
// Same bands as the backend verdict: 31+ excellent, 25-30 very good, 18-24 acceptable, below 18 not recommended.
function scoreTone(total: number) {
  if (total >= 31) return { ring: "#15803d", track: "#dcfce7", text: "text-green-700" };
  if (total >= 25) return { ring: "#65a30d", track: "#ecfccb", text: "text-lime-700" };
  if (total >= 18) return { ring: "#d97706", track: "#fef3c7", text: "text-amber-600" };
  return { ring: "#dc2626", track: "#fee2e2", text: "text-red-600" };
}

export function ScoreHero({ brideName, groomName, match, approx }: { brideName: string; groomName: string; match: any; approx: string[] }) {
  const pct = match.total / match.max;
  const tone = scoreTone(match.total);
  const r = 54, c = 2 * Math.PI * r;
  const doshas = [
    match.doshas.nadi_dosha && "Nadi",
    match.doshas.bhakoot_dosha && "Bhakoot",
    match.doshas.gana_dosha && "Gana",
  ].filter(Boolean) as string[];
  return (
    <section className={`${card} p-6 text-center sm:p-10`} aria-label="Match score">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-maroon-600">Free match from both birth records</p>
      <h1 className="mt-3 font-serif text-4xl font-bold text-maroon-900 sm:text-5xl">{brideName} <span className="text-maroon-400">&</span> {groomName}</h1>
      <div className="relative mx-auto mt-6 flex h-40 w-40 items-center justify-center">
        <svg viewBox="0 0 128 128" className="absolute inset-0 h-40 w-40 -rotate-90" aria-hidden>
          <circle cx="64" cy="64" r={r} fill="none" stroke={tone.track} strokeWidth="10" />
          <circle cx="64" cy="64" r={r} fill="none" stroke={tone.ring} strokeWidth="10" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} />
        </svg>
        <div className="relative">
          <div className={`text-3xl font-bold tabular-nums leading-none ${tone.text}`}>{match.total}</div>
          <div className="mt-1 text-xs font-medium text-stone-500">/ {match.max}</div>
        </div>
      </div>
      <p className={`mt-3 text-xl font-semibold ${tone.text}`}>{match.verdict}</p>
      <p className="mx-auto mt-1 max-w-xl text-sm text-stone-600">
        {doshas.length
          ? `Doshas flagged: ${doshas.join(", ")}. These have traditional exceptions, so read them alongside the full charts below.`
          : "No Nadi, Bhakoot or Gana dosha is flagged for this pair."}
      </p>
      {approx.map((n) => (
        <p key={n} className="mx-auto mt-3 max-w-2xl rounded-2xl bg-amber-100/70 px-4 py-2.5 text-left text-sm text-stone-700">
          <b>Birth time not known for {n}.</b> That chart is cast for 12:00 noon. The Moon sign and Gun Milan scores usually hold, but they can change if the Moon crossed a sign or star that day. The rising sign, houses and Manglik from the rising sign are approximate.
        </p>
      ))}
    </section>
  );
}

// --------------------------------------------------------------- basics ----
function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-maroon-100 py-4 first:border-t-0 first:pt-0">
      <div className="text-xs font-semibold uppercase tracking-wider text-maroon-600">{label}</div>
      {children}
    </div>
  );
}

function Basics({ name, chart, today, approx }: { name: string; chart: any; today: string; approx: boolean }) {
  const { maha, antar } = currentPeriod(chart, today);
  const moon = chart.planets.Moon, venus = chart.planets.Venus, mars = chart.planets.Mars;
  const mg = manglik(chart);
  const el = elementOf(moon.sign);
  return (
    <article className={`${card} p-6 sm:p-8`}>
      <h3 className="font-serif text-3xl font-bold text-maroon-900">{name}</h3>
      {approx && <p className="mt-1 text-xs text-stone-500">With the birth time estimated, house-based readings are approximate.</p>}
      <div className="mt-5">
        <Row label="Rising sign">
          <div className="mt-1 font-serif text-2xl font-bold text-stone-900">{chart.ascendant.sign}</div>
          <p className="text-sm text-stone-600">{elementOf(chart.ascendant.sign)} sign. Shows the first impression you give.</p>
        </Row>
        <Row label="Moon sign">
          <div className="mt-1 font-serif text-2xl font-bold text-stone-900">{moon.sign}</div>
          <p className="text-sm text-stone-600">{MOON_TRAIT[moon.sign]}</p>
        </Row>
        <Row label="Nakshatra">
          <div className="mt-1 font-serif text-2xl font-bold text-stone-900">{moon.nakshatra} <span className="text-base font-sans font-medium text-stone-500">pada {moon.pada}</span></div>
          <p className="text-sm text-stone-600">The star the Moon sits in at birth. A {el} Moon {ELEMENT_NOTE[el]}.</p>
        </Row>
        {maha && (
          <Row label="You are in">
            <div className="mt-1 font-serif text-2xl font-bold text-stone-900">{maha.lord}{antar ? ` · ${antar.lord}` : ""}</div>
            <p className="text-sm text-stone-600">
              {maha.lord} Mahadasha until {fmtDate(maha.end)}{antar ? `, ${antar.lord} Antardasha until ${fmtDate(antar.end)}` : ""}. The main theme is {DASHA_FOCUS[maha.lord]}.
            </p>
          </Row>
        )}
        <Row label="Venus and Mars">
          <p className="mt-1 text-sm text-stone-700">Venus in {venus.sign}, house {venus.house}. Mars in {mars.sign}, house {mars.house}.</p>
          <p className="mt-1 text-sm text-stone-600">Venus describes how you show affection. Mars describes how you take initiative.</p>
        </Row>
        <Row label="Manglik level">
          <div className="mt-1 font-serif text-2xl font-bold text-stone-900">{mg.level}</div>
        </Row>
      </div>
    </article>
  );
}

export function BasicsPair(props: { brideName: string; groomName: string; bride: any; groom: any; today: string; brideApprox: boolean; groomApprox: boolean }) {
  return (
    <section aria-label="Kundli basics">
      <SectionTitle sub="The Moon sign, birth star and running periods for each partner.">Kundli basics for both partners</SectionTitle>
      <div className="grid gap-6 lg:grid-cols-2">
        <Basics name={props.brideName} chart={props.bride} today={props.today} approx={props.brideApprox} />
        <Basics name={props.groomName} chart={props.groom} today={props.today} approx={props.groomApprox} />
      </div>
    </section>
  );
}

// --------------------------------------------------------------- kootas ----
export function KootaGrid({ match, brideName, groomName }: { match: any; brideName: string; groomName: string }) {
  return (
    <section aria-label="All eight kootas">
      <SectionTitle sub="Each koota looks at a different side of compatibility. Together they make up the 36 points.">All eight kootas, explained</SectionTitle>
      <div className="grid gap-5 md:grid-cols-2">
        {match.kootas.map((k: any) => {
          const info = KOOTA_INFO[k.name];
          // The API lists values as "groom / bride".
          const [g, b] = String(k.detail).split(" / ");
          return (
            <article key={k.name} className={`${card} p-6`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-maroon-900">{k.name}</h3>
                  <p className="text-sm font-medium text-maroon-700">{info.theme}</p>
                </div>
                <span className={`shrink-0 rounded-full px-3 py-1 text-sm font-semibold ${k.score >= k.max ? "bg-emerald-100 text-emerald-900" : k.score === 0 ? "bg-red-100 text-red-900" : "bg-amber-100 text-amber-900"}`}>
                  {k.score} / {k.max}
                </span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-maroon-100/70" role="img" aria-label={`${k.score} out of ${k.max}`}>
                <div className="h-full rounded-full bg-gradient-to-r from-maroon-400 to-maroon-800" style={{ width: `${(k.score / k.max) * 100}%` }} />
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-2xl bg-maroon-50/70 p-3"><dt className="text-xs text-stone-500">{brideName}</dt><dd className="font-semibold text-stone-900">{b}</dd></div>
                <div className="rounded-2xl bg-maroon-50/70 p-3"><dt className="text-xs text-stone-500">{groomName}</dt><dd className="font-semibold text-stone-900">{g}</dd></div>
              </dl>
              <h4 className="mt-4 text-xs font-semibold uppercase tracking-wider text-maroon-600">What it measures</h4>
              <p className="mt-1 text-sm leading-relaxed text-stone-600">{info.measures}</p>
              <h4 className="mt-3 text-xs font-semibold uppercase tracking-wider text-maroon-600">For you two</h4>
              <p className="mt-1 text-sm leading-relaxed text-stone-700">{kootaNote(k.name, k.score, k.max)}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

// -------------------------------------------------------------- manglik ----
function ManglikCard({ name, chart }: { name: string; chart: any }) {
  const mg = manglik(chart);
  return (
    <article className={`${card} p-6`}>
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-serif text-2xl font-bold text-maroon-900">{name}</h3>
        <span className={`rounded-full px-3 py-1 text-sm font-semibold ${mg.count === 0 ? "bg-emerald-100 text-emerald-900" : "bg-amber-100 text-amber-900"}`}>{mg.level}</span>
      </div>
      <p className="mt-1 text-sm text-stone-600">Mars is in {mg.marsSign}.</p>
      <ul className="mt-3 space-y-1.5 text-sm text-stone-700">
        {mg.refs.map((r) => (
          <li key={r.ref} className="flex items-center justify-between rounded-xl bg-maroon-50/70 px-3 py-2">
            <span>House {r.house} from {r.ref}</span>
            <span className={r.counts ? "font-semibold text-maroon-800" : "text-stone-400"}>{r.counts ? "Counts" : "No"}</span>
          </li>
        ))}
      </ul>
      <h4 className="mt-4 text-xs font-semibold uppercase tracking-wider text-maroon-600">What softens the reading</h4>
      <p className="mt-1 text-sm text-stone-600">
        {mg.count === 0 ? "Nothing to soften: Mars does not sit in a Manglik house from any of the three points."
          : mg.softeners.length ? mg.softeners.join(". ") + ". Tradition reads this as tempering Mars."
          : "No common softening rule applies in this simple check."}
      </p>
    </article>
  );
}

export function ManglikPair({ brideName, groomName, bride, groom }: { brideName: string; groomName: string; bride: any; groom: any }) {
  const a = manglik(bride), b = manglik(groom);
  const summary = a.count === 0 && b.count === 0
    ? "Neither chart shows a Mangal flag in this check."
    : a.count > 0 && b.count > 0
      ? "Both charts show a Mangal flag. Traditionally, a flag in both charts is read as balancing out. Confirm this with an astrologer."
      : `Only ${a.count > 0 ? brideName : groomName}'s chart shows a Mangal flag. Use it as a prompt to talk about how each of you handles urgency and asks for space when a conversation gets heated.`;
  return (
    <section aria-label="Manglik check">
      <SectionTitle sub="Mars in the 1st, 2nd, 4th, 7th, 8th or 12th house from the rising sign, Moon or Venus.">Manglik check for both</SectionTitle>
      <div className="grid gap-5 md:grid-cols-2">
        <ManglikCard name={brideName} chart={bride} />
        <ManglikCard name={groomName} chart={groom} />
      </div>
      <p className="mx-auto mt-5 max-w-3xl rounded-2xl border border-maroon-100 bg-maroon-50 p-4 text-center text-sm text-maroon-900">
        <b>Mars in both charts:</b> {summary}
      </p>
    </section>
  );
}

// ------------------------------------------------------------- together ----
export function Together({ brideName, groomName, bride, groom, match, today }: { brideName: string; groomName: string; bride: any; groom: any; match: any; today: string }) {
  const easy = [...match.kootas].filter((k: any) => k.score >= k.max).sort((x: any, y: any) => y.max - x.max).slice(0, 2);
  const talk = [...match.kootas].filter((k: any) => k.score < k.max).sort((x: any, y: any) => (y.max - y.score) / y.max - (x.max - x.score) / x.max || y.max - x.max).slice(0, 2);
  const bm = bride.planets.Moon.sign, gm = groom.planets.Moon.sign;
  const be = elementOf(bm), ge = elementOf(gm);
  const bp = currentPeriod(bride, today).maha, gp = currentPeriod(groom, today).maha;
  return (
    <section aria-label="You two together" className="space-y-8">
      <SectionTitle>You two together</SectionTitle>

      <div className="grid gap-5 md:grid-cols-2">
        <article className={`${card} p-6`}>
          <h3 className="font-serif text-2xl font-bold text-maroon-900">Easier together</h3>
          {easy.length ? (
            <ul className="mt-3 space-y-3">
              {easy.map((k: any) => (
                <li key={k.name} className="rounded-2xl bg-emerald-50 p-3 text-sm text-emerald-950">
                  <b>{k.name}</b> · {KOOTA_INFO[k.name].theme}<br />{KOOTA_INFO[k.name].easy}
                </li>
              ))}
            </ul>
          ) : <p className="mt-3 text-sm text-stone-600">No koota scores full marks here, so the strengths are in the partial scores above.</p>}
        </article>
        <article className={`${card} p-6`}>
          <h3 className="font-serif text-2xl font-bold text-maroon-900">Talk about</h3>
          {talk.length ? (
            <ul className="mt-3 space-y-3">
              {talk.map((k: any) => (
                <li key={k.name} className="rounded-2xl bg-amber-50 p-3 text-sm text-stone-800">
                  <b>{k.name}</b> · {KOOTA_INFO[k.name].theme}<br />
                  <span className="text-xs font-semibold uppercase tracking-wider text-maroon-600">Try this week</span><br />
                  {KOOTA_INFO[k.name].ask}
                </li>
              ))}
            </ul>
          ) : <p className="mt-3 text-sm text-stone-600">Every koota scores full marks, so there is no weak spot to flag.</p>}
        </article>
      </div>

      <div className={`${card} p-6 sm:p-8`}>
        <h3 className="font-serif text-2xl font-bold text-maroon-900">Your mix of temperaments</h3>
        <ul className="mt-3 space-y-2 text-sm text-stone-700">
          <li><b>{brideName}</b> · Moon in {bm} ({be}) {ELEMENT_NOTE[be]}.</li>
          <li><b>{groomName}</b> · Moon in {gm} ({ge}) {ELEMENT_NOTE[ge]}.</li>
        </ul>
        <p className="mt-3 text-sm text-stone-600">
          {be === ge
            ? "You share the same Moon element, so your first instincts to a situation are likely to be similar."
            : "Your Moon elements differ, so each of you can bring a different first instinct to the same situation."}
        </p>
        {bp && gp && (
          <>
            <h3 className="mt-6 font-serif text-2xl font-bold text-maroon-900">Where your current periods meet</h3>
            <p className="mt-2 text-sm text-stone-600">
              {brideName} is in a {bp.lord} period (focus on {DASHA_FOCUS[bp.lord]}). {groomName} is in a {gp.lord} period (focus on {DASHA_FOCUS[gp.lord]}).
              {bp.lord === gp.lord ? " You are in the same period, so you may be pulled towards similar themes." : " Plan one thing each of you can support for the other."}
            </p>
          </>
        )}
      </div>
    </section>
  );
}

// Shown only at the top of the downloaded PDF.
export function PrintSummary({ brideName, groomName, match, kicker = "Vedic Vaani · Gun Milan report" }: { brideName: string; groomName: string; match: any; kicker?: string }) {
  const doshas = [match.doshas.nadi_dosha && "Nadi", match.doshas.bhakoot_dosha && "Bhakoot", match.doshas.gana_dosha && "Gana"].filter(Boolean) as string[];
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-maroon-600">{kicker}</p>
      <h1 className="mt-1 font-serif text-3xl font-bold text-maroon-900">{brideName} &amp; {groomName}</h1>
      <p className="mt-2 text-lg"><b>{match.total} / {match.max}</b> · {match.verdict}</p>
      <p className="text-sm text-stone-600">{doshas.length ? `Doshas flagged: ${doshas.join(", ")}.` : "No Nadi, Bhakoot or Gana dosha is flagged."}</p>
      <table className="mt-3 w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-maroon-200 text-left text-maroon-800">
            <th className="py-1.5">Koota</th><th>{brideName}</th><th>{groomName}</th><th className="text-right">Score</th>
          </tr>
        </thead>
        <tbody>
          {match.kootas.map((k: any) => {
            const [g, b] = String(k.detail).split(" / "); // the API lists "groom / bride"
            return (
              <tr key={k.name} className="border-b border-stone-200">
                <td className="py-1.5 font-medium">{k.name}</td><td>{b}</td><td>{g}</td><td className="text-right">{k.score} / {k.max}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <hr className="my-4" />
    </div>
  );
}
