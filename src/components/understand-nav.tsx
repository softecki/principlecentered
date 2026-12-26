"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { understandSteps } from "@/lib/navigation";

export function UnderstandNav() {
  const pathname = usePathname();
  return (
    <nav className="step-rail" aria-label="See Differently steps">
      {understandSteps.map((step) => (
        <Link key={step.href} href={step.href} className={`step-chip${pathname === step.href ? " is-active" : ""}`}>
          {step.label}
        </Link>
      ))}
    </nav>
  );
}
