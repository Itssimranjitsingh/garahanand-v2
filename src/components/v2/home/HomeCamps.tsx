import { useTranslations } from 'next-intl';
import { HomeSection } from '@/components/v2/home/HomeSection';
import { SectionHeading } from '@/components/v2/home/SectionHeading';

type Camp = {
  year: string;
  location: string;
  title: string;
  days: string;
  snippet: string;
};

export function HomeCamps() {
  const t = useTranslations('HomeCamps');
  const camps: Camp[] = [
    {
      year: t('camps.0.year'),
      location: t('camps.0.location'),
      title: t('camps.0.title'),
      days: t('camps.0.days'),
      snippet: t('camps.0.snippet'),
    },
    {
      year: t('camps.1.year'),
      location: t('camps.1.location'),
      title: t('camps.1.title'),
      days: t('camps.1.days'),
      snippet: t('camps.1.snippet'),
    },
    {
      year: t('camps.2.year'),
      location: t('camps.2.location'),
      title: t('camps.2.title'),
      days: t('camps.2.days'),
      snippet: t('camps.2.snippet'),
    },
  ];

  return (
    <HomeSection id="camps" tone="light">
      <SectionHeading tone="light" eyebrow={t('eyebrow')} title={t('title')} />

      <ol>
        {camps.map((camp) => (
          <li
            key={camp.title}
            className="grid gap-x-10 gap-y-3 border-t border-charcoal/15 py-8 md:grid-cols-[7rem_1fr_1.3fr] md:py-10"
          >
            <p className="font-display text-3xl leading-display text-rust">
              {camp.year}
            </p>
            <div>
              <h3 className="font-display text-3xl leading-display">
                {camp.title}
              </h3>
              <p className="mt-2 text-lg text-slate">
                {camp.location} · {camp.days}
              </p>
            </div>
            <p className="max-w-xl text-lg text-charcoal/80">{camp.snippet}</p>
          </li>
        ))}
      </ol>

      <figure className="mx-auto mt-12 max-w-3xl text-center md:mt-16">
        <blockquote className="font-display text-2xl leading-relaxed text-balance italic md:text-3xl md:leading-relaxed">
          “{t('quote')}”
        </blockquote>
        <figcaption className="mt-5 text-lg text-rust">
          {t('quote_attribution')}
        </figcaption>
      </figure>
    </HomeSection>
  );
}
