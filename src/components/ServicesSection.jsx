import { COLORS } from "../constants/colors";
import { SERVICES } from "../constants/data";

export default function ServicesSection() {
  return (
    <section id="services" style={{ background: COLORS.offWhite, padding: "100px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div style={{ color: COLORS.red, fontSize: 12, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12, fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>What We Do</div>
          <h2 style={{ fontFamily: "'Playfair Display',serif", color: COLORS.navy, fontSize: 42, fontWeight: 700, margin: 0 }}>Our Services</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
          {SERVICES.map((s, i) => (
            <div
              key={i}
              style={{ background: COLORS.white, borderRadius: 12, padding: 36, border: `1px solid ${COLORS.grayLight}30`, transition: "all 0.3s", cursor: "default", position: "relative", overflow: "hidden" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 20px 40px rgba(11,29,58,0.08)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
            >
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${COLORS.red}, ${COLORS.lightBlue})` }} />
              <div style={{ fontSize: 36, marginBottom: 16 }}>{s.icon}</div>
              <h3 style={{ fontFamily: "'Playfair Display',serif", color: COLORS.navy, fontSize: 20, fontWeight: 700, margin: "0 0 10px" }}>{s.title}</h3>
              <p style={{ color: COLORS.gray, fontSize: 14, lineHeight: 1.7, margin: 0, fontFamily: "'DM Sans',sans-serif" }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
