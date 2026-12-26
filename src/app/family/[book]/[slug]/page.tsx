import { Suspense } from "react";
import { ChapterRoute, chapterMetadata } from "@/components/chapter-route";
import { chaptersUnder } from "@/lib/content";

export function generateStaticParams() {
  return chaptersUnder("/family/").map((chapter) => {
    const [, , book, slug] = chapter.path.split("/");
    return { book, slug };
  });
}

export async function generateMetadata({ params }: { params: Promise<{ book: string; slug: string }> }) {
  const { book, slug } = await params;
  return chapterMetadata(`/family/${book}/${slug}`);
}

async function Chapter({ params }: { params: Promise<{ book: string; slug: string }> }) {
  const { book, slug } = await params;
  return <ChapterRoute path={`/family/${book}/${slug}`} />;
}

export default function Page({ params }: { params: Promise<{ book: string; slug: string }> }) {
  return (
    <Suspense fallback={<p className="progress-loading">Opening this chapter…</p>}>
      <Chapter params={params} />
    </Suspense>
  );
}
