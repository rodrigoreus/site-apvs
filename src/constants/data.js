export const SERVICES = [
  { icon: "🔧", title: "Plumbing Repairs", desc: "Fast, reliable fixes for leaks, clogs, and all plumbing emergencies." },
  { icon: "🔥", title: "Heating Systems", desc: "Installation and repair of boilers, radiators, and heating systems." },
  { icon: "💧", title: "Leak Detection", desc: "Advanced leak detection to protect your home from water damage." },
  { icon: "🏗️", title: "Plumbing Rough", desc: "New construction plumbing rough-in for residential and commercial." },
  { icon: "⚡", title: "Gas Lines", desc: "Safe gas line installation, repair, and inspection services." },
  { icon: "🌡️", title: "Combi Boiler / Navien", desc: "Expert combi boiler and Navien tankless water heater installs." },
];

export const PROCESS_STEPS = [
  { num: "01", title: "Identify the Problem", desc: "Tell us what's going on — we'll diagnose it fast." },
  { num: "02", title: "Call Us & Get a Quote", desc: "Reach out and receive a transparent, fair invoice." },
  { num: "03", title: "We Get to Work", desc: "Our skilled team handles the job with precision." },
  { num: "04", title: "Be Amazed", desc: "See the finished result — quality you can trust." },
];

export const PORTFOLIO_CATEGORIES = ["Plumbing", "Heating", "Gas Lines", "Renovation", "Boiler Install"];

// Coloque as fotos em public/img/carousel/ e adicione as entradas abaixo
const base = import.meta.env.BASE_URL;

export const CAROUSEL_ITEMS = [
  { src: `${base}img/carousel/carousel_1.jpg`, caption: "Our Work" },
  { src: `${base}img/carousel/carousel_2.jpg`, caption: "Our Work" },
  { src: `${base}img/carousel/carousel_3.jpg`, caption: "Our Work" },
  { src: `${base}img/carousel/carousel_4.jpg`, caption: "Our Work" },
  { src: `${base}img/carousel/carousel_5.jpg`, caption: "Our Work" },
];

// Coloque os arquivos de imagem em public/img/ e liste os nomes aqui
export const PARTNER_LOGOS = [];
