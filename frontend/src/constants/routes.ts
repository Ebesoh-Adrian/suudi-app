export const Routes = {
  index:        '/',
  decoy:        '/decoy',
  onboarding:   '/onboarding',
  tabs: {
    learn:      '/(tabs)/learn',
    uplift:     '/(tabs)/uplift',
    support:    '/(tabs)/support',
    settings:   '/(tabs)/settings',
  },
  module:       (id: string) => `/(tabs)/learn/${id}`,
  clip:         (id: string) => `/(tabs)/uplift/${id}`,
  emergency:    '/(tabs)/support/emergency',
  language:     '/(tabs)/settings/language',
  contacts:     '/(tabs)/settings/contacts',
  accessibility:'/(tabs)/settings/accessibility',
} as const;
