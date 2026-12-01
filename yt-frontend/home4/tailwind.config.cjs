// Styles for the home page. After changing classes in home4/ or
// public/home4/js/main.js, run: npm run home:css
module.exports = {
  content: ['./home4/index.html', './public/home4/js/main.js'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Theme-aware tokens (values live in public/home4/css/styles.css)
        bg: 'var(--bg)',
        fg: 'var(--fg)',
        muted: 'var(--muted)',
        line: 'var(--line)',
        surface: 'var(--surface)',
        accent: 'var(--accent)',
        // Brand palette
        copper: {
          50: '#FBF4EC',
          100: '#F4E3D0',
          200: '#E8C6A1',
          300: '#D9A26E',
          400: '#C98748',
          500: '#B87333',
          600: '#9A5E28',
          700: '#7A4A21',
          800: '#5C381A',
          900: '#3D2511',
        },
        ink: '#0A0A0A',
        paper: '#FAF8F5',
      },
      fontFamily: {
        sans: ['"Inter Tight"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
};
