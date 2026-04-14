import { COLORS } from "../constants/colors";

export default function Footer() {
  return (
    <footer style={{ background: "#06111f", padding: "40px 24px", borderTop: `1px solid ${COLORS.navy}` }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
        <div style={{ color: COLORS.gray, fontSize: 13, fontFamily: "'DM Sans',sans-serif" }}>
          &copy; {new Date().getFullYear()} AP Vitoria Services. All rights reserved.
        </div>
        <div style={{ color: COLORS.gray, fontSize: 13, fontFamily: "'DM Sans',sans-serif" }}>
          Plumbing & Heating — Massachusetts, USA
        </div>
      </div>
    </footer>
  );
}
