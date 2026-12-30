import { NextResponse } from "next/server";

const SITE_URL = "https://quantoprendonetto.it";

export function GET() {
  const catalog = {
    linkset: [
      {
        anchor: `${SITE_URL}/calcolatore`,
        "service-desc": [
          {
            href: `${SITE_URL}/.well-known/openapi.json`,
            type: "application/openapi+json",
          },
        ],
        "service-doc": [
          {
            href: `${SITE_URL}/metodologia-e-fonti`,
            type: "text/html",
          },
        ],
      },
      {
        anchor: `${SITE_URL}/calcolatore-inverso`,
        "service-desc": [
          {
            href: `${SITE_URL}/.well-known/openapi.json`,
            type: "application/openapi+json",
          },
        ],
        "service-doc": [
          {
            href: `${SITE_URL}/guida-2027`,
            type: "text/html",
          },
        ],
      },
      {
        anchor: `${SITE_URL}/confronta-offerte`,
        "service-desc": [
          {
            href: `${SITE_URL}/.well-known/openapi.json`,
            type: "application/openapi+json",
          },
        ],
        "service-doc": [
          {
            href: `${SITE_URL}/come-funziona`,
            type: "text/html",
          },
        ],
      },
    ],
  };

  return NextResponse.json(catalog, {
    headers: {
      "Content-Type": "application/linkset+json",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
