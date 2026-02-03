import Link from 'next/link';

interface ResearchCardProps {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  excerpt: string;
  type: 'article' | 'pdf';
}

export default function ResearchCard({ slug, title, date, tags, excerpt, type }: ResearchCardProps) {
  return (
    <Link href={`/research/${slug}`}>
      <article className="bg-white/60 backdrop-blur-sm rounded-lg p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-sand/50 h-full flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <div className="flex gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="text-xs text-text/50 flex items-center gap-1">
            {type === 'pdf' ? (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            )}
            {type.toUpperCase()}
          </span>
        </div>
        <h3 className="text-lg font-medium text-text mb-2">{title}</h3>
        <p className="text-sm text-text/60 mb-4 flex-grow">{excerpt}</p>
        <time className="text-xs text-text/40">{date}</time>
      </article>
    </Link>
  );
}
