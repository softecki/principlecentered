import { Suspense } from "react";
import { ChapterRoute, chapterMetadata } from "@/components/chapter-route";
import { chaptersUnder } from "@/lib/content";

export function generateStaticParams() {
  return chaptersUnder("/life/").map((chapter) => ({
    slug: chapter.path.slice("/life/".length),
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return chapterMetadata(`/life/${slug}`);
}

async function Chapter({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ChapterRoute path={`/life/${slug}`} />;
}

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<p className="progress-loading">Opening this chapter…</p>}>
      <Chapter params={params} />
    </Suspense>
  );
}
