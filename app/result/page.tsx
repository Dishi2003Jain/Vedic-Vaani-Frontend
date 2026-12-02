"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ChartPair from "@/components/Charts";
// import DetailedReport from "@/components/DetailedReport"; // paid report: switched off for now
// import Report from "@/components/Report"; // report section: switched off for now
import { BasicsPair, KootaGrid, ManglikPair, ScoreHero, SectionTitle, Together } from "@/components/ResultSections";
import { Birth, getKundli, getMatch } from "@/lib/api";
import { track } from "@/lib/analytics";
import { navamsaData, rashiData } from "@/lib/astro";

type State =
  | { status: "loading" }
  | { status: "empty" }
  | { status: "error"; message: string }
  | { status: "ok"; bride: Birth; groom: Birth; match: any; brideChart: any; groomChart: any; today: string };

export default function ResultPage() {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    const raw = sessionStorage.getItem("gunmilan:input");
    if (!raw) { setState({ status: "empty" }); return; }
    let cancelled = false;
    const { bride, groom } = JSON.parse(raw) as { bride: Birth; groom: Birth };
    Promise.all([getMatch(bride, groom), getKundli(bride), getKundli(groom)])
      .then(([match, brideChart, groomChart]) => {
        if (!cancelled) track("result_viewed", { score: match.total, verdict: match.verdict });
        if (!cancelled) setState({ status: "ok", bride, groom, match, brideChart, groomChart, today: new Date().toISOString().slice(0, 10) });
      })
      .catch((e: Error) => { if (!cancelled) setState({ status: "error", message: e.message }); });
    return () => { cancelled = true; };
  }, []);

  if (state.status !== "ok") {
    return (
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-24 text-center">
        {state.status === "loading" && (
          <>
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-maroon-100 border-t-maroon-700" role="status" aria-label="Loading" />
            <p className="mt-6 font-serif text-2xl font-bold text-maroon-900">Matching the two charts…</p>
          </>
        )}
        {state.status === "empty" && (
          <>
            <h1 className="font-serif text-3xl font-bold text-maroon-900">No birth details yet</h1>
            <p className="mt-2 text-stone-600">Enter both birth details on the home page to see the match.</p>
          </>
        )}
        {state.status === "error" && (
          <>
            <h1 className="font-serif text-3xl font-bold text-maroon-900">We couldn't match these charts</h1>
            <p role="alert" className="mt-3 rounded-xl bg-red-50 px-4 py-2 text-sm text-red-800">{state.message}</p>
          </>
        )}
        {state.status !== "loading" && (
          <Link href="/#match" className="mt-6 rounded-full bg-maroon-800 px-6 py-3 font-semibold text-white shadow-md hover:bg-maroon-900">← Back to the form</Link>
        )}
      </main>
    );
  }

  const { bride, groom, match, brideChart, groomChart, today } = state;
  const brideName = bride.name || "Bride";
  const groomName = groom.name || "Groom";
  const approx = [bride.timeUnknown && brideName, groom.timeUnknown && groomName].filter(Boolean) as string[];

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 space-y-16 px-4 py-10 text-stone-900 sm:py-14">
      <ScoreHero brideName={brideName} groomName={groomName} match={match} approx={approx} />
      <BasicsPair
        brideName={brideName} groomName={groomName} bride={brideChart} groom={groomChart} today={today}
        brideApprox={!!bride.timeUnknown} groomApprox={!!groom.timeUnknown}
      />
      <KootaGrid match={match} brideName={brideName} groomName={groomName} />
      <ManglikPair brideName={brideName} groomName={groomName} bride={brideChart} groom={groomChart} />
      <Together brideName={brideName} groomName={groomName} bride={brideChart} groom={groomChart} match={match} today={today} />

      <section aria-label="Birth and Navamsa charts">
        <SectionTitle sub={approx.length ? "For an unknown birth time the chart is cast for noon, so the rising sign and houses are estimates." : "Positions are sidereal (Lahiri ayanamsa)."}>
          Birth and Navamsa charts
        </SectionTitle>
        <div className="space-y-6">
          <ChartPair title={brideName} rashi={rashiData(brideChart)} navamsa={navamsaData(brideChart)} />
          <ChartPair title={groomName} rashi={rashiData(groomChart)} navamsa={navamsaData(groomChart)} />
        </div>
      </section>

      {/* Report section switched off for now. Remove these comment markers to bring it back (and the imports above).
      <section aria-label="Reports">
        <SectionTitle sub="A short, plain-language report you can download as a PDF.">Get your report together</SectionTitle>
        <div className="mx-auto max-w-2xl">
          <div className="rounded-3xl border border-maroon-100 bg-white/85 p-6 shadow-lg shadow-maroon-900/5 sm:p-8">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-serif text-3xl font-bold text-maroon-900">Summary report</h3>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-900">Free</span>
            </div>
            <p className="mt-2 text-sm text-stone-600">A short, plain-language PDF: the score, each koota in a line or two, the doshas, strengths and what to watch.</p>
            <Report label="Write my summary report" docTitle={`Vedic Vaani - ${brideName} & ${groomName}`} summary={<PrintSummary brideName={brideName} groomName={groomName} match={match} />} stream={(lang, onText, signal) => streamMatchReport(bride, groom, lang, onText, signal)} />
          </div>
          // Paid Detailed Report (Rs 199): switched off for now. Re-enable together with the import above.
          <DetailedReport bride={bride} groom={groom} brideName={brideName} groomName={groomName} match={match} />
        </div>
      </section>
      */}

      <p className="mx-auto max-w-3xl text-center text-sm text-stone-500">
        This is one lens among many. Vedic compatibility informs, it does not decide. The whole chart, the running periods and, above all, your own choices shape a marriage. Please consult an astrologer before any major decision.
      </p>
      <div className="text-center">
        <Link href="/#match" className="inline-block rounded-full border border-maroon-200 bg-white px-6 py-3 font-semibold text-maroon-800 shadow-sm transition hover:bg-maroon-50">Match another couple</Link>
      </div>
    </main>
  );
}
