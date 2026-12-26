import { ParadigmLab } from "@/components/paradigm-lab";
import { UnderstandNav } from "@/components/understand-nav";

export const metadata = { title: "Practice the conversation · See Differently" };

export default function PracticePage() {
  return (
    <div className="cover-page progress-page">
      <section className="progress-hero">
        <p className="philosophy-label">Book sequence · apply Habit 5</p>
        <h1 className="toc-heading">Practice the conversation</h1>
        <p className="toc-intro">After you have moved through the pictures and compared them, record what each person saw first and practice seeking first to understand.</p>
      </section>
      <UnderstandNav />
      <ParadigmLab />
    </div>
  );
}
