import { useEffect, useRef, useState } from "react";
import { COLORS } from "../constants/colors";
import { PROCESS_STEPS } from "../constants/data";

const STEP_DURATION = 600;
const STEP_DELAY = 180;

// Spring-like easing: overshoots slightly then settles
const SPRING = "cubic-bezier(0.34, 1.45, 0.64, 1)";

export default function ProcessSection() {
  const sectionRef = useRef(null);
  const [visibleCount, setVisibleCount] = useState(0);
  const [glowIndex, setGlowIndex] = useState(-1);
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasTriggered) {
          setHasTriggered(true);
          PROCESS_STEPS.forEach((_, i) => {
            const delay = i * (STEP_DURATION + STEP_DELAY);
            // Reveal card
            setTimeout(() => setVisibleCount(i + 1), delay);
            // Flash glow on arrival, then remove
            setTimeout(() => setGlowIndex(i), delay);
            setTimeout(() => setGlowIndex(-1), delay + 700);
          });
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [hasTriggered]);

  return (
    <section
      ref={sectionRef}
      style={{
        background: COLORS.navy,
        padding: "100px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "40%",
          height: "100%",
          background: `linear-gradient(90deg, transparent, ${COLORS.lightBlue}05)`,
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 2 }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 72 }}>
          <div
            style={{
              color: COLORS.lightBlue,
              fontSize: 12,
              letterSpacing: 3,
              textTransform: "uppercase",
              marginBottom: 12,
              fontFamily: "'DM Sans',sans-serif",
              fontWeight: 600,
            }}
          >
            How It Works
          </div>
          <h2
            style={{
              fontFamily: "'Playfair Display',serif",
              color: COLORS.white,
              fontSize: 42,
              fontWeight: 700,
              margin: 0,
            }}
          >
            Our Process
          </h2>
        </div>

        {/* Steps */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 0,
          }}
        >
          {PROCESS_STEPS.map((s, i) => {
            const isVisible = i < visibleCount;
            const isGlowing = glowIndex === i;
            const isLast = i === PROCESS_STEPS.length - 1;

            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "stretch",
                  flex: "1 1 200px",
                  maxWidth: 255,
                  minWidth: 175,
                }}
              >
                {/* Card */}
                <div
                  style={{
                    flex: 1,
                    textAlign: "center",
                    padding: "36px 20px 32px",
                    borderRadius: 14,
                    background: isVisible
                      ? `linear-gradient(160deg, ${COLORS.navyLight} 0%, ${COLORS.navy} 100%)`
                      : "transparent",
                    border: `1.5px solid ${
                      isGlowing
                        ? COLORS.lightBlue
                        : isVisible
                        ? `${COLORS.lightBlue}55`
                        : "transparent"
                    }`,
                    boxShadow: isGlowing
                      ? `0 0 28px ${COLORS.lightBlue}50, 0 8px 32px rgba(0,0,0,0.3)`
                      : isVisible
                      ? `0 8px 32px rgba(0,0,0,0.25)`
                      : "none",
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? "translateY(0) scale(1)" : "translateY(44px) scale(0.85)",
                    transition: isVisible
                      ? `opacity ${STEP_DURATION}ms ease,
                         transform ${STEP_DURATION}ms ${SPRING},
                         border-color 400ms ease,
                         box-shadow 400ms ease,
                         background 400ms ease`
                      : "none",
                  }}
                >
                  {/* Number */}
                  <div
                    style={{
                      fontFamily: "'Playfair Display',serif",
                      fontSize: 52,
                      fontWeight: 700,
                      lineHeight: 1,
                      marginBottom: 14,
                      color: isVisible ? COLORS.lightBlue : "transparent",
                      opacity: isVisible ? 0.75 : 0,
                      transition: `color ${STEP_DURATION}ms ease, opacity ${STEP_DURATION}ms ease`,
                    }}
                  >
                    {s.num}
                  </div>

                  {/* Divider line */}
                  <div
                    style={{
                      width: isVisible ? 36 : 0,
                      height: 2,
                      background: `linear-gradient(90deg, ${COLORS.lightBlue}80, ${COLORS.lightBlue}20)`,
                      margin: "0 auto 18px",
                      borderRadius: 2,
                      transition: `width ${STEP_DURATION * 0.8}ms ${SPRING}`,
                    }}
                  />

                  <h3
                    style={{
                      fontFamily: "'Playfair Display',serif",
                      color: COLORS.white,
                      fontSize: 17,
                      fontWeight: 700,
                      margin: "0 0 10px",
                    }}
                  >
                    {s.title}
                  </h3>
                  <p
                    style={{
                      color: COLORS.gray,
                      fontSize: 14,
                      lineHeight: 1.7,
                      fontFamily: "'DM Sans',sans-serif",
                      margin: 0,
                    }}
                  >
                    {s.desc}
                  </p>
                </div>

                {/* Connector */}
                {!isLast && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      padding: "0 4px",
                      opacity: i + 1 < visibleCount ? 1 : 0,
                      transform: i + 1 < visibleCount ? "scaleX(1)" : "scaleX(0)",
                      transformOrigin: "left center",
                      transition: `opacity 350ms ease, transform 350ms ${SPRING}`,
                    }}
                  >
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                      <line
                        x1="2" y1="16" x2="22" y2="16"
                        stroke={COLORS.lightBlue}
                        strokeWidth="1.5"
                        strokeOpacity="0.45"
                        strokeDasharray="5 3"
                      />
                      <polyline
                        points="18,10 25,16 18,22"
                        stroke={COLORS.lightBlue}
                        strokeWidth="2"
                        strokeOpacity="0.7"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
