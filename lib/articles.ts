import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { CategorySlug } from "@/content/categories/categories";

export interface ArticleSource {
  label: string;
  publication: string;
  year: string;
  note?: string;
}

export interface ArticleFrontmatter {
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: CategorySlug;
  lang: "en" | "ar" | "mixed";
  author: {
    name: string;
    role: string;
  };
  publishedAt: string;
  readingTime: string;
  featured?: boolean;
  trending?: boolean;
  artworkVariant:
    | "attention-eye"
    | "camera-mirror"
    | "ai-circuit"
    | "productivity-loop"
    | "viral-static"
    | "homogenized-grid"
    | "rabbit-hole-clock";
  accent: "lime" | "red" | "blue" | "offwhite";
  tags: string[];
  sources: ArticleSource[];
  isSample?: boolean;
}

export interface Article extends ArticleFrontmatter {
  content: string;
}

const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");

export function getAllArticles(): Article[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  const files = fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));

  const articles = files.map((filename) => {
    const filePath = path.join(ARTICLES_DIR, filename);
    const raw = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(raw);
    const slug = (data.slug as string) || filename.replace(/\.mdx?$/, "");

    return {
      ...(data as ArticleFrontmatter),
      slug,
      content,
    };
  });

  return articles.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getArticleBySlug(slug: string): Article | undefined {
  return getAllArticles().find((a) => a.slug === slug);
}

export function getArticlesByCategory(category: CategorySlug): Article[] {
  return getAllArticles().filter((a) => a.category === category);
}

export function getFeaturedArticles(): Article[] {
  const all = getAllArticles();
  const featured = all.filter((a) => a.featured);
  return featured.length > 0 ? featured : all.slice(0, 4);
}

export function getTrendingArticles(): Article[] {
  const all = getAllArticles();
  const trending = all.filter((a) => a.trending);
  return trending.length > 0 ? trending : all.slice(0, 4);
}

export function getRelatedArticles(currentSlug: string, category: CategorySlug, limit = 3): Article[] {
  const all = getAllArticles().filter((a) => a.slug !== currentSlug);
  const sameCategory = all.filter((a) => a.category === category);
  const others = all.filter((a) => a.category !== category);
  return [...sameCategory, ...others].slice(0, limit);
}
