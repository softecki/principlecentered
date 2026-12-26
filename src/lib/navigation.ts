export type ChapterLink = {
  slug: string;
  title: string;
  part: string;
  number: string;
};

export const identityChapters: ChapterLink[] = [
  { slug: "identity/who-i-choose-to-become", title: "Who I Choose to Become", part: "Part I · Identity", number: "01" },
  { slug: "identity/philosophy-of-life", title: "My Philosophy of Life", part: "Part I · Identity", number: "02" },
  { slug: "principles", title: "Seven Foundational Principles", part: "Part II · Principles", number: "03" },
  { slug: "principles/integrity", title: "Integrity — Person of Truth", part: "Part II · Principles", number: "04" },
  { slug: "principles/responsibility", title: "Responsibility — Ownership", part: "Part II · Principles", number: "05" },
  { slug: "principles/discipline", title: "Discipline — Self-Governance", part: "Part II · Principles", number: "06" },
  { slug: "principles/humility", title: "Humility — Remain Teachable", part: "Part II · Principles", number: "07" },
  { slug: "principles/compassion", title: "Compassion — Humanity", part: "Part II · Principles", number: "08" },
  { slug: "principles/courage", title: "Courage — Do What Is Right", part: "Part II · Principles", number: "09" },
  { slug: "principles/wisdom", title: "Wisdom — Think Before Acting", part: "Part II · Principles", number: "10" },
  { slug: "life/myself", title: "My Relationship With Myself", part: "Part III · Life Governance", number: "11" },
  { slug: "life/thinking", title: "Thinking and Mental Discipline", part: "Part III · Life Governance", number: "12" },
  { slug: "life/emotions", title: "Emotional Intelligence", part: "Part III · Life Governance", number: "13" },
  { slug: "life/relationships", title: "Relationships and Love", part: "Part III · Life Governance", number: "14" },
  { slug: "life/family", title: "Family and Social Responsibility", part: "Part III · Life Governance", number: "15" },
  { slug: "life/business", title: "Business and Professional Life", part: "Part III · Life Governance", number: "16" },
  { slug: "life/leadership", title: "Leadership and Influence", part: "Part III · Life Governance", number: "17" },
  { slug: "life/financial", title: "Financial Life", part: "Part III · Life Governance", number: "18" },
  { slug: "life/health", title: "Physical Health and Well-being", part: "Part III · Life Governance", number: "19" },
  { slug: "life/spiritual", title: "Spiritual and Moral Life", part: "Part III · Life Governance", number: "20" },
  { slug: "life/time", title: "My Relationship With Time", part: "Part III · Life Governance", number: "21" },
  { slug: "life/failure", title: "Failure and Difficult Circumstances", part: "Part III · Life Governance", number: "22" },
  { slug: "life/recognition", title: "Success and Recognition", part: "Part III · Life Governance", number: "23" },
  { slug: "life/society", title: "Contribution to Society", part: "Part III · Life Governance", number: "24" },
  { slug: "conduct", title: "Personal Code of Conduct", part: "Part IV · Conduct", number: "25" },
  { slug: "decisions", title: "Decision-Making Framework", part: "Part V · Decisions", number: "26" },
  { slug: "daily/morning", title: "Morning Identity Reading", part: "Part VI · Daily Practice", number: "27" },
  { slug: "daily/evening", title: "Evening Self-Reflection", part: "Part VI · Daily Practice", number: "28" },
  { slug: "development/learning", title: "Commitment to Learning", part: "Part VII · Development", number: "29" },
  { slug: "development/reading", title: "Recommended Reading Foundation", part: "Part VII · Development", number: "30" },
  { slug: "success", title: "What Success Means to Me", part: "Part VIII · Success", number: "31" },
  { slug: "declaration", title: "The Person I Am Becoming", part: "Part IX · Declaration", number: "32" },
];

export const identityParts = Array.from(new Set(identityChapters.map((chapter) => chapter.part)));

export const principleCards = [
  { href: "/principles/integrity", image: "/images/integrity.jpg", title: "Integrity", label: "Truth" },
  { href: "/principles/responsibility", image: "/images/responsibility.jpg", title: "Responsibility", label: "Ownership" },
  { href: "/principles/discipline", image: "/images/discipline.jpg", title: "Discipline", label: "Self-governance" },
  { href: "/principles/humility", image: "/images/humility.jpg", title: "Humility", label: "Teachability" },
  { href: "/principles/compassion", image: "/images/compassion.jpg", title: "Compassion", label: "Humanity" },
  { href: "/principles/courage", image: "/images/courage.jpg", title: "Courage", label: "Moral action" },
  { href: "/principles/wisdom", image: "/images/wisdom.jpg", title: "Wisdom", label: "Judgment" },
  { href: "/declaration", image: "/images/declaration-seal.jpg", title: "Declaration", label: "Lifelong vow" },
];

export type FamilyChapter = { href: string; title: string };

export const constitutionChapters: FamilyChapter[] = [
  { href: "/family/constitution/cover-opening", title: "Cover & Opening" },
  { href: "/family/constitution/how-to-read-this-book", title: "How to Read This Book" },
  { href: "/family/constitution/preamble", title: "Preamble" },
  { href: "/family/constitution/part-i-foundations", title: "PART I — Foundations" },
  { href: "/family/constitution/chapter-1-family-purpose", title: "CHAPTER 1 — Family Purpose" },
  { href: "/family/constitution/chapter-2-core-family-values", title: "CHAPTER 2 — Core Family Values" },
  { href: "/family/constitution/part-ii-the-marriage-bond", title: "PART II — The Marriage Bond" },
  { href: "/family/constitution/chapter-3-marriage-constitution", title: "CHAPTER 3 — Marriage Constitution" },
  { href: "/family/constitution/chapter-4-his-needs-and-her-needs", title: "CHAPTER 4 — His Needs and Her Needs" },
  { href: "/family/constitution/chapter-5-family-communication-system", title: "CHAPTER 5 — Family Communication System" },
  { href: "/family/constitution/chapter-6-family-conflict-resolution-system", title: "CHAPTER 6 — Family Conflict Resolution System" },
  { href: "/family/constitution/chapter-7-intimacy-and-sexual-relationship", title: "CHAPTER 7 — Intimacy and Sexual Relationship" },
  { href: "/family/constitution/chapter-8-fair-work-at-home-and-mental-load", title: "CHAPTER 8 — Fair Work at Home and Mental Load" },
  { href: "/family/constitution/part-iii-daily-family-life", title: "PART III — Daily Family Life" },
  { href: "/family/constitution/chapter-9-family-dinner-system", title: "CHAPTER 9 — Family Dinner System" },
  { href: "/family/constitution/chapter-10-family-meeting-system", title: "CHAPTER 10 — Family Meeting System" },
  { href: "/family/constitution/chapter-11-family-prayer-and-spiritual-life", title: "CHAPTER 11 — Family Prayer and Spiritual Life" },
  { href: "/family/constitution/chapter-12-family-health-system", title: "CHAPTER 12 — Family Health System" },
  { href: "/family/constitution/chapter-13-joy-rest-safety-and-outside-help", title: "CHAPTER 13 — Joy, Rest, Safety, and Outside Help" },
  { href: "/family/constitution/part-iv-raising-the-next-generation", title: "PART IV — Raising the Next Generation" },
  { href: "/family/constitution/chapter-14-parenting-constitution", title: "CHAPTER 14 — Parenting Constitution" },
  { href: "/family/constitution/chapter-15-family-reading-culture", title: "CHAPTER 15 — Family Reading Culture" },
  { href: "/family/constitution/part-v-resources-seasons-and-relatives", title: "PART V — Resources, Seasons, and Relatives" },
  { href: "/family/constitution/chapter-16-family-financial-constitution", title: "CHAPTER 16 — Family Financial Constitution" },
  { href: "/family/constitution/chapter-17-seasons-of-life", title: "CHAPTER 17 — Seasons of Life" },
  { href: "/family/constitution/chapter-18-extended-family-and-in-law-boundaries", title: "CHAPTER 18 — Extended Family and In-Law Boundaries" },
  { href: "/family/constitution/part-vi-legacy-and-succession", title: "PART VI — Legacy and Succession" },
  { href: "/family/constitution/chapter-19-legacy-planning-and-preservation", title: "CHAPTER 19 — Legacy Planning and Preservation" },
  { href: "/family/constitution/chapter-20-succession-planning-and-generational-leadership", title: "CHAPTER 20 — Succession Planning and Generational Leadership" },
];

export const buildingUsChapters: FamilyChapter[] = [
  { href: "/family/building-us/cover-opening", title: "Cover & Opening" },
  { href: "/family/building-us/how-to-use-this-book", title: "How to Use This Book" },
  { href: "/family/building-us/part-i-seeing-clearly", title: "PART I — Seeing Clearly" },
  { href: "/family/building-us/chapter-1-perceiving-understanding-and-interpreting", title: "CHAPTER 1 — Perceiving, Understanding, and Interpreting" },
  { href: "/family/building-us/chapter-2-fact-interpretation-emotion-and-need", title: "CHAPTER 2 — Fact, Interpretation, Emotion, and Need" },
  { href: "/family/building-us/part-ii-the-joint-paradigm", title: "PART II — The Joint Paradigm" },
  { href: "/family/building-us/chapter-3-article-zero-our-joint-paradigm-foundation", title: "CHAPTER 3 — Article Zero: Our Joint Paradigm Foundation" },
  { href: "/family/building-us/chapter-4-the-third-paradigm-protocol", title: "CHAPTER 4 — The Third Paradigm Protocol" },
  { href: "/family/building-us/chapter-5-why-couples-fight-and-how-maturity-changes-everything", title: "CHAPTER 5 — Why Couples Fight and How Maturity Changes Everything" },
  { href: "/family/building-us/part-iii-male-female-and-third-paradigms", title: "PART III — Male, Female, and Third Paradigms" },
  { href: "/family/building-us/chapter-6-thirty-five-joint-paradigms-for-building-us", title: "CHAPTER 6 — Thirty-Five Joint Paradigms for Building Us" },
  { href: "/family/building-us/part-iv-knowing-each-other-deeply", title: "PART IV — Knowing Each Other Deeply" },
  { href: "/family/building-us/chapter-7-his-needs-and-her-needs", title: "CHAPTER 7 — His Needs and Her Needs" },
  { href: "/family/building-us/part-v-our-family-operating-systems", title: "PART V — Our Family Operating Systems" },
  { href: "/family/building-us/part-vi-covey-s-habits-for-family-life", title: "PART VI — Covey’s Habits for Family Life" },
];

export const understandSteps = [
  { href: "/understand", label: "1 · Guide" },
  { href: "/understand/figure-one", label: "2 · First picture" },
  { href: "/understand/figure-two", label: "3 · Page 34" },
  { href: "/understand/page-53", label: "4 · Page 53" },
  { href: "/understand/compare", label: "5 · Compare" },
  { href: "/understand/practice", label: "6 · Practice talk" },
];
