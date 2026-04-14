import { COLORS } from "../constants/colors";
import { PARTNER_LOGOS } from "../constants/data";

export default function LogosSection() {
  if (PARTNER_LOGOS.length === 0) return null;

  return (
    <section style={{
      background: COLORS.white,
      borderTop: `1px solid rgba(11,29,58,0.06)`,
      borderBottom: `1px solid rgba(11,29,58,0.06)`,
      padding: "40px 24px",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <p style={{
          textAlign: "center",
          color: COLORS.gray,
          fontSize: 11,
          letterSpacing: 3,
          textTransform: "uppercase",
          marginBottom: 28,
          fontFamily: "'DM Sans',sans-serif",
        }}>
          Trusted Brands & Partners
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 48 }}>
          {PARTNER_LOGOS.map((logo, i) => (
            <img
              key={i}
              src={logo.src}
              alt={logo.alt}
              style={{ height: 48, maxWidth: 140, objectFit: "contain", filter: "grayscale(100%)", opacity: 0.5, transition: "all 0.3s" }}
              onMouseEnter={e => { e.currentTarget.style.filter = "grayscale(0%)"; e.currentTarget.style.opacity = "1"; }}
              onMouseLeave={e => { e.currentTarget.style.filter = "grayscale(100%)"; e.currentTarget.style.opacity = "0.5"; }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
