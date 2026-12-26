import Link from "next/link";
import { buildingUsChapters, constitutionChapters } from "@/lib/navigation";

export const metadata = { title: "Family Library · The Principle-Centered Person" };

export default function FamilyPage() {
  return (
    <div className="cover-page">
      <section className="progress-hero">
        <p className="philosophy-label">Family library · guided reading</p>
        <h1 className="toc-heading">Build us with shared principles</h1>
        <p className="toc-intro">
          Read Book One for family operating systems, then Book Two for shared paradigms and synergy. Use the chapter lists below in order, or open the original PDFs when you want the print edition.
        </p>
        <div className="cover-cta-row">
          <a className="cover-cta" href="/downloads/The-Family-Constitution-Book.pdf" download>
            Download Family Constitution PDF
          </a>
          <a className="cover-cta-secondary" style={{ color: "inherit", borderColor: "var(--line)", background: "white" }} href="/downloads/Building-Us-Our-Shared-Family-Way.pdf" download>
            Download Building Us PDF
          </a>
        </div>
      </section>
      <div className="family-book-grid">
        <section className="family-book-card">
          <p className="toc-part">Book One · start with foundations</p>
          <h2>The Family Constitution</h2>
          <p>A readable book for families who want to grow together · Articles 1 to 20</p>
          <p className="family-chapter-count">29 guided chapters · read in listed order</p>
          <Link className="cover-cta" href="/family/constitution/cover-opening">
            Start reading
          </Link>
          <div className="toc-links" style={{ marginTop: "1.25rem" }}>
            {constitutionChapters.map((chapter) => (
              <Link className="toc-link" href={chapter.href} key={chapter.href}>
                <span>•</span>
                <span>{chapter.title}</span>
              </Link>
            ))}
          </div>
        </section>
        <section className="family-book-card">
          <p className="toc-part">Book Two · paradigms & synergy</p>
          <h2>Building Us — Our Shared Family Way</h2>
          <p>Shared paradigms, synergy, and wise daily living</p>
          <p className="family-chapter-count">15 guided chapters · read in listed order</p>
          <Link className="cover-cta" href="/family/building-us/cover-opening">
            Start reading
          </Link>
          <div className="toc-links" style={{ marginTop: "1.25rem" }}>
            {buildingUsChapters.map((chapter) => (
              <Link className="toc-link" href={chapter.href} key={chapter.href}>
                <span>•</span>
                <span>{chapter.title}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
