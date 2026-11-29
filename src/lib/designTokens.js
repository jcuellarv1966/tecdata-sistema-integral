// Tokens de diseño compartidos con src/index.css (@theme).
// Fuente única para estilos en JS (iconos, barras, gráficos) y documentación.
export const tokens = {
  color: {
    brand: '#2F6B68',
    brandDark: '#245451',
    brandStrong: '#1D4744',
    brandSoft: '#DCE9E7',
    accent: '#A98552',
    ink: '#1E2A33',
    muted: '#596467',
    surface: '#F4F6F5',
    line: '#D8DEDC',
    success: '#177245',
    warning: '#B54708',
    danger: '#B42318',
  },
  radius: { card: '12px', control: '8px', pill: '999px' },
  space: [0, 4, 8, 12, 16, 24, 32, 48],
  font: [12, 14, 16, 20, 24, 32],
  touchTarget: 44,
  contentCard: { width: 480, height: 280, imageHeight: 160 },
  breakpoints: { sm: 640, md: 768, lg: 1024 },
}
