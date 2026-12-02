import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://unicon-pesuecc.vercel.app";

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: new Date("2026-12-01"), priority: 1 },
    { url: `${baseUrl}/about`, lastModified: new Date("2026-12-01"), priority: 0.8 },
    {
      url: `${baseUrl}/hall-of-fame`,
      lastModified: new Date("2026-12-01"),
      priority: 0.8,
    },
    { url: `${baseUrl}/posts`, lastModified: new Date("2026-12-01"), priority: 0.8 },
  ];

  const postRoutes: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${baseUrl}/posts/${post.slug}`,
    lastModified: post.date ? new Date(post.date) : new Date("2026-12-01"),
    priority: 0.7,
  }));

  return [...staticRoutes, ...postRoutes];
}
