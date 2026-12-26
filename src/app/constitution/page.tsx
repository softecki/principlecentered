import Link from "next/link";
import { constitutionCover, constitutionLinks } from "@/lib/constitution";

export const metadata = { title: "My Personal Constitution · The Principle-Centered Person" };

export default function ConstitutionPage() {
  const meta = constitutionCover.filter((block) => block.type === "p");
  const subtitle = constitutionCover.find((block) => block.type === "h2");

  return (
    <div className="cover-page">
      <section className="progress-hero">
        <p className="philosophy-label">Personal constitution · Version 1.0</p>
        <h1 className="toc-heading">My Personal Constitution</h1>
        <p className="toc-intro">
          {subtitle && "text" in subtitle ? subtitle.text : "A framework for principled living, personal governance and meaningful contribution."}
        </p>
        <div className="constitution-meta">
          {meta.map((block) => (
            <p key={"text" in block ? block.text : ""}>{"text" in block ? block.text.replace(/\*\*/g, "") : null}</p>
          ))}
        </div>
        <div className="cover-cta-row">
          <Link href={constitutionLinks[0]?.href ?? "/constitution"} className="cover-cta">
            Begin with the preamble
          </Link>
        </div>
      </section>
      <section className="toc-section">
        <p className="philosophy-label">Read in order</p>
        <h2 className="toc-heading">Constitution contents</h2>
        <div className="toc-links">
          {constitutionLinks.map((item) => (
            <Link href={item.href} className="toc-link" key={item.href}>
              <span>{item.number}</span>
              <span>{item.title}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
