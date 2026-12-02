"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import BirthForm from "@/components/BirthForm";
import JsonLd from "@/components/JsonLd";
import Landing from "@/components/Landing";
import { Birth } from "@/lib/api";
import { track } from "@/lib/analytics";

const button = "inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-maroon-700 to-maroon-900 py-3 pl-8 pr-4 text-lg font-semibold text-white shadow-lg shadow-maroon-900/25 transition hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none";

export default function Home() {
  const [bride, setBride] = useState<Birth | null>(null);
  const [groom, setGroom] = useState<Birth | null>(null);
  const router = useRouter();

  function goToResult() {
    track("match_clicked", { bride_time_unknown: !!bride?.timeUnknown, groom_time_unknown: !!groom?.timeUnknown });
    // The result page fetches everything itself; it only needs the two birth records.
    sessionStorage.setItem("gunmilan:input", JSON.stringify({ bride, groom }));
    router.push("/result");
  }

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 text-stone-900 sm:pb-10 sm:pt-4">
      <section className="flex min-h-[calc(100svh-5.5rem)] flex-col justify-center gap-10 lg:gap-14">
      <header className="text-center lg:grid lg:grid-cols-[1fr_minmax(0,600px)] lg:items-center lg:gap-10 lg:text-left">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero-couple.jpg"
          alt="A couple seated in front of a zodiac wheel"
          width={560}
          height={258}
          className="anim-fade-up mx-auto mb-8 aspect-[560/258] w-full max-w-md rounded-[2rem] object-cover shadow-xl shadow-maroon-900/15 ring-4 ring-white/70 lg:order-2 lg:mb-0 lg:aspect-auto lg:h-[clamp(200px,28svh,340px)] lg:max-w-none"
        />
        <div>
          <div className="anim-float mx-auto lg:mx-0 mb-3 flex h-12 w-12 [@media(max-height:860px)]:hidden items-center justify-center rounded-2xl bg-gradient-to-br from-maroon-500 to-maroon-800 text-2xl text-white shadow-lg shadow-maroon-700/30" aria-hidden>ॐ</div>
          <p className="anim-fade-up text-xs font-semibold uppercase tracking-[0.18em] text-maroon-600 sm:text-sm sm:tracking-[0.3em]">Ancient wisdom. Modern insights.</p>
          <h1 className="anim-fade-up anim-shimmer delay-1 mt-2 bg-gradient-to-r from-maroon-900 via-maroon-500 to-maroon-900 bg-clip-text font-serif text-5xl font-bold tracking-tight text-transparent sm:text-7xl lg:text-[clamp(3rem,8.5svh,6rem)] lg:leading-[1.05]">Gun Milan<span className="sr-only"> – Free Kundli Matching by Name and Date of Birth</span></h1>
          <p className="anim-fade-up delay-2 mx-auto mt-3 max-w-xl text-lg text-stone-700 lg:mx-0">Free Kundli matching with Ashtakoot scoring out of 36, dosha checks and a personalised compatibility report in English and Hindi.</p>
          <ul className="anim-fade-up delay-4 mt-4 [@media(max-height:880px)]:hidden flex flex-wrap items-center justify-center gap-x-8 gap-y-4 lg:justify-start">
            {[
              { icon: "★", a: "36-Point", b: "Matching" },
              { icon: "✓", a: "Detailed", b: "Analysis" },
              { icon: "♥", a: "Happy", b: "Married Life" },
            ].map((f) => (
              <li key={f.a} className="flex items-center gap-3 text-left text-sm leading-tight text-stone-700">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl text-maroon-600 shadow-md shadow-maroon-900/10 ring-1 ring-maroon-100" aria-hidden>{f.icon}</span>
                <span>{f.a}<br />{f.b}</span>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div id="match" className="anim-fade-up delay-4 mx-auto w-full scroll-mt-24 space-y-6">
        <div className="relative grid gap-8 lg:grid-cols-2 lg:gap-14">
          <BirthForm title="Bride" icon="👰" tone="rose" onChange={setBride} />
          <div className="absolute left-1/2 top-1/2 z-10 hidden h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-lg text-maroon-500 shadow-md ring-1 ring-maroon-100 lg:flex" aria-hidden>♥</div>
          <BirthForm title="Groom" icon="🤵" tone="indigo" onChange={setGroom} />
        </div>
        <div className="pt-6 text-center"><button className={`${button} w-full sm:w-auto`} disabled={!bride || !groom} onClick={goToResult}>
          Match Kundlis
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-xl" aria-hidden>→</span>
        </button></div>
      </div>
      </section>
      <Landing />
      <JsonLd />
      <footer className="mt-16 text-center text-xs text-stone-400">Sidereal positions · Lahiri ayanamsa · Swiss Ephemeris</footer>
    </main>
  );
}
