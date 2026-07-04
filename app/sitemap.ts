import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://bizenix.in";

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/founder`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/web-development`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/branding`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/business-analytics`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/ai-automation`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/digital-marketing`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/growth-strategy`,
      lastModified: new Date(),
    },
  ];
}
