import { ImageResponse } from "next/og";

export const alt = "UniCon 2027 | MUNSoc PESU-ECC Flagship Conference";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            "radial-gradient(circle at 76% 24%, #2B3418 0%, #11160B 62%)",
          color: "#F2ECDC",
          padding: "56px 64px",
          border: "1px solid rgba(214, 169, 79, 0.28)",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(242, 236, 220, 0.16)",
            paddingBottom: "22px",
            fontSize: "18px",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#D6A94F",
            fontFamily: "monospace",
          }}
        >
          <span>MUNSOC PESU-ECC</span>
          <span>12.8614 N / 77.6647 E | BENGALURU</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <span
            style={{
              fontSize: "20px",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "#B9B29F",
              fontFamily: "monospace",
            }}
          >
            UNITED CONFERENCE 2027
          </span>
          <div
            style={{
              fontSize: "108px",
              lineHeight: 0.94,
              letterSpacing: "-0.03em",
              fontWeight: 400,
              color: "#F2ECDC",
            }}
          >
            UniCon 2027
          </div>
          <div
            style={{
              fontSize: "30px",
              lineHeight: 1.35,
              color: "#E8C574",
              fontStyle: "italic",
            }}
          >
            Ad Astra per Aspera
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(242, 236, 220, 0.16)",
            paddingTop: "24px",
            fontSize: "20px",
            fontFamily: "monospace",
            color: "#F2ECDC",
          }}
        >
          <span>FEB 6 AND 7, 2027</span>
          <span>6 COMMITTEES</span>
          <span style={{ color: "#D6A94F" }}>1,50,000+ INR PRIZE POOL</span>
        </div>
      </div>
    ),
    size
  );
}
