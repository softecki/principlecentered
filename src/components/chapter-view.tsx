import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Block, Chapter } from "@/lib/content";

function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) =>
    part.startsWith("**") && part.endsWith("**") ? <strong key={index}>{part.slice(2, -2)}</strong> : part,
  );
}

function Prose({ blocks }: { blocks: Block[] }) {
  return (
    <div className="doc-prose">
      {blocks.map((block, index) => {
        if (block.type === "h2") return <h2 className="doc-h2" key={index}>{block.text}</h2>;
        if (block.type === "h3") return <h3 className="doc-h3" key={index}>{block.text}</h3>;
        if (block.type === "quote") return <blockquote className="doc-quote" key={index}><Inline text={block.text} /></blockquote>;
        if (block.type === "emphasis") return <p className="doc-emphasis" key={index}><Inline text={block.text} /></p>;
        if (block.type === "standard") return <p className="doc-standard" key={index}><Inline text={block.text} /></p>;
        if (block.type === "ul" || block.type === "ol") {
          const List = block.type === "ol" ? "ol" : "ul";
          return (
            <List className={block.type === "ol" ? "doc-numbered" : "doc-list"} key={index}>
              {block.items.map((item) => (
                <li key={item}><Inline text={item} /></li>
              ))}
            </List>
          );
        }
        if (block.type === "callout") {
          return (
            <aside className="doc-callout" key={index}>
              {block.title ? <p className="doc-callout-title">{block.title}</p> : null}
              <p>{block.text}</p>
            </aside>
          );
        }
        if (block.type === "table") {
          const [head, ...rows] = block.rows;
          return (
            <div className="interpretation-table-wrap" key={index}>
              <table className="interpretation-table">
                {head ? (
                  <thead>
                    <tr>
                      {head.map((cell) => (
                        <th key={cell}><Inline text={cell} /></th>
                      ))}
                    </tr>
                  </thead>
                ) : null}
                <tbody>
                  {rows.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      {row.map((cell, cellIndex) => (
                        <td key={cellIndex}><Inline text={cell} /></td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        if ("text" in block) return <p key={index}><Inline text={block.text} /></p>;
        return null;
      })}
    </div>
  );
}

export function ChapterView({ chapter }: { chapter: Chapter }) {
  return (
    <article className="chapter-page">
      <header className="chapter-hero">
        <div className="chapter-hero-copy">
          <p className="chapter-kicker">{chapter.kicker}</p>
          <h1>{chapter.title}</h1>
          {chapter.subtitle && !/also available as pdf/i.test(chapter.subtitle) ? <p className="chapter-subtitle">{chapter.subtitle}</p> : null}
          {chapter.pdf ? (
            <p className="chapter-subtitle">
              Also available as{" "}
              <a href={chapter.pdf} download>
                PDF download
              </a>
            </p>
          ) : null}
        </div>
        {chapter.image ? (
          <div className="chapter-hero-media">
            <Image src={chapter.image} alt={chapter.imageAlt || chapter.title} fill sizes="(max-width: 900px) 100vw, 48vw" className="object-cover" />
            <div className="chapter-hero-veil" />
          </div>
        ) : null}
      </header>
      <div className="chapter-body">
        <Prose blocks={chapter.blocks} />
      </div>
      <nav className="chapter-nav" aria-label="Chapter navigation">
        {chapter.prev ? (
          <Link className="chapter-nav-link prev" href={chapter.prev.href}>
            <ArrowLeft className="size-4" />
            <span>
              <span className="chapter-nav-label">Previous</span>
              <span className="chapter-nav-title">{chapter.prev.title}</span>
            </span>
          </Link>
        ) : (
          <span />
        )}
        {chapter.next ? (
          <Link className="chapter-nav-link next" href={chapter.next.href}>
            <span>
              <span className="chapter-nav-label">Next</span>
              <span className="chapter-nav-title">{chapter.next.title}</span>
            </span>
            <ArrowRight className="size-4" />
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
