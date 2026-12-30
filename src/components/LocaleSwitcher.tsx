'use client';

import { useLocale, useTranslations } from 'next-intl';
import type { ChangeEventHandler } from 'react';
import { usePathname, useRouter } from '@/libs/I18nNavigation';
import { routing } from '@/libs/I18nRouting';

/** Each language is named in its own script so readers can always find theirs. */
const LOCALE_NAMES: Record<string, string> = {
  en: 'English',
  hi: 'हिन्दी',
  pa: 'ਪੰਜਾਬੀ',
};

export const LocaleSwitcher = (props: { tone?: 'light' | 'dark' | 'v2' }) => {
  const t = useTranslations('LocaleSwitcher');
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const isDark = props.tone === 'dark';
  const isV2 = props.tone === 'v2';

  const handleChange: ChangeEventHandler<HTMLSelectElement> = (event) => {
    const newLocale = event.target.value;

    if (newLocale === locale) {
      return;
    }

    const { search } = window.location;
    router.push(`${pathname}${search}`, { locale: newLocale, scroll: false });
  };

  return (
    <select
      defaultValue={locale}
      onChange={handleChange}
      className={
        isV2
          ? 'min-h-11 cursor-pointer rounded-sm border border-charcoal/40 bg-gold-light px-2 text-base text-charcoal transition-colors duration-300 hover:border-charcoal/60'
          : 'border border-gray-300 font-medium focus:outline-hidden focus-visible:ring-3'
      }
      style={
        isDark
          ? {
              background: 'transparent',
              borderColor: 'rgba(245,241,232,0.35)',
              color: '#F5F1E8',
            }
          : undefined
      }
      aria-label={t('change_language')}
    >
      {routing.locales.map((elt) => (
        <option key={elt} value={elt}>
          {(isV2 ? LOCALE_NAMES[elt] : undefined) ?? elt.toUpperCase()}
        </option>
      ))}
    </select>
  );
};
