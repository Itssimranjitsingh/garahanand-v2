import { describe, expect, it } from 'vitest';
import { routing } from '@/libs/I18nRouting';
import { getDateLocale, getI18nPath } from './Helpers';

describe('Helpers', () => {
  describe('getI18nPath', () => {
    it('should not change the path for default language', () => {
      const url = '/random-url';
      const locale = routing.defaultLocale;

      expect(getI18nPath(url, locale)).toBe(url);
    });

    it('should prepend the locale to the path for non-default language', () => {
      const url = '/random-url';
      const locale = 'hi';

      expect(getI18nPath(url, locale)).toMatch(/^\/hi/u);
    });
  });

  describe('getDateLocale', () => {
    it('returns the regional locale for each app language', () => {
      expect(['pa', 'hi', 'en'].map(getDateLocale)).toStrictEqual([
        'pa-Guru-IN',
        'hi-IN',
        'en-GB',
      ]);
    });
  });
});
