// Helpers that turn the backend's chart + match JSON into things the result page can show.
// Everything here is derived from the API response; nothing is stored or sent anywhere.

export const SIGNS = [
  "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
  "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces",
];

export const ABBR: Record<string, string> = {
  Sun: "Su", Moon: "Mo", Mars: "Ma", Mercury: "Me", Jupiter: "Ju",
  Venus: "Ve", Saturn: "Sa", Rahu: "Ra", Ketu: "Ke",
};

const ELEMENTS: Record<string, "Fire" | "Earth" | "Air" | "Water"> = {
  Aries: "Fire", Leo: "Fire", Sagittarius: "Fire",
  Taurus: "Earth", Virgo: "Earth", Capricorn: "Earth",
  Gemini: "Air", Libra: "Air", Aquarius: "Air",
  Cancer: "Water", Scorpio: "Water", Pisces: "Water",
};
export const elementOf = (sign: string) => ELEMENTS[sign];

export const ELEMENT_NOTE: Record<string, string> = {
  Fire: "acts quickly and with enthusiasm",
  Earth: "prefers practical, steady steps",
  Air: "thinks things through and talks them out",
  Water: "feels first and reads the mood",
};

export const MOON_TRAIT: Record<string, string> = {
  Aries: "Quick to react and quick to recover. You like a direct answer.",
  Taurus: "Steady and comfort-loving. Change feels easier when you have time to settle in.",
  Gemini: "Curious and talkative. You relax when there is something new to think about.",
  Cancer: "Protective and sensitive. Home and familiar people are your anchor.",
  Leo: "Warm and proud. You feel best when your effort is noticed.",
  Virgo: "Careful and practical. You show care through useful, thoughtful acts.",
  Libra: "Fair-minded and peace-seeking. You like to hear both sides before deciding.",
  Scorpio: "Intense and private. You value honesty and dislike half answers.",
  Sagittarius: "Open and optimistic. You need room to explore and grow.",
  Capricorn: "Responsible and reserved. You build trust slowly and keep your word.",
  Aquarius: "Independent and thoughtful. You value space and friendship in a partner.",
  Pisces: "Gentle and imaginative. You pick up on moods and need quiet time to recharge.",
};

export const DASHA_FOCUS: Record<string, string> = {
  Sun: "identity, recognition and responsibility",
  Moon: "feelings, home and family",
  Mars: "energy, action and effort",
  Mercury: "learning, talking and business",
  Jupiter: "growth, guidance and learning",
  Venus: "relationships, comfort and the arts",
  Saturn: "discipline, duty and patience",
  Rahu: "new ventures and unfamiliar paths",
  Ketu: "letting go and inner focus",
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export function fmtDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export function currentPeriod(chart: any, today: string) {
  const maha = chart.dasha.find((d: any) => d.start <= today && d.end >= today);
  const antar = maha?.antardashas?.find((a: any) => a.start <= today && a.end >= today);
  return { maha, antar };
}

// ---- Manglik ---------------------------------------------------------------
const MANGAL_HOUSES = [1, 2, 4, 7, 8, 12];
const houseFrom = (planetSign: number, refSign: number) => ((planetSign - refSign + 12) % 12) + 1;

export function manglik(chart: any) {
  const mars = chart.planets.Mars;
  const refs = [
    { ref: "the rising sign", sign: chart.ascendant.sign_index },
    { ref: "the Moon", sign: chart.planets.Moon.sign_index },
    { ref: "Venus", sign: chart.planets.Venus.sign_index },
  ].map((r) => {
    const house = houseFrom(mars.sign_index, r.sign);
    return { ref: r.ref, house, counts: MANGAL_HOUSES.includes(house) };
  });
  const count = refs.filter((r) => r.counts).length;
  const softeners: string[] = [];
  if (count > 0) {
    if (mars.sign_index === 0 || mars.sign_index === 7) softeners.push("Mars is in its own sign");
    if (mars.sign_index === 9) softeners.push("Mars is exalted in Capricorn");
    const jupDiff = (mars.sign_index - chart.planets.Jupiter.sign_index + 12) % 12;
    if ([0, 4, 6, 8].includes(jupDiff)) softeners.push("Jupiter joins or aspects Mars");
  }
  return { level: ["None", "Low", "Medium", "High"][count], count, marsSign: mars.sign, refs, softeners };
}

// ---- Navamsa + chart layout -----------------------------------------------
export const navamsaSign = (lon: number) => Math.floor(((lon % 360) * 9) / 30) % 12;

export type ChartData = { asc: number; planetSigns: Record<string, number> };

export function rashiData(chart: any): ChartData {
  const planetSigns: Record<string, number> = {};
  for (const [name, p] of Object.entries<any>(chart.planets)) planetSigns[name] = p.sign_index;
  return { asc: chart.ascendant.sign_index, planetSigns };
}

export function navamsaData(chart: any): ChartData {
  const planetSigns: Record<string, number> = {};
  for (const [name, p] of Object.entries<any>(chart.planets)) planetSigns[name] = navamsaSign(p.longitude);
  return { asc: navamsaSign(chart.ascendant.longitude), planetSigns };
}

export function planetsBySign(d: ChartData) {
  const out: string[][] = Array.from({ length: 12 }, () => []);
  for (const [n, s] of Object.entries(d.planetSigns)) out[s].push(ABBR[n]);
  return out;
}

export function planetsByHouse(d: ChartData) {
  const bySign = planetsBySign(d);
  return Array.from({ length: 12 }, (_, h) => bySign[(d.asc + h) % 12]);
}

// ---- Koota explanations ----------------------------------------------------
type KootaInfo = { theme: string; measures: string; full: string; mid: string; low: string; ask: string; easy: string };

export const KOOTA_INFO: Record<string, KootaInfo> = {
  Varna: {
    theme: "Ego balance & mutual respect",
    measures: "Compares the traditional varna group of each Moon sign. It is a chart label used to reflect on temperament and respect, not a judgement of anyone's caste or worth.",
    full: "Full marks here. The pairing leaves room for each of you to feel respected when your roles or responsibilities differ.",
    mid: "Partly supportive. Make sure both of you feel heard when you disagree on who decides what.",
    low: "No points here. Pay attention to whether one of you tends to lead while the other stays quiet.",
    ask: "How do we make decisions when we see a situation differently?",
    easy: "Mutual respect when your roles differ is a good foundation.",
  },
  Vashya: {
    theme: "Attraction & taking the lead",
    measures: "Compares how the Moon-sign groups respond to each other's influence. Think of it as who suggests a plan and how freely the other can shape it.",
    full: "Full marks. You are likely to adapt to each other's suggestions without much friction.",
    mid: "Some natural give and take. One of you may steer a little more than the other.",
    low: "No points here. You may steer plans at different speeds. Pause before reading a quick yes as agreement.",
    ask: "Where would each of us like to take the lead more often?",
    easy: "You adapt to each other's suggestions easily.",
  },
  Tara: {
    theme: "Rhythm & mutual support",
    measures: "Counts the distance from each birth star to the other. A traditional way of looking at how two people support each other through changing routines.",
    full: "Full marks. Both directions score well, so you may notice easily when the other needs a hand.",
    mid: "One direction scores better than the other. One of you may find it easier to support the other than the reverse.",
    low: "No points here. Changing routines may land differently on each of you, so check in before assuming.",
    ask: "What does support look like for each of us on a hard week?",
    easy: "You tend to notice when the other needs support.",
  },
  Yoni: {
    theme: "Comfort with closeness",
    measures: "Each birth star has a traditional animal symbol. The pairing compares instincts around affection, privacy and physical closeness.",
    full: "Full marks. Your instincts around affection and closeness line up naturally.",
    mid: "Some common ground, with room for different ways of showing affection.",
    low: "Few points here. You may express affection very differently, so say what feels good rather than guessing.",
    ask: "What makes each of us feel close, and what feels like too much?",
    easy: "Your instincts around affection are well matched.",
  },
  "Graha Maitri": {
    theme: "Friendship & getting each other",
    measures: "Compares the planets that rule the two Moon signs. A way to think about ease of conversation and how you work through a difference of opinion.",
    full: "Full marks. The two Moon-sign rulers work well together, so conversation may feel easy.",
    mid: "A workable friendship. You may need a little extra effort to see each other's point of view.",
    low: "Few points here. You may see the same situation very differently, so explain your reasoning, not just your conclusion.",
    ask: "When we disagree, what helps us understand each other first?",
    easy: "Conversation and friendship come easily to you.",
  },
  Gana: {
    theme: "Everyday temperament",
    measures: "Compares the temperament group of each birth star: Deva (gentle), Manushya (balanced) or Rakshasa (intense). It looks at how each of you reacts when the mood changes or plans fall through.",
    full: "Full marks. Your temperaments sit well together, and you may recognise each other's first reaction.",
    mid: "Different temperaments, but not a clash. Give each other a moment when plans change.",
    low: "No points here (a Gana dosha). Your first reactions may differ a lot. Agree on how to take a pause when things get heated.",
    ask: "How do we each react when plans fall through, and what helps?",
    easy: "Your temperaments recognise each other.",
  },
  Bhakoot: {
    theme: "Building a shared life",
    measures: "Counts from each Moon sign to the other around the zodiac. It focuses on home life, family ties and shared spending.",
    full: "Full marks. This Moon-sign distance supports planning a home and family life together.",
    mid: "Partly supportive. Talk through money and family plans early.",
    low: "No points here (a Bhakoot dosha). Traditional exceptions may apply, so look at both charts together with an astrologer.",
    ask: "Which family and money plans should we agree on first?",
    easy: "Planning a shared home and family life should come naturally.",
  },
  Nadi: {
    theme: "Natural rhythms & energy",
    measures: "Sorts birth stars into three traditional groups. Use it as a conversation about rest and energy. Health and fertility need a real-world medical assessment.",
    full: "Full marks. Your groups differ, which this check rewards. You may bring different ways of recharging.",
    mid: "Partly supportive.",
    low: "No points here (a Nadi dosha), because you share the same group. Traditional exceptions may apply, so read both charts together with an astrologer.",
    ask: "What helps each of us recharge when we are both worn out?",
    easy: "Different ways of recharging balance each other.",
  },
};

export function kootaNote(name: string, score: number, max: number) {
  const info = KOOTA_INFO[name];
  return score >= max ? info.full : score <= 0 ? info.low : info.mid;
}
