import { useEffect, useLayoutEffect, useRef, useState } from "react";
const COLORS = { navy: "#0b1d3a", red: "#b22234", lightBlue: "#7ec8e3", gray: "#8a9bb5" };

/*
 * PipeSystem
 * Envolve as seções do site (entre o NavBar e o Footer) e desenha, na lateral
 * direita, uma tubulação em SVG que se adapta à altura real de cada seção.
 * - A "água" (azul) vai enchendo o cano conforme a rolagem.
 * - Cada seção tem uma conexão (registro, manômetro, válvula de esfera, tê)
 *   que é "acionada" quando a água chega nela.
 * - Fica oculto em telas menores que 1280px e respeita prefers-reduced-motion.
 */

const W = 120;            // largura do SVG (px)
const LANES = [80, 40];   // posições x das duas "faixas" do cano
const R = 18;             // raio das curvas
const MIN_WIDTH = 1024;   // abaixo disso a tubulação não aparece

const PIPE = {
  outline: "#6f819b",
  body: "#e6ecf3",
  shine: "rgba(255,255,255,0.85)",
  coupling: "url(#ps-copper)",
  metal: "#cfd8e3",
  metalDark: "#5f7290",
  gold: "#f2b134",
};

const FITTING_TYPES = ["gate", "gauge", "ball", "tee"];

/* Monta o caminho do cano a partir das posições das seções */
function buildLayout(sections, height) {
  let lane = 0;
  let x = LANES[lane];
  const startY = 120;
  const endY = height - 110;

  let d = `M ${W + 2} ${startY} H ${x + R} Q ${x} ${startY} ${x} ${startY + R}`;
  const fittings = [];

  // Manômetro no Hero
  if (sections[0]) {
    fittings.push({ x, y: Math.min(sections[0].top + sections[0].height * 0.55, endY - 60), type: "gauge" });
  }

  sections.forEach((s, i) => {
    if (i === 0) return;
    const fy = s.top + 52;
    if (fy < endY - 40) {
      fittings.push({ x, y: fy, type: FITTING_TYPES[(i - 1) % FITTING_TYPES.length] });
    }

    // troca de faixa no meio da seção (só se houver espaço)
    const sy = s.top + s.height * 0.55;
    if (s.height > 260 && sy > fy + 70 && sy < endY - 80) {
      const nx = LANES[1 - lane];
      const dir = nx > x ? 1 : -1;
      d += ` V ${sy - R} Q ${x} ${sy} ${x + dir * R} ${sy} H ${nx - dir * R} Q ${nx} ${sy} ${nx} ${sy + R}`;
      fittings.push({ x: (x + nx) / 2, y: sy, type: "coupling-h" });
      lane = 1 - lane;
      x = nx;
    }
  });

  // final: curva para a esquerda até a torneira
  const tapX = x - 34;
  d += ` V ${endY - R} Q ${x} ${endY} ${x - R} ${endY} H ${tapX}`;

  return { d, fittings, tap: { x: tapX, y: endY } };
}

/* ---------- Conexões ---------- */

function Couplings({ x, y, gap }) {
  return (
    <>
      <rect x={x - 11} y={y - gap - 6} width={22} height={7} rx={1.5} fill={PIPE.coupling} />
      <rect x={x - 11} y={y + gap - 1} width={22} height={7} rx={1.5} fill={PIPE.coupling} />
    </>
  );
}

function GateValve({ x, y }) {
  return (
    <g>
      <Couplings x={x} y={y} gap={17} />
      <rect x={x - 13} y={y - 12} width={26} height={24} rx={5} fill={PIPE.metal} stroke={PIPE.metalDark} strokeWidth={1.5} />
      <g className="ps-wheel">
        <circle cx={x} cy={y} r={13} fill="none" stroke={COLORS.red} strokeWidth={4} />
        <path d={`M ${x} ${y - 13} V ${y + 13} M ${x - 13} ${y} H ${x + 13}`} stroke={COLORS.red} strokeWidth={3} />
        <circle cx={x} cy={y} r={4} fill={PIPE.coupling} />
      </g>
    </g>
  );
}

function Gauge({ x, y }) {
  const side = x < 60 ? 1 : -1;
  const gx = x + side * 36;
  return (
    <g>
      <rect x={Math.min(x, gx)} y={y - 4} width={Math.abs(gx - x)} height={8} fill={PIPE.body} stroke={PIPE.outline} strokeWidth={1.2} />
      <rect x={x - 10} y={y - 8} width={20} height={16} rx={3} fill={PIPE.coupling} />
      <circle cx={gx} cy={y} r={17} fill="#fff" stroke={COLORS.red} strokeWidth={3.5} />
      <circle cx={gx} cy={y} r={12.5} fill="none" stroke={PIPE.gold} strokeWidth={1} opacity={0.7} />
      {[-120, -60, 0, 60, 120].map(a => (
        <line key={a} x1={gx} y1={y - 13} x2={gx} y2={y - 10} stroke={COLORS.navy} strokeWidth={1.5}
          transform={`rotate(${a} ${gx} ${y})`} />
      ))}
      <g className="ps-needle" style={{ transformOrigin: `${gx}px ${y}px` }}>
        <line x1={gx} y1={y + 3} x2={gx} y2={y - 11} stroke={COLORS.red} strokeWidth={2} strokeLinecap="round" />
      </g>
      <circle cx={gx} cy={y} r={2.5} fill={COLORS.navy} />
    </g>
  );
}

function BallValve({ x, y }) {
  const side = x < 60 ? 1 : -1;
  return (
    <g>
      <Couplings x={x} y={y} gap={15} />
      <rect x={x - 12} y={y - 10} width={24} height={20} rx={10} fill={PIPE.metal} stroke={PIPE.metalDark} strokeWidth={1.5} />
      <g className="ps-lever" style={{ transformOrigin: `${x}px ${y}px`, "--ps-rot": `${side * -90}deg` }}>
        <rect x={side > 0 ? x : x - 34} y={y - 3.5} width={34} height={7} rx={3.5} fill={COLORS.red} />
      </g>
      <circle cx={x} cy={y} r={4} fill={PIPE.coupling} />
    </g>
  );
}

function Tee({ x, y }) {
  const side = x < 60 ? 1 : -1;
  const ex = x + side * 30;
  return (
    <g>
      <rect x={Math.min(x, ex)} y={y - 7} width={30} height={14} fill={PIPE.body} stroke={PIPE.outline} strokeWidth={1.5} />
      <rect x={ex - (side > 0 ? 0 : 10)} y={y - 11} width={10} height={22} rx={2} fill={PIPE.gold} stroke="#b9831c" strokeWidth={1} />
      <rect x={x - 11} y={y - 11} width={22} height={22} rx={3} fill={PIPE.coupling} />
      <circle className="ps-light" cx={x} cy={y} r={5} />
    </g>
  );
}

function CouplingH({ x, y }) {
  return <rect x={x - 4} y={y - 11} width={8} height={22} rx={1.5} fill={PIPE.coupling} />;
}

function Fitting({ f }) {
  switch (f.type) {
    case "gate": return <GateValve x={f.x} y={f.y} />;
    case "gauge": return <Gauge x={f.x} y={f.y} />;
    case "ball": return <BallValve x={f.x} y={f.y} />;
    case "tee": return <Tee x={f.x} y={f.y} />;
    default: return <CouplingH x={f.x} y={f.y} />;
  }
}

function Tap({ x, y }) {
  return (
    <g>
      <rect x={x - 6} y={y - 9} width={8} height={18} rx={1.5} fill={PIPE.coupling} />
      {/* bico */}
      <path d={`M ${x - 4} ${y - 7} H ${x - 18} Q ${x - 26} ${y - 7} ${x - 26} ${y + 1} V ${y + 12} H ${x - 16} V ${y + 5} Q ${x - 16} ${y + 7} ${x - 14} ${y + 7} H ${x - 4} Z`}
        fill={PIPE.metal} stroke={PIPE.metalDark} strokeWidth={1.5} />
      {/* manopla */}
      <rect x={x - 15} y={y - 14} width={4} height={7} fill={PIPE.metalDark} />
      <rect x={x - 22} y={y - 18} width={18} height={5} rx={2.5} fill={COLORS.red} />
      <path className="ps-drop" d={`M ${x - 21} ${y + 16} c -3 4 -4 6 -4 8 a 4 4 0 0 0 8 0 c 0 -2 -1 -4 -4 -8 z`} fill={COLORS.lightBlue} />
    </g>
  );
}

/* ---------- Componente principal ---------- */

export default function PipeSystem() {
  const wrapRef = useRef(null);
  const waterRef = useRef(null);
  const maskRef = useRef(null);
  const svgRef = useRef(null);
  const barRef = useRef(null);
  const samplesRef = useRef({ total: 0, pts: [] });
  const [layout, setLayout] = useState(null);
  const [enabled, setEnabled] = useState(
    typeof window !== "undefined" ? window.innerWidth >= MIN_WIDTH : true
  );

  // mede as seções e reconstrói o cano quando algo muda de tamanho
  useLayoutEffect(() => {
    const wrap = (wrapRef.current = document.getElementById("pipe-root"));
    if (!wrap) return;

    const measure = () => {
      setEnabled(window.innerWidth >= MIN_WIDTH);
      const sections = [...wrap.querySelectorAll(":scope > section")].map(el => ({
        top: el.offsetTop,
        height: el.offsetHeight,
      }));
      const height = wrap.offsetHeight;
      setLayout(prev => {
        const next = { ...buildLayout(sections, height), height };
        return prev && prev.d === next.d && prev.height === next.height ? prev : next;
      });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
  }, []);

  // amostra o caminho para converter "altura na página" -> "comprimento do cano"
  useLayoutEffect(() => {
    const path = waterRef.current;
    if (!path || !layout) return;
    const total = path.getTotalLength();
    const pts = [];
    const steps = Math.max(200, Math.round(total / 8));
    for (let i = 0; i <= steps; i++) {
      const l = (total * i) / steps;
      pts.push({ l, y: path.getPointAtLength(l).y });
    }
    samplesRef.current = { total, pts };
  }, [layout, enabled]);

  // atualiza a água e as conexões conforme a rolagem
  useEffect(() => {
    if (!layout || !enabled) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const update = () => {
      raf = 0;
      const wrap = wrapRef.current;
      const svg = svgRef.current;
      const { total, pts } = samplesRef.current;
      if (!wrap || !svg || !total) return;

      const rect = wrap.getBoundingClientRect();
      // perto do fim da página o nível sobe mais rápido, para a água chegar à torneira
      const vh = window.innerHeight;
      const remaining = document.documentElement.scrollHeight - (window.scrollY + vh);
      const boost = Math.max(0, 1 - remaining / 500) * vh * 0.45;
      const waterY = reduce ? Infinity : vh * 0.62 + boost - rect.top;

      // maior comprimento cujo y ainda está acima do nível da água
      let len = 0;
      for (let i = 0; i < pts.length; i++) {
        if (pts[i].y <= waterY) len = pts[i].l; else if (pts[i].y > waterY + 40) break;
      }
      // a água já entrou pela lateral antes do primeiro trecho vertical
      if (waterY > 0) len = Math.max(len, Math.min(total, W - LANES[0]));

      for (const el of [waterRef.current, maskRef.current]) {
        el.style.strokeDasharray = `${total} ${total}`;
        el.style.strokeDashoffset = String(total - len);
      }

      svg.querySelectorAll("[data-fy]").forEach(el => {
        el.classList.toggle("ps-on", Number(el.dataset.fy) <= waterY);
      });
    };

    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [layout, enabled]);

  // telas menores: cano horizontal fino sob o cabeçalho, enchendo com a rolagem
  useEffect(() => {
    if (enabled) return;
    const bar = barRef.current;
    if (!bar) return;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [enabled]);

  return (
    <>
      {!enabled && (
        <div className="pipe-bar" aria-hidden="true"><span ref={barRef} /></div>
      )}

      {enabled && layout && (
        <div aria-hidden="true" style={{ position: "absolute", top: 0, right: 0, width: W, height: layout.height, pointerEvents: "none", zIndex: 3 }}>
          <style>{`
            .ps-wheel  { transform-box: fill-box; transform-origin: center; transition: transform 1.2s cubic-bezier(.3,1.4,.5,1); }
            .ps-on .ps-wheel { transform: rotate(270deg); }
            .ps-needle { transform: rotate(-115deg); transition: transform 1.4s cubic-bezier(.3,1.6,.5,1) .15s; }
            .ps-on .ps-needle { transform: rotate(55deg); }
            .ps-lever  { transition: transform .7s cubic-bezier(.3,1.5,.5,1) .1s; }
            .ps-on .ps-lever { transform: rotate(var(--ps-rot)); }
            .ps-light  { fill: ${COLORS.gray}; transition: fill .5s, filter .5s; }
            .ps-on .ps-light { fill: ${COLORS.lightBlue}; filter: drop-shadow(0 0 4px ${COLORS.lightBlue}); }
            .ps-drop   { opacity: 0; transform-box: fill-box; transform-origin: center; }
            .ps-on .ps-drop { animation: ps-drip 1.8s ease-in infinite .4s; }
            @keyframes ps-drip {
              0%   { opacity: 0; transform: translateY(-6px) scale(.4); }
              25%  { opacity: 1; transform: translateY(0) scale(1); }
              70%  { opacity: 1; transform: translateY(26px); }
              100% { opacity: 0; transform: translateY(34px); }
            }
            .ps-bubbles { animation: ps-flow 1.1s linear infinite; }
            @keyframes ps-flow { to { stroke-dashoffset: -26; } }
            @media (prefers-reduced-motion: reduce) {
              .ps-bubbles, .ps-on .ps-drop { animation: none; }
              .ps-wheel, .ps-needle, .ps-lever { transition: none; }
            }
          `}</style>

          <svg ref={svgRef} width={W} height={layout.height} viewBox={`0 0 ${W} ${layout.height}`} style={{ display: "block", overflow: "visible" }}>
            <defs>
              <linearGradient id="ps-copper" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#eab288" />
                <stop offset=".45" stopColor="#c97b47" />
                <stop offset="1" stopColor="#8a4a25" />
              </linearGradient>
              <mask id="ps-water-mask" maskUnits="userSpaceOnUse">
                <path ref={maskRef} d={layout.d} fill="none" stroke="#fff" strokeWidth={8}
                  style={{ strokeDasharray: 99999, strokeDashoffset: 99999 }} />
              </mask>
            </defs>

            {/* corpo do cano */}
            <path d={layout.d} fill="none" stroke={PIPE.outline} strokeWidth={17} strokeLinejoin="round" />
            <path d={layout.d} fill="none" stroke={PIPE.body} strokeWidth={13} strokeLinejoin="round" />
            <path d={layout.d} fill="none" stroke={PIPE.shine} strokeWidth={2.5} strokeLinejoin="round" transform="translate(-3 0)" opacity={0.7} />

            {/* água */}
            <path ref={waterRef} d={layout.d} fill="none" stroke="#4fa9d1" strokeWidth={8} strokeLinecap="round"
              style={{ strokeDasharray: 99999, strokeDashoffset: 99999 }} />
            <path className="ps-bubbles" d={layout.d} fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round"
              strokeDasharray="3 23" opacity={0.8} mask="url(#ps-water-mask)" />

            {/* conexões */}
            {layout.fittings.map((f, i) => (
              <g key={i} data-fy={f.y}><Fitting f={f} /></g>
            ))}
            <g data-fy={layout.tap.y - 10}><Tap x={layout.tap.x} y={layout.tap.y} /></g>
          </svg>
        </div>
      )}
    </>
  );
}
