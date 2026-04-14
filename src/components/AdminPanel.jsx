import { useState, useRef } from "react";
import { COLORS } from "../constants/colors";
import { PORTFOLIO_CATEGORIES } from "../constants/data";
import { savePortfolio } from "../utils/portfolio";

const inputStyle = {
  background: COLORS.white,
  border: `1px solid ${COLORS.grayLight}`,
  borderRadius: 8,
  padding: "12px 16px",
  fontSize: 14,
  fontFamily: "'DM Sans',sans-serif",
  outline: "none",
  width: "100%",
  boxSizing: "border-box",
};

export default function AdminPanel({ onClose, portfolio, setPortfolio }) {
  const [url, setUrl] = useState("");
  const [caption, setCaption] = useState("");
  const [category, setCategory] = useState("Plumbing");
  const [type, setType] = useState("image");
  const fileRef = useRef();

  const addItem = () => {
    if (!url && !fileRef.current?.files?.length) return;
    const finalUrl = fileRef.current?.files?.length
      ? URL.createObjectURL(fileRef.current.files[0])
      : url;
    const newItems = [...portfolio, { url: finalUrl, caption, category, type, id: Date.now() }];
    setPortfolio(newItems);
    savePortfolio(newItems);
    setUrl("");
    setCaption("");
    if (fileRef.current) fileRef.current.value = "";
  };

  const removeItem = (id) => {
    const newItems = portfolio.filter(item => item.id !== id);
    setPortfolio(newItems);
    savePortfolio(newItems);
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ background: COLORS.white, borderRadius: 16, maxWidth: 600, width: "100%", maxHeight: "85vh", overflow: "auto", padding: 36 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
          <h2 style={{ fontFamily: "'Playfair Display',serif", color: COLORS.navy, fontSize: 26, margin: 0 }}>Admin Panel</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 24, cursor: "pointer", color: COLORS.gray }}>✕</button>
        </div>

        <div style={{ marginBottom: 28, padding: 24, background: COLORS.offWhite, borderRadius: 12 }}>
          <h3 style={{ fontFamily: "'Playfair Display',serif", color: COLORS.navy, fontSize: 18, margin: "0 0 16px" }}>Add Portfolio Item</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", gap: 12 }}>
              <select value={type} onChange={e => setType(e.target.value)} style={{ ...inputStyle, width: "auto", cursor: "pointer" }}>
                <option value="image">Photo</option>
                <option value="video">Video</option>
              </select>
              <select value={category} onChange={e => setCategory(e.target.value)} style={{ ...inputStyle, width: "auto", cursor: "pointer" }}>
                {PORTFOLIO_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <input type="file" ref={fileRef} accept={type === "video" ? "video/*" : "image/*"} style={inputStyle} />
            <div style={{ color: COLORS.gray, fontSize: 12, textAlign: "center" }}>— or paste a URL —</div>
            <input value={url} onChange={e => setUrl(e.target.value)} placeholder="Image/Video URL" style={inputStyle} />
            <input value={caption} onChange={e => setCaption(e.target.value)} placeholder="Caption" style={inputStyle} />
            <button
              onClick={addItem}
              style={{ background: COLORS.navy, color: COLORS.white, border: "none", borderRadius: 8, padding: "14px", fontSize: 14, fontWeight: 700, cursor: "pointer", letterSpacing: 1 }}
            >
              Add to Portfolio
            </button>
          </div>
        </div>

        <h3 style={{ fontFamily: "'Playfair Display',serif", color: COLORS.navy, fontSize: 18, margin: "0 0 16px" }}>
          Current Items ({portfolio.length})
        </h3>
        {portfolio.length === 0 ? (
          <div style={{ color: COLORS.gray, fontSize: 14, fontFamily: "'DM Sans',sans-serif", padding: 20, textAlign: "center" }}>No items yet.</div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {portfolio.map(item => (
              <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: 12, background: COLORS.offWhite, borderRadius: 8 }}>
                {item.type === "video" ? (
                  <div style={{ width: 60, height: 60, borderRadius: 8, background: COLORS.navy, display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.white, fontSize: 20, flexShrink: 0 }}>▶</div>
                ) : (
                  <img src={item.url} alt="" style={{ width: 60, height: 60, borderRadius: 8, objectFit: "cover", flexShrink: 0 }} />
                )}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.navy, fontFamily: "'DM Sans',sans-serif", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.caption || "Untitled"}</div>
                  <div style={{ fontSize: 12, color: COLORS.gray }}>{item.category}</div>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  style={{ background: `${COLORS.red}15`, border: "none", borderRadius: 6, padding: "8px 12px", color: COLORS.red, fontSize: 12, cursor: "pointer", fontWeight: 600 }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
