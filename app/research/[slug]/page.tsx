import { getResearchItemBySlug, getAllResearchItems } from "@/lib/research";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const items = getAllResearchItems();
  return items.map((item) => ({
    slug: item.slug,
  }));
}

export default async function ResearchArticlePage({ params }: Props) {
  const { slug } = await params;
  const item = getResearchItemBySlug(slug);

  if (!item) {
    notFound();
  }

  return (
    <main className="min-h-screen pt-24 pb-16 px-8">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/research"
          className="inline-flex items-center gap-2 text-text/50 hover:text-text transition-colors text-sm mb-8"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Research
        </Link>

        <article>
          <header className="mb-8">
            <div className="flex gap-2 mb-4">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="text-3xl md:text-4xl font-medium text-text mb-4">
              {item.title}
            </h1>
            <time className="text-sm text-text/50">{item.date}</time>
          </header>

          {item.type === "pdf" && item.pdfFile ? (
            <div className="space-y-4">
              <a
                href={`/pdfs/${item.pdfFile}`}
                download
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors text-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download PDF
              </a>
              <div className="w-full h-[80vh] border border-sand rounded-lg overflow-hidden">
                <iframe
                  src={`/pdfs/${item.pdfFile}`}
                  className="w-full h-full"
                  title={item.title}
                />
              </div>
            </div>
          ) : (
            <div className="prose">
              <ReactMarkdown>{item.content || ""}</ReactMarkdown>
            </div>
          )}
        </article>
      </div>
    </main>
  );
}
