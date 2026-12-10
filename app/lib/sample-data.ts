// Made-up sample data for the home dashboard (HMX-011). Every name below is fictitious.
// Replace with real data once the news (HMX-035), comparison (HMX-054) and
// scanner (HMX-075) modules exist.

export type Outcome = "better" | "equivalent" | "worse";

export type NewsItem = {
  id: string;
  competitor: string;
  title: string;
  date: string; // ISO date
};

export type Comparison = {
  id: string;
  apemProduct: string;
  competitorProduct: string;
  outcome: Outcome;
  date: string;
};

export type Scan = {
  id: string;
  hmiType: string;
  manufacturer: string | null; // null = unknown, rather than a weak guess
  confidence: number | null; // 0–100
  date: string;
};

export const news: NewsItem[] = [
  { id: "n1", competitor: "Concurrent A", title: "Nouvelle gamme de joysticks compacts IP69K", date: "2026-12-09T10:00:00Z" },
  { id: "n2", competitor: "Concurrent B", title: "Partenariat annoncé avec un constructeur d'engins agricoles", date: "2026-12-08T14:30:00Z" },
  { id: "n3", competitor: "Concurrent C", title: "Présentation d'un joystick CAN J1939 au salon Exemple 2026", date: "2026-12-05T09:00:00Z" },
  { id: "n4", competitor: "Concurrent A", title: "Mise à jour de la documentation de la série J", date: "2026-11-28T16:00:00Z" },
];

export const comparisons: Comparison[] = [
  { id: "c1", apemProduct: "Joystick Exemple J-100", competitorProduct: "Concurrent A — JX-20", outcome: "better", date: "2026-12-09T08:00:00Z" },
  { id: "c2", apemProduct: "Joystick Exemple J-200", competitorProduct: "Concurrent B — Stick 4", outcome: "equivalent", date: "2026-12-04T11:00:00Z" },
  { id: "c3", apemProduct: "Joystick Exemple J-100", competitorProduct: "Concurrent C — Pro M", outcome: "worse", date: "2026-11-30T15:00:00Z" },
];

export const scans: Scan[] = [
  { id: "s1", hmiType: "Joystick multi-axes", manufacturer: "Concurrent B", confidence: 82, date: "2026-12-10T07:45:00Z" },
  { id: "s2", hmiType: "Bouton-poussoir lumineux", manufacturer: null, confidence: null, date: "2026-12-07T13:20:00Z" },
  { id: "s3", hmiType: "Clavier membrane", manufacturer: "Concurrent A", confidence: 64, date: "2026-12-02T10:10:00Z" },
];
