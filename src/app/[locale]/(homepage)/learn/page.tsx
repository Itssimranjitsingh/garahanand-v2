import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { HomeFooter } from '@/components/v2/home/HomeFooter';
import { HomeNavbar } from '@/components/v2/home/HomeNavbar';
import { HomeSection } from '@/components/v2/home/HomeSection';
import { SectionHeading } from '@/components/v2/home/SectionHeading';
import { LearnForm } from '@/components/v2/learn/LearnForm';
import { LearnRegister } from '@/components/v2/learn/LearnRegister';
import { LearnTopics } from '@/components/v2/learn/LearnTopics';
import { LearnWays } from '@/components/v2/learn/LearnWays';
import { PageIntro } from '@/components/v2/PageIntro';

type LearnPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(
  props: LearnPageProps
): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({
    locale,
    namespace: 'LearnPage',
  });

  return {
    title: t('meta_title'),
    description: t('meta_description'),
  };
}

export default async function LearnPage(props: LearnPageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations('LearnPage');

  return (
    <div className="bg-slate">
      <HomeNavbar />
      <main>
        <PageIntro
          eyebrow={t('eyebrow')}
          heading={t('heading')}
          intro={t('intro')}
        />
        <HomeSection tone="light">
          <SectionHeading tone="light" title={t('topics_title')} />
          <LearnTopics tone="light" />
        </HomeSection>
        <LearnWays />
        <HomeSection tone="light">
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              tone="light"
              title={t('form_title')}
              description={t('form_description')}
              isStacked
            />
            <LearnForm />
          </div>
        </HomeSection>
        <LearnRegister />
      </main>
      <HomeFooter />
    </div>
  );
}
