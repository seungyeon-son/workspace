import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './data/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          base:    '#FFFFFF',
          surface: '#F8F8F8',
          elevated:'#F0F0F0',
          dark:    '#111111',
          darker:  '#0A0A0A',
        },
        border: {
          subtle: '#E8E8E8',
          active: '#111111',
        },
        accent: {
          blue: '#2563EB',
          cyan: '#2563EB',
        },
        text: {
          primary: '#000000',
          muted:   '#777777',
          label:   '#AAAAAA',
          inverse: '#FFFFFF',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'Courier New', 'monospace'],
        sans:    ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
