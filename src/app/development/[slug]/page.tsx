import { Suspense } from "react";
import { ChapterRoute, chapterMetadata } from "@/components/chapter-route";
import { chaptersUnder } from "@/lib/content";

export function generateStaticParams() {
  return chaptersUnder("/development/").map((chapter) => ({
    slug: chapter.path.slice("/development/".length),
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return chapterMetadata(`/development/${slug}`);
}

async function Chapter({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ChapterRoute path={`/development/${slug}`} />;
}

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<p className="progress-loading">Opening this chapter…</p>}>
      <Chapter params={params} />
    </Suspense>
  );
}
