import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/blog-posts";
import { D2C_SERVICES_DATA } from "@/data/site-content";
import { SITE_URL } from "@/lib/site";

const SITE_LAST_MODIFIED = new Date("2026-12-16T00:00:00.000Z");
const LEGAL_LAST_MODIFIED = new Date("2026-12-16T00:00:00.000Z");

function toUtcDate(dateStr: string): Date {
  const parsed = new Date(`${dateStr}T00:00:00.000Z`);
  return Number.isNaN(parsed.getTime()) ? SITE_LAST_MODIFIED : parsed;
}

function getLatestBlogDate(): Date {
  if (BLOG_POSTS.length === 0) return SITE_LAST_MODIFIED;

  const latestTimestamp = Math.max(
    ...BLOG_POSTS.map((post) => toUtcDate(post.updatedAt || post.publishedAt).getTime())
  );

  return new Date(latestTimestamp);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const latestBlogDate = getLatestBlogDate();

  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [`${SITE_URL}/brand/poster.jpeg`, `${SITE_URL}/mockups/about.png`],
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: latestBlogDate,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/how-we-work`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = D2C_SERVICES_DATA.map((service) => ({
    url: `${SITE_URL}/services/${service.slug}`,
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: toUtcDate(post.updatedAt || post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const legalRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified: LEGAL_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms-of-service`,
      lastModified: LEGAL_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  return [...coreRoutes, ...serviceRoutes, ...blogRoutes, ...legalRoutes];
}
