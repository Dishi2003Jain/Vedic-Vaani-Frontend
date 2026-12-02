import KootaIcon from "@/components/KootaIcons";
import Lotus from "@/components/Lotus";

const features = [
  { icon: "♡", title: "36-point Gun Milan", text: "All 8 kootas scored: Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot and Nadi." },
  { icon: "⚠", title: "Dosha checks", text: "Nadi, Bhakoot and Gana doshas are flagged, with a note on traditional exceptions." },
  { icon: "☽", title: "Accurate Moon positions", text: "Rashi and nakshatra from sidereal positions computed with Swiss Ephemeris and the Lahiri ayanamsa." },
  { icon: "✎", title: "Compatibility report", text: "A plain-language written report on your match, in English or हिन्दी." },
];

const steps = [
  { n: "1", icon: "📅", title: "Enter both birth details", text: "Name, date, time and place of birth for the bride and the groom. City search fills in the timezone." },
  { n: "2", icon: "📊", title: "Get the Gun Milan score", text: "Each koota is scored out of 36 and any doshas are highlighted." },
  { n: "3", icon: "📄", title: "Read the report", text: "Generate a detailed written compatibility report for a deeper reading." },
];

export const faqs = [
  { q: "Why does birth time matter?", a: "The ascendant (Lagna) changes about every two hours, and it decides the houses. A few minutes can shift the Moon's nakshatra pada and the dasha dates." },
  { q: "What is Ashtakoot matching?", a: "A traditional system that compares the Moons of two people across eight factors. The maximum score is 36, and 18 or more is generally considered acceptable." },
  { q: "Which ayanamsa is used?", a: "Lahiri (Chitrapaksha), the standard for Vedic astrology in India." },
];

const kootas = [
  { name: "Varna", icon: "★", tint: "bg-amber-100 text-amber-600", pts: 1, checks: "Spiritual compatibility", text: "Compares the ego and spiritual temperament of the two Moon signs, traditionally by varna (Brahmin, Kshatriya, Vaishya, Shudra)." },
  { name: "Vashya", icon: "♥", tint: "bg-rose-100 text-rose-500", pts: 2, checks: "Mutual attraction and control", text: "Shows how well the two people can influence and adapt to each other, based on the Moon sign's group." },
  { name: "Tara", icon: "✦", tint: "bg-indigo-100 text-indigo-600", pts: 3, checks: "Health and well-being", text: "Counts nakshatras from one Moon to the other to judge luck, health and longevity of the match." },
  { name: "Yoni", icon: "❣", tint: "bg-pink-100 text-pink-600", pts: 4, checks: "Physical and sexual compatibility", text: "Each nakshatra has an animal symbol. Friendly pairs score high; enemy animals score low." },
  { name: "Graha Maitri", icon: "♄", tint: "bg-orange-100 text-orange-600", pts: 5, checks: "Mental compatibility", text: "Looks at the friendship between the lords of the two Moon signs, which shows how well the minds and outlooks agree." },
  { name: "Gana", icon: "☯", tint: "bg-violet-100 text-violet-600", pts: 6, checks: "Temperament", text: "Classifies nature as Deva (gentle), Manushya (balanced) or Rakshasa (intense). Very different gana can cause friction." },
  { name: "Bhakoot", icon: "∞", tint: "bg-red-100 text-red-600", pts: 7, checks: "Emotional bond and prosperity", text: "Relationship between the two Moon signs. It reflects love, family welfare and finances. A weak score forms Bhakoot dosha." },
  { name: "Nadi", icon: "∿", tint: "bg-emerald-100 text-emerald-600", pts: 8, checks: "Health and genetics", text: "The most heavily weighted koota. The same Nadi for both is considered unfavourable and forms Nadi dosha." },
];

const doshas = [
  { name: "Nadi dosha", icon: "🍃", bg: "from-emerald-50 to-emerald-100", border: "border-emerald-200", ink: "text-emerald-900", pill: "bg-emerald-200/70 text-emerald-900", koota: "Nadi · 0 of 8", severity: "Considered the most serious", text: "Both people share the same Nadi. Tradition links it with health and with the couple's children.", exception: "Often considered cancelled if the Moon sign is the same but the nakshatras differ, or the nakshatra is the same but the padas differ." },
  { name: "Bhakoot dosha", icon: "☽", bg: "from-indigo-50 to-violet-100", border: "border-indigo-200", ink: "text-indigo-900", pill: "bg-indigo-200/70 text-indigo-900", koota: "Bhakoot · 0 of 7", severity: "Affects emotional and family harmony", text: "The two Moon signs sit in an unfavourable position from each other (2/12, 5/9 or 6/8). Linked with emotional bond, family welfare and finances.", exception: "Often considered cancelled if the lords of the two Moon signs are the same planet or are friends." },
  { name: "Gana dosha", icon: "✺", bg: "from-orange-50 to-rose-100", border: "border-rose-200", ink: "text-rose-900", pill: "bg-rose-200/70 text-rose-900", koota: "Gana · 0 of 6", severity: "Affects temperament", text: "The temperaments clash, for example Deva (gentle) with Rakshasa (intense). Linked with arguments and different ways of reacting.", exception: "Considered milder when the other kootas score well, especially Graha Maitri." },
];

const signs = ["♈ Mesha", "♉ Vrishabha", "♊ Mithuna", "♋ Karka", "♌ Simha", "♍ Kanya", "♎ Tula", "♏ Vrischika", "♐ Dhanu", "♑ Makara", "♒ Kumbha", "♓ Meena"];

const trust = ["36-Point Ashtakoot Score", "In-Depth Analysis", "Personalised Insights", "Swiss Ephemeris Accuracy"];

const h2 = "mx-auto w-fit rounded-full bg-maroon-100 px-6 py-2 text-center font-serif text-3xl font-bold tracking-tight text-maroon-800 sm:text-4xl";
const card = "rounded-3xl border border-maroon-100 bg-white/85 shadow-lg shadow-maroon-900/5 backdrop-blur";

export default function Landing() {
  return (
    <div className="mt-14 space-y-14 sm:mt-20 sm:space-y-20">
      <ul aria-label="Highlights" className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-x-2 gap-y-3 rounded-full border border-maroon-100 bg-white/80 px-6 py-4 text-sm font-medium text-stone-700 shadow-md shadow-maroon-900/5 backdrop-blur sm:divide-x sm:divide-maroon-100">
        {trust.map((t, i) => (
          <li key={t} className="flex items-center gap-2 px-4">
            <span className="text-maroon-500" aria-hidden>{["✺", "▮", "★", "✓"][i]}</span>{t}
          </li>
        ))}
      </ul>

      <section aria-label="Features" className="reveal grid gap-4 sm:grid-cols-2">
        {features.map((f) => (
          <div key={f.title} className={`${card} p-6 transition hover:-translate-y-0.5 hover:border-maroon-200 hover:shadow-xl`}>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-maroon-100 to-amber-100 text-xl text-maroon-700" aria-hidden>{f.icon}</span>
              <h3 className="font-serif text-2xl font-bold leading-tight text-maroon-900">{f.title}</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">{f.text}</p>
          </div>
        ))}
      </section>

      <section id="kootas" aria-label="The eight kootas" className="reveal scroll-mt-24 relative overflow-hidden rounded-[2rem] border border-maroon-100 bg-gradient-to-br from-white/90 via-amber-50/80 to-maroon-50/70 p-5 shadow-lg shadow-maroon-900/5 sm:p-10">
        <Lotus className="pointer-events-none absolute -bottom-3 -left-4 w-28 opacity-70 sm:w-40" />
        <Lotus className="pointer-events-none absolute -bottom-3 -right-4 w-28 -scale-x-100 opacity-70 sm:w-40" />
        <span className="pointer-events-none absolute left-[8%] top-10 hidden text-2xl text-amber-400 sm:block" aria-hidden>✦</span>
        <span className="pointer-events-none absolute right-[8%] top-8 hidden text-3xl text-amber-400 sm:block" aria-hidden>✦</span>
        <svg className="pointer-events-none absolute -left-24 -top-24 hidden h-72 w-72 text-maroon-200 sm:block" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden>
          <circle cx="100" cy="100" r="96" /><circle cx="100" cy="100" r="64" />
          {Array.from({ length: 12 }, (_, i) => <line key={i} x1="100" y1="100" x2={+(100 + 96 * Math.cos((i * Math.PI) / 6)).toFixed(2)} y2={+(100 + 96 * Math.sin((i * Math.PI) / 6)).toFixed(2)} />)}
        </svg>

        <div className="relative">
          <div className="flex items-center justify-center gap-4" aria-hidden>
            <span className="h-px w-16 bg-maroon-300 sm:w-32" />
            <Lotus className="w-12" />
            <span className="h-px w-16 bg-maroon-300 sm:w-32" />
          </div>
          <h2 className="mt-4 text-center font-serif text-3xl font-bold tracking-tight text-stone-900 sm:text-5xl">The 8 Kootas of <em className="text-maroon-700">Gun Milan</em></h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-stone-700">Each koota checks a different side of compatibility. Together they add up to a maximum of 36 points.</p>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {kootas.map((k) => (
              <article key={k.name} className="group flex gap-4 rounded-3xl border border-amber-100 bg-white/80 p-5 shadow-md shadow-maroon-900/5 backdrop-blur transition hover:-translate-y-0.5 hover:shadow-xl sm:gap-5">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-maroon-50 to-amber-100 text-maroon-800 shadow-inner sm:h-[4.5rem] sm:w-[4.5rem]">
                  <KootaIcon name={k.name} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-2xl font-bold leading-tight text-maroon-800">{k.name}</h3>
                      <p className="text-sm font-medium text-maroon-700">{k.checks}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-stone-800">{k.pts} {k.pts === 1 ? "point" : "points"}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-stone-700">{k.text}</p>
                  <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-gradient-to-r from-stone-200/80 to-transparent" role="img" aria-label={`${k.pts} out of 8 points`}>
                    <div className="h-full rounded-full bg-gradient-to-r from-maroon-400 to-maroon-800 transition-all duration-700 group-hover:brightness-110" style={{ width: `${(k.pts / 8) * 100}%` }} />
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mx-auto mt-10 flex max-w-4xl items-center gap-4 rounded-3xl border border-amber-200 bg-amber-100/70 px-5 py-4 text-sm text-stone-800 sm:rounded-full sm:px-8 sm:text-base">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-maroon-700 font-serif text-lg italic text-white" aria-hidden>i</span>
            <span className="hidden h-10 w-px bg-maroon-300 sm:block" aria-hidden />
            <p><b>How to read the score:</b> below 18 is not recommended without further analysis, 18–24 is acceptable, 25–30 is very good and 31–36 is excellent.</p>
          </div>
        </div>
      </section>

      <section id="doshas" aria-label="Doshas explained" className={`reveal scroll-mt-24 ${card} p-5 sm:p-8`}>
        <h2 className={h2}>Doshas Explained</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-sm text-stone-600">A dosha appears when one of these kootas scores zero. It is a flag to look into, not a verdict on the match.</p>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {doshas.map((d) => (
            <article key={d.name} className={`flex flex-col rounded-3xl border bg-gradient-to-br p-5 text-center transition hover:-translate-y-0.5 hover:shadow-md ${d.bg} ${d.border}`}>
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/80 text-2xl shadow-sm" aria-hidden>{d.icon}</span>
              <h3 className={`mt-3 font-serif text-2xl font-bold leading-tight ${d.ink}`}>{d.name}</h3>
              <span className={`mx-auto mt-2 w-fit rounded-full px-2.5 py-1 text-xs font-semibold ${d.pill}`}>{d.koota}</span>
              <p className={`mt-2 text-xs font-medium ${d.ink}`}>{d.severity}</p>
              <p className="mt-3 text-sm leading-relaxed text-stone-700">{d.text}</p>
              <div className="mt-4 rounded-2xl bg-white/80 p-3 text-left text-xs leading-relaxed text-stone-700 shadow-sm">
                <b className={d.ink}>Traditional exception:</b> {d.exception}
              </div>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-5 max-w-2xl text-center text-xs text-stone-500">Rules for cancelling a dosha vary between astrologers and traditions. Please consult one before making any decision.</p>
      </section>

      <section id="how" aria-label="How it works" className="reveal relative scroll-mt-24">
        <Lotus className="absolute -left-2 bottom-0 hidden w-24 opacity-80 lg:block xl:-left-8 xl:w-32" />
        <Lotus className="absolute -right-2 bottom-0 hidden w-24 -scale-x-100 opacity-80 lg:block xl:-right-8 xl:w-32" />
        <div className="mb-6 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-maroon-300 sm:w-24" />
          <h2 className="font-serif text-3xl font-bold tracking-tight text-maroon-800 sm:text-4xl">How It Works</h2>
          <span className="h-px w-12 bg-maroon-300 sm:w-24" />
        </div>
        <div className="mx-auto grid max-w-5xl gap-6 rounded-[2.5rem] border border-maroon-100 bg-white/85 p-6 shadow-lg shadow-maroon-900/5 backdrop-blur sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-maroon-100 sm:p-8">
          {steps.map((s) => (
            <div key={s.n} className="flex items-start gap-4 sm:px-6">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-maroon-50 to-amber-100 text-2xl shadow-sm" aria-hidden>{s.icon}</span>
              <div>
                <h3 className="flex items-center gap-2 font-semibold text-maroon-900">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-maroon-700 text-xs font-bold text-white">{s.n}</span>
                  {s.title}
                </h3>
                <p className="mt-1 text-sm text-stone-600">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="Zodiac signs" className="reveal rounded-3xl bg-gradient-to-br from-maroon-800 to-maroon-900 p-5 text-maroon-50 shadow-xl shadow-maroon-900/20 sm:p-8">
        <h2 className="text-center font-serif text-3xl font-bold">The twelve rashis</h2>
        <ul className="mt-5 grid grid-cols-3 gap-2 text-center text-sm sm:grid-cols-4 md:grid-cols-6">
          {signs.map((s) => (
            <li key={s} className="rounded-xl bg-white/10 px-2 py-2 backdrop-blur-sm transition hover:-translate-y-1 hover:bg-white/20">{s}</li>
          ))}
        </ul>
      </section>

      <section id="faq" aria-label="FAQ" className="reveal scroll-mt-24">
        <h2 className={h2}>Common Questions</h2>
        <div className="mx-auto mt-6 max-w-2xl space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-maroon-100 bg-white/85 p-4 shadow-sm open:border-maroon-300">
              <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-maroon-900">
                {f.q}
                <span className="ml-3 text-maroon-700 transition group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
