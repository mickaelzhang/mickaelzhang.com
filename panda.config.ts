import { defineConfig } from '@pandacss/dev';

export default defineConfig({
  presets: ['@pandacss/preset-base', '@pandacss/preset-panda'],
  preflight: true,
  include: ['./src/**/*.{js,jsx,ts,tsx}'],
  exclude: [],
  jsxFramework: 'react',
  theme: {
    extend: {
      tokens: {
        fonts: {
          heading: {
            value: '"Newsreader Variable", serif',
          },
          sans: {
            value: 'Inter Variable, sans-serif',
          },
        },
      },
    },
  },
  globalCss: {
    html: {
      '--global-font-body': '"Inter Variable", sans-serif',
    },

  },
  outdir: 'styled-system',
});
