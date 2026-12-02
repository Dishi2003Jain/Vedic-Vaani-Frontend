export const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export type Birth = {
  name?: string;
  date: string;
  time: string;
  lat: number;
  lon: number;
  tz?: string;
  timeUnknown?: boolean; // chart is cast for noon; ascendant and houses are approximate
};

export type Place = { label: string; lat: number; lon: number; tz: string };

async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(typeof err.detail === "string" ? err.detail : `Request failed (${res.status})`);
  }
  return res.json();
}

export const getKundli = (b: Birth) => post<any>("/api/kundli", b);
export const getMatch = (bride: Birth, groom: Birth) => post<any>("/api/match", { bride, groom });
export const getForecastReport = (birth: Birth, year: number, lang: string) =>
  post<{ report_markdown: string }>("/api/report/forecast", { birth, year, lang });
export const getMatchReport = (bride: Birth, groom: Birth, lang: string) =>
  post<{ report_markdown: string }>("/api/report/match", { bride, groom, lang });

// Streams plain text as it is written. `onText` receives the full text so far.
async function streamText(
  path: string, body: unknown, onText: (full: string) => void, signal?: AbortSignal, headers: Record<string, string> = {},
): Promise<string> {
  const res = await fetch(`${API}${path}`, {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify(body),
    signal,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(typeof err.detail === "string" ? err.detail : `Request failed (${res.status})`);
  }
  const reader = res.body!.getReader();
  const decoder = new TextDecoder();
  let full = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    full += decoder.decode(value, { stream: true });
    onText(full);
  }
  full += decoder.decode();
  onText(full);
  return full;
}

export const streamMatchReport = (bride: Birth, groom: Birth, lang: string, onText: (t: string) => void, signal?: AbortSignal) =>
  streamText("/api/report/match/stream", { bride, groom, lang }, onText, signal);

export const streamDetailedReport = (bride: Birth, groom: Birth, lang: string, token: string, onText: (t: string) => void, signal?: AbortSignal) =>
  streamText("/api/report/detailed/stream", { bride, groom, lang }, onText, signal, { "x-access-token": token });

// ---- payments (the price and the unlock decision live on the server) ----
export type PayConfig = { enabled: boolean; key_id: string; amount: number; currency: string };
export type PayOrder = { order_id: string; amount: number; currency: string; key_id: string };
export const getPayConfig = async (): Promise<PayConfig> => (await fetch(`${API}/api/pay/config`)).json();
export const createOrder = (bride: Birth, groom: Birth) => post<PayOrder>("/api/pay/order", { bride, groom });
export const verifyPayment = (bride: Birth, groom: Birth, r: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) =>
  post<{ access_token: string }>("/api/pay/verify", { bride, groom, ...r });

// Free geocoding (no API key) for city autocomplete
export async function searchPlaces(q: string): Promise<Place[]> {
  if (q.trim().length < 3) return [];
  const res = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=6&language=en&format=json`,
  );
  const data = await res.json();
  return (data.results ?? []).map((r: any) => ({
    label: [r.name, r.admin1, r.country].filter(Boolean).join(", "),
    lat: r.latitude,
    lon: r.longitude,
    tz: r.timezone,
  }));
}
