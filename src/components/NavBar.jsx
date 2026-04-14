import { COLORS } from "../constants/colors";

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const NAV_LINKS = [
  ["Services", "services"],
  ["Portfolio", "portfolio"],
  ["About", "about"],
  ["Contact", "contact"],
];

export default function NavBar({ onAdmin, scrolled }) {
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "#f0f4f8" : "rgba(240,244,248,0.92)",
      backdropFilter: "blur(12px)",
      transition: "all 0.4s ease",
      borderBottom: `1px solid rgba(11,29,58,0.08)`,
      boxShadow: scrolled ? "0 2px 12px rgba(11,29,58,0.08)" : "none",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => scrollTo("hero")}>
          <img src={`${import.meta.env.BASE_URL}img/apvs_bg.png`} alt="AP Vitoria Logo" style={{ height: 42, width: "auto", objectFit: "contain" }} />
          <div>
            <div style={{ color: COLORS.gray, fontSize: 10, letterSpacing: 2, textTransform: "uppercase" }}>Plumbing & Heating</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 28, alignItems: "center" }} className="nav-links-desktop">
          {NAV_LINKS.map(([label, id]) => (
            <span
              key={id}
              onClick={() => scrollTo(id)}
              style={{ color: COLORS.text, fontSize: 13, letterSpacing: 1.5, textTransform: "uppercase", cursor: "pointer", transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = COLORS.navy}
              onMouseLeave={e => e.target.style.color = COLORS.text}
            >
              {label}
            </span>
          ))}
          <button
            onClick={onAdmin}
            style={{ background: "none", border: `1px solid ${COLORS.navy}`, color: COLORS.navy, padding: "6px 14px", borderRadius: 6, fontSize: 11, cursor: "pointer", letterSpacing: 1, textTransform: "uppercase" }}
          >
            Admin
          </button>
        </div>
      </div>
    </nav>
  );
}
