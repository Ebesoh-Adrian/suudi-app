export const Colors = {
  purple: {
    deep:    '#3B0764',
    primary: '#6B21A8',
    mid:     '#7C3AED',
    soft:    '#EDE9FE',
  },
  teal:  { DEFAULT: '#0D9488', dark: '#0F766E', light: '#CCFBF1' },
  amber: { DEFAULT: '#F59E0B', dark: '#D97706', light: '#FEF3C7' },
  red:   { DEFAULT: '#DC2626', light: '#FEE2E2' },
  green: { DEFAULT: '#16A34A', light: '#DCFCE7' },
  white:      '#FFFFFF',
  offWhite:   '#FAF9FF',
  textDark:   '#1E1B2E',
  textMuted:  '#6B7280',
  border:     '#E5E7EB',
  gradients: {
    hero:   ['#3B0764', '#6B21A8', '#7C3AED'] as const,
    teal:   ['#0D9488', '#0F766E'] as const,
    amber:  ['#F59E0B', '#D97706'] as const,
    purple: ['#6B21A8', '#7C3AED'] as const,
  },
} as const;
