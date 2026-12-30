'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useState } from 'react';
import { LocaleSwitcher } from '@/components/LocaleSwitcher';
import { Link } from '@/libs/I18nNavigation';

const MENU_ID = 'home-navbar-menu';

export function HomeNavbar() {
  const t = useTranslations('HomeNavbar');
  const navLinks = [
    { label: t('learn'), href: '/learn' },
    { label: t('activities'), href: '/#activities' },
    { label: t('camps'), href: '/#camps' },
    { label: t('about'), href: '/#about' },
    { label: t('blog'), href: '/blog' },
    { label: t('team'), href: '/team' },
    { label: t('rules'), href: '/rules' },
  ];
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="aged-paper sticky top-0 z-50 border-b-6 border-double border-vermilion bg-paper-aged text-charcoal">
      <div className="mx-auto flex h-18 max-w-[1200px] items-center gap-3 px-5 sm:px-8">
        <Link
          href="/"
          onClick={closeMenu}
          aria-label={t('home_aria_label')}
          className="mr-auto flex items-center gap-3 font-display text-2xl whitespace-nowrap"
        >
          <Image
            src="/assets/others/logo.png"
            alt=""
            width={44}
            height={44}
            className="size-11 object-contain"
            preload
          />
          <span className="max-[359px]:hidden">{t('brand_name')}</span>
        </Link>

        <ul
          id={MENU_ID}
          className={`${isMenuOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full max-h-[calc(100dvh-4.875rem)] flex-col overflow-y-auto border-b border-charcoal/20 bg-paper-aged px-5 pt-2 pb-6 sm:px-8 lg:static lg:flex lg:flex-row lg:items-center lg:gap-6 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0`}
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={closeMenu}
                className="block py-3 text-xl decoration-charcoal/60 underline-offset-4 hover:underline lg:py-2 lg:text-[17px]"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="mt-4 lg:mt-0">
            <Link
              href="/#seva"
              onClick={closeMenu}
              className="flex min-h-12 items-center justify-center rounded-sm bg-lapis px-6 text-lg font-medium text-paper transition-colors duration-300 hover:bg-ink lg:min-h-11 lg:px-5 lg:text-[17px]"
            >
              {t('seva')}
            </Link>
          </li>
        </ul>

        <LocaleSwitcher tone="v2" />

        <button
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls={MENU_ID}
          aria-label={isMenuOpen ? t('close_menu') : t('open_menu')}
          onClick={() => {
            setIsMenuOpen(!isMenuOpen);
          }}
          className="-mr-2 flex size-11 cursor-pointer items-center justify-center lg:hidden"
        >
          <svg
            aria-hidden
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <path d={isMenuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 8h16M4 16h16'} />
          </svg>
        </button>
      </div>
    </nav>
  );
}
