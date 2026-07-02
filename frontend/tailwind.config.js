/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // GORAŞ 1-Bit Yüksek Kontrast Siber Renk Paleti
        goras: {
          bg: '#050505',       // Saf siber karanlık arka plan
          surface: '#121212',  // HUD panelleri ve kartlar için koyu gri
          text: '#ffffff',     // Ana metinler için saf beyaz
          muted: '#888888',    // Eski siber yazılar için soluk gri
          glitch: '#00ff66',   // Opsiyonel: Terminal yeşili (Matrix/Aura vurgusu için)
        },
      },
      fontFamily: {
        // Dijital arkeoloji hissi veren retro terminal fontları
        mono: ['JetBrains Mono', 'Fira Code', 'Courier New', 'monospace'],
      },
      boxShadow: {
        // 1-bit tarzı keskin siber çerçeve gölgeleri
        'hud': '0 0 0 2px #ffffff',
        'hud-neon': '0 0 10px #ffffff',
      }
    },
  },
  plugins: [],
}