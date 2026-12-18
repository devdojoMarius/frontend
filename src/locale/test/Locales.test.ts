import { describe, it, expect, vi, beforeEach } from 'vitest';
import i18n from '../Locales';

vi.mock('i18next', () => ({
  default: {
    use: vi.fn().mockReturnThis(),
    init: vi.fn().mockResolvedValue(undefined),
    changeLanguage: vi.fn(),
    t: vi.fn((key: string) => key),
    language: 'en',
  },
}));

describe('i18n Configuration', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should change language correctly', async () => {
    await i18n.changeLanguage('de');

    expect(i18n.changeLanguage).toHaveBeenCalledWith('de'); // eslint-disable-line
  });

  it('should return translation keys when t() is called', () => {
    expect(i18n.t('welcome')).toBe('welcome');
  });
});
