import { useTranslations } from 'next-intl';
import Image from 'next/image';

const CONTACT_LINKS = [
  { label: '+91 91155-51699', href: 'tel:+919115551699' },
  { label: '+1 (909)-760-9765', href: 'tel:+19097609765' },
  { label: 'garhhanand@gmail.com', href: 'mailto:garhhanand@gmail.com' },
];

const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/garhhanand?igsh=MXMzbngxcXd5YmI1eg%3D%3D&utm_source=qr',
    icon: (
      <svg aria-hidden fill="none" height="20" viewBox="0 0 24 24" width="20">
        <rect
          height="17"
          rx="5"
          stroke="currentColor"
          strokeWidth="1.8"
          width="17"
          x="3.5"
          y="3.5"
        />
        <circle
          cx="12"
          cy="12"
          r="3.6"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle cx="17.4" cy="6.6" fill="currentColor" r="1.1" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@garhhanand',
    icon: (
      <svg aria-hidden fill="none" height="20" viewBox="0 0 24 24" width="20">
        <path
          d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path d="m10 9 5 3-5 3z" fill="currentColor" />
      </svg>
    ),
  },
];

export function HomeFooter() {
  const t = useTranslations('HomeFooter');

  return (
    <footer id="contact" className="bg-deep py-14 text-cream md:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.6fr_1fr_auto] md:gap-16">
          <div>
            <div className="flex items-center gap-4 font-display text-3xl">
              <Image
                src="/assets/others/logo.png"
                alt={t('logo_alt')}
                width={56}
                height={56}
                className="size-14 object-contain"
              />
              {t('brand_name')}
            </div>
            <div className="mt-6 max-w-md space-y-3 text-lg text-cream/75">
              <p>{t('description_1')}</p>
              <p>{t('description_2')}</p>
            </div>
            <p lang="pa" className="mt-6 font-gurmukhi text-xl text-gold">
              {t('gurmukhi_line')}
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl text-gold">
              {t('contact_heading')}
            </h2>
            <ul className="mt-3">
              {CONTACT_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-block py-1.5 text-lg wrap-anywhere text-cream/80 transition-colors duration-300 hover:text-cream"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl text-gold">
              {t('follow_heading')}
            </h2>
            <div className="mt-4 flex gap-3">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={item.label}
                  className="flex size-11 items-center justify-center rounded-full bg-raised transition-colors duration-300 hover:bg-gold hover:text-deep"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-gold/15 pt-6 text-base text-cream/65 sm:flex-row sm:justify-between">
          <p>
            {/* oxlint-disable-next-line react/purity -- The year only needs to be current when the page renders. */}
            {t('copyright', { year: new Date().getFullYear() })}
          </p>
          <p>{t('built_with_care')}</p>
        </div>
      </div>
    </footer>
  );
}
