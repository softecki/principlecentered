import Image from "next/image";
import Link from "next/link";
import { identityChapters, identityParts, principleCards } from "@/lib/navigation";

export default function HomePage() {
  return (
    <div className="cover-page">
      <section className="cover-hero">
        <div className="cover-hero-media">
          <Image src="/images/cover-hero.jpg" alt="A quiet study prepared for daily principle-centered practice" fill priority sizes="100vw" />
        </div>
        <div className="cover-hero-overlay" />
        <div className="cover-hero-content">
          <p className="cover-kicker">Personal Identity Document</p>
          <h1 className="cover-brand">The Principle-Centered Person</h1>
          <p className="cover-subtitle">My Personal Identity, Philosophy of Life & Code of Conduct</p>
          <div className="cover-cta-row">
            <Link href="/progress" className="cover-cta">
              Open daily progress tracker
            </Link>
            <Link href="/understand" className="cover-cta-secondary">
              See Differently
            </Link>
            <Link href="/family" className="cover-cta-secondary">
              Open family library
            </Link>
            <Link href="/constitution" className="cover-cta-secondary">
              Read my personal constitution
            </Link>
            <Link href="/identity/who-i-choose-to-become" className="cover-cta-secondary">
              Read the identity document
            </Link>
          </div>
        </div>
      </section>

      <section className="philosophy-band">
        <p className="philosophy-label">My guiding philosophy</p>
        <p className="philosophy-text">
          Character before success. Principles before circumstances. Responsibility before blame. Understanding before judgment. Contribution before recognition.
        </p>
      </section>

      <section className="guide-path">
        <p className="philosophy-label">Reader path · start here</p>
        <h2 className="toc-heading">How to move through the app</h2>
        <div className="guide-grid">
          <Link href="/progress" className="guide-card">
            <span>01</span>
            <strong>Measure yourself</strong>
            <p>Daily check-in and dated progress reports.</p>
          </Link>
          <Link href="/understand" className="guide-card">
            <span>02</span>
            <strong>See Differently</strong>
            <p>Paradigms, the illusion exercise, and the balance of emotion and reason.</p>
          </Link>
          <Link href="/family" className="guide-card">
            <span>03</span>
            <strong>Build the family</strong>
            <p>Family Constitution and Building Us chapter by chapter.</p>
          </Link>
          <Link href="/identity/who-i-choose-to-become" className="guide-card">
            <span>04</span>
            <strong>Form your identity</strong>
            <p>Read the principle-centered personal document below.</p>
          </Link>
        </div>
      </section>

      <section className="toc-section" id="constitution">
        <p className="philosophy-label">Personal constitution</p>
        <h2 className="toc-heading">My Personal Constitution</h2>
        <p className="toc-intro">
          A framework for principled living, personal governance and meaningful contribution. Read the preamble, the nineteen articles, the final declaration, and the appendices in order.
        </p>
        <div className="cover-cta-row">
          <Link href="/constitution" className="cover-cta">
            Open the constitution
          </Link>
        </div>
      </section>

      <section className="principle-strip">
        <p className="philosophy-label">Seven foundations and the vow</p>
        <div className="principle-strip-grid">
          {principleCards.map((card) => (
            <Link href={card.href} className="principle-card" key={card.href}>
              <Image src={card.image} alt="" fill sizes="(max-width: 760px) 100vw, 25vw" />
              <div className="principle-card-veil" />
              <div className="principle-card-copy">
                <span>{card.label}</span>
                <strong>{card.title}</strong>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="toc-section" id="contents">
        <p className="philosophy-label">Identity document map</p>
        <h2 className="toc-heading">Personal identity contents</h2>
        <p className="toc-intro">
          Follow the parts in order the first time: Identity → Principles → Life Governance → Conduct → Decisions → Daily Practice → Development → Success → Declaration. There are 32 guided chapters.
        </p>
        <div className="toc-grid">
          {identityParts.map((part) => (
            <div className="toc-group" key={part}>
              <p className="toc-part">{part}</p>
              <div className="toc-links">
                {identityChapters
                  .filter((chapter) => chapter.part === part)
                  .map((chapter) => (
                    <Link href={`/${chapter.slug}`} className="toc-link" key={chapter.slug}>
                      <span>{chapter.number}</span>
                      <span>{chapter.title}</span>
                    </Link>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
