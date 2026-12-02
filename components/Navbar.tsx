"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Lotus from "@/components/Lotus";

const links = [
  { label: "Home", href: "/" },
  { label: "Kootas", href: "/#kootas" },
  { label: "Doshas", href: "/#doshas" },
  { label: "How it works", href: "/#how" },
];

const SECTION_IDS = ["kootas", "doshas", "how"];

export default function Navbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [active, setActive] = useState("home");

  // Scroll-spy: the active link is the last section whose top has passed just under the sticky bar.
  useEffect(() => {
    if (!onHome) return;
    const update = () => {
      let current = "home";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = id;
      }
      // At the very bottom the last section may be too short to reach the trigger line.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = SECTION_IDS[SECTION_IDS.length - 1];
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [onHome]);

  return (
    <header className="sticky top-0 z-40 border-b border-maroon-100/70 bg-[#fdf1ea]/85 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon-500">
          <Lotus className="w-10" />
          <span>
            <span className="block font-serif text-2xl font-bold leading-none text-maroon-800">Vedic Vaani</span>
            <span className="mt-0.5 hidden text-[11px] tracking-wide text-stone-500 sm:block">Match · Understand · Harmony</span>
          </span>
        </Link>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const on = onHome ? (l.href === "/" ? active === "home" : l.href === `/#${active}`) : false;
            return (
            <li key={l.label}>
              <Link
                href={l.href}
                aria-current={on ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon-500 ${on ? "bg-maroon-800 text-white" : "text-stone-700 hover:bg-maroon-50 hover:text-maroon-800"}`}
              >
                {l.label}
              </Link>
            </li>
            );
          })}
        </ul>
        <Link href="/#match" className="rounded-full bg-maroon-800 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-maroon-900/20 transition hover:-translate-y-0.5 hover:bg-maroon-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon-500 focus-visible:ring-offset-2">
          Get Started →
        </Link>
      </nav>
    </header>
  );
}
