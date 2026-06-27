import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name} — ${siteConfig.shortDescription}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#f4f1e9",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              width: 56,
              height: 56,
              borderRadius: 999,
              backgroundColor: "#163a2e",
              alignItems: "center",
              justifyContent: "center",
              color: "#f4f1e9",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            F
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              fontWeight: 600,
              color: "#163a2e",
              letterSpacing: "-0.5px",
            }}
          >
            Facilus
          </div>
          <div
            style={{
              display: "flex",
              marginLeft: 12,
              fontSize: 17,
              letterSpacing: "3px",
              color: "#6f6c61",
              textTransform: "uppercase",
            }}
          >
            Facility Management
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: 960,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 74,
              lineHeight: 1.05,
              fontWeight: 600,
              color: "#163a2e",
              letterSpacing: "-1.5px",
            }}
          >
            Effortlessly manage your facility with us.
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 28,
              color: "#46473f",
              maxWidth: 820,
            }}
          >
            ISO-certified, technology-driven integrated facility management in
            Bengaluru.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", gap: 12 }}>
            {["ISO 41001:2018", "ISO 45001:2018", "Rated 4.9 / 5"].map((b) => (
              <div
                key={b}
                style={{
                  display: "flex",
                  padding: "10px 20px",
                  borderRadius: 999,
                  border: "1px solid #d6cdb8",
                  color: "#235a47",
                  fontSize: 22,
                }}
              >
                {b}
              </div>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              width: 120,
              height: 8,
              borderRadius: 999,
              backgroundColor: "#109bc9",
            }}
          />
        </div>
      </div>
    ),
    size,
  );
}
