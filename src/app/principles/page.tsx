import { ChapterRoute, chapterMetadata } from "@/components/chapter-route";

export function generateMetadata() {
  return chapterMetadata("/principles");
}

export default function Page() {
  return <ChapterRoute path="/principles" />;
}
