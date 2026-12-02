import type { Metadata } from "next";

// A result is private to the person who asked for it; keep it out of search engines.
export const metadata: Metadata = {
  title: "Your match result",
  robots: { index: false, follow: false },
};

export default function ResultLayout({ children }: { children: React.ReactNode }) {
  return children;
}
