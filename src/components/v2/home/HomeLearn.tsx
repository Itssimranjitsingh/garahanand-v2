import { useTranslations } from 'next-intl';
import { buttonStyles } from '@/components/v2/home/buttonStyles';
import { HomeSection } from '@/components/v2/home/HomeSection';
import { SectionHeading } from '@/components/v2/home/SectionHeading';
import { LearnTopics } from '@/components/v2/learn/LearnTopics';
import { Link } from '@/libs/I18nNavigation';

export function HomeLearn() {
  const t = useTranslations('HomeLearn');

  return (
    <HomeSection tone="dark">
      <SectionHeading
        tone="dark"
        eyebrow={t('eyebrow')}
        title={t('title')}
        description={t('description')}
      />
      <LearnTopics tone="dark" />
      <Link href="/learn" className={`mt-12 ${buttonStyles.primaryDark}`}>
        {t('learn_link')}
      </Link>
    </HomeSection>
  );
}
