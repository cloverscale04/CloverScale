import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: "https://cloverscale.in/",
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://cloverscale.in/about",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://cloverscale.in/contact",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
