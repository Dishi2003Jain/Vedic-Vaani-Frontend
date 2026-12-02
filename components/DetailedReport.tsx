"use client";

import { useEffect, useState } from "react";
import Report from "@/components/Report";
import { PrintSummary } from "@/components/ResultSections";
import { Birth, PayConfig, createOrder, getPayConfig, streamDetailedReport, verifyPayment } from "@/lib/api";

const INCLUDED = [
  "Every koota explained for your two charts",
  "Dosha analysis, with the traditional cancellation considerations that apply to this pair",
  "Manglik for both, and each partner's running periods",
  "Area-by-area guidance: communication, family, money and home, affection",
  "A six-question conversation plan to work through together",
  "About 1,800 words, as a PDF you can keep and share",
];

const STORE = "gunmilan:access";

function loadRazorpay(): Promise<any> {
  return new Promise((resolve, reject) => {
    if ((window as any).Razorpay) return resolve((window as any).Razorpay);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve((window as any).Razorpay);
    s.onerror = () => reject(new Error("Could not load the payment window. Check your connection and try again."));
    document.body.appendChild(s);
  });
}

export default function DetailedReport({ bride, groom, brideName, groomName, match }: {
  bride: Birth; groom: Birth; brideName: string; groomName: string; match: any;
}) {
  const [config, setConfig] = useState<PayConfig | null>(null);
  const [token, setToken] = useState("");
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");

  // A payment unlocks the report for this exact couple only; remember it for this browser tab.
  const coupleKey = JSON.stringify([bride.name, bride.date, bride.time, bride.lat, bride.lon, groom.name, groom.date, groom.time, groom.lat, groom.lon]);

  useEffect(() => {
    getPayConfig().then(setConfig).catch(() => setConfig({ enabled: false, key_id: "", amount: 19900, currency: "INR" }));
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE) || "null");
      if (saved?.key === coupleKey) setToken(saved.token);
    } catch { /* ignore a corrupt value */ }
  }, [coupleKey]);

  const price = config ? `₹${Math.round(config.amount / 100)}` : "₹199";

  async function pay() {
    setError(""); setPaying(true);
    try {
      const [order, Razorpay] = await Promise.all([createOrder(bride, groom), loadRazorpay()]);
      const rzp = new Razorpay({
        key: order.key_id,
        order_id: order.order_id,
        amount: order.amount,
        currency: order.currency,
        name: "Vedic Vaani",
        description: `Detailed report: ${brideName} & ${groomName}`,
        theme: { color: "#8a1c33" },
        handler: async (resp: any) => {
          try {
            const { access_token } = await verifyPayment(bride, groom, resp);
            sessionStorage.setItem(STORE, JSON.stringify({ key: coupleKey, token: access_token }));
            setToken(access_token);
          } catch (e: any) {
            setError(`${e.message} If money was deducted, keep your payment id (${resp?.razorpay_payment_id}) and contact support.`);
          } finally { setPaying(false); }
        },
        modal: { ondismiss: () => setPaying(false) },
      });
      rzp.on("payment.failed", (r: any) => { setError(r?.error?.description || "The payment did not go through."); setPaying(false); });
      rzp.open();
    } catch (e: any) {
      setError(e.message); setPaying(false);
    }
  }

  return (
    <div className="flex flex-col rounded-3xl bg-gradient-to-br from-maroon-800 to-maroon-900 p-6 text-maroon-50 shadow-xl shadow-maroon-900/20 sm:p-8">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="rounded-full bg-amber-200 px-3 py-1 text-xs font-bold uppercase tracking-wider text-maroon-900">Detailed report</span>
          <h3 className="mt-3 font-serif text-3xl font-bold text-white">Go deeper on this match</h3>
        </div>
        <div className="text-right">
          <div className="font-serif text-4xl font-bold text-amber-200">{price}</div>
          <div className="text-xs text-maroon-200">one-time</div>
        </div>
      </div>
      <ul className="mt-5 space-y-2 text-sm">
        {INCLUDED.map((t) => (
          <li key={t} className="flex gap-2"><span className="text-amber-200" aria-hidden>✓</span><span>{t}</span></li>
        ))}
      </ul>

      {token ? (
        <div className="mt-6 rounded-2xl bg-white/95 p-1 text-stone-900">
          <p className="px-4 pt-3 text-sm font-semibold text-emerald-800">✓ Payment received. Thank you!</p>
          <Report
            label="Write my detailed report"
            expectedWords={1800}
            docTitle={`Vedic Vaani Detailed Report - ${brideName} & ${groomName}`}
            summary={<PrintSummary brideName={brideName} groomName={groomName} match={match} kicker="Vedic Vaani · Detailed Gun Milan report" />}
            stream={(lang, onText, signal) => streamDetailedReport(bride, groom, lang, token, onText, signal)}
          />
        </div>
      ) : (
        <div className="mt-6">
          <button
            onClick={pay}
            disabled={paying || !config?.enabled}
            className="w-full cursor-pointer rounded-full bg-amber-200 px-6 py-3.5 text-lg font-bold text-maroon-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-amber-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 focus-visible:ring-offset-2 focus-visible:ring-offset-maroon-900 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {paying ? "Opening payment…" : `Unlock for ${price}`}
          </button>
          {config && !config.enabled && <p className="mt-3 text-center text-sm text-amber-100">Online payment isn't set up on this server yet.</p>}
          {config?.enabled && (
            <p className="mt-3 text-center text-xs text-maroon-200">
              Payments are processed securely by Razorpay (UPI, cards, netbanking).
              {config.key_id.startsWith("rzp_test_") && " Test mode: no real money is charged."}
            </p>
          )}
          {error && <p role="alert" className="mt-3 rounded-xl bg-red-100 px-3 py-2 text-sm text-red-900">{error}</p>}
        </div>
      )}
    </div>
  );
}
