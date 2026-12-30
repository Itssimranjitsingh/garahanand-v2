import { useTranslations } from 'next-intl';
import { buttonStyles } from '@/components/v2/home/buttonStyles';
import { HomeSection } from '@/components/v2/home/HomeSection';
import { SectionHeading } from '@/components/v2/home/SectionHeading';
import { Link } from '@/libs/I18nNavigation';

const STUDENT_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdbdpxNe8M7rhFogb4b4aB1JKgT89QdzZbC8ZiBSRUB3kkmzw/viewform';

export function LearnRegister() {
  const t = useTranslations('LearnPage');
  const requirements = [
    t('register_requirements.0'),
    t('register_requirements.1'),
    t('register_requirements.2'),
  ];

  return (
    <HomeSection id="register" tone="aged">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          title={t('register_title')}
          description={t('register_description')}
          isStacked
        />
        <h3 className="font-display text-2xl leading-snug font-medium">
          {t('register_requirements_title')}
        </h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-lg text-charcoal/80 marker:text-rust">
          {requirements.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a
            href={STUDENT_FORM_URL}
            target="_blank"
            rel="noreferrer noopener"
            className={buttonStyles.primary}
          >
            {t('register_link')}
          </a>
          <Link
            href="/rules"
            className="text-lg text-rust underline decoration-rust/40 underline-offset-4 transition-colors duration-300 hover:decoration-rust"
          >
            {t('rules_link')}
          </Link>
        </div>
      </div>
    </HomeSection>
  );
}
