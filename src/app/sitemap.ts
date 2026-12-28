import type { MetadataRoute } from "next";
import { SERVICES_DATA } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES_DATA.map((service) => ({
    url: `https://cloverscale.in/services/${service.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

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
      url: "https://cloverscale.in/services",
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...serviceRoutes,
    {
      url: "https://cloverscale.in/contact",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
