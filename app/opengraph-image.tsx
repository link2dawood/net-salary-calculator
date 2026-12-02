import { ImageResponse } from "next/og";

export const alt = "quantoprendonetto - Calcolatore stipendio netto 2026";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0f172a",
          padding: "40px 80px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 40,
          }}
        >
          <div
            style={{
              width: 80,
              height: 80,
              backgroundColor: "#df4b57",
              borderRadius: 20,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginRight: 24,
            }}
          >
            <span style={{ fontSize: 48, color: "white" }}>€</span>
          </div>
          <span
            style={{
              fontSize: 48,
              fontWeight: 700,
              color: "white",
              letterSpacing: "-0.02em",
            }}
          >
            quantoprendonetto
          </span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            fontSize: 64,
            fontWeight: 700,
            color: "white",
            textAlign: "center",
            lineHeight: 1.2,
            marginBottom: 24,
          }}
        >
          <span>Dal lordo al netto,</span>
          <span>in un minuto.</span>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 28,
            color: "rgba(255,255,255,0.6)",
            textAlign: "center",
            maxWidth: 800,
          }}
        >
          Calcola lo stipendio netto con IRPEF 2026, contributi INPS, detrazioni e welfare.
        </div>
        <div
          style={{
            display: "flex",
            gap: 16,
            marginTop: 48,
          }}
        >
          <div
            style={{
              display: "flex",
              backgroundColor: "rgba(223,75,87,0.2)",
              color: "#df4b57",
              padding: "12px 24px",
              borderRadius: 50,
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            IRPEF 2026
          </div>
          <div
            style={{
              display: "flex",
              backgroundColor: "rgba(223,75,87,0.2)",
              color: "#df4b57",
              padding: "12px 24px",
              borderRadius: 50,
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            INPS
          </div>
          <div
            style={{
              display: "flex",
              backgroundColor: "rgba(223,75,87,0.2)",
              color: "#df4b57",
              padding: "12px 24px",
              borderRadius: 50,
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            Detrazioni
          </div>
          <div
            style={{
              display: "flex",
              backgroundColor: "rgba(223,75,87,0.2)",
              color: "#df4b57",
              padding: "12px 24px",
              borderRadius: 50,
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            Gratuito
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
