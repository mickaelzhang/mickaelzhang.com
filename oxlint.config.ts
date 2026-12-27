import { defineConfig } from 'oxlint';

export default defineConfig({
  plugins: ['typescript', 'react', 'react-hooks', 'jsx-a11y'],
  rules: {
    'no-console': 'warn',
  },
});
