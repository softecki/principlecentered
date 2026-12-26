import Image from "next/image";
import Link from "next/link";
import { UnderstandNav } from "@/components/understand-nav";

export const metadata = { title: "Page 53 picture · See Differently" };

export default function Page53() {
  return (
    <div className="cover-page progress-page">
      <section className="progress-hero">
        <p className="philosophy-label">Book sequence · Page 53</p>
        <h1 className="toc-heading">Page 53 picture</h1>
        <p className="toc-intro">Study this picture. See the older woman: large hook nose, shawl, sadder presence. It is important that you see her. Then go back to Page 34 and look again—can you see her there too?</p>
      </section>
      <UnderstandNav />
      <section className="lab-panel">
        <div className="illusion-frame">
          <Image className="illusion-image" src="/images/understand/page-53-old.png" alt="Page 53 picture clarifying the old woman view" width={685} height={655} />
        </div>
        <p className="lab-note">Do not argue yet. Quietly notice what appears first for you. Then move to the next picture or the comparison page.</p>
        <div className="lab-actions">
          <Link className="cover-cta-secondary" style={{ color: "inherit", borderColor: "var(--line)", background: "white" }} href="/understand/figure-two">Previous</Link>
          <Link className="cover-cta" href="/understand/compare">Compare all pictures</Link>
        </div>
      </section>
    </div>
  );
}
