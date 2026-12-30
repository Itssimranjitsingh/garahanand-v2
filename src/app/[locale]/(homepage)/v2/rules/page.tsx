import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { HomeFooter } from '@/components/v2/home/HomeFooter';
import { HomeNavbar } from '@/components/v2/home/HomeNavbar';
import { PageIntro } from '@/components/v2/PageIntro';
import { RulesList } from '@/components/v2/rules/RulesList';

type RulesPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(
  props: RulesPageProps
): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({
    locale,
    namespace: 'RulesPage',
  });

  return {
    title: t('meta_title'),
    description: t('meta_description'),
  };
}

export default async function RulesPage(props: RulesPageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations('RulesPage');

  return (
    <div className="bg-primary">
      <HomeNavbar />
      <main>
        <PageIntro
          eyebrow={t('invocation')}
          heading={t('heading')}
          intro={t('intro')}
        />
        <RulesList />
      </main>
      <HomeFooter />
    </div>
  );
}
