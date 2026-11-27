/** Tailwind CLI config (v3). Same theme as assets/js/tailwind-config.js used by the CDN preview. */
module.exports = {
  content: ['./index.html', './pages/**/*.html', './node_modules/preline/dist/*.js'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Hanken Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace']
      },
      colors: {
        ink: '#2B1F18', ink2: '#34261D', ink3: '#43332A',
        pri: { DEFAULT: '#9C6238', d: '#7E4C28', l: '#E3AE7E' },
        soft: '#F6EDE1', mute: '#6E5E52'
      }
    }
  },
  plugins: [require('preline/plugin')]
};
