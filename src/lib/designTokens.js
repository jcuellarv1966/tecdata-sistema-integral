// Tokens de diseño compartidos con src/index.css (@theme).
// Fuente única para estilos en JS (iconos, barras, gráficos) y documentación.
export const tokens = {
  color: {
    brand: '#0F3D91',
    brandDark: '#0A2963',
    brandStrong: '#071C45',
    brandSoft: '#EBF1FC',
    accent: '#0D9488',
    accentText: '#0B6E66',
    ink: '#0F172A',
    muted: '#475569',
    surface: '#F8FAFC',
    line: '#E2E8F0',
    // Texto accesible sobre superficies claras
    success: '#047857',
    warning: '#B45309',
    danger: '#B91C1C',
    // Gráficos y métricas de inversión
    capital: '#0F3D91',
    rentabilidad: '#10B981',
    proyeccion: '#38BDF8',
    alerta: '#F59E0B',
    riesgo: '#EF4444'
  },
  radius: { card: '12px', control: '8px', pill: '999px' },
  space: [0, 4, 8, 12, 16, 24, 32, 48],
  font: [12, 14, 16, 20, 24, 32],
  touchTarget: 44,
  contentCard: { width: 480, height: 280, imageHeight: 160 },
  breakpoints: { sm: 640, md: 768, lg: 1024 },
  // Extensión de la landing page (Sprint 18). Mantiene la escala base y añade
  // tipografía fluida, ritmo vertical y un contenedor máximo de 1200 px.
  landing: {
    fontScale: {
      h1: 'clamp(32px, 4vw, 48px)',
      h2: 'clamp(24px, 3vw, 32px)',
      body: '16px',
      label: '14px'
    },
    roles: ['display', 'headline', 'title', 'body', 'label'],
    spacing: { sectionMobile: 64, sectionDesktop: 96, gutter: 24 },
    maxWidth: 1200,
    grid: { mobile: 1, tablet: 2, desktop: 3 }
  }
}
