import { Suspense } from "react";
import { CheckInForm } from "@/components/check-in-form";

export const metadata = { title: "Daily Check-in · The Principle-Centered Person" };

export default function CheckInPage() {
  return (
    <div className="chapter-page progress-page">
      <section className="progress-hero">
        <p className="philosophy-label">Daily check-in</p>
        <h1 className="toc-heading">Measure today’s character in action</h1>
        <p className="toc-intro">Tick what you did right and what you missed. Honesty is the point—this is a mirror for growth, not a courtroom for shame.</p>
      </section>
      <Suspense fallback={<p className="progress-loading">Loading today&apos;s check-in…</p>}>
        <CheckInForm />
      </Suspense>
    </div>
  );
}
