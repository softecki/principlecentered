"use client";

import Link from "next/link";
import { Progress } from "@/components/ui/progress";
import { loadCheckIns, percent, shiftISO, summarize, todayISO } from "@/lib/progress";
import { useIsClient } from "@/lib/use-client";

export function ProgressDashboard() {
  const ready = useIsClient();
  const entries = ready ? loadCheckIns() : [];
  const summary = ready ? summarize(entries, shiftISO(29), todayISO()) : null;
  const today = ready ? entries.find((entry) => entry.date === todayISO()) : undefined;

  if (!ready || !summary) return <p className="progress-loading">Loading your progress tracker…</p>;

  return (
    <div className="progress-dash">
      <section className="progress-hero">
        <p className="philosophy-label">Step 1 · Measure · Step 2 · Reflect · Step 3 · Report</p>
        <h1 className="toc-heading">Daily Progress Tracker</h1>
        <p className="toc-intro">
          Use this as your personal scoreboard for character. Mark what you practiced and missed, write what went right and wrong, then open a dated report with calendar start and end dates.
        </p>
        <div className="cover-cta-row">
          <Link href="/progress/check-in" className="cover-cta">
            {today ? "Continue today’s check-in" : "Start today’s check-in"}
          </Link>
          <Link href="/progress/report" className="cover-cta-secondary" style={{ color: "inherit", borderColor: "var(--line)", background: "white" }}>
            Generate progress report
          </Link>
          <a href="/downloads/THE-PRINCIPLE-CENTERED-PERSON.pdf" className="cover-cta-secondary" style={{ color: "inherit", borderColor: "var(--line)", background: "white" }} download>
            Download PDF document
          </a>
        </div>
      </section>
      <section className="stat-grid">
        <article className="stat-card">
          <span>30-day practice rate</span>
          <strong>{percent(summary.overallPracticeRate)}</strong>
          <Progress value={summary.overallPracticeRate * 100} className="mt-3" />
        </article>
        <article className="stat-card">
          <span>Current streak</span>
          <strong>
            {summary.streak} day{summary.streak === 1 ? "" : "s"}
          </strong>
        </article>
        <article className="stat-card">
          <span>Days logged</span>
          <strong>{summary.daysLogged}</strong>
        </article>
        <article className="stat-card">
          <span>Today</span>
          <strong>{today ? "In progress" : "Not started"}</strong>
        </article>
      </section>
      <section className="report-section">
        <h2>How to use this tool</h2>
        <ol className="doc-numbered">
          <li>Open Daily Check-in each evening (or during the day as you go).</li>
          <li>
            For every item, mark <strong>Did right</strong> if you practiced it, <strong>Missed</strong> if you fell short, or <strong>N/A</strong> if it did not apply.
          </li>
          <li>Write what you did right and what you did wrong in plain language.</li>
          <li>Save your check-in. Progress is stored on this device in your browser.</li>
          <li>Open Generate report anytime to review streaks, domains, and focus areas.</li>
        </ol>
      </section>
      <section className="report-section">
        <h2>Recent check-ins</h2>
        {entries.length === 0 ? (
          <p className="empty-copy">No check-ins yet. Your first honest day of measurement is the beginning of the practice.</p>
        ) : (
          <ul className="history-list">
            {entries.slice(0, 10).map((entry) => {
              const practiced = Object.values(entry.items).filter((value) => value === "practiced").length;
              const missed = Object.values(entry.items).filter((value) => value === "missed").length;
              return (
                <li key={entry.date}>
                  <Link href={`/progress/check-in?date=${entry.date}`}>
                    <strong>{entry.date}</strong>
                    <span>
                      {practiced} practiced · {missed} missed{entry.morningCompleted ? " · morning done" : ""}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
