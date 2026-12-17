import type { MetadataRoute } from "next";

/**
 * Sitemap configuration optimized for AI crawlers and search engines
 * Includes semantic URLs and proper priority/frequency settings
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://quantoprendonetto.it";
  const lastModified = new Date();

  return [
    // Homepage with calculator - highest priority, frequently updated
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    // Standalone calculator page
    {
      url: `${baseUrl}/calcolatore`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    // 2026 tax guide - high value educational content
    {
      url: `${baseUrl}/guida-2026`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    // How it works - methodology page
    {
      url: `${baseUrl}/come-funziona`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.8,
    },
    // Calculation explanation
    {
      url: `${baseUrl}/come-si-calcola`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.8,
    },
    // About us
    {
      url: `${baseUrl}/chi-siamo`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    // Privacy policy
    {
      url: `${baseUrl}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
