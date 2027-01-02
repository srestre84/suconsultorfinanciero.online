import React from 'react';

/**
 * Paleta ejecutiva sobria — Banca Privada / Consultoría Financiera:
 * - Azul Marino Ejecutivo: #0f2942 / #1e3a5f
 * - Acero Institucional (Slate): #334e68
 * - Bronce / Oro Envejecido: #8f6f32 / #a88746
 * - Borgoña Sobrio (solo alertas): #8b2635
 * - Blanco Puro: #ffffff
 */
export const CORP_COLORS = {
  blue: '#1e3a5f',
  blueDark: '#0f2942',
  slate: '#334e68',
  red: '#8b2635',
  white: '#ffffff',
  gold: '#8f6f32',
  goldLight: '#a88746',
};

// Iconos vectoriales ejecutivos estilo duotono (trazo fino 1.75 + volumen sutil)
const SVG_ICONS = {
  briefcase: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="20" height="14" x="2" y="7" rx="2.5" ry="2.5" fill="currentColor" fillOpacity="0.1" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      <path d="M2 13h20" strokeOpacity="0.45" />
    </svg>
  ),
  'trending-down': (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M2 7l6.5 6.5 5-5L22 17v3H2V7z" fill="currentColor" fillOpacity="0.09" stroke="none" />
      <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
      <polyline points="16 17 22 17 22 11" />
    </svg>
  ),
  'trending-up': (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M2 17l6.5-6.5 5 5L22 7v13H2v-3z" fill="currentColor" fillOpacity="0.09" stroke="none" />
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  ),
  home: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m3 9.5 9-7 9 7V20a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9.5z" fill="currentColor" fillOpacity="0.1" />
      <polyline points="9 22 9 13 15 13 15 22" />
    </svg>
  ),
  car: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" fill="currentColor" fillOpacity="0.1" />
      <circle cx="7" cy="17" r="2" fill="currentColor" fillOpacity="0.18" />
      <path d="M9 17h6" />
      <circle cx="17" cy="17" r="2" fill="currentColor" fillOpacity="0.18" />
    </svg>
  ),
  construction: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="6" width="20" height="8" rx="1.5" fill="currentColor" fillOpacity="0.1" />
      <path d="M17 14v7" />
      <path d="M7 14v7" />
      <path d="M17 3v3" />
      <path d="M7 3v3" />
      <path d="M10 14 2.3 6.3" />
      <path d="M14 6 6.3 13.7" />
      <path d="M18 6l-7.7 7.7" />
      <path d="M14 14l7.7-7.7" />
    </svg>
  ),
  clipboard: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="16" height="18" x="4" y="4" rx="2" fill="currentColor" fillOpacity="0.09" />
      <path d="M8 2h8a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v0a2 2 0 0 1 2-2z" fill="currentColor" fillOpacity="0.18" />
      <path d="m9 14 2 2 4-4" />
    </svg>
  ),
  building: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polygon points="12 2 20 7 4 7" fill="currentColor" fillOpacity="0.14" />
      <line x1="3" x2="21" y1="22" y2="22" />
      <line x1="5" x2="19" y1="18.5" y2="18.5" strokeOpacity="0.5" />
      <line x1="6" x2="6" y1="18" y2="10.5" />
      <line x1="10" x2="10" y1="18" y2="10.5" />
      <line x1="14" x2="14" y1="18" y2="10.5" />
      <line x1="18" x2="18" y1="18" y2="10.5" />
    </svg>
  ),
  clock: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="10" fill="currentColor" fillOpacity="0.09" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  lock: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" fill="currentColor" fillOpacity="0.12" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      <circle cx="12" cy="16.5" r="1" fill="currentColor" />
    </svg>
  ),
  sparkles: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" fill="currentColor" fillOpacity="0.12" />
      <path d="M19 4v4" />
      <path d="M21 6h-4" />
    </svg>
  ),
  shield: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="currentColor" fillOpacity="0.11" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  handshake: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m11 17 2 2a1 1 0 1 0 3-3" />
      <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
      <path d="m21 3 1 11h-2" />
      <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
      <path d="M3 4h8" />
    </svg>
  ),
  chat: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 1 1-7.6-7.6 8.38 8.38 0 0 1 3.8.9L22 7l-1.5 5.5Z" fill="currentColor" fillOpacity="0.1" />
    </svg>
  ),
  colombia: ({ size = 20, style = {}, ...props }) => (
    <span
      className="colombia-flag-badge"
      style={{
        width: `${size * 1.3}px`,
        height: `${size * 0.88}px`,
        display: 'inline-flex',
        flexDirection: 'column',
        borderRadius: '2px',
        overflow: 'hidden',
        border: '1px solid rgba(15, 41, 66, 0.2)',
        boxShadow: '0 1px 2px rgba(15, 41, 66, 0.1)',
        verticalAlign: 'middle',
        margin: '0 4px',
        ...style
      }}
      {...props}
    >
      <span style={{ background: '#c9a23f', height: '50%', width: '100%' }} />
      <span style={{ background: '#0f2942', height: '25%', width: '100%' }} />
      <span style={{ background: '#942934', height: '25%', width: '100%' }} />
    </span>
  ),
  calculator: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="16" height="20" x="4" y="2" rx="2.5" fill="currentColor" fillOpacity="0.09" />
      <line x1="8" x2="16" y1="6" y2="6" />
      <line x1="16" x2="16" y1="14" y2="18" />
      <path d="M8 10h.01" />
      <path d="M12 10h.01" />
      <path d="M16 10h.01" />
      <path d="M8 14h.01" />
      <path d="M12 14h.01" />
      <path d="M8 18h.01" />
      <path d="M12 18h.01" />
    </svg>
  ),
  chart: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="4.5" y="13" width="3.5" height="7" rx="1" fill="currentColor" fillOpacity="0.14" />
      <rect x="10.25" y="4" width="3.5" height="16" rx="1" fill="currentColor" fillOpacity="0.18" />
      <rect x="16" y="9" width="3.5" height="11" rx="1" fill="currentColor" fillOpacity="0.14" />
    </svg>
  ),
  lightbulb: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-1 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5z" fill="currentColor" fillOpacity="0.12" />
      <path d="M9 18h6" />
      <path d="M10 22h4" />
    </svg>
  ),
  alert: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" fill="currentColor" fillOpacity="0.1" />
      <line x1="12" x2="12" y1="9" y2="13" />
      <line x1="12" x2="12.01" y1="17" y2="17" />
    </svg>
  ),
  share: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="18" cy="5" r="3" fill="currentColor" fillOpacity="0.14" />
      <circle cx="6" cy="12" r="3" fill="currentColor" fillOpacity="0.14" />
      <circle cx="18" cy="19" r="3" fill="currentColor" fillOpacity="0.14" />
      <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
      <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
    </svg>
  ),
  dollar: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="9.5" fill="currentColor" fillOpacity="0.09" strokeOpacity="0.35" />
      <line x1="12" x2="12" y1="5.5" y2="18.5" />
      <path d="M15.5 8.5H10.5a2.5 2.5 0 0 0 0 5h3a2.5 2.5 0 0 1 0 5H8.5" />
    </svg>
  ),
  bot: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 8V4H8" />
      <rect width="16" height="12" x="4" y="8" rx="2.5" fill="currentColor" fillOpacity="0.12" />
      <path d="M2 14h2" />
      <path d="M20 14h2" />
      <path d="M15 13v2" />
      <path d="M9 13v2" />
    </svg>
  ),
  search: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="11" cy="11" r="8" fill="currentColor" fillOpacity="0.09" />
      <line x1="21" x2="16.65" y1="21" y2="16.65" />
    </svg>
  ),
  book: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" fill="currentColor" fillOpacity="0.1" />
      <path d="M8 7h8" />
      <path d="M8 11h8" />
    </svg>
  ),
  star: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  check: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="10" fill="currentColor" fillOpacity="0.1" />
      <path d="m8.5 12.2 2.3 2.3 4.7-4.8" />
    </svg>
  ),
  cross: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="10" fill="currentColor" fillOpacity="0.1" />
      <line x1="15" x2="9" y1="9" y2="15" />
      <line x1="9" x2="15" y1="9" y2="15" />
    </svg>
  ),
  phone: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="14" height="20" x="5" y="2" rx="2.5" ry="2.5" fill="currentColor" fillOpacity="0.1" />
      <path d="M12 18h.01" />
    </svg>
  ),
  sun: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="4" fill="currentColor" fillOpacity="0.18" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  ),
  moon: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" fill="currentColor" fillOpacity="0.15" />
    </svg>
  ),
  gift: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="20 12 20 22 4 22 4 12" fill="currentColor" fillOpacity="0.1" />
      <rect width="20" height="5" x="2" y="7" rx="1" fill="currentColor" fillOpacity="0.14" />
      <line x1="12" x2="12" y1="22" y2="7" />
      <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
      <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
    </svg>
  ),
  download: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </svg>
  ),
  rocket: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" fill="currentColor" fillOpacity="0.12" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
  ),
  'map-pin': (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" fill="currentColor" fillOpacity="0.12" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  ruler: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m21.7 8.3-6-6a1 1 0 0 0-1.4 0l-12 12a1 1 0 0 0 0 1.4l6 6a1 1 0 0 0 1.4 0l12-12a1 1 0 0 0 0-1.4Z" fill="currentColor" fillOpacity="0.1" />
      <path d="m7.5 10.5 2 2" />
      <path d="m10.5 7.5 2 2" />
      <path d="m13.5 4.5 2 2" />
    </svg>
  ),
  bed: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M2 4v16" />
      <path d="M2 8h18a2 2 0 0 1 2 2v10" />
      <path d="M2 17h20" />
      <path d="M6 8v9" />
      <rect x="6" y="8" width="16" height="9" fill="currentColor" fillOpacity="0.08" stroke="none" />
    </svg>
  ),
  bath: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-1C4.5 2.5 4 3.5 4 4.5V11" />
      <path d="M10 11H2" />
      <path d="M22 13a3 3 0 0 0-3-3H4a3 3 0 0 0-3 3v4a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3v-4Z" fill="currentColor" fillOpacity="0.1" />
      <path d="M7 20v2" />
      <path d="M17 20v2" />
    </svg>
  ),
  balcony: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4 10h16v11H4z" fill="currentColor" fillOpacity="0.09" />
      <path d="M4 14h16" />
      <path d="M8 14v7" />
      <path d="M12 14v7" />
      <path d="M16 14v7" />
      <path d="M12 3a4 4 0 0 1 4 4H8a4 4 0 0 1 4-4z" fill="currentColor" fillOpacity="0.16" />
    </svg>
  ),
  village: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 10 9 4l6 6v10H3Z" fill="currentColor" fillOpacity="0.1" />
      <path d="M15 10l6-4v14h-6" fill="currentColor" fillOpacity="0.07" />
      <path d="M9 20v-6h4v6" />
    </svg>
  ),
  instagram: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" fill="currentColor" fillOpacity="0.09" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  ),
  mail: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="20" height="16" x="2" y="4" rx="2.5" fill="currentColor" fillOpacity="0.1" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  ),
  scale: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" fill="currentColor" fillOpacity="0.12" />
      <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" fill="currentColor" fillOpacity="0.12" />
      <path d="M7 21h10" />
      <path d="M12 3v18" />
      <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
    </svg>
  ),
  package: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m16.5 9.4-9-5.19" />
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" fill="currentColor" fillOpacity="0.09" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" x2="12" y1="22.08" y2="12" />
    </svg>
  ),
  'arrow-right': (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <line x1="5" x2="19" y1="12" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  ),
};

// Correspondencia Emoji -> Icono ejecutivo y tono sobrio (sin colores chillones)
export const EMOJI_MAP = {
  '💼': { icon: 'briefcase', color: 'blue-dark' },
  '📉': { icon: 'trending-down', color: 'blue-dark' },
  '📈': { icon: 'trending-up', color: 'blue-dark' },
  '🏠': { icon: 'home', color: 'blue-dark' },
  '🏡': { icon: 'home', color: 'blue-dark' },
  '🚗': { icon: 'car', color: 'slate' },
  '🏗️': { icon: 'construction', color: 'gold' },
  '📋': { icon: 'clipboard', color: 'blue-dark' },
  '🏙️': { icon: 'building', color: 'blue-dark' },
  '🏛️': { icon: 'building', color: 'blue-dark' },
  '🏦': { icon: 'building', color: 'blue-dark' },
  '⏱️': { icon: 'clock', color: 'slate' },
  '🔒': { icon: 'lock', color: 'gold' },
  '✨': { icon: 'sparkles', color: 'gold' },
  '🛡️': { icon: 'shield', color: 'blue-dark' },
  '🤝': { icon: 'handshake', color: 'blue-dark' },
  '💬': { icon: 'chat', color: 'blue-dark' },
  '🇨🇴': { icon: 'colombia', color: 'colombia' },
  '🧮': { icon: 'calculator', color: 'blue-dark' },
  '📊': { icon: 'chart', color: 'blue-dark' },
  '💡': { icon: 'lightbulb', color: 'gold' },
  '⚠️': { icon: 'alert', color: 'red' },
  '🔗': { icon: 'share', color: 'slate' },
  '💵': { icon: 'dollar', color: 'gold' },
  '🤖': { icon: 'bot', color: 'blue-dark' },
  '🔍': { icon: 'search', color: 'blue-dark' },
  '📖': { icon: 'book', color: 'blue-dark' },
  '📚': { icon: 'book', color: 'blue-dark' },
  '⭐': { icon: 'star', color: 'gold' },
  '✅': { icon: 'check', color: 'blue-dark' },
  '✓': { icon: 'check', color: 'blue-dark' },
  '❌': { icon: 'cross', color: 'red' },
  '📱': { icon: 'phone', color: 'slate' },
  '☀️': { icon: 'sun', color: 'gold' },
  '🌙': { icon: 'moon', color: 'blue-dark' },
  '🎁': { icon: 'gift', color: 'gold' },
  '📥': { icon: 'download', color: 'blue-dark' },
  '🚀': { icon: 'rocket', color: 'gold' },
  '📍': { icon: 'map-pin', color: 'slate' },
  '📐': { icon: 'ruler', color: 'slate' },
  '🛏️': { icon: 'bed', color: 'slate' },
  '🚿': { icon: 'bath', color: 'slate' },
  '🌤️': { icon: 'balcony', color: 'gold' },
  '🏘️': { icon: 'village', color: 'slate' },
  '📸': { icon: 'instagram', color: 'slate' },
  '✉️': { icon: 'mail', color: 'slate' },
  '⚖️': { icon: 'scale', color: 'gold' },
  '🧾': { icon: 'clipboard', color: 'blue-dark' },
  '📦': { icon: 'package', color: 'slate' },
  '👉': { icon: 'arrow-right', color: 'blue-dark' },
};

/**
 * Componente CorporateIcon
 * Soporta colores ejecutivos sobrios y opción `badge` para presentar iconos destacados en medallón arquitectónico.
 */
export const CorporateIcon = ({
  name,
  size = 20,
  color = 'blue',
  badge = false,
  className = '',
  style = {},
  ...props
}) => {
  let iconName = name;
  let chosenColor = color;

  if (EMOJI_MAP[name]) {
    iconName = EMOJI_MAP[name].icon;
    if (color === 'blue' && EMOJI_MAP[name].color) {
      chosenColor = EMOJI_MAP[name].color;
    }
  }

  const IconRenderer = SVG_ICONS[iconName] || SVG_ICONS['sparkles'];

  let colorClass = 'corp-icon-blue';
  let customColor = undefined;

  if (chosenColor === 'blue') {
    colorClass = 'corp-icon-blue';
  } else if (chosenColor === 'blue-dark' || chosenColor === 'blueDark') {
    colorClass = 'corp-icon-blue-dark';
  } else if (chosenColor === 'slate') {
    colorClass = 'corp-icon-slate';
  } else if (chosenColor === 'red') {
    colorClass = 'corp-icon-red';
  } else if (chosenColor === 'white') {
    colorClass = 'corp-icon-white';
  } else if (chosenColor === 'gold') {
    colorClass = 'corp-icon-gold';
  } else if (typeof chosenColor === 'string' && (chosenColor.startsWith('#') || chosenColor.startsWith('rgb') || chosenColor.startsWith('var('))) {
    colorClass = '';
    customColor = chosenColor;
  }

  if (iconName === 'colombia') {
    return <IconRenderer size={size} style={style} className={`corp-icon ${className}`} {...props} />;
  }

  const iconEl = (
    <span
      className={`corp-icon ${colorClass} ${badge ? '' : className}`.trim()}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        ...(customColor ? { color: customColor } : {}),
        ...(badge ? {} : style),
      }}
      aria-hidden="true"
      {...(badge ? {} : props)}
    >
      <IconRenderer width={size} height={size} />
    </span>
  );

  if (badge) {
    const badgeVariant = typeof badge === 'string'
      ? badge
      : (chosenColor === 'gold' ? 'gold' : chosenColor === 'red' ? 'red' : 'navy');
    return (
      <span
        className={`corp-badge-icon ${badgeVariant} ${className}`.trim()}
        style={style}
        {...props}
      >
        {iconEl}
      </span>
    );
  }

  return iconEl;
};

/**
 * Helper para renderizar strings reemplazando cualquier emoji conocido por su CorporateIcon
 */
export const renderCorporateText = (text, size = 18) => {
  if (typeof text !== 'string') return text;

  const emojiPattern = /(💼|📉|📈|🏠|🏡|🚗|🏗️|📋|🏙️|🏛️|🏦|⏱️|🔒|✨|🛡️|🤝|💬|🇨🇴|🧮|📊|💡|⚠️|🔗|💵|🤖|🔍|📖|📚|⭐|✅|✓|❌|📱|☀️|🌙|🎁|📥|🚀|📍|📐|🛏️|🚿|🌤️|🏘️|📸|✉️|⚖️|🧾|📦|👉)/g;

  if (!emojiPattern.test(text)) return text;

  const parts = text.split(emojiPattern);

  return parts.map((part, index) => {
    if (EMOJI_MAP[part]) {
      return (
        <CorporateIcon
          key={index}
          name={part}
          size={size}
          style={{ verticalAlign: '-0.15em', margin: '0 3px' }}
        />
      );
    }
    return part;
  });
};

export default CorporateIcon;
