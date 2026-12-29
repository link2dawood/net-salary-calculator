import type { MetadataRoute } from "next";

/**
 * Sitemap configuration optimized for AI crawlers and search engines
 * Note: lastModified should reflect actual content update dates, not crawl time
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://quantoprendonetto.it";

  // Use actual content update dates, not current crawl time
  // Update these dates when page content actually changes
  const contentUpdated = new Date("2026-12-29");

  return [
    // Homepage with calculator - highest priority
    {
      url: baseUrl,
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 1,
    },
    // Standalone calculator page
    {
      url: `${baseUrl}/calcolatore`,
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    // 2027 tax guide - high value educational content
    {
      url: `${baseUrl}/guida-2027`,
      lastModified: contentUpdated,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    // FAQ page - comprehensive Q&A
    {
      url: `${baseUrl}/domande-frequenti`,
      lastModified: contentUpdated,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    // Methodology and sources - trust/E-E-A-T signal
    {
      url: `${baseUrl}/metodologia-e-fonti`,
      lastModified: contentUpdated,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    // How it works
    {
      url: `${baseUrl}/come-funziona`,
      lastModified: contentUpdated,
      changeFrequency: "yearly",
      priority: 0.8,
    },
    // Calculation explanation
    {
      url: `${baseUrl}/come-si-calcola`,
      lastModified: contentUpdated,
      changeFrequency: "yearly",
      priority: 0.8,
    },
    // About us
    {
      url: `${baseUrl}/chi-siamo`,
      lastModified: contentUpdated,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    // Contacts
    {
      url: `${baseUrl}/contatti`,
      lastModified: contentUpdated,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    // Privacy policy
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: contentUpdated,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    // Cookie policy
    {
      url: `${baseUrl}/cookie-policy`,
      lastModified: contentUpdated,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    // Terms of use
    {
      url: `${baseUrl}/termini-e-condizioni`,
      lastModified: contentUpdated,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    // Detrazioni page
    {
      url: `${baseUrl}/detrazioni-lavoro-dipendente`,
      lastModified: contentUpdated,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    // Esempi RAL page
    {
      url: `${baseUrl}/esempi-ral`,
      lastModified: contentUpdated,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    // Addizionali regionali page
    {
      url: `${baseUrl}/addizionali-regionali`,
      lastModified: contentUpdated,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    // Tredicesima netta page
    {
      url: `${baseUrl}/tredicesima-netta`,
      lastModified: contentUpdated,
      changeFrequency: "yearly",
      priority: 0.75,
    },
    // Inverse calculator
    {
      url: `${baseUrl}/calcolatore-inverso`,
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    // TFR calculator
    {
      url: `${baseUrl}/tfr-netto`,
      lastModified: contentUpdated,
      changeFrequency: "yearly",
      priority: 0.75,
    },
    // Glossario
    {
      url: `${baseUrl}/glossario`,
      lastModified: contentUpdated,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    // Come leggere busta paga
    {
      url: `${baseUrl}/come-leggere-busta-paga`,
      lastModified: contentUpdated,
      changeFrequency: "yearly",
      priority: 0.75,
    },
    // Confronta offerte
    {
      url: `${baseUrl}/confronta-offerte`,
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    // Flusso di cassa
    {
      url: `${baseUrl}/flusso-di-cassa`,
      lastModified: contentUpdated,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    // CCNL overview
    {
      url: `${baseUrl}/ccnl`,
      lastModified: contentUpdated,
      changeFrequency: "yearly",
      priority: 0.75,
    },
  ];
}
