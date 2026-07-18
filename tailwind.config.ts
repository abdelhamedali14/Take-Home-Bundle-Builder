import type { Config } from 'tailwindcss';

/**
 * The theme intentionally maps to CSS variables declared in `src/styles/tokens.css`,
 * so re-skinning is a matter of editing token values in one file.
 */
const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: 'var(--color-brand)',
          hover: 'var(--color-brand-hover)',
          soft: 'var(--color-brand-soft)',
        },
        ink: {
          DEFAULT: 'var(--color-ink)',
          muted: 'var(--color-ink-muted)',
          subtle: 'var(--color-ink-subtle)',
        },
        surface: {
          DEFAULT: 'var(--color-surface)',
          raised: 'var(--color-surface-raised)',
          sunken: 'var(--color-surface-sunken)',
        },
        panel: 'var(--color-panel)',
        line: 'var(--color-line)',
        'line-strong': 'var(--color-line-strong)',
        'line-brand': 'var(--color-line-brand)',
        success: 'var(--color-success)',
        danger: 'var(--color-danger)',
        discount: 'var(--color-discount)',
      },
      fontFamily: {
        sans: 'var(--font-sans)',
        display: 'var(--font-display)',
      },
      borderRadius: {
        card: 'var(--radius-card)',
        chip: 'var(--radius-chip)',
        button: 'var(--radius-button)',
        'button-outline': 'var(--radius-button-outline)',
        pill: 'var(--radius-pill)',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        panel: 'var(--shadow-panel)',
      },
      maxWidth: {
        shell: 'var(--layout-max-width)',
      },
    },
  },
  plugins: [],
};

export default config;
