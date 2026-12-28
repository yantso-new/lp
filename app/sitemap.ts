import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/case-studies";
import { getArticles } from "@/sanity/lib/articles";

export const revalidate = 60;
const siteUrl = "https://www.yantso.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...caseStudies.map(({ slug }) => ({
      url: `${siteUrl}/work/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];

  const articles = await getArticles();
  return [
    ...staticPages,
    { url: `${siteUrl}/blog`, changeFrequency: "weekly", priority: 0.7 },
    ...articles.map((article) => ({ url: `${siteUrl}/blog/${article.slug}`, lastModified: new Date(article._updatedAt), changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
