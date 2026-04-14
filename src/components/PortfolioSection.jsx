import { COLORS } from "../constants/colors";
import Carousel from "./Carousel";

export default function PortfolioSection({ items }) {
  return (
    <section id="portfolio" style={{ background: COLORS.offWhite, paddingTop: 100 }}>

      {/* Header */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", textAlign: "center", marginBottom: 60 }}>
        <div style={{ color: COLORS.red, fontSize: 12, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12, fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>Our Work</div>
        <h2 style={{ fontFamily: "'Playfair Display',serif", color: COLORS.navy, fontSize: 42, fontWeight: 700, margin: 0 }}>Portfolio</h2>
      </div>

      {/* Carousel — full section width */}
      <Carousel />

    </section>
  );
}
