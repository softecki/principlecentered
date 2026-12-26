import chapters from "@/content/chapters.json";
import { getConstitutionChapter } from "@/lib/constitution";

export type Block =
  | { type: "p" | "h2" | "h3" | "quote" | "emphasis" | "standard"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "callout"; title: string; text: string }
  | { type: "table"; rows: string[][] };

export type Chapter = {
  path: string;
  title: string;
  subtitle: string;
  kicker: string;
  image: string | null;
  imageAlt: string;
  prev: { href: string; title: string } | null;
  next: { href: string; title: string } | null;
  pdf: string | null;
  documentTitle: string;
  blocks: Block[];
};

const catalog = chapters as Chapter[];

export function getChapter(path: string): Chapter | undefined {
  return catalog.find((chapter) => chapter.path === path) ?? getConstitutionChapter(path);
}

export function chaptersUnder(prefix: string): Chapter[] {
  return catalog.filter((chapter) => chapter.path.startsWith(prefix));
}
