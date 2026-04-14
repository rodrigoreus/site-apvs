import { COLORS } from "../constants/colors";

const STATS = [
  ["1000+", "Clients Served"],
  ["10+", "Years Experience"],
  ["100%", "Satisfaction"],
];

export default function AboutSection() {
  return (
    <section id="about" style={{ background: COLORS.white, padding: "100px 24px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
        <div>
          <div style={{ color: COLORS.red, fontSize: 12, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12, fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>About Us</div>
          <h2 style={{ fontFamily: "'Playfair Display',serif", color: COLORS.navy, fontSize: 38, fontWeight: 700, margin: "0 0 20px", lineHeight: 1.2 }}>
            Meet <span style={{ color: COLORS.lightBlue }}>Edgar</span>, Our CEO
          </h2>
          <p style={{ color: COLORS.gray, fontSize: 15, lineHeight: 1.8, fontFamily: "'DM Sans',sans-serif", margin: "0 0 16px" }}>
            AP Vitoria Services has helped thousands of clients renovate their homes and achieve the first step of their dreams — getting things working.
          </p>
          <p style={{ color: COLORS.gray, fontSize: 15, lineHeight: 1.8, fontFamily: "'DM Sans',sans-serif", margin: "0 0 28px" }}>
            A job well done is only possible with AP Vitoria Services. We handle both domestic and commercial plumbing with the same dedication and expertise.
          </p>
          <div style={{ display: "flex", gap: 32 }}>
            {STATS.map(([num, label], i) => (
              <div key={i}>
                <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 700, color: COLORS.navy }}>{num}</div>
                <div style={{ fontSize: 11, color: COLORS.gray, letterSpacing: 1, textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ background: COLORS.navy, borderRadius: 16, height: 400, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: `linear-gradient(90deg, ${COLORS.red}, ${COLORS.lightBlue})` }} />
          <div style={{ textAlign: "center", color: COLORS.white }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>👨‍🔧</div>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 32, fontWeight: 700 }}>Edgar</div>
            <div style={{ color: COLORS.lightBlue, fontSize: 13, letterSpacing: 2, textTransform: "uppercase", marginTop: 8 }}>CEO & Founder</div>
          </div>
        </div>
      </div>
    </section>
  );
}
