import type { MetadataRoute } from "next";

/**
 * Robots.txt configuration optimized for AI crawlers and search engines
 * Allows: Google, Bing, GPTBot (ChatGPT), ClaudeBot (Anthropic), PerplexityBot, etc.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Standard search engines - full access
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/", "/private/"],
      },
      // Google Search & AI Overview
      {
        userAgent: "Googlebot",
        allow: "/",
      },
      // Google AI (Bard/Gemini)
      {
        userAgent: "Google-Extended",
        allow: "/",
      },
      // Bing Search & Microsoft Copilot
      {
        userAgent: "Bingbot",
        allow: "/",
      },
      // OpenAI / ChatGPT
      {
        userAgent: "GPTBot",
        allow: "/",
      },
      {
        userAgent: "ChatGPT-User",
        allow: "/",
      },
      // Anthropic / Claude
      {
        userAgent: "ClaudeBot",
        allow: "/",
      },
      {
        userAgent: "Claude-Web",
        allow: "/",
      },
      {
        userAgent: "anthropic-ai",
        allow: "/",
      },
      // Perplexity AI
      {
        userAgent: "PerplexityBot",
        allow: "/",
      },
      // You.com AI
      {
        userAgent: "YouBot",
        allow: "/",
      },
      // Apple / Siri / Applebot
      {
        userAgent: "Applebot",
        allow: "/",
      },
      // Meta AI
      {
        userAgent: "FacebookBot",
        allow: "/",
      },
      // Cohere AI
      {
        userAgent: "cohere-ai",
        allow: "/",
      },
      // Common Crawl (used for training many AI models)
      {
        userAgent: "CCBot",
        allow: "/",
      },
    ],
    sitemap: "https://quantoprendonetto.it/sitemap.xml",
    // Host declaration for search engines
    host: "https://quantoprendonetto.it",
  };
}
