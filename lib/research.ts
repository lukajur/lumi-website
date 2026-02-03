import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export interface ResearchItem {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  excerpt: string;
  type: 'article' | 'pdf';
  pdfFile?: string;
  content?: string;
}

const contentDirectory = path.join(process.cwd(), 'content/research');

export function getAllResearchItems(): ResearchItem[] {
  if (!fs.existsSync(contentDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(contentDirectory);
  const allItems = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '');
      const fullPath = path.join(contentDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data } = matter(fileContents);

      return {
        slug,
        title: data.title || slug,
        date: data.date || '',
        tags: data.tags || [],
        excerpt: data.excerpt || '',
        type: data.type || 'article',
        pdfFile: data.pdfFile,
      } as ResearchItem;
    });

  return allItems.sort((a, b) => (a.date > b.date ? -1 : 1));
}

export function getResearchItemBySlug(slug: string): ResearchItem | null {
  const fullPath = path.join(contentDirectory, `${slug}.md`);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  return {
    slug,
    title: data.title || slug,
    date: data.date || '',
    tags: data.tags || [],
    excerpt: data.excerpt || '',
    type: data.type || 'article',
    pdfFile: data.pdfFile,
    content,
  };
}
