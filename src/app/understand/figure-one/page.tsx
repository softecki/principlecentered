import Image from "next/image";
import Link from "next/link";
import { UnderstandNav } from "@/components/understand-nav";

export const metadata = { title: "First picture · See Differently" };

export default function FigureOnePage() {
  return (
    <div className="cover-page progress-page">
      <section className="progress-hero">
        <p className="philosophy-label">Book sequence · first picture</p>
        <h1 className="toc-heading">First picture</h1>
        <p className="toc-intro">Take a few seconds and just look. Do not explain yet. Notice what appears first.</p>
      </section>
      <UnderstandNav />
      <section className="lab-panel">
        <div className="illusion-frame">
          <Image className="illusion-image" src="/images/understand/page-first-young.png" alt="First paradigm picture favoring the young woman view" width={630} height={630} />
        </div>
        <p className="lab-note">Do not argue yet. Quietly notice what appears first for you. Then move to the next picture or the comparison page.</p>
        <div className="lab-actions">
          <Link className="cover-cta-secondary" style={{ color: "inherit", borderColor: "var(--line)", background: "white" }} href="/understand">Previous</Link>
          <Link className="cover-cta" href="/understand/figure-two">Go to Page 34 picture</Link>
        </div>
      </section>
    </div>
  );
}
