/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
      },
      colors: {
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        paper: 'var(--bg)',
        elev: 'var(--bg-elev)',
        line: 'var(--line)',
        accent: 'var(--accent)',
        brass: 'var(--brass)',
      },
      boxShadow: {
        card: '0 1px 0 rgba(255,255,255,0.4) inset, 0 12px 40px rgba(28, 24, 18, 0.08)',
      },
    },
  },
  plugins: [],
}
