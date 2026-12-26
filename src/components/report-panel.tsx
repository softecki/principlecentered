"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { exportCheckIns, loadCheckIns, percent, shiftISO, summarize, todayISO } from "@/lib/progress";
import { useIsClient } from "@/lib/use-client";

export function ReportPanel() {
  const ready = useIsClient();
  const entries = ready ? loadCheckIns() : [];
  const [startOverride, setStart] = useState<string | null>(null);
  const [endOverride, setEnd] = useState<string | null>(null);
  const [preset, setPreset] = useState("30");
  const start = startOverride ?? (ready ? shiftISO(29) : "");
  const end = endOverride ?? (ready ? todayISO() : "");

  const summary =
    !ready || !start || !end
      ? null
      : summarize(
          entries,
          ...(start <= end ? ([start, end] as const) : ([end, start] as const)),
        );

  if (!ready || !summary) return <p className="progress-loading">Building your progress report…</p>;

  function applyPreset(value: string) {
    setPreset(value);
    const today = todayISO();
    if (value === "all") {
      setStart(entries.at(-1)?.date || shiftISO(365));
      setEnd(today);
      return;
    }
    setStart(shiftISO(Number(value) - 1));
    setEnd(today);
  }

  return (
    <div className="report-panel">
      <section className="report-hero">
        <p className="philosophy-label">Step 3 · Review your practice</p>
        <h1 className="toc-heading">Progress Report</h1>
        <p className="toc-intro">Choose a start date and end date to measure how you lived your principles in that season. Use presets for speed, or pick exact dates on the calendar.</p>
      </section>
      <div className="report-toolbar no-print">
        <div className="date-range-panel">
          <label className="date-field">
            <span>Start date</span>
            <input type="date" value={start} max={end || undefined} onChange={(event) => { setPreset("custom"); setStart(event.target.value); }} />
          </label>
          <label className="date-field">
            <span>End date</span>
            <input type="date" value={end} min={start || undefined} onChange={(event) => { setPreset("custom"); setEnd(event.target.value); }} />
          </label>
          <div className="range-pills">
            {["7", "30", "90", "all"].map((value) => (
              <button key={value} type="button" className={`range-pill${preset === value ? " is-active" : ""}`} onClick={() => applyPreset(value)}>
                {value === "all" ? "All time" : `${value} days`}
              </button>
            ))}
          </div>
        </div>
        <div className="report-actions">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              const blob = new Blob([exportCheckIns()], { type: "application/json" });
              const url = URL.createObjectURL(blob);
              const anchor = document.createElement("a");
              anchor.href = url;
              anchor.download = `principle-centered-progress-${new Date().toISOString().slice(0, 10)}.json`;
              anchor.click();
              URL.revokeObjectURL(url);
            }}
          >
            Export data
          </Button>
          <Button type="button" onClick={() => window.print()}>
            Print / Save PDF report
          </Button>
          <Link href="/progress/check-in">
            <Button type="button" variant="secondary">Update check-in</Button>
          </Link>
        </div>
      </div>
      <p className="lab-note">
        Showing <strong>{summary.rangeLabel}</strong> · {summary.daysLogged} days logged
      </p>
      <section className="stat-grid">
        <article className="stat-card"><span>Days logged</span><strong>{summary.daysLogged}</strong></article>
        <article className="stat-card"><span>Current streak</span><strong>{summary.streak}</strong></article>
        <article className="stat-card"><span>Morning readings</span><strong>{summary.morningDays}</strong></article>
        <article className="stat-card"><span>Overall practice rate</span><strong>{percent(summary.overallPracticeRate)}</strong></article>
        <article className="stat-card"><span>Practiced marks</span><strong>{summary.practicedTotal}</strong></article>
        <article className="stat-card"><span>Missed marks</span><strong>{summary.missedTotal}</strong></article>
      </section>
      <section className="report-section">
        <h2>1. Practice by life domain</h2>
        <div className="category-bars">
          {summary.byCategory.map((row) => (
            <div className="category-bar" key={row.category}>
              <div className="category-bar-head">
                <span>{row.label}</span>
                <strong>{percent(row.practiceRate)}</strong>
              </div>
              <Progress value={row.practiceRate * 100} />
              <p>{row.practiced} practiced · {row.missed} missed</p>
            </div>
          ))}
        </div>
      </section>
      <section className="report-split">
        <div className="report-section">
          <h2>2. Strongest practices</h2>
          {summary.strongest.length === 0 ? (
            <p className="empty-copy">Log a few check-ins to reveal strengths.</p>
          ) : (
            <ul className="score-list">
              {summary.strongest.map((row) => (
                <li key={row.item.id}>
                  <span>{row.item.label}</span>
                  <strong>{percent(row.practiceRate)}</strong>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="report-section">
          <h2>3. Needs more practice</h2>
          {summary.weakest.length === 0 ? (
            <p className="empty-copy">Missed items will appear here after ratings.</p>
          ) : (
            <ul className="score-list weak">
              {summary.weakest.map((row) => (
                <li key={row.item.id}>
                  <span>{row.item.label}</span>
                  <strong>{percent(row.practiceRate)}</strong>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      <section className="report-section">
        <h2>4. Written reflections in this date range</h2>
        {summary.recentNotes.length === 0 ? (
          <p className="empty-copy">Add what you did right and wrong in daily check-ins to build a living journal.</p>
        ) : (
          <div className="notes-timeline">
            {summary.recentNotes.map((note) => (
              <article className="note-card" key={note.date}>
                <h3>{note.date}</h3>
                {note.didRight ? <p><strong>Did right:</strong> {note.didRight}</p> : null}
                {note.didWrong ? <p><strong>Did wrong:</strong> {note.didWrong}</p> : null}
                {note.notes ? <p><strong>Notes:</strong> {note.notes}</p> : null}
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
