"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useIsClient } from "@/lib/use-client";

const STORAGE_KEY = "pcp-understand-session-v1";

type Person = {
  name: string;
  firstSeen: string | null;
  canSeeOther: boolean | null;
  situationNote: string;
};

type Session = {
  personA: Person;
  personB: Person;
  sharedInsight: string;
  updatedAt: string;
};

const views: Record<string, string> = {
  young: "Young woman",
  old: "Old woman",
  both: "Both at once",
  unsure: "Not sure yet",
};

const steps = [
  "Describe only what you see first—no debate yet.",
  "Ask: “Can you help me see what you see?”",
  "Point to one detail that makes your view obvious to you.",
  "Listen until you can restate their view in their words.",
  "Only then share your own view and the life situation it reminds you of.",
];

function blank(name: string): Person {
  return { name, firstSeen: null, canSeeOther: null, situationNote: "" };
}

function emptySession(): Session {
  return { personA: blank(""), personB: blank(""), sharedInsight: "", updatedAt: "" };
}

function displayName(person: Person, fallback: string) {
  const name = person.name.trim();
  return !name || name === fallback ? fallback : name;
}

function readSession(): Session {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? { ...emptySession(), ...JSON.parse(raw) } : emptySession();
  } catch {
    return emptySession();
  }
}

function PersonCard({ label, person, onChange }: { label: string; person: Person; onChange: (person: Person) => void }) {
  return (
    <div className="person-card">
      <label className="field">
        <span>{label} name</span>
        <input
          value={person.name === label ? "" : person.name}
          onChange={(event) => onChange({ ...person, name: event.target.value })}
          placeholder={label}
        />
      </label>
      <div className="field">
        <span>What did you see first on the pictures?</span>
        <div className="choice-row">
          {Object.entries(views).map(([value, text]) => (
            <button key={value} type="button" className={`choice-pill${person.firstSeen === value ? " is-active" : ""}`} onClick={() => onChange({ ...person, firstSeen: value })}>
              {text}
            </button>
          ))}
        </div>
      </div>
      <div className="field">
        <span>Can you now see the other view?</span>
        <div className="choice-row">
          {[
            { value: true, label: "Yes" },
            { value: false, label: "Not yet" },
          ].map((choice) => (
            <button
              key={String(choice.value)}
              type="button"
              className={`choice-pill${person.canSeeOther === choice.value ? " is-active" : ""}`}
              onClick={() => onChange({ ...person, canSeeOther: choice.value })}
            >
              {choice.label}
            </button>
          ))}
        </div>
      </div>
      <label className="field">
        <span>A real-life moment where we saw the same situation differently</span>
        <Textarea
          rows={4}
          value={person.situationNote}
          onChange={(event) => onChange({ ...person, situationNote: event.target.value })}
          placeholder="Example: One of us saw criticism; the other saw care. Same words, different meaning."
        />
      </label>
    </div>
  );
}

export function ParadigmLab() {
  const ready = useIsClient();
  const [sessionOverride, setSession] = useState<Session | null>(null);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const session = sessionOverride ?? (ready ? readSession() : null);

  if (!ready || !session) return <p className="progress-loading">Loading the practice talk…</p>;

  const diverged =
    session.personA.firstSeen &&
    session.personB.firstSeen &&
    session.personA.firstSeen !== session.personB.firstSeen &&
    session.personA.firstSeen !== "both" &&
    session.personB.firstSeen !== "both";
  const same = session.personA.firstSeen && session.personB.firstSeen && session.personA.firstSeen === session.personB.firstSeen;

  return (
    <div className="paradigm-lab">
      <section className="lab-panel">
        <h2>1. Compare our first perceptions</h2>
        <p>Your first way of seeing comes from the experiences that make one view appear first. Record both people honestly.</p>
        <div className="person-grid">
          <PersonCard label="Person A" person={session.personA} onChange={(person) => setSession({ ...session, personA: person })} />
          <PersonCard label="Person B" person={session.personB} onChange={(person) => setSession({ ...session, personB: person })} />
        </div>
        <div className="compare-banner">
          {diverged ? (
            <p>
              Powerful mirror: <strong>{displayName(session.personA, "Person A")}</strong> first saw <strong>{views[session.personA.firstSeen || ""]}</strong>, while{" "}
              <strong>{displayName(session.personB, "Person B")}</strong> first saw <strong>{views[session.personB.firstSeen || ""]}</strong>. Same pictures. Different worlds.
            </p>
          ) : same ? (
            <p>You saw the same first image. Now practice with a real conflict where your interpretations usually diverge—Habit 5 still applies.</p>
          ) : (
            <p>Mark what each person saw first to unlock your comparison insight.</p>
          )}
        </div>
      </section>
      <section className="lab-panel" style={{ marginTop: "1rem" }}>
        <h2>2. Seek first to understand, then to be understood</h2>
        <ol className="dialogue-steps">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <label className="field">
          <span>Our shared insight from this talk</span>
          <Textarea
            rows={5}
            value={session.sharedInsight}
            onChange={(event) => setSession({ ...session, sharedInsight: event.target.value })}
            placeholder="What did we learn about how we interpret the same moment differently—and what will we do next time before judging?"
          />
        </label>
        <div className="lab-actions">
          <Button
            type="button"
            onClick={() => {
              const next = { ...session, updatedAt: new Date().toISOString() };
              window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
              setSession(next);
              setSavedAt(new Date().toLocaleTimeString());
            }}
          >
            Save this understanding session
          </Button>
          <Link href="/understand/compare">
            <Button type="button" variant="outline">Return to comparison</Button>
          </Link>
          <Link href="/family/building-us/part-i-seeing-clearly">
            <Button type="button" variant="secondary">Open Building Us: seeing clearly</Button>
          </Link>
        </div>
        {savedAt ? <p className="save-note">Saved on this device at {savedAt}.</p> : null}
      </section>
    </div>
  );
}
