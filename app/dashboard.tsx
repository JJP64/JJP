"use client";

import Link from "next/link";
import { useSyncExternalStore, type ReactNode } from "react";
import { Badge, type BadgeTone } from "./components/ui/badge";
import { Card } from "./components/ui/card";
import { EmptyState } from "./components/ui/empty-state";
import type { Comparison, NewsItem, Outcome, Scan } from "./lib/sample-data";

// Home dashboard (HMX-011): three blocks and a "new since your last visit" counter.

// ---- Last visit, kept in the browser (no database yet) ----

const LAST_VISIT_KEY = "hmx:lastVisit";

// Read once per page load: the previous visit date, then record this visit.
// "" means first visit; undefined means not read yet.
let previousVisit: string | undefined;

function readPreviousVisit(): string {
  if (previousVisit === undefined) {
    try {
      previousVisit = localStorage.getItem(LAST_VISIT_KEY) ?? "";
      localStorage.setItem(LAST_VISIT_KEY, new Date().toISOString());
    } catch {
      previousVisit = ""; // storage blocked: treat as a first visit
    }
  }
  return previousVisit;
}

const noSubscription = () => () => {};

// null while rendering on the server, before the browser value is known.
function usePreviousVisit(): string | null {
  return useSyncExternalStore(noSubscription, readPreviousVisit, () => null);
}

function isNew(date: string, previous: string | null): boolean {
  if (previous === null) return false;
  if (previous === "") return true;
  return Date.parse(date) > Date.parse(previous);
}

// ---- Formatting ----

const dateFormat = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "short",
  timeZone: "Europe/Paris",
});
const dateTimeFormat = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "long",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Paris",
});

const outcomes: Record<Outcome, { label: string; tone: BadgeTone }> = {
  better: { label: "APEM meilleur", tone: "success" },
  equivalent: { label: "Équivalent", tone: "warning" },
  worse: { label: "APEM inférieur", tone: "danger" },
};

function latest<T extends { date: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => Date.parse(b.date) - Date.parse(a.date)).slice(0, 3);
}

// ---- Building blocks ----

type BlockProps = {
  title: string;
  newCount: number;
  footer: ReactNode;
  isEmpty: boolean;
  empty: ReactNode; // shown instead of the list when there is nothing to show (HMX-013)
  children: ReactNode;
};

function Block({ title, newCount, footer, isEmpty, empty, children }: BlockProps) {
  return (
    <Card className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-1">
        <h2 className="text-base font-semibold text-gray-900">{title}</h2>
        {newCount > 0 && <Badge tone="accent">{newCount} nouv.</Badge>}
      </div>
      {isEmpty ? (
        <div className="flex flex-1 items-center justify-center">{empty}</div>
      ) : (
        <ul className="mt-2 flex-1 divide-y divide-gray-200">{children}</ul>
      )}
      <div className="mt-2 border-t border-gray-200 pt-2 text-sm">{footer}</div>
    </Card>
  );
}

function Row({ isNewItem, children }: { isNewItem: boolean; children: ReactNode }) {
  return (
    <li className="flex items-start justify-between gap-2 py-1">
      <div className="min-w-0">{children}</div>
      {isNewItem && <Badge tone="accent" className="shrink-0">Nouveau</Badge>}
    </li>
  );
}

function SeeAll({ href }: { href: string }) {
  return (
    <Link href={href} className="font-medium text-accent hover:underline">
      Tout voir →
    </Link>
  );
}

// ---- Dashboard ----

type DashboardProps = {
  news: NewsItem[];
  comparisons: Comparison[];
  scans: Scan[];
};

export default function Dashboard({ news, comparisons, scans }: DashboardProps) {
  const previous = usePreviousVisit();

  const newNews = news.filter((item) => isNew(item.date, previous)).length;
  const newComparisons = comparisons.filter((item) => isNew(item.date, previous)).length;
  const newScans = scans.filter((item) => isNew(item.date, previous)).length;
  const total = newNews + newComparisons + newScans;

  let summary: string | null = null;
  if (previous === "") {
    summary = `Première visite : ${total} éléments à découvrir.`;
  } else if (previous) {
    const since = dateTimeFormat.format(new Date(previous));
    summary =
      total > 0
        ? `${total} nouveauté${total > 1 ? "s" : ""} depuis votre dernière visite (${since}).`
        : `Aucune nouveauté depuis votre dernière visite (${since}).`;
  }

  return (
    <>
      <div className="mt-2 flex min-h-5 flex-wrap items-center gap-1" aria-live="polite">
        {summary && (
          <p className="text-sm font-medium text-gray-900">
            {total > 0 && <span className="mr-1 inline-block h-1 w-1 rounded-full bg-accent align-middle" />}
            {summary}
          </p>
        )}
        <Badge tone="warning">Données d&apos;exemple</Badge>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-3">
        <Block
          title="Dernières actus concurrents"
          newCount={newNews}
          footer={<SeeAll href="/veille" />}
          isEmpty={news.length === 0}
          empty={
            <EmptyState
              title="Aucune actualité pour l'instant"
              description="Les actualités apparaîtront ici dès que des sources de veille seront suivies."
            />
          }
        >
          {latest(news).map((item) => (
            <Row key={item.id} isNewItem={isNew(item.date, previous)}>
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                {item.competitor} · {dateFormat.format(new Date(item.date))}
              </p>
              <p className="text-sm text-gray-900">{item.title}</p>
            </Row>
          ))}
        </Block>

        <Block
          title="Comparatifs récents"
          newCount={newComparisons}
          footer={<SeeAll href="/comparateur" />}
          isEmpty={comparisons.length === 0}
          empty={
            <EmptyState
              title="Aucun comparatif pour l'instant"
              description="Importez une datasheet concurrente pour la comparer aux produits APEM."
            />
          }
        >
          {latest(comparisons).map((item) => (
            <Row key={item.id} isNewItem={isNew(item.date, previous)}>
              <p className="text-sm font-medium text-gray-900">{item.apemProduct}</p>
              <p className="text-sm text-gray-600">vs {item.competitorProduct}</p>
              <div className="mt-1 flex items-center gap-1">
                <Badge tone={outcomes[item.outcome].tone}>{outcomes[item.outcome].label}</Badge>
                <span className="text-xs text-gray-500">{dateFormat.format(new Date(item.date))}</span>
              </div>
            </Row>
          ))}
        </Block>

        <Block
          title="Derniers scans"
          newCount={newScans}
          isEmpty={scans.length === 0}
          empty={
            <EmptyState
              title="Aucun scan pour l'instant"
              description="Photographiez une HMI pour l'identifier."
            />
          }
          footer={
            <Link href="/camera" className="font-medium text-accent hover:underline">
              Tester la caméra →
            </Link>
          }
        >
          {latest(scans).map((item) => (
            <Row key={item.id} isNewItem={isNew(item.date, previous)}>
              <p className="text-sm font-medium text-gray-900">{item.hmiType}</p>
              <p className="text-sm text-gray-600">
                {item.manufacturer
                  ? `Fabricant probable : ${item.manufacturer} (${item.confidence} %)`
                  : "Fabricant : inconnu"}
              </p>
              <p className="text-xs text-gray-500">{dateFormat.format(new Date(item.date))}</p>
            </Row>
          ))}
        </Block>
      </div>
    </>
  );
}
