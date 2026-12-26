import Image from "next/image";
import Link from "next/link";
import { UnderstandNav } from "@/components/understand-nav";

export const metadata = { title: "Compare the pictures · See Differently" };

export default function ComparePage() {
  return (
    <div className="cover-page progress-page">
      <section className="progress-hero">
        <p className="philosophy-label">Book sequence · put the maps together</p>
        <h1 className="toc-heading">Compare the pictures</h1>
        <p className="toc-intro">Two people can see the same thing, disagree, and yet both be right. It’s not only logical—it’s psychological.</p>
      </section>
      <UnderstandNav />
      <div className="compare-figures compare-figures-three">
        <figure>
          <div className="illusion-frame">
            <Image className="illusion-image" src="/images/understand/page-first-young.png" alt="First picture" width={630} height={630} />
          </div>
          <figcaption>First picture</figcaption>
        </figure>
        <figure>
          <div className="illusion-frame">
            <Image className="illusion-image" src="/images/understand/boring-figure-b.jpg" alt="Page 34 picture" width={960} height={740} />
          </div>
          <figcaption>Page 34</figcaption>
        </figure>
        <figure>
          <div className="illusion-frame">
            <Image className="illusion-image" src="/images/understand/page-53-old.png" alt="Page 53 picture" width={685} height={655} />
          </div>
          <figcaption>Page 53</figcaption>
        </figure>
      </div>
      <div className="insight-grid" style={{ marginTop: "1rem" }}>
        <article>
          <h3>Young woman view</h3>
          <p>About 25, fashionable, petite nose, demure presence—someone you might imagine as a model.</p>
        </article>
        <article>
          <h3>Old woman view</h3>
          <p>A woman in her 60s or 70s who looks sad, has a huge nose, and is someone you would likely help across the street.</p>
        </article>
      </div>
      <aside className="doc-callout" style={{ marginTop: "1rem" }}>
        <p className="doc-callout-title">Necessary takeaway</p>
        <p>Who’s right? Both can be. Communicate until each person can clearly show the other what they see. Before judging another person’s perspective, make an effort to understand it.</p>
      </aside>
      <div className="lab-actions" style={{ marginTop: "1rem" }}>
        <Link href="/understand/figure-two">Return to Page 34</Link>
        <Link className="cover-cta" href="/understand/practice">Practice the conversation</Link>
      </div>
    </div>
  );
}
