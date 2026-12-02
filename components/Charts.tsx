"use client";

import { useState } from "react";
import { ChartData, SIGNS, planetsByHouse, planetsBySign } from "@/lib/astro";

// Layout of the 12 houses of a North Indian chart in a 400x400 square.
const NORTH_HOUSES: { poly: string; label: [number, number] }[] = [
  { poly: "100,100 200,0 300,100 200,200", label: [200, 100] },
  { poly: "0,0 200,0 100,100", label: [100, 38] },
  { poly: "0,0 100,100 0,200", label: [38, 100] },
  { poly: "100,100 0,200 100,300 200,200", label: [100, 200] },
  { poly: "0,200 100,300 0,400", label: [38, 300] },
  { poly: "0,400 100,300 200,400", label: [100, 362] },
  { poly: "100,300 200,400 300,300 200,200", label: [200, 300] },
  { poly: "200,400 300,300 400,400", label: [300, 362] },
  { poly: "400,400 300,300 400,200", label: [362, 300] },
  { poly: "300,100 400,200 300,300 200,200", label: [300, 200] },
  { poly: "400,200 300,100 400,0", label: [362, 100] },
  { poly: "400,0 300,100 200,0", label: [300, 38] },
];

function NorthChart({ data }: { data: ChartData }) {
  const houses = planetsByHouse(data);
  return (
    <svg viewBox="-4 -4 408 408" role="img" aria-label="North Indian style chart" className="w-full max-w-sm">
      <rect x="0" y="0" width="400" height="400" fill="#fffaf6" stroke="#8a1c33" strokeWidth="2" />
      {NORTH_HOUSES.map((h, i) => (
        <polygon key={i} points={h.poly} fill={i === 0 ? "#fbe4e6" : "none"} stroke="#c9435a" strokeWidth="1.4" />
      ))}
      {NORTH_HOUSES.map((h, i) => {
        const sign = ((data.asc + i) % 12) + 1;
        const [x, y] = h.label;
        const list = houses[i].join(" ");
        return (
          <g key={`t${i}`} textAnchor="middle" fontFamily="var(--font-poppins), sans-serif">
            <text x={x} y={y - (list ? 8 : 0)} fontSize="13" fill="#a8a29e">{sign}</text>
            {list && <text x={x} y={y + 10} fontSize="15" fontWeight="600" fill="#5a1627">{list}</text>}
            {i === 0 && <text x={x} y={y + 30} fontSize="12" fontWeight="600" fill="#8a1c33">Asc</text>}
          </g>
        );
      })}
    </svg>
  );
}

// Fixed sign positions in a South Indian chart (row, col) for Aries..Pisces.
const SOUTH_POS: [number, number][] = [
  [0, 1], [0, 2], [0, 3], [1, 3], [2, 3], [3, 3], [3, 2], [3, 1], [3, 0], [2, 0], [1, 0], [0, 0],
];

function SouthChart({ data }: { data: ChartData }) {
  const bySign = planetsBySign(data);
  const cell = 100;
  return (
    <svg viewBox="-4 -4 408 408" role="img" aria-label="South Indian style chart" className="w-full max-w-sm">
      <rect x="0" y="0" width="400" height="400" fill="#fffaf6" stroke="#8a1c33" strokeWidth="2" />
      {SOUTH_POS.map(([r, c], s) => {
        const x = c * cell, y = r * cell;
        const isAsc = s === data.asc;
        return (
          <g key={s} fontFamily="var(--font-poppins), sans-serif">
            <rect x={x} y={y} width={cell} height={cell} fill={isAsc ? "#fbe4e6" : "none"} stroke="#c9435a" strokeWidth="1.4" />
            {isAsc && <line x1={x} y1={y} x2={x + 22} y2={y + 22} stroke="#8a1c33" strokeWidth="1.4" />}
            <text x={x + cell / 2} y={y + 16} textAnchor="middle" fontSize="11" fill="#a8a29e">{SIGNS[s].slice(0, 3)}</text>
            <text x={x + cell / 2} y={y + 56} textAnchor="middle" fontSize="15" fontWeight="600" fill="#5a1627">{bySign[s].join(" ")}</text>
            {isAsc && <text x={x + cell / 2} y={y + 80} textAnchor="middle" fontSize="12" fontWeight="600" fill="#8a1c33">Asc</text>}
          </g>
        );
      })}
    </svg>
  );
}

const tab = (on: boolean) =>
  `cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition ${on ? "bg-maroon-700 text-white shadow-sm" : "text-stone-600 hover:bg-maroon-50"}`;

export default function ChartPair({ title, rashi, navamsa }: { title: string; rashi: ChartData; navamsa: ChartData }) {
  const [style, setStyle] = useState<"north" | "south">("north");
  const Chart = style === "north" ? NorthChart : SouthChart;
  return (
    <div className="rounded-3xl border border-maroon-100 bg-white/85 p-5 shadow-lg shadow-maroon-900/5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-serif text-2xl font-bold text-maroon-900">{title}</h3>
        <div className="flex gap-1 rounded-full border border-maroon-100 bg-white p-1" role="tablist" aria-label="Chart style">
          <button role="tab" aria-selected={style === "north"} className={tab(style === "north")} onClick={() => setStyle("north")}>North Indian</button>
          <button role="tab" aria-selected={style === "south"} className={tab(style === "south")} onClick={() => setStyle("south")}>South Indian</button>
        </div>
      </div>
      <div className="mt-5 grid gap-6 sm:grid-cols-2">
        <figure className="flex flex-col items-center">
          <Chart data={rashi} />
          <figcaption className="mt-2 text-sm font-medium text-stone-600">Rashi chart (D1)</figcaption>
        </figure>
        <figure className="flex flex-col items-center">
          <Chart data={navamsa} />
          <figcaption className="mt-2 text-sm font-medium text-stone-600">Navamsa chart (D9)</figcaption>
        </figure>
      </div>
    </div>
  );
}
