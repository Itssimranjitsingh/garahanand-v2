import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { HomeSection } from '@/components/v2/home/HomeSection';
import { SectionHeading } from '@/components/v2/home/SectionHeading';
import { Link } from '@/libs/I18nNavigation';

export function LearnWays() {
  const t = useTranslations('LearnPage');
  const ways = [
    {
      image: '/assets/main/ol0.jpeg',
      title: t('ways.0.title'),
      description: t('ways.0.description'),
    },
    {
      image: '/assets/main/cw2.jpeg',
      title: t('ways.1.title'),
      description: t('ways.1.description'),
    },
    {
      image: '/assets/main/cw4.jpeg',
      title: t('ways.2.title'),
      description: t('ways.2.description'),
    },
  ];

  return (
    <HomeSection tone="dark">
      <SectionHeading tone="dark" title={t('ways_title')} />
      <ul className="grid gap-x-6 gap-y-12 md:grid-cols-3">
        {ways.map((way) => (
          <li key={way.image}>
            <Image
              src={way.image}
              alt=""
              width={640}
              height={480}
              sizes="(max-width: 768px) 100vw, 380px"
              className="aspect-4/3 w-full rounded-sm object-cover"
            />
            <h3 className="mt-5 font-display text-2xl leading-snug font-medium">
              {way.title}
            </h3>
            <p className="mt-2 text-lg leading-relaxed text-paper/75">
              {way.description}
            </p>
          </li>
        ))}
      </ul>
      <Link
        href="/#camps"
        className="mt-10 inline-block text-lg text-gold-light underline decoration-gold-light/40 underline-offset-4 transition-colors duration-300 hover:decoration-gold-light"
      >
        {t('past_camps_link')}
      </Link>
      <h3 className="mt-12 font-display text-2xl leading-snug font-medium">
        {t('fees_title')}
      </h3>
      <p className="mt-2 max-w-3xl text-lg leading-relaxed text-paper/75">
        {t('fees_description')}
      </p>
    </HomeSection>
  );
}
