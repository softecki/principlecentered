import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Block, Chapter } from "@/lib/content";

export type ConstitutionLink = {
  href: string;
  title: string;
  number: string;
};

function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function isTableDivider(line: string) {
  return /^\|?\s*:?-{3,}/.test(line.trim());
}

function splitRow(line: string) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function parseBlocks(lines: string[]): Block[] {
  const blocks: Block[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index].trim();
    if (!line || line === "---") {
      index += 1;
      continue;
    }
    if (line.startsWith("### ")) {
      blocks.push({ type: "h3", text: line.slice(4).trim() });
      index += 1;
      continue;
    }
    if (line.startsWith("## ")) {
      blocks.push({ type: "h2", text: line.slice(3).trim() });
      index += 1;
      continue;
    }
    if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (index < lines.length && lines[index].trim().startsWith("|")) {
        const current = lines[index].trim();
        if (!isTableDivider(current)) rows.push(splitRow(current));
        index += 1;
      }
      blocks.push({ type: "table", rows });
      continue;
    }
    if (/^[-*] /.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^[-*] /.test(lines[index].trim())) {
        items.push(lines[index].trim().replace(/^[-*] /, ""));
        index += 1;
      }
      blocks.push({ type: "ul", items });
      continue;
    }
    if (/^\d+\. /.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^\d+\. /.test(lines[index].trim())) {
        items.push(lines[index].trim().replace(/^\d+\. /, ""));
        index += 1;
      }
      blocks.push({ type: "ol", items });
      continue;
    }
    if (/^\*\*[^*]+\*\*$/.test(line)) {
      blocks.push({ type: "emphasis", text: line.slice(2, -2) });
      index += 1;
      continue;
    }
    blocks.push({ type: "p", text: line });
    index += 1;
  }

  return blocks;
}

function sectionNumber(title: string, index: number) {
  const article = title.match(/^ARTICLE\s+(\d+)/i);
  if (article) return article[1].padStart(2, "0");
  if (/^PREAMBLE/i.test(title)) return "00";
  if (/^FINAL DECLARATION/i.test(title)) return "20";
  if (/^CONSTITUTIONAL COMMITMENT/i.test(title)) return "21";
  if (/^APPENDIX A/i.test(title)) return "A";
  if (/^APPENDIX B/i.test(title)) return "B";
  return String(index + 1).padStart(2, "0");
}

function loadConstitution() {
  const markdown = readFileSync(join(process.cwd(), "src/content/personal-constitution.md"), "utf8");
  const lines = markdown.split(/\r?\n/);
  const preambleAt = lines.findIndex((line) => line.startsWith("# PREAMBLE"));
  const coverLines = lines.slice(0, preambleAt).filter((line) => !line.startsWith("# MY PERSONAL CONSTITUTION"));
  const cover = parseBlocks(coverLines);

  const sections: { title: string; lines: string[] }[] = [];
  let current: { title: string; lines: string[] } | null = null;
  for (const line of lines.slice(preambleAt)) {
    const heading = line.startsWith("# ")
      ? line.slice(2).trim()
      : line.trim() === "## CONSTITUTIONAL COMMITMENT"
        ? "CONSTITUTIONAL COMMITMENT"
        : null;
    if (heading) {
      if (current) sections.push(current);
      current = { title: heading, lines: [] };
      continue;
    }
    current?.lines.push(line);
  }
  if (current) sections.push(current);

  const chapters: Chapter[] = sections.map((section, index) => {
    const slug = slugify(section.title);
    const prev = sections[index - 1];
    const next = sections[index + 1];
    return {
      path: `/constitution/${slug}`,
      title: section.title,
      subtitle: "My Personal Constitution · Version 1.0",
      kicker: "Personal Constitution · Foundational Life Charter",
      image: null,
      imageAlt: "",
      prev: prev
        ? { href: `/constitution/${slugify(prev.title)}`, title: prev.title }
        : { href: "/constitution", title: "Constitution contents" },
      next: next ? { href: `/constitution/${slugify(next.title)}`, title: next.title } : null,
      pdf: null,
      documentTitle: "My Personal Constitution",
      blocks: parseBlocks(section.lines),
    };
  });

  const links: ConstitutionLink[] = chapters.map((chapter, index) => ({
    href: chapter.path,
    title: chapter.title,
    number: sectionNumber(chapter.title, index),
  }));

  return { cover, chapters, links };
}

const constitution = loadConstitution();

export const constitutionCover = constitution.cover;
export const constitutionChapters = constitution.chapters;
export const constitutionLinks = constitution.links;

export function getConstitutionChapter(path: string) {
  return constitutionChapters.find((chapter) => chapter.path === path);
}
