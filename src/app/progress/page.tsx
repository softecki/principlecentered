import { ProgressDashboard } from "@/components/progress-dashboard";

export const metadata = { title: "Daily Progress Tracker · The Principle-Centered Person" };

export default function ProgressPage() {
  return (
    <div className="chapter-page progress-page">
      <ProgressDashboard />
    </div>
  );
}
