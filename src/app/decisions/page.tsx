import { ChapterRoute, chapterMetadata } from "@/components/chapter-route";

export function generateMetadata() {
  return chapterMetadata("/decisions");
}

export default function Page() {
  return <ChapterRoute path="/decisions" />;
}
