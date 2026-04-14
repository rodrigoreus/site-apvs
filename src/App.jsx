import { useState, useEffect } from "react";
import { COLORS } from "./constants/colors";
import { getPortfolio } from "./utils/portfolio";
import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import ServicesSection from "./components/ServicesSection";
import ProcessSection from "./components/ProcessSection";
import PortfolioSection from "./components/PortfolioSection";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import AdminPanel from "./components/AdminPanel";
import LogosSection from "./components/LogosSection";

export default function App() {
  const [showAdmin, setShowAdmin] = useState(false);
  const [portfolio, setPortfolio] = useState([]);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setPortfolio(getPortfolio());
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", margin: 0, padding: 0 }}>
      <style>{`::placeholder { color: ${COLORS.gray}; } @media(max-width:768px) { .nav-links-desktop { display: none !important; } }`}</style>
      <NavBar onAdmin={() => setShowAdmin(true)} scrolled={scrolled} />
      <Hero />
      <LogosSection />
      <ServicesSection />
      <ProcessSection />
      <PortfolioSection items={portfolio} />
      <AboutSection />
      <ContactSection />
      <Footer />
      {showAdmin && (
        <AdminPanel
          onClose={() => setShowAdmin(false)}
          portfolio={portfolio}
          setPortfolio={setPortfolio}
        />
      )}
    </div>
  );
}
