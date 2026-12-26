import Link from "next/link";

export default function NotFound() {
  return (
    <div className="chapter-page">
      <p className="philosophy-label">Page not found</p>
      <h1 className="toc-heading">This chapter is not in the library</h1>
      <p className="toc-intro">Return to the contents and continue from a chapter that exists.</p>
      <Link className="cover-cta" href="/">
        Back to the cover
      </Link>
    </div>
  );
}
