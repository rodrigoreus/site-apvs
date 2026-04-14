import { COLORS } from "../constants/colors";

export default function Hero() {
  return (
    <section id="hero" style={{
      minHeight: "80vh",
      background: `linear-gradient(135deg, ${COLORS.navy} 0%, ${COLORS.navyLight} 50%, ${COLORS.navy} 100%)`,
      display: "flex", alignItems: "center", justifyContent: "center",
      position: "relative", overflow: "hidden",
    }}>
      <style>{`
        @keyframes from-left {
          from { opacity: 0; transform: translateX(-60px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes from-right {
          from { opacity: 0; transform: translateX(60px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes from-bottom {
          from { opacity: 0; transform: translateY(40px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
      `}</style>

      {/* Decorative pipes */}
      <div style={{ position: "absolute", right: 60, top: 0, bottom: 0, width: 4, background: `linear-gradient(180deg, transparent, ${COLORS.lightBlue}40, transparent)` }} />
      <div style={{ position: "absolute", right: 90, top: "20%", bottom: "30%", width: 3, background: `linear-gradient(180deg, transparent, ${COLORS.lightBlue}30, transparent)` }} />
      <div style={{ position: "absolute", left: 40, top: "40%", width: 120, height: 3, background: `linear-gradient(90deg, transparent, ${COLORS.red}40, transparent)` }} />
      {/* Glow */}
      <div style={{ position: "absolute", top: "30%", left: "20%", width: 400, height: 400, borderRadius: "50%", background: `radial-gradient(circle, ${COLORS.lightBlue}08 0%, transparent 70%)` }} />
      <div style={{ position: "absolute", bottom: "10%", right: "15%", width: 300, height: 300, borderRadius: "50%", background: `radial-gradient(circle, ${COLORS.red}08 0%, transparent 70%)` }} />

      <div style={{ textAlign: "center", zIndex: 2, padding: "0 24px", maxWidth: 800 }}>

        {/* Subtitle — vem da esquerda */}
        <div style={{
          color: COLORS.lightBlue, fontSize: 15, letterSpacing: 4,
          textTransform: "uppercase", marginBottom: 20,
          fontFamily: "'DM Sans',sans-serif",
          animation: "from-left 0.7s ease both",
          animationDelay: "0.1s",
        }}>
          Quality Plumbing & Heating
        </div>

        {/* Primeira linha do título — vem da esquerda */}
        <h1 style={{ fontFamily: "'Playfair Display',serif", color: COLORS.white, fontSize: "clamp(52px,8vw,96px)", fontWeight: 700, lineHeight: 1.05, margin: "0 0 24px" }}>
          <span style={{
            display: "block",
            animation: "from-left 0.7s ease both",
            animationDelay: "0.25s",
          }}>
            We've Got You
          </span>

          {/* Segunda linha — vem da direita */}
          <span style={{
            display: "block",
            color: COLORS.lightBlue,
            animation: "from-right 0.7s ease both",
            animationDelay: "0.4s",
          }}>
            Covered
          </span>
        </h1>

        {/* Parágrafo — vem da direita */}
        <p style={{
          color: COLORS.gray, fontSize: 20, lineHeight: 1.7,
          maxWidth: 520, margin: "0 auto 40px",
          fontFamily: "'DM Sans',sans-serif",
          animation: "from-right 0.7s ease both",
          animationDelay: "0.55s",
        }}>
          No matter the project — big or small — AP Vitoria Services delivers expert plumbing and heating solutions across Massachusetts.
        </p>

        {/* Botões — sobem de baixo */}
        <div style={{
          display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap",
          animation: "from-bottom 0.7s ease both",
          animationDelay: "0.7s",
        }}>
          <a
            href="tel:8572377208"
            style={{ background: COLORS.red, color: COLORS.white, padding: "16px 36px", borderRadius: 8, fontSize: 14, fontWeight: 700, textDecoration: "none", letterSpacing: 1, display: "flex", alignItems: "center", gap: 8, transition: "transform 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
            onMouseLeave={e => e.currentTarget.style.transform = "none"}
          >
            📞 (857) 237-7208
          </a>
          <button
            onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
            style={{ background: "transparent", color: COLORS.lightBlue, padding: "16px 36px", borderRadius: 8, fontSize: 14, fontWeight: 600, border: `1px solid ${COLORS.lightBlue}40`, cursor: "pointer", letterSpacing: 1, transition: "all 0.2s" }}
          >
            Our Services →
          </button>
        </div>
      </div>
    </section>
  );
}
