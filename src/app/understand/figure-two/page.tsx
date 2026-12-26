import Image from "next/image";
import Link from "next/link";
import { UnderstandNav } from "@/components/understand-nav";

export const metadata = { title: "Page 34 picture · See Differently" };

export default function FigureTwoPage() {
  return (
    <div className="cover-page progress-page">
      <section className="progress-hero">
        <p className="philosophy-label">Book sequence · Page 34</p>
        <h1 className="toc-heading">Page 34 picture</h1>
        <p className="toc-intro">Carefully describe what you see. Do you see a woman? How old is she? What does she look like? What is she wearing? In what kind of roles do you see her? Many people first describe a woman about 25—lovely, fashionable, petite nose. Keep looking.</p>
      </section>
      <UnderstandNav />
      <section className="lab-panel">
        <div className="illusion-frame">
          <Image className="illusion-image" src="/images/understand/boring-figure-b.jpg" alt="Page 34 optical illusion picture from the paradigm exercise" width={960} height={740} />
        </div>
        <p className="lab-note">Do not argue yet. Quietly notice what appears first for you. Then move to the next picture or the comparison page.</p>
        <div className="lab-actions">
          <Link className="cover-cta-secondary" style={{ color: "inherit", borderColor: "var(--line)", background: "white" }} href="/understand/figure-one">Previous</Link>
          <Link className="cover-cta" href="/understand/page-53">Open Page 53 to see the other view</Link>
        </div>
      </section>
    </div>
  );
}
