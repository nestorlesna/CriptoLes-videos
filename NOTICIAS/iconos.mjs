// Íconos de línea para la portada de las noticias (uno por categoría). Trazo en currentColor (= --ink) y un detalle en
// --accent o --alert. viewBox 120×120. Distintos de plantilla/iconos.mjs (los del curso son ilustrados, con relleno).
const S = `fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"`;
const A = (c = "var(--accent)") => `fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"`;

export const ICONOS_NOTICIAS = {
  hack: `<path d="M60 10 L100 24 V56 C100 82 82 100 60 110 C38 100 20 82 20 56 V24 Z" ${S}/><path d="M64 30 L50 58 H68 L54 88" ${A("var(--alert)")}/>`,
  regulacion: `<path d="M60 14 V100 M34 100 H86 M24 32 H96" ${S}/><path d="M24 32 L10 66 H38 Z M96 32 L82 66 H110 Z" ${S}/><circle cx="60" cy="22" r="7" ${A()}/>`,
  justicia: `<path d="M30 46 L58 18 L78 38 L50 66 Z" ${S}/><path d="M64 52 L100 88" ${S}/><path d="M18 104 H66" ${A()}/>`,
  etf: `<rect x="14" y="20" width="92" height="80" rx="10" ${S}/><path d="M28 80 L50 58 L64 70 L92 40" ${A()}/><path d="M80 40 H92 V52" ${A()}/>`,
  mercado: `<path d="M14 104 H106" ${S}/><path d="M24 84 L46 56 L62 70 L96 26" ${A()}/><path d="M80 26 H96 V42" ${A()}/>`,
  caida: `<path d="M14 104 H106" ${S}/><path d="M24 30 L46 58 L62 46 L96 88" ${A("var(--alert)")}/><path d="M80 88 H96 V72" ${A("var(--alert)")}/>`,
  adopcion: `<circle cx="60" cy="60" r="44" ${S}/><path d="M16 60 H104 M60 16 C38 40 38 80 60 104 C82 80 82 40 60 16" ${S}/><circle cx="60" cy="60" r="9" ${A()}/>`,
  empresa: `<path d="M18 104 V44 L48 30 V104 M48 104 V18 H96 V104 M10 104 H110" ${S}/><path d="M62 38 H82 M62 56 H82 M62 74 H82" ${A()}/>`,
  red: `<rect x="12" y="44" width="30" height="30" rx="6" ${S}/><rect x="78" y="44" width="30" height="30" rx="6" ${S}/><rect x="45" y="12" width="30" height="30" rx="6" ${S}/><rect x="45" y="78" width="30" height="30" rx="6" ${S}/><path d="M42 59 H78 M60 42 V78" ${A()}/>`,
  stablecoin: `<circle cx="60" cy="60" r="44" ${S}/><path d="M74 42 C70 36 64 34 58 34 C48 34 42 39 42 46 C42 62 78 56 78 72 C78 80 70 86 60 86 C52 86 46 83 42 77 M60 26 V34 M60 86 V94" ${A()}/>`,
  macro: `<path d="M18 100 V70 M42 100 V50 M66 100 V60 M90 100 V30" ${S} stroke-width="12"/><path d="M14 40 L40 26 L64 36 L104 14" ${A()}/>`,
  rumor: `<path d="M20 50 V70 H36 L76 92 V28 L36 50 Z" ${S}/><path d="M88 46 C94 52 94 68 88 74 M98 38 C108 50 108 70 98 82" ${A("var(--warn)")}/>`,
  actualizacion: `<path d="M96 60 A36 36 0 1 1 84 33" ${S}/><path d="M86 14 V36 H64" ${A()}/><path d="M48 60 L58 70 L76 50" ${A()}/>`,
};

export const CATEGORIAS = {
  hack: { label: "HACK", icono: "hack", alert: true },
  regulacion: { label: "REGULACIÓN", icono: "regulacion" },
  justicia: { label: "JUSTICIA", icono: "justicia" },
  etf: { label: "ETF", icono: "etf" },
  mercado: { label: "MERCADO", icono: "mercado" },
  caida: { label: "MERCADO", icono: "caida", alert: true },
  adopcion: { label: "ADOPCIÓN", icono: "adopcion" },
  empresa: { label: "EMPRESAS", icono: "empresa" },
  red: { label: "REDES", icono: "red" },
  stablecoin: { label: "STABLECOINS", icono: "stablecoin" },
  macro: { label: "ECONOMÍA", icono: "macro" },
  actualizacion: { label: "ACTUALIZACIÓN", icono: "actualizacion" },
};

export const iconoNoticia = (name, cls = "nico") =>
  `<svg class="${cls}" viewBox="0 0 120 120" aria-hidden="true">${ICONOS_NOTICIAS[name] || ICONOS_NOTICIAS.mercado}</svg>`;

export const PLAY = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>`;
