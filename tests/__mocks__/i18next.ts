import { vi } from 'vitest';

vi.mock('react-i18next', () => ({
  useTranslation: (): {
    t: (key: string) => string;
    i18n: { language: string };
  } => ({
    t: (key: string): string => key,
    i18n: {
      language: 'en',
    },
  }),
}));
