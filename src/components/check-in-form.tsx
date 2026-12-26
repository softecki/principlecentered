"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { Check, Minus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import {
  categoryLabels,
  categoryOrder,
  loadCheckIn,
  measures,
  saveCheckIn,
  todayISO,
  type CheckIn,
  type Mark,
} from "@/lib/progress";
import { useIsClient } from "@/lib/use-client";

const statuses: { value: Exclude<Mark, null>; label: string; className: string; icon: typeof Check }[] = [
  { value: "practiced", label: "Did right", className: "is-practiced", icon: Check },
  { value: "missed", label: "Missed", className: "is-missed", icon: X },
  { value: "skipped", label: "N/A", className: "is-skipped", icon: Minus },
];

export function CheckInForm() {
  const params = useSearchParams();
  const ready = useIsClient();
  const requested = params.get("date") || undefined;
  const [dateOverride, setDate] = useState<string | null>(null);
  const [draft, setDraft] = useState<CheckIn | null>(null);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const date = dateOverride ?? requested ?? (ready ? todayISO() : null);
  const entry = draft && date && draft.date === date ? draft : ready && date ? loadCheckIn(date) : null;

  const groups = useMemo(
    () => categoryOrder.map((category) => ({ category, label: categoryLabels[category], items: measures.filter((measure) => measure.category === category) })),
    [],
  );

  if (!date || !entry) return <p className="progress-loading">Loading today&apos;s check-in…</p>;

  const current = entry;
  const practiced = Object.values(current.items).filter((value) => value === "practiced").length;
  const missed = Object.values(current.items).filter((value) => value === "missed").length;
  const rated = practiced + missed;

  function update(next: CheckIn) {
    setDraft(next);
    setSavedAt(null);
  }

  function markCategory(category: string, value: Mark) {
    const items = { ...current.items };
    for (const measure of measures.filter((item) => item.category === category)) items[measure.id] = value;
    update({ ...current, items });
  }

  return (
    <div className="checkin-form">
      <div className="checkin-toolbar">
        <label className="date-field">
          <span>Date</span>
          <input
            type="date"
            value={date}
            onChange={(event) => {
              setDate(event.target.value);
              setDraft(null);
              setSavedAt(null);
            }}
          />
        </label>
        <div className="checkin-summary">
          <span>{practiced} practiced</span>
          <span>{missed} missed</span>
          <span>{rated} rated</span>
        </div>
      </div>

      <section className="checkin-section">
        <div className="checkin-section-head">
          <h2>Morning identity practice</h2>
        </div>
        <label className="morning-row">
          <Checkbox
            checked={current.morningCompleted}
            onCheckedChange={(checked) => update({ ...current, morningCompleted: checked === true })}
          />
          <span>I completed my Morning Identity Reading and chose to live by my principles today.</span>
        </label>
      </section>

      {groups.map((group) => (
        <section className="checkin-section" key={group.category}>
          <div className="checkin-section-head">
            <h2>{group.label}</h2>
            <div className="bulk-actions">
              <button type="button" onClick={() => markCategory(group.category, "practiced")}>
                Mark all practiced
              </button>
              <button type="button" onClick={() => markCategory(group.category, "missed")}>
                Mark all missed
              </button>
            </div>
          </div>
          <div className="measure-list">
            {group.items.map((measure) => (
              <div className="measure-row" key={measure.id}>
                <div className="measure-copy">
                  <p>{measure.label}</p>
                  {measure.help ? <span>{measure.help}</span> : null}
                </div>
                <div className="status-toggle" role="group" aria-label="Mark progress">
                  {statuses.map((status) => {
                    const Icon = status.icon;
                    const active = current.items[measure.id] === status.value;
                    return (
                      <button
                        key={status.value}
                        type="button"
                        className={`status-btn ${status.className}${active ? " is-active" : ""}`}
                        aria-pressed={active}
                        onClick={() => update({ ...current, items: { ...current.items, [measure.id]: active ? null : status.value } })}
                      >
                        <Icon className="size-3.5" aria-hidden="true" />
                        <span>{status.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}

      <section className="checkin-section">
        <div className="checkin-section-head">
          <h2>What went right and wrong</h2>
        </div>
        <div className="notes-grid">
          <label>
            <span>What I did right today</span>
            <Textarea
              rows={5}
              value={current.didRight}
              onChange={(event) => update({ ...current, didRight: event.target.value })}
              placeholder="Name concrete actions, conversations, and choices that reflected your principles."
            />
          </label>
          <label>
            <span>What I did wrong / missed</span>
            <Textarea
              rows={5}
              value={current.didWrong}
              onChange={(event) => update({ ...current, didWrong: event.target.value })}
              placeholder="Be honest without self-punishment. Name the gap and what you will practice tomorrow."
            />
          </label>
          <label className="notes-full">
            <span>Additional notes</span>
            <Textarea
              rows={4}
              value={current.notes}
              onChange={(event) => update({ ...current, notes: event.target.value })}
              placeholder="Context, emotions, lessons, commitments for tomorrow."
            />
          </label>
        </div>
      </section>

      <div className="checkin-actions">
        <Button
          type="button"
          onClick={() => {
            const saved = saveCheckIn(current).find((item) => item.date === current.date);
            if (saved) setDraft(saved);
            setSavedAt(new Date().toLocaleTimeString());
          }}
        >
          Save today&apos;s progress
        </Button>
        <Link href="/progress/report" className="cover-cta-secondary" style={{ color: "inherit", borderColor: "var(--line)", background: "white" }}>
          Generate report
        </Link>
        {savedAt ? <p className="save-note">Saved at {savedAt}. Stored on this device.</p> : null}
      </div>
    </div>
  );
}
