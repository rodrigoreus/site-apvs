import { useState } from "react";
import { COLORS } from "../constants/colors";

const InstagramIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </svg>
);

const CONTACT_INFO = [
  ["📞", "Phone", "(857) 237-7208", "tel:8572377208"],
  ["instagram", "Instagram", "@apvitoriaservices", "https://instagram.com/apvitoriaservices"],
  ["✉️", "Email", "apvitoriaservices@gmail.com", "mailto:apvitoriaservices@gmail.com"],
  ["📍", "Location", "Massachusetts, USA", null],
];

const FORM_FIELDS = [
  { id: "name",    label: "Full Name",     placeholder: "John Smith",              type: "text" },
  { id: "email",   label: "Email Address", placeholder: "john@example.com",        type: "email" },
  { id: "phone",   label: "Phone Number",  placeholder: "(555) 000-0000",          type: "tel" },
];

function Field({ label, placeholder, type, value, onChange }) {
  const [focused, setFocused] = useState(false);

  const active = focused || value.length > 0;

  return (
    <div style={{ position: "relative" }}>
      {/* Floating label */}
      <label
        style={{
          position: "absolute",
          left: 16,
          top: active ? 8 : "50%",
          transform: active ? "translateY(0)" : "translateY(-50%)",
          fontSize: active ? 10 : 14,
          color: focused ? COLORS.lightBlue : COLORS.gray,
          fontFamily: "'DM Sans',sans-serif",
          letterSpacing: active ? 0.8 : 0,
          textTransform: active ? "uppercase" : "none",
          pointerEvents: "none",
          transition: "all 180ms cubic-bezier(.4,0,.2,1)",
          zIndex: 1,
        }}
      >
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: "100%",
          boxSizing: "border-box",
          background: focused ? `${COLORS.lightBlue}08` : `${COLORS.white}05`,
          border: `1.5px solid ${focused ? COLORS.lightBlue + "90" : COLORS.gray + "28"}`,
          borderRadius: 10,
          padding: "26px 16px 10px",
          color: COLORS.white,
          fontSize: 15,
          fontFamily: "'DM Sans',sans-serif",
          outline: "none",
          boxShadow: focused ? `0 0 0 3px ${COLORS.lightBlue}15` : "none",
          transition: "border-color 180ms ease, box-shadow 180ms ease, background 180ms ease",
        }}
      />
    </div>
  );
}

function TextAreaField({ label, placeholder, value, onChange }) {
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;

  return (
    <div style={{ position: "relative" }}>
      <label
        style={{
          position: "absolute",
          left: 16,
          top: active ? 10 : 18,
          fontSize: active ? 10 : 14,
          color: focused ? COLORS.lightBlue : COLORS.gray,
          fontFamily: "'DM Sans',sans-serif",
          letterSpacing: active ? 0.8 : 0,
          textTransform: active ? "uppercase" : "none",
          pointerEvents: "none",
          transition: "all 180ms cubic-bezier(.4,0,.2,1)",
          zIndex: 1,
        }}
      >
        {label}
      </label>
      <textarea
        rows={5}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: "100%",
          boxSizing: "border-box",
          background: focused ? `${COLORS.lightBlue}08` : `${COLORS.white}05`,
          border: `1.5px solid ${focused ? COLORS.lightBlue + "90" : COLORS.gray + "28"}`,
          borderRadius: 10,
          padding: "30px 16px 12px",
          color: COLORS.white,
          fontSize: 15,
          fontFamily: "'DM Sans',sans-serif",
          outline: "none",
          resize: "vertical",
          boxShadow: focused ? `0 0 0 3px ${COLORS.lightBlue}15` : "none",
          transition: "border-color 180ms ease, box-shadow 180ms ease, background 180ms ease",
        }}
      />
    </div>
  );
}

export default function ContactSection() {
  const [sent, setSent] = useState(false);
  const [fields, setFields] = useState({ name: "", email: "", phone: "", message: "" });
  const [btnHover, setBtnHover] = useState(false);

  const set = (key) => (e) => setFields((f) => ({ ...f, [key]: e.target.value }));

  return (
    <section id="contact" style={{ background: COLORS.navy, padding: "100px 24px", position: "relative" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 50 }}>
          <div style={{ color: COLORS.lightBlue, fontSize: 12, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12, fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>Get In Touch</div>
          <h2 style={{ fontFamily: "'Playfair Display',serif", color: COLORS.white, fontSize: 42, fontWeight: 700, margin: 0 }}>Contact Us</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
          {/* Left — contact info */}
          <div>
            {CONTACT_INFO.map(([icon, label, val, href], i) => {
              const isInstagram = icon === "instagram";
              return (
                <div key={i} style={{ display: "flex", gap: 16, marginBottom: 28, alignItems: "flex-start" }}>
                  <div style={{ width: 48, height: 48, borderRadius: "50%", background: `${COLORS.lightBlue}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0, color: COLORS.white }}>
                    {isInstagram ? <InstagramIcon /> : icon}
                  </div>
                  <div>
                    <div style={{ color: COLORS.gray, fontSize: 12, letterSpacing: 1, textTransform: "uppercase", marginBottom: 4, fontFamily: "'DM Sans',sans-serif" }}>{label}</div>
                    {href
                      ? <a href={href} target={isInstagram ? "_blank" : undefined} rel={isInstagram ? "noopener noreferrer" : undefined} style={{ color: COLORS.white, fontSize: 16, textDecoration: "none", fontFamily: "'DM Sans',sans-serif" }}>{val}</a>
                      : <div style={{ color: COLORS.white, fontSize: 16, fontFamily: "'DM Sans',sans-serif" }}>{val}</div>
                    }
                  </div>
                </div>
              );
            })}
            <div style={{ marginTop: 20, padding: 24, borderRadius: 12, background: `${COLORS.red}15`, border: `1px solid ${COLORS.red}30` }}>
              <div style={{ color: COLORS.white, fontFamily: "'Playfair Display',serif", fontSize: 16, fontWeight: 700, marginBottom: 6 }}>Emergency Service</div>
              <div style={{ color: COLORS.gray, fontSize: 13, fontFamily: "'DM Sans',sans-serif" }}>Available for urgent plumbing emergencies. Call us anytime!</div>
            </div>
          </div>

          {/* Right — form */}
          <div>
            {sent ? (
              <div style={{ background: `${COLORS.lightBlue}15`, borderRadius: 12, padding: 40, textAlign: "center", border: `1px solid ${COLORS.lightBlue}25` }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
                <div style={{ color: COLORS.white, fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 700 }}>Message Sent!</div>
                <div style={{ color: COLORS.gray, fontSize: 14, marginTop: 8, fontFamily: "'DM Sans',sans-serif" }}>We'll get back to you shortly.</div>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {FORM_FIELDS.map((f) => (
                  <Field
                    key={f.id}
                    label={f.label}
                    placeholder={f.placeholder}
                    type={f.type}
                    value={fields[f.id]}
                    onChange={set(f.id)}
                  />
                ))}
                <TextAreaField
                  label="Your Message"
                  value={fields.message}
                  onChange={set("message")}
                />
                <button
                  onClick={() => setSent(true)}
                  onMouseEnter={() => setBtnHover(true)}
                  onMouseLeave={() => setBtnHover(false)}
                  style={{
                    background: btnHover ? COLORS.redDark : COLORS.red,
                    color: COLORS.white,
                    border: "none",
                    borderRadius: 10,
                    padding: "16px",
                    fontSize: 14,
                    fontWeight: 700,
                    cursor: "pointer",
                    letterSpacing: 1.5,
                    textTransform: "uppercase",
                    fontFamily: "'DM Sans',sans-serif",
                    boxShadow: btnHover ? `0 6px 24px ${COLORS.red}50` : `0 4px 14px ${COLORS.red}30`,
                    transform: btnHover ? "translateY(-1px)" : "translateY(0)",
                    transition: "background 180ms ease, box-shadow 180ms ease, transform 180ms ease",
                  }}
                >
                  Send Message
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
