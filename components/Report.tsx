"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import ReactMarkdown from "react-markdown";

// A report is about this many words; used only to estimate how far along it is.
const DEFAULT_EXPECTED_WORDS = 650;

type Phase = "idle" | "waiting" | "writing" | "done";

export default function Report({
  label,
  stream,
  summary,
  docTitle = "Vedic Vaani report",
  expectedWords = DEFAULT_EXPECTED_WORDS,
}: {
  label: string;
  summary?: React.ReactNode; // printed at the top of the PDF only
  docTitle?: string; // becomes the suggested PDF file name
  expectedWords?: number; // typical length, only used to estimate progress
  stream: (lang: string, onText: (full: string) => void, signal: AbortSignal) => Promise<unknown>;
}) {
  const [lang, setLang] = useState("en");
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [error, setError] = useState("");
  const abort = useRef<AbortController | null>(null);
  const printRoot = useRef<HTMLDivElement | null>(null);

  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); return () => abort.current?.abort(); }, []);

  function downloadPdf() {
    // The print layout (see globals.css) shows only the report; "Save as PDF" turns it into a file.
    const previous = document.title;
    document.title = docTitle;
    const root = printRoot.current;
    root?.classList.add("print-active"); // only this report is shown when printing
    const restore = () => {
      document.title = previous;
      root?.classList.remove("print-active");
      window.removeEventListener("afterprint", restore);
    };
    window.addEventListener("afterprint", restore);
    window.print();
  }

  const busy = phase === "waiting" || phase === "writing";
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const percent = phase === "done" ? 100 : Math.min(99, Math.floor((words / expectedWords) * 100));

  async function run() {
    abort.current?.abort();
    const ctl = new AbortController();
    abort.current = ctl;
    setPhase("waiting"); setError(""); setText("");
    try {
      await stream(lang, (full) => { setText(full); setPhase("writing"); }, ctl.signal);
      setPhase("done");
    } catch (e: any) {
      if (ctl.signal.aborted) return;
      setError(e.message);
      setPhase("idle"); // keep any text already received
    }
  }

  return (
    <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5">
      <div className="flex flex-wrap items-center gap-3">
        <button onClick={run} disabled={busy} className="rounded-lg bg-maroon-700 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-maroon-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70">
          {phase === "waiting" ? "Starting…" : phase === "writing" ? `Writing… ${percent}%` : label}
        </button>
        <select value={lang} disabled={busy} onChange={(e) => setLang(e.target.value)} className="select-chevron cursor-pointer rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon-500 disabled:opacity-60">
          <option value="en">English</option>
          <option value="hi">हिन्दी</option>
        </select>
        {phase !== "idle" && (
          <div className="flex min-w-[10rem] flex-1 items-center gap-3" aria-live="polite">
            <div
              role="progressbar" aria-label="Report progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}
              className="h-2.5 flex-1 overflow-hidden rounded-full bg-maroon-100"
            >
              <div
                className={`h-full rounded-full bg-gradient-to-r from-maroon-400 to-maroon-800 transition-all duration-300 ${phase === "waiting" ? "w-1/5 animate-pulse" : ""}`}
                style={phase === "waiting" ? undefined : { width: `${percent}%` }}
              />
            </div>
            <span className="w-28 shrink-0 text-sm font-medium text-maroon-800">
              {phase === "waiting" ? "Starting…" : phase === "done" ? "100% ready" : `~${percent}% ready`}
            </span>
          </div>
        )}
      </div>
      {phase === "waiting" && <p className="mt-2 text-xs text-stone-500">Reading both charts and writing your report. This usually takes under a minute.</p>}
      {phase === "writing" && <p className="mt-2 text-xs text-stone-500">Writing your report. Your PDF will be ready to download when this reaches 100%.</p>}
      {error && <p role="alert" className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p>}
      {phase === "done" && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
          <div className="text-sm text-emerald-950">
            <p className="font-semibold">Your report is ready.</p>
            <p>Download it as a PDF to keep or share. In the window that opens, choose <b>Save as PDF</b>.</p>
          </div>
          <button onClick={downloadPdf} className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-emerald-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2">
            <span aria-hidden>⬇</span> Download PDF
          </button>
        </div>
      )}
      {mounted && phase === "done" && createPortal(
        <div className="print-root" ref={printRoot}>
          {summary}
          <div className="print-md mt-4"><ReactMarkdown>{text}</ReactMarkdown></div>
          <p className="mt-6 border-t border-stone-300 pt-3 text-xs text-stone-500">
            This report is guidance based on traditional Vedic methods, not a prediction or a substitute for professional advice. Please consult an astrologer before any major decision.
          </p>
        </div>,
        document.body,
      )}
    </div>
  );
}
