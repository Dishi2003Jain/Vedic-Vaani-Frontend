"use client";

import { useEffect, useState } from "react";
import Dropdown from "@/components/Dropdown";
import { Birth, Place, searchPlaces } from "@/lib/api";

// Date/time are picker-only: block typing and open the native calendar/clock on click.
const pickerOnly = {
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key !== "Tab") e.preventDefault(); },
  onPaste: (e: React.ClipboardEvent<HTMLInputElement>) => e.preventDefault(),
  onClick: (e: React.MouseEvent<HTMLInputElement>) => { try { e.currentTarget.showPicker(); } catch {} },
};

const select = "select-chevron h-14 w-full cursor-pointer rounded-xl border border-stone-300 bg-white px-3 text-base text-stone-900 transition sm:px-4 focus:border-maroon-500 focus:outline-none focus:ring-2 focus:ring-maroon-500/40";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const THIS_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: THIS_YEAR - 1899 }, (_, i) => THIS_YEAR - i);

const input = "h-14 w-full rounded-xl border border-stone-300 bg-white px-4 text-base text-stone-900 placeholder:text-stone-400 transition focus:border-maroon-500 focus:outline-none focus:ring-2 focus:ring-maroon-500/40";

const TONES = {
  rose: "bg-rose-100 text-rose-800",
  indigo: "bg-indigo-100 text-indigo-800",
};

export default function BirthForm({ title, icon, tone = "rose", onChange }: { title: string; icon?: string; tone?: keyof typeof TONES; onChange: (b: Birth | null) => void }) {
  const [name, setName] = useState("");
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [time, setTime] = useState("");
  const [timeUnknown, setTimeUnknown] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Place[]>([]);
  const [place, setPlace] = useState<Place | null>(null);

  const daysIn = (m: string, y: string) => (m && y ? new Date(Number(y), Number(m), 0).getDate() : 31);
  const maxDay = daysIn(month, year);
  const clampDay = (m: string, y: string) => { if (day && Number(day) > daysIn(m, y)) setDay(""); };
  const date = day && month && year ? `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}` : "";

  useEffect(() => {
    if (place && query === place.label) return;
    const t = setTimeout(() => searchPlaces(query).then(setResults).catch(() => setResults([])), 300);
    return () => clearTimeout(t);
  }, [query, place]);

  useEffect(() => {
    const t = timeUnknown ? "12:00:00" : time.length === 5 ? `${time}:00` : time;
    onChange(name.trim() && date && t && place ? { name: name.trim(), date, time: t, lat: place.lat, lon: place.lon, tz: place.tz, timeUnknown } : null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name, date, time, timeUnknown, place]);

  return (
    <fieldset className="relative space-y-4 rounded-3xl focus-within:z-30 border border-maroon-100 bg-white/85 px-5 pb-6 pt-3 sm:px-10 sm:pb-6 sm:pt-3 shadow-lg shadow-maroon-900/5 backdrop-blur transition focus-within:border-maroon-300 focus-within:shadow-lg focus-within:shadow-maroon-900/10">
      <legend className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold uppercase tracking-wider ${TONES[tone]}`}>{icon && <span className="text-lg normal-case" aria-hidden>{icon}</span>}{title}</legend>
      <input className={input} placeholder="Name" required value={name} onChange={(e) => setName(e.target.value)} />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <span className="block text-sm font-medium text-stone-600">Date of birth</span>
          <div className="mt-1.5 grid grid-cols-[1fr_1.6fr_1.2fr] gap-2 sm:grid-cols-[1.2fr_2fr_1.4fr] sm:gap-3">
            <Dropdown label="Day" className={`${select} text-left`} value={day} onChange={setDay}
              options={Array.from({ length: maxDay }, (_, i) => ({ value: String(i + 1), label: String(i + 1) }))} />
            <Dropdown label="Month" className={`${select} text-left`} value={month}
              onChange={(v) => { setMonth(v); clampDay(v, year); }}
              options={MONTHS.map((m, i) => ({ value: String(i + 1), label: m }))} />
            <Dropdown label="Year" className={`${select} text-left`} value={year} scrollTo="1995"
              onChange={(v) => { setYear(v); clampDay(month, v); }}
              options={YEARS.map((y) => ({ value: String(y), label: String(y) }))} />
          </div>
        </div>
        <div className="block text-sm font-medium text-stone-600">
          <div className="flex items-center justify-between">
            <label htmlFor={`${title}-time`}>Time of birth</label>
            <label className="flex cursor-pointer items-center gap-1.5 text-xs font-normal text-stone-500">
              <input type="checkbox" className="h-3.5 w-3.5 cursor-pointer accent-maroon-700" checked={timeUnknown} onChange={(e) => setTimeUnknown(e.target.checked)} />
              Not known
            </label>
          </div>
          <input id={`${title}-time`} type="time" {...pickerOnly} disabled={timeUnknown} className={`${input} mt-1.5 disabled:cursor-not-allowed disabled:bg-stone-100 disabled:text-stone-400`} value={timeUnknown ? "" : time} onChange={(e) => setTime(e.target.value)} />
        </div>
        <div className="block text-sm font-medium text-stone-600">
          <label htmlFor={`${title}-place`}>Place of birth</label>
          <div className="relative mt-1.5">
        <input
          className={input}
          id={`${title}-place`}
          placeholder="Enter city"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setPlace(null); }}
        />
        {!place && results.length > 0 && (
          <ul className="absolute z-10 mt-1 w-full max-h-64 overflow-auto rounded-lg border border-stone-200 bg-white shadow-lg">
            {results.map((r) => (
              <li key={`${r.lat},${r.lon}`}>
                <button type="button" className="w-full px-4 py-3 text-left text-base text-stone-900 hover:bg-amber-50 focus:bg-amber-50 focus:outline-none"
                  onClick={() => { setPlace(r); setQuery(r.label); setResults([]); }}>
                  {r.label}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
        </div>
      </div>
    </fieldset>
  );
}
