/* Tailwind Play CDN config (preview mode only).
   When you move to the Tailwind CLI this file is not needed: the same theme lives in /tailwind.config.js */
if (window.tailwind) tailwind.config = {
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
  }
};
