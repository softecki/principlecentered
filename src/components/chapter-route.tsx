import { notFound } from "next/navigation";
import { ChapterView } from "@/components/chapter-view";
import { getChapter } from "@/lib/content";

export function chapterMetadata(path: string) {
  const chapter = getChapter(path);
  return {
    title: chapter ? `${chapter.title} · The Principle-Centered Person` : "The Principle-Centered Person",
  };
}

export function ChapterRoute({ path }: { path: string }) {
  const chapter = getChapter(path);
  if (!chapter) notFound();
  return <ChapterView chapter={chapter} />;
}
