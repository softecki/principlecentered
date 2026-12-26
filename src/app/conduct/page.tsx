import { ChapterRoute, chapterMetadata } from "@/components/chapter-route";

export function generateMetadata() {
  return chapterMetadata("/conduct");
}

export default function Page() {
  return <ChapterRoute path="/conduct" />;
}
