"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { identityChapters, identityParts } from "@/lib/navigation";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="brand-mark">
          <span className="brand-mark-seal" aria-hidden="true" />
          <span>
            <span className="brand-mark-title">Principle-Centered</span>
            <span className="brand-mark-sub">Identity · Family · Progress</span>
          </span>
        </Link>
        <nav className="header-links" aria-label="Primary">
          <Link href="/progress">Progress</Link>
          <Link href="/understand">See Differently</Link>
          <Link href="/family">Family</Link>
          <Link href="/constitution">Constitution</Link>
          <Link href="/#contents">Identity</Link>
          <Link href="/principles">Principles</Link>
          <Link href="/declaration">Declaration</Link>
          <a href="/downloads/THE-PRINCIPLE-CENTERED-PERSON.pdf" download>
            PDF
          </a>
        </nav>
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="menu-toggle"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      <div className={open ? "mobile-nav is-open" : "mobile-nav"} onClick={() => setOpen(false)}>
        <div className="mobile-nav-panel">
          <div className="mobile-nav-group">
            <p className="mobile-nav-part">Practice & Family</p>
            <ul>
              <li>
                <Link href="/progress" className={pathname === "/progress" ? "is-active" : undefined}>
                  <span>•</span>Progress tracker
                </Link>
              </li>
              <li>
                <Link href="/progress/check-in" className={pathname.startsWith("/progress/check-in") ? "is-active" : undefined}>
                  <span>•</span>Daily check-in
                </Link>
              </li>
              <li>
                <Link href="/understand" className={pathname.startsWith("/understand") ? "is-active" : undefined}>
                  <span>•</span>See Differently
                </Link>
              </li>
              <li>
                <Link href="/family" className={pathname.startsWith("/family") ? "is-active" : undefined}>
                  <span>•</span>Family library
                </Link>
              </li>
              <li>
                <Link href="/constitution" className={pathname.startsWith("/constitution") ? "is-active" : undefined}>
                  <span>•</span>Personal constitution
                </Link>
              </li>
              <li>
                <a href="/downloads/The-Family-Constitution-Book.pdf" download>
                  <span>•</span>Family Constitution PDF
                </a>
              </li>
              <li>
                <a href="/downloads/Building-Us-Our-Shared-Family-Way.pdf" download>
                  <span>•</span>Building Us PDF
                </a>
              </li>
              <li>
                <a href="/downloads/THE-PRINCIPLE-CENTERED-PERSON.pdf" download>
                  <span>•</span>Identity PDF
                </a>
              </li>
            </ul>
          </div>
          {identityParts.map((part) => (
            <div className="mobile-nav-group" key={part}>
              <p className="mobile-nav-part">{part}</p>
              <ul>
                {identityChapters
                  .filter((chapter) => chapter.part === part)
                  .map((chapter) => (
                    <li key={chapter.slug}>
                      <Link href={`/${chapter.slug}`} className={pathname === `/${chapter.slug}` ? "is-active" : undefined}>
                        <span>{chapter.number}</span>
                        {chapter.title}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
