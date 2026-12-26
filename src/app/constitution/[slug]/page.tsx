import { Suspense } from "react";
import { ChapterRoute, chapterMetadata } from "@/components/chapter-route";
import { constitutionChapters } from "@/lib/constitution";

export function generateStaticParams() {
  return constitutionChapters.map((chapter) => ({
    slug: chapter.path.slice("/constitution/".length),
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return chapterMetadata(`/constitution/${slug}`);
}

async function Chapter({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ChapterRoute path={`/constitution/${slug}`} />;
}

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<p className="progress-loading">Opening this article…</p>}>
      <Chapter params={params} />
    </Suspense>
  );
}
