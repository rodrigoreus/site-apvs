import { useState, useEffect, useCallback } from "react";
import { COLORS } from "../constants/colors";
import { CAROUSEL_ITEMS } from "../constants/data";

const AUTOPLAY_INTERVAL = 5000;

export default function Carousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = CAROUSEL_ITEMS.length;

  const next = useCallback(() => {
    setCurrent(c => (c + 1) % total);
  }, [total]);

  useEffect(() => {
    if (paused || total < 2) return;
    const id = setInterval(next, AUTOPLAY_INTERVAL);
    return () => clearInterval(id);
  }, [paused, next, total]);

  if (total === 0) return null;

  return (
    <>
      <style>{`
        @keyframes kenburns {
          from { transform: scale(1);    }
          to   { transform: scale(1.07); }
        }
        @keyframes slide-progress {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }
        @keyframes caption-in {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
      `}</style>

      <div
        style={{ position: "relative", width: "100%", height: "clamp(520px, 78vh, 860px)", overflow: "hidden", background: COLORS.navy }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Stacked images — cross-fade */}
        {CAROUSEL_ITEMS.map((item, i) => (
          <div
            key={i}
            style={{
              position: "absolute", inset: 0,
              opacity: i === current ? 1 : 0,
              transition: "opacity 1s ease",
              overflow: "hidden",
            }}
          >
            <img
              src={item.src}
              alt={item.caption || "Project"}
              style={{
                width: "100%", height: "100%", objectFit: "cover",
                animation: i === current ? `kenburns ${AUTOPLAY_INTERVAL}ms ease forwards` : "none",
              }}
            />
          </div>
        ))}

        {/* Gradient overlays */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(11,29,58,0.75) 0%, rgba(11,29,58,0.1) 50%, transparent 100%)", zIndex: 1 }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(11,29,58,0.35) 0%, transparent 60%)", zIndex: 1 }} />

        {/* Caption */}
        {(() => {
          const item = CAROUSEL_ITEMS[current];
          return (
            <div
              key={current}
              style={{
                position: "absolute", bottom: 72, left: 56, zIndex: 2,
                animation: "caption-in 0.7s ease forwards",
              }}
            >
              {item.category && (
                <div style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  marginBottom: 12,
                }}>
                  <div style={{ width: 28, height: 2, background: COLORS.red }} />
                  <span style={{
                    color: COLORS.lightBlue, fontSize: 11, letterSpacing: 3,
                    textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", fontWeight: 600,
                  }}>
                    {item.category}
                  </span>
                </div>
              )}
              {item.caption && (
                <div style={{
                  color: COLORS.white, fontFamily: "'Playfair Display',serif",
                  fontSize: "clamp(22px, 3.5vw, 42px)", fontWeight: 700,
                  lineHeight: 1.15, maxWidth: 560, textShadow: "0 2px 20px rgba(0,0,0,0.3)",
                }}>
                  {item.caption}
                </div>
              )}
              {item.location && (
                <div style={{
                  color: "rgba(255,255,255,0.6)", fontSize: 13, marginTop: 10,
                  fontFamily: "'DM Sans',sans-serif", letterSpacing: 1,
                }}>
                  {item.location}
                </div>
              )}
            </div>
          );
        })()}

        {/* Progress lines — bottom right */}
        {total > 1 && (
          <div style={{
            position: "absolute", bottom: 36, right: 48, zIndex: 2,
            display: "flex", gap: 8, alignItems: "center",
          }}>
            {CAROUSEL_ITEMS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                style={{
                  width: i === current ? 48 : 20, height: 2, padding: 0, border: "none",
                  background: "rgba(255,255,255,0.25)", borderRadius: 2,
                  cursor: "pointer", position: "relative", overflow: "hidden",
                  transition: "width 0.4s ease",
                }}
              >
                {i === current && (
                  <div
                    key={`${current}-${paused}`}
                    style={{
                      position: "absolute", inset: 0,
                      background: COLORS.white,
                      transformOrigin: "left",
                      animation: paused ? "none" : `slide-progress ${AUTOPLAY_INTERVAL}ms linear forwards`,
                    }}
                  />
                )}
              </button>
            ))}
          </div>
        )}

        {/* Slide counter — top right */}
        <div style={{
          position: "absolute", top: 32, right: 48, zIndex: 2,
          color: "rgba(255,255,255,0.5)", fontSize: 11,
          fontFamily: "'DM Sans',sans-serif", letterSpacing: 2,
        }}>
          <span style={{ color: COLORS.white, fontSize: 16, fontWeight: 600 }}>
            {String(current + 1).padStart(2, "0")}
          </span>
          {" "}/ {String(total).padStart(2, "0")}
        </div>
      </div>
    </>
  );
}
