import { getAllResearchItems } from "@/lib/research";
import ResearchCard from "@/components/ResearchCard";

export default function ResearchPage() {
  const items = getAllResearchItems();

  return (
    <main className="min-h-screen pt-24 pb-16 px-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12">
          <h1 className="text-3xl font-light text-text tracking-wide">Research</h1>
          <p className="mt-2 text-text/50">Analysis and insights</p>
        </header>

        {items.length === 0 ? (
          <p className="text-text/50 text-center py-16">No research items yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <ResearchCard
                key={item.slug}
                slug={item.slug}
                title={item.title}
                date={item.date}
                tags={item.tags}
                excerpt={item.excerpt}
                type={item.type}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
