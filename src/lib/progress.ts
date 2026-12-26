export type Mark = "practiced" | "missed" | "skipped" | null;

export type Measure = {
  id: string;
  category: "principles" | "reflection" | "conduct" | "life";
  label: string;
  help?: string;
};

export type CheckIn = {
  date: string;
  morningCompleted: boolean;
  items: Record<string, Mark>;
  didRight: string;
  didWrong: string;
  notes: string;
  updatedAt: string;
};

export const categoryLabels = {
  principles: "Seven Foundational Principles",
  reflection: "Evening Self-Reflection",
  conduct: "Personal Code of Conduct",
  life: "Life Governance Areas",
} as const;

export const categoryOrder = ["principles", "reflection", "conduct", "life"] as const;

export const measures: Measure[] = [
  { id: "principle-integrity", category: "principles", label: "Integrity — I told the truth and aligned my actions with my words", help: "Kept promises, avoided deception, protected trust" },
  { id: "principle-responsibility", category: "principles", label: "Responsibility — I took ownership of my choices and responses", help: "Focused on what I could influence instead of blaming" },
  { id: "principle-discipline", category: "principles", label: "Discipline — I governed myself instead of following impulse", help: "Routines, delayed gratification, finished commitments" },
  { id: "principle-humility", category: "principles", label: "Humility — I remained teachable and open to correction", help: "Listened, admitted limits, gave credit" },
  { id: "principle-compassion", category: "principles", label: "Compassion — I treated people with dignity and humanity", help: "Kindness with healthy boundaries" },
  { id: "principle-courage", category: "principles", label: "Courage — I did what was right even when it was uncomfortable", help: "Hard conversations, necessary decisions, stood against wrongdoing" },
  { id: "principle-wisdom", category: "principles", label: "Wisdom — I thought before acting and sought the right decision", help: "Long-term consequences, facts over assumptions, paused when needed" },
  { id: "reflection-integrity", category: "reflection", label: "Did I act with integrity today?" },
  { id: "reflection-responsibility", category: "reflection", label: "Did I take responsibility for my actions?" },
  { id: "reflection-discipline", category: "reflection", label: "Did I demonstrate discipline?" },
  { id: "reflection-respect", category: "reflection", label: "Did I treat people with respect?" },
  { id: "reflection-listen", category: "reflection", label: "Did I listen and seek to understand?" },
  { id: "reflection-emotions", category: "reflection", label: "Did I keep emotions from controlling my decisions?" },
  { id: "reflection-commitments", category: "reflection", label: "Did I honour my commitments?" },
  { id: "reflection-contribute", category: "reflection", label: "Did I contribute something meaningful?" },
  { id: "conduct-no-lie", category: "conduct", label: "I did not lie to protect my ego" },
  { id: "conduct-promises", category: "conduct", label: "I did not make promises carelessly" },
  { id: "conduct-anger", category: "conduct", label: "I did not allow anger to determine my behaviour" },
  { id: "conduct-emotions", category: "conduct", label: "I did not make important decisions only to satisfy temporary emotions" },
  { id: "conduct-money", category: "conduct", label: "I did not compromise integrity for money" },
  { id: "conduct-status", category: "conduct", label: "I did not disrespect people because of their status" },
  { id: "conduct-busy", category: "conduct", label: "I did not confuse being busy with being productive" },
  { id: "conduct-blame", category: "conduct", label: "I did not blame others for decisions I made" },
  { id: "conduct-learning", category: "conduct", label: "I did not stop learning because of achievement" },
  { id: "conduct-control", category: "conduct", label: "I did not seek to control what I cannot control" },
  { id: "conduct-conversations", category: "conduct", label: "I did not avoid difficult conversations that needed to happen" },
  { id: "conduct-fear", category: "conduct", label: "I did not allow fear to prevent responsible action" },
  { id: "conduct-use-people", category: "conduct", label: "I did not use people merely for personal benefit" },
  { id: "conduct-arrogance", category: "conduct", label: "I did not allow success to produce arrogance" },
  { id: "conduct-failure", category: "conduct", label: "I did not allow failure to destroy my confidence" },
  { id: "conduct-boundaries", category: "conduct", label: "I respected boundaries, including my own" },
  { id: "conduct-mistakes", category: "conduct", label: "I corrected my mistakes" },
  { id: "conduct-health", category: "conduct", label: "I protected my health and well-being" },
  { id: "conduct-trust", category: "conduct", label: "I treated trust as a responsibility" },
  { id: "conduct-examine", category: "conduct", label: "I examined whether my actions reflected my principles" },
  { id: "life-self", category: "life", label: "Relationship with myself — growth, self-respect, no false identity" },
  { id: "life-thinking", category: "life", label: "Thinking — questioned assumptions and guided my attention" },
  { id: "life-emotions", category: "life", label: "Emotional intelligence — felt fully without being ruled" },
  { id: "life-relationships", category: "life", label: "Relationships and love — honesty, respect, healthy boundaries" },
  { id: "life-family", category: "life", label: "Family and social responsibility — dependable and patient" },
  { id: "life-business", category: "life", label: "Business and professional life — quality, fairness, integrity" },
  { id: "life-leadership", category: "life", label: "Leadership — example, clarity, empowerment" },
  { id: "life-financial", category: "life", label: "Financial life — intentional spending and honest stewardship" },
  { id: "life-health", category: "life", label: "Physical health — movement, food, sleep, rest" },
  { id: "life-spiritual", category: "life", label: "Spiritual and moral life — purpose, conscience, gratitude" },
  { id: "life-time", category: "life", label: "Time — prioritized what matters over distraction" },
  { id: "life-failure", category: "life", label: "Hardship response — learned without bitterness" },
  { id: "life-recognition", category: "life", label: "Success and recognition — humble and responsible" },
  { id: "life-society", category: "life", label: "Contribution to society — created value beyond myself" },
];

const STORAGE_KEY = "pcp-progress-v1";

export function todayISO(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function shiftISO(daysAgo: number, from = new Date()): string {
  const date = new Date(from);
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() - daysAgo);
  return todayISO(date);
}

export function emptyCheckIn(date: string): CheckIn {
  return {
    date,
    morningCompleted: false,
    items: Object.fromEntries(measures.map((measure) => [measure.id, null])),
    didRight: "",
    didWrong: "",
    notes: "",
    updatedAt: new Date().toISOString(),
  };
}

export function loadCheckIns(): CheckIn[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CheckIn[];
    return Array.isArray(parsed) ? parsed.sort((a, b) => b.date.localeCompare(a.date)) : [];
  } catch {
    return [];
  }
}

export function loadCheckIn(date: string): CheckIn {
  return loadCheckIns().find((entry) => entry.date === date) ?? emptyCheckIn(date);
}

export function saveCheckIn(entry: CheckIn): CheckIn[] {
  const next = [{ ...entry, updatedAt: new Date().toISOString() }, ...loadCheckIns().filter((item) => item.date !== entry.date)].sort(
    (a, b) => b.date.localeCompare(a.date),
  );
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function exportCheckIns(): string {
  return JSON.stringify(loadCheckIns(), null, 2);
}

export function percent(value: number): string {
  return `${Math.round(value * 100)}%`;
}

export function summarize(entries: CheckIn[], startDate: string, endDate: string) {
  const inRange = entries.filter((entry) => entry.date >= startDate && entry.date <= endDate);
  let practicedTotal = 0;
  let missedTotal = 0;
  let skippedTotal = 0;

  const byItem = measures.map((measure) => {
    const practiced = inRange.filter((entry) => entry.items[measure.id] === "practiced").length;
    const missed = inRange.filter((entry) => entry.items[measure.id] === "missed").length;
    const skipped = inRange.filter((entry) => entry.items[measure.id] === "skipped").length;
    practicedTotal += practiced;
    missedTotal += missed;
    skippedTotal += skipped;
    const rated = practiced + missed;
    return { item: measure, practiced, missed, skipped, rated, practiceRate: rated === 0 ? 0 : practiced / rated };
  });

  const byCategory = categoryOrder.map((category) => {
    const rows = byItem.filter((row) => row.item.category === category);
    const practiced = rows.reduce((sum, row) => sum + row.practiced, 0);
    const missed = rows.reduce((sum, row) => sum + row.missed, 0);
    const rated = practiced + missed;
    return { category, label: categoryLabels[category], practiced, missed, practiceRate: rated === 0 ? 0 : practiced / rated };
  });

  const ratedItems = byItem.filter((row) => row.rated >= 1);
  const strongest = [...ratedItems].sort((a, b) => b.practiceRate - a.practiceRate || b.practiced - a.practiced).slice(0, 5);
  const weakest = [...ratedItems]
    .filter((row) => row.missed > 0)
    .sort((a, b) => a.practiceRate - b.practiceRate || b.missed - a.missed)
    .slice(0, 5);
  const rated = practicedTotal + missedTotal;

  const dates = new Set(entries.map((entry) => entry.date));
  let streak = 0;
  const cursor = new Date();
  for (;;) {
    if (!dates.has(todayISO(cursor))) break;
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return {
    rangeLabel: `${startDate} → ${endDate}`,
    daysLogged: inRange.length,
    morningDays: inRange.filter((entry) => entry.morningCompleted).length,
    practicedTotal,
    missedTotal,
    skippedTotal,
    overallPracticeRate: rated === 0 ? 0 : practicedTotal / rated,
    streak,
    byCategory,
    strongest,
    weakest,
    recentNotes: inRange
      .filter((entry) => entry.didRight || entry.didWrong || entry.notes)
      .slice(0, 10)
      .map((entry) => ({ date: entry.date, didRight: entry.didRight, didWrong: entry.didWrong, notes: entry.notes })),
  };
}
