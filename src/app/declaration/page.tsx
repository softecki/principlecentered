import { ChapterRoute, chapterMetadata } from "@/components/chapter-route";

export function generateMetadata() {
  return chapterMetadata("/declaration");
}

export default function Page() {
  return <ChapterRoute path="/declaration" />;
}
